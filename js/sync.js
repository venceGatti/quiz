/**
 * sync.js - Cloud Database & Sync Manager sicuro per Quiz Interattivo
 *
 * Correzioni audit implementate:
 * - SEC-01: nessun token nel codice sorgente né in query string (?token=).
 * - SEC-03: validazione stretta di ogni payload cloud tramite QuizSchema.
 * - BUG-01: debounce 30s, maxWait 120s, minInterval 15s, impronta stato senza
 *   elapsedSec/lastTickAt, ETag/If-None-Match (304 gratuito), gestione 403/429.
 * - INF-01: schema v3 con tombstone resetAt e closedSessions (migrazione da v2).
 * - INF-05/INF-07: controllo truncated:true, limite 1 MB, cap history <= 100.
 */
(function () {
  "use strict";

  const STORAGE_GIST_ID = "quiz_sync_gist_id";
  const STORAGE_GITHUB_TOKEN = "quiz_sync_github_token";
  const STORAGE_LAST_SYNC_TS = "quiz_sync_last_ts";
  const STORAGE_AUTOPUSH = "quiz_sync_autopush_enabled";
  const STORAGE_SEC01_MIGRATED = "quiz_sync_sec01_migrated_v1";
  const STORAGE_DEVICE_ID = "quiz_sync_device_id";
  const STORAGE_DEVICES = "quiz_sync_devices";
  const DEVICE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

  function getOrCreateDeviceId() {
    try {
      let id = localStorage.getItem(STORAGE_DEVICE_ID);
      if (id && /^[A-Za-z0-9_-]{4,40}$/.test(id)) return id;
      const rand = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      id = "dev_" + rand;
      localStorage.setItem(STORAGE_DEVICE_ID, id);
      return id;
    } catch (e) {
      return "dev_local";
    }
  }

  function detectDeviceLabel() {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
    let os = "PC";
    if (/iPhone/i.test(ua)) os = "iPhone";
    else if (/iPad/i.test(ua)) os = "iPad";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/Macintosh|Mac OS/i.test(ua)) os = "Mac";
    else if (/Windows/i.test(ua)) os = "Windows";
    else if (/Linux/i.test(ua)) os = "Linux";

    let br = "Browser";
    if (/Edg\//i.test(ua)) br = "Edge";
    else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) br = "Chrome";
    else if (/Firefox\//i.test(ua)) br = "Firefox";
    else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) br = "Safari";
    return `${os} · ${br}`;
  }

  function loadStoredDevices() {
    try {
      const raw = localStorage.getItem(STORAGE_DEVICES);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === "object") ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function pruneAndSaveDevices(map) {
    const now = Date.now();
    const entries = Object.entries(map || {})
      .filter(([k, v]) => /^[A-Za-z0-9_-]{4,40}$/.test(k) && v && Number(v.lastSeen) > 0 && (now - Number(v.lastSeen)) < DEVICE_TTL_MS)
      .sort((a, b) => Number(b[1].lastSeen) - Number(a[1].lastSeen))
      .slice(0, 10);
    const out = {};
    entries.forEach(([k, v]) => {
      out[k] = { label: String(v.label || "Dispositivo").slice(0, 48), lastSeen: Number(v.lastSeen) };
    });
    try { localStorage.setItem(STORAGE_DEVICES, JSON.stringify(out)); } catch (e) {}
    return out;
  }

  const DEFAULT_GIST_ID = "93947b6ecd4c485e2c2e0802682e9a1c";

  const DEBOUNCE_MS = 30 * 1000;
  const MAX_WAIT_MS = 120 * 1000;
  const MIN_PUSH_INTERVAL_MS = 15 * 1000;
  const MIN_PULL_INTERVAL_MS = 60 * 1000;
  const MAX_PAYLOAD_BYTES = 1024 * 1024;

  let debounceTimer = null;
  let maxWaitTimer = null;
  let isSyncing = false;
  let inFlightPull = null;
  let inFlightPush = null;
  let lastPushAt = 0;
  let lastPullAt = 0;
  let lastEtag = null;
  let lastPushedFingerprint = null;
  let rateLimitedUntil = 0;

  function migrateLegacyLeakedToken() {
    try {
      if (localStorage.getItem(STORAGE_SEC01_MIGRATED)) return;
      // Rimuove qualsiasi token salvato prima dell'audit SEC-01
      localStorage.removeItem(STORAGE_GITHUB_TOKEN);
      localStorage.setItem(STORAGE_SEC01_MIGRATED, "1");
    } catch (e) {}
  }

  function computeStateFingerprint(payload) {
    if (!payload || !payload.courses) return "";
    const stripped = { courses: {}, customCourses: {} };
    Object.keys(payload.courses).sort().forEach(cid => {
      const c = payload.courses[cid] || {};
      let sess = null;
      if (c.activeSession) {
        sess = {
          id: c.activeSession.id,
          currentIndex: c.activeSession.currentIndex,
          feedbackMode: c.activeSession.feedbackMode,
          scoring: c.activeSession.scoring,
          items: c.activeSession.items
        };
      }
      stripped.courses[cid] = {
        resetAt: c.resetAt || 0,
        closedSessions: c.closedSessions || [],
        questionStats: c.questionStats || {},
        history: c.history || [],
        activeSession: sess
      };
    });
    if (payload.customCourses) {
      Object.keys(payload.customCourses).sort().forEach(ck => {
        stripped.customCourses[ck] = payload.customCourses[ck];
      });
    }
    return JSON.stringify(stripped);
  }

  const BUILTIN_COURSES = [
    "telecomunicazioni",
    "pajc",
    "normativa_tlc",
    "complementi_tlc",
    "fisica2",
    "analisi2",
    "fisica1"
  ];

  function getAllowedCourseIds() {
    const allowed = new Set(BUILTIN_COURSES);
    if (window.QUIZ_COURSES) {
      Object.keys(window.QUIZ_COURSES).forEach(k => allowed.add(k));
    }
    try {
      const rawCustom = localStorage.getItem("quiz_persisted_custom_courses");
      if (rawCustom) {
        const parsed = JSON.parse(rawCustom);
        if (parsed && typeof parsed === "object") {
          Object.keys(parsed).forEach(k => {
            if (k.startsWith("user_")) allowed.add(k);
          });
        }
      }
    } catch (e) {}
    return allowed;
  }

  const QuizCloudSync = {
    isValidGistId: function (id) {
      return typeof id === "string" && /^[0-9a-fA-F]{20,40}$/.test(id.trim());
    },

    initFromUrl: function () {
      migrateLegacyLeakedToken();

      const searchParams = new URLSearchParams(window.location.search || "");
      const hashRaw = (window.location.hash || "").replace(/^#/, "");
      const hashParams = new URLSearchParams(hashRaw);

      const urlGist = hashParams.get("gist") || searchParams.get("gist");
      // SEC-01: accetta token SOLO dal frammento #, mai dalla query string ?token=
      const hashToken = hashParams.get("token");

      if (urlGist && urlGist.trim()) {
        const cleaned = urlGist.trim();
        if (this.isValidGistId(cleaned)) {
          localStorage.setItem(STORAGE_GIST_ID, cleaned);
        } else {
          localStorage.setItem(STORAGE_GIST_ID, DEFAULT_GIST_ID);
        }
      }

      if (hashToken && hashToken.trim()) {
        localStorage.setItem(STORAGE_GITHUB_TOKEN, hashToken.trim());
      }

      const stored = localStorage.getItem(STORAGE_GIST_ID);
      if (stored && !this.isValidGistId(stored)) {
        localStorage.setItem(STORAGE_GIST_ID, DEFAULT_GIST_ID);
      }

      if (urlGist || hashToken || searchParams.has("token")) {
        try {
          const cleanUrl = window.location.origin + window.location.pathname;
          window.history.replaceState({}, document.title, cleanUrl);
        } catch (e) {}
      }
    },

    getGistId: function () {
      const stored = localStorage.getItem(STORAGE_GIST_ID);
      if (stored && this.isValidGistId(stored)) return stored.trim();
      return DEFAULT_GIST_ID;
    },

    setGistId: function (id) {
      if (id && id.trim() && this.isValidGistId(id.trim())) {
        localStorage.setItem(STORAGE_GIST_ID, id.trim());
      } else {
        localStorage.setItem(STORAGE_GIST_ID, DEFAULT_GIST_ID);
      }
      lastEtag = null;
      this.updateStatusDot();
    },

    resetToDefaultGist: function () {
      localStorage.setItem(STORAGE_GIST_ID, DEFAULT_GIST_ID);
      lastEtag = null;
      this.updateStatusDot();
      return DEFAULT_GIST_ID;
    },

    getToken: function () {
      return (localStorage.getItem(STORAGE_GITHUB_TOKEN) || "").trim();
    },

    hasToken: function () {
      return this.getToken().length > 0;
    },

    setToken: function (token) {
      if (token && token.trim()) {
        localStorage.setItem(STORAGE_GITHUB_TOKEN, token.trim());
      } else {
        localStorage.removeItem(STORAGE_GITHUB_TOKEN);
      }
      rateLimitedUntil = 0;
      this.updateStatusDot();
    },

    isAutoPushEnabled: function () {
      const val = localStorage.getItem(STORAGE_AUTOPUSH);
      return val === null ? true : val === "true";
    },

    collectLocalData: function () {
      const knownCourses = BUILTIN_COURSES.slice();
      if (window.QUIZ_COURSES) {
        Object.keys(window.QUIZ_COURSES).forEach(k => {
          if (!knownCourses.includes(k)) knownCourses.push(k);
        });
      }
      let customCourses = {};
      try {
        const rawCustom = localStorage.getItem("quiz_persisted_custom_courses");
        if (rawCustom) {
          const parsed = JSON.parse(rawCustom);
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            Object.keys(parsed).forEach(ck => {
              if (ck.startsWith("user_")) customCourses[ck] = parsed[ck];
            });
          }
        }
      } catch (e) {}

      const allCids = Array.from(new Set([...knownCourses, ...Object.keys(customCourses)]));
      const coursesData = {};

      allCids.forEach(cid => {
        try {
          const rawState = localStorage.getItem("quiz_state_" + cid);
          if (rawState) {
            const parsed = JSON.parse(rawState);
            coursesData[cid] = window.QuizSchema
              ? window.QuizSchema.normalizeCourseState(parsed, null)
              : parsed;
          }
        } catch (e) {}
      });

      const devMap = loadStoredDevices();
      const curDevId = getOrCreateDeviceId();
      devMap[curDevId] = { label: detectDeviceLabel(), lastSeen: Date.now() };
      const cleanDevices = pruneAndSaveDevices(devMap);

      return {
        version: 3,
        lastUpdated: Number(localStorage.getItem("quiz_local_last_edit_ts") || Date.now()),
        courses: coursesData,
        customCourses: customCourses,
        devices: cleanDevices
      };
    },

    showToast: function (msg) {
      if (typeof document === "undefined" || !document.body) return;
      let toast = document.getElementById("syncLiveToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "syncLiveToast";
        toast.className = "sync-live-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        const dot = document.createElement("span");
        dot.className = "pulse-dot";
        const span = document.createElement("span");
        span.id = "syncLiveToastMsg";
        toast.appendChild(dot);
        toast.appendChild(span);
        document.body.appendChild(toast);
      }
      const label = document.getElementById("syncLiveToastMsg");
      if (label) label.textContent = msg || "Dati sincronizzati dal Cloud";
      toast.classList.add("show");
      if (this._toastTimer) clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2500);
    },

    mergeStateData: function (remoteRaw) {
      if (!window.QuizSchema) return false;
      const validated = window.QuizSchema.validateCloudPayload(remoteRaw, getAllowedCourseIds());
      if (!validated.ok) {
        console.warn("Payload cloud respinto dalla validazione:", validated.error);
        return false;
      }

      const remoteData = validated.normalized;
      let changed = false;

      // Unione dispositivi collegati (zero overhead API)
      if (remoteData.devices && typeof remoteData.devices === "object") {
        const mergedDevs = loadStoredDevices();
        Object.keys(remoteData.devices).forEach(dk => {
          const rd = remoteData.devices[dk];
          const ld = mergedDevs[dk];
          if (!ld || rd.lastSeen > (ld.lastSeen || 0)) {
            mergedDevs[dk] = { label: rd.label, lastSeen: rd.lastSeen };
          }
        });
        pruneAndSaveDevices(mergedDevs);
      }

      const remoteCourses = remoteData.courses || {};
      const localLastEdit = Number(localStorage.getItem("quiz_local_last_edit_ts") || 0);
      const remoteLastEdit = Number(remoteData.lastUpdated || 0);
      const remoteWinsGlobal = remoteLastEdit >= localLastEdit;

      Object.keys(remoteCourses).forEach(cid => {
        const key = "quiz_state_" + cid;
        let localState = { questionStats: {}, history: [], activeSession: null, resetAt: 0, closedSessions: [] };
        try {
          const raw = localStorage.getItem(key);
          if (raw) {
            localState = window.QuizSchema.normalizeCourseState(JSON.parse(raw), null);
          }
        } catch (e) {}

        const remoteState = remoteCourses[cid];
        const localResetAt = localState.resetAt || 0;
        const remoteResetAt = remoteState.resetAt || 0;
        const mergedResetAt = Math.max(localResetAt, remoteResetAt);

        // INF-01: se un lato ha resettato più di recente dell'altro, i dati pre-reset non risorgono
        const effectiveLocal = (remoteResetAt > localResetAt && localLastEdit <= remoteResetAt)
          ? { questionStats: {}, history: [], activeSession: null, resetAt: remoteResetAt, closedSessions: [] }
          : localState;
        const effectiveRemote = (localResetAt > remoteResetAt && remoteLastEdit <= localResetAt)
          ? { questionStats: {}, history: [], activeSession: null, resetAt: localResetAt, closedSessions: [] }
          : remoteState;

        // Unione tombstone sessioni chiuse
        const closedSet = new Set([
          ...(effectiveLocal.closedSessions || []),
          ...(effectiveRemote.closedSessions || [])
        ]);
        const mergedClosed = Array.from(closedSet).slice(-200);

        // Unione statistiche per domanda
        const mergedStats = Object.assign({}, effectiveLocal.questionStats || {});
        const rStats = effectiveRemote.questionStats || {};
        Object.keys(rStats).forEach(qid => {
          const lq = mergedStats[qid];
          const rq = rStats[qid];
          if (!lq) {
            mergedStats[qid] = Object.assign({}, rq);
            return;
          }
          const lUp = lq.updatedAt || 0;
          const rUp = rq.updatedAt || 0;
          const rWinsQ = (rUp !== lUp) ? (rUp > lUp) : remoteWinsGlobal;
          const finalBookmark = (rq.bookmarked !== lq.bookmarked)
            ? (rWinsQ ? Boolean(rq.bookmarked) : Boolean(lq.bookmarked))
            : Boolean(lq.bookmarked);

          const maxAtt = Math.max(lq.attempts || 0, rq.attempts || 0);
          const maxCorr = Math.min(maxAtt, Math.max(lq.correct || 0, rq.correct || 0));
          mergedStats[qid] = {
            attempts: maxAtt,
            correct: maxCorr,
            lastWrong: (rq.attempts || 0) > (lq.attempts || 0)
              ? Boolean(rq.lastWrong)
              : ((rq.attempts || 0) < (lq.attempts || 0) ? Boolean(lq.lastWrong) : (rWinsQ ? Boolean(rq.lastWrong) : Boolean(lq.lastWrong))),
            streak: Math.min(maxCorr, Math.max(lq.streak || 0, rq.streak || 0)),
            bookmarked: finalBookmark,
            updatedAt: Math.max(lUp, rUp)
          };
        });

        // Unione cronologia sessioni (deduplicazione + filtro post-reset + cap 100)
        const histMap = new Map();
        [...(effectiveLocal.history || []), ...(effectiveRemote.history || [])].forEach(item => {
          if (!item || (mergedResetAt > 0 && item.finishedAt < mergedResetAt)) return;
          const k = String(item.finishedAt);
          if (!histMap.has(k)) histMap.set(k, item);
        });
        const mergedHist = Array.from(histMap.values())
          .sort((a, b) => (b.finishedAt || 0) - (a.finishedAt || 0))
          .slice(0, 100);

        // Unione sessione attiva rispettando closedSessions e resetAt
        let lSess = effectiveLocal.activeSession;
        let rSess = effectiveRemote.activeSession;
        if (lSess && (closedSet.has(lSess.id) || (mergedResetAt > 0 && lSess.startedAt < mergedResetAt))) lSess = null;
        if (rSess && (closedSet.has(rSess.id) || (mergedResetAt > 0 && rSess.startedAt < mergedResetAt))) rSess = null;

        let mergedActive = lSess;
        if (rSess) {
          if (!mergedActive) {
            mergedActive = rSess;
          } else {
            const lts = mergedActive.lastTickAt || mergedActive.startedAt || 0;
            const rts = rSess.lastTickAt || rSess.startedAt || 0;
            if (rts > lts) mergedActive = rSess;
          }
        }

        const newLocalState = {
          questionStats: mergedStats,
          history: mergedHist,
          activeSession: mergedActive,
          resetAt: mergedResetAt,
          closedSessions: mergedClosed
        };

        const prevSerialized = localStorage.getItem(key);
        const newSerialized = JSON.stringify(newLocalState);
        if (prevSerialized !== newSerialized) {
          try {
            localStorage.setItem(key, newSerialized);
            changed = true;
          } catch (e) {
            console.warn("Errore salvataggio merge in localStorage:", e);
          }
        }
      });

      // Merge corsi personalizzati già validati e sanitizzati da QuizSchema
      const rCustom = remoteData.customCourses || {};
      if (Object.keys(rCustom).length > 0) {
        let existingCustom = {};
        try {
          const raw = localStorage.getItem("quiz_persisted_custom_courses");
          if (raw) existingCustom = JSON.parse(raw) || {};
        } catch (e) {}
        const mergedCustom = Object.assign({}, existingCustom, rCustom);
        const prevCustomStr = localStorage.getItem("quiz_persisted_custom_courses");
        const newCustomStr = JSON.stringify(mergedCustom);
        if (prevCustomStr !== newCustomStr) {
          try {
            localStorage.setItem("quiz_persisted_custom_courses", newCustomStr);
            changed = true;
          } catch (e) {
            console.warn("Errore salvataggio customCourses:", e);
          }
        }
      }

      return changed;
    },

    _handleRateLimitResponse: function (resp) {
      const retryAfter = Number(resp.headers && resp.headers.get("retry-after"));
      const resetEpoch = Number(resp.headers && resp.headers.get("x-ratelimit-reset"));
      const now = Date.now();
      let waitMs = 60 * 1000;
      if (Number.isFinite(retryAfter) && retryAfter > 0) {
        waitMs = retryAfter * 1000;
      } else if (Number.isFinite(resetEpoch) && resetEpoch * 1000 > now) {
        waitMs = Math.min(30 * 60 * 1000, resetEpoch * 1000 - now + 1000);
      }
      rateLimitedUntil = now + waitMs;
      this.updateStatusDot("rate_limited");
      return Math.ceil(waitMs / 1000);
    },

    pushToCloud: async function (opts) {
      const options = opts || {};
      const force = Boolean(options.force);
      const skipPrePull = Boolean(options.skipPrePull);

      if (inFlightPush) return inFlightPush;

      const gistId = this.getGistId();
      const token = this.getToken();

      if (!gistId || !token) {
        this.updateStatusDot("no_key");
        return { success: false, reason: "Token GitHub mancante: inseriscilo nel pannello Sync." };
      }

      const now = Date.now();
      if (!force && now < rateLimitedUntil) {
        this.updateStatusDot("rate_limited");
        return { success: false, reason: "Limite API GitHub attivo, attendi qualche minuto." };
      }
      if (!force && lastPushAt > 0 && (now - lastPushAt) < MIN_PUSH_INTERVAL_MS) {
        return { success: true, skipped: "throttled" };
      }

      const run = async () => {
        if (!skipPrePull && (Date.now() - lastPullAt) >= MIN_PULL_INTERVAL_MS) {
          await this.pullFromCloud({ silent: true });
        }

        const payload = this.collectLocalData();
        const fp = computeStateFingerprint(payload);
        if (!force && fp === lastPushedFingerprint) {
          return { success: true, skipped: "unchanged" };
        }

        const contentStr = JSON.stringify(payload, null, 2);
        if (contentStr.length > MAX_PAYLOAD_BYTES) {
          return { success: false, reason: "Payload superiore a 1 MB: esporta un backup locale." };
        }

        isSyncing = true;
        this.updateStatusDot("syncing");

        try {
          const resp = await fetch(`https://api.github.com/gists/${gistId}`, {
            method: "PATCH",
            headers: {
              "Authorization": `Bearer ${token}`,
              "Accept": "application/vnd.github+json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              description: "Quiz Interattivo - Cloud Sync Database",
              files: { "quiz_sync.json": { content: contentStr } }
            })
          });

          if (!resp.ok) {
            if (resp.status === 401) {
              isSyncing = false;
              this.updateStatusDot("no_key");
              return { success: false, error: "Token GitHub non valido o revocato (HTTP 401)." };
            }
            if (resp.status === 403 || resp.status === 429) {
              const sec = this._handleRateLimitResponse(resp);
              isSyncing = false;
              return { success: false, error: `Limite API GitHub superato (riprova tra ${sec}s).` };
            }
            if (resp.status === 404) {
              isSyncing = false;
              this.updateStatusDot("offline");
              return { success: false, error: "Gist non trovato (HTTP 404). Verifica l'ID del Gist." };
            }
            throw new Error(`HTTP ${resp.status}`);
          }

          const newEtag = resp.headers && resp.headers.get("etag");
          if (newEtag) lastEtag = newEtag;
          lastPushAt = Date.now();
          lastPushedFingerprint = fp;
          isSyncing = false;
          localStorage.setItem(STORAGE_LAST_SYNC_TS, String(lastPushAt));
          this.updateStatusDot("synced");
          return { success: true, timestamp: lastPushAt };
        } catch (err) {
          isSyncing = false;
          this.updateStatusDot("offline");
          return { success: false, error: err.message };
        }
      };

      inFlightPush = run().finally(() => { inFlightPush = null; });
      return inFlightPush;
    },

    pullFromCloud: async function (opts) {
      const options = opts || {};
      const force = Boolean(options.force);
      const silent = Boolean(options.silent);

      if (inFlightPull) return inFlightPull;

      const gistId = this.getGistId();
      const token = this.getToken();
      if (!gistId) {
        this.updateStatusDot("no_key");
        return { success: false, reason: "Nessun Gist configurato." };
      }

      const now = Date.now();
      if (!force && now < rateLimitedUntil) {
        this.updateStatusDot("rate_limited");
        return { success: false, reason: "Limite API GitHub attivo." };
      }
      if (!force && lastPullAt > 0 && (now - lastPullAt) < MIN_PULL_INTERVAL_MS) {
        return { success: true, skipped: "fresh" };
      }

      const run = async () => {
        isSyncing = true;
        if (!silent) this.updateStatusDot("syncing");

        const headers = { "Accept": "application/vnd.github+json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;
        if (lastEtag && !force) headers["If-None-Match"] = lastEtag;

        try {
          const resp = await fetch(`https://api.github.com/gists/${gistId}`, {
            method: "GET",
            headers: headers
          });

          lastPullAt = Date.now();

          if (resp.status === 304) {
            isSyncing = false;
            this.updateStatusDot(token ? "synced" : "no_key");
            return { success: true, hasChanges: false, notModified: true };
          }

          if (!resp.ok) {
            if (resp.status === 401) {
              isSyncing = false;
              this.updateStatusDot("no_key");
              return { success: false, error: "Token GitHub non valido o revocato (HTTP 401)." };
            }
            if (resp.status === 403 || resp.status === 429) {
              const sec = this._handleRateLimitResponse(resp);
              isSyncing = false;
              return { success: false, error: `Limite API GitHub superato (riprova tra ${sec}s).` };
            }
            throw new Error(`HTTP ${resp.status}`);
          }

          const etag = resp.headers && resp.headers.get("etag");
          if (etag) lastEtag = etag;

          const gistData = await resp.json();
          isSyncing = false;

          const fileObj = gistData && gistData.files && gistData.files["quiz_sync.json"];
          if (fileObj) {
            let rawJson = fileObj.content || "";
            if (fileObj.truncated && fileObj.raw_url) {
              const rawResp = await fetch(fileObj.raw_url);
              if (rawResp.ok) rawJson = await rawResp.text();
            }
            const remotePayload = JSON.parse(rawJson);
            const hasChanges = this.mergeStateData(remotePayload);
            localStorage.setItem(STORAGE_LAST_SYNC_TS, String(Date.now()));
            this.updateStatusDot(token ? "synced" : "no_key");

            if (hasChanges) {
              lastPushedFingerprint = computeStateFingerprint(this.collectLocalData());
              if (!silent) this.showToast("⚡ Sincronizzato dal Cloud");
              window.dispatchEvent(new CustomEvent("quiz-cloud-synced", { detail: remotePayload }));
            }
            return { success: true, hasChanges: hasChanges, data: remotePayload };
          }

          this.updateStatusDot(token ? "synced" : "no_key");
          return { success: true, empty: true, hasChanges: false };
        } catch (err) {
          isSyncing = false;
          this.updateStatusDot("offline");
          return { success: false, error: err.message };
        }
      };

      inFlightPull = run().finally(() => { inFlightPull = null; });
      return inFlightPull;
    },

    pullIfStale: function () {
      return this.pullFromCloud({ force: false, silent: true });
    },

    schedulePush: function (immediate) {
      if (!this.isAutoPushEnabled()) return;
      if (!this.hasToken()) {
        this.updateStatusDot("no_key");
        return;
      }
      if (Date.now() < rateLimitedUntil) {
        this.updateStatusDot("rate_limited");
        return;
      }

      if (debounceTimer) clearTimeout(debounceTimer);
      this.updateStatusDot("pending");

      const execute = () => {
        if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
        if (maxWaitTimer) { clearTimeout(maxWaitTimer); maxWaitTimer = null; }
        this.pushToCloud();
      };

      const delay = immediate ? Math.min(2000, DEBOUNCE_MS) : DEBOUNCE_MS;
      debounceTimer = setTimeout(execute, delay);

      if (!maxWaitTimer) {
        maxWaitTimer = setTimeout(execute, MAX_WAIT_MS);
      }
    },

    flush: function () {
      if (!debounceTimer && !maxWaitTimer) return;
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      if (maxWaitTimer) { clearTimeout(maxWaitTimer); maxWaitTimer = null; }
      if (this.hasToken() && Date.now() >= rateLimitedUntil) {
        this.pushToCloud({ skipPrePull: true });
      }
    },

    // SEC-01: QR con token SOLO nel frammento #, e link testuale a schermo SENZA token
    getMobileSyncUrl: function (includeTokenInHash) {
      const gistId = this.getGistId();
      let base = window.location.origin + window.location.pathname;
      if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
        base = "https://vencegatti.github.io/quiz/";
      }
      if (includeTokenInHash && this.hasToken()) {
        return `${base}#gist=${encodeURIComponent(gistId)}&token=${encodeURIComponent(this.getToken())}`;
      }
      return `${base}#gist=${encodeURIComponent(gistId)}`;
    },

    getConnectedDevices: function () {
      const curId = getOrCreateDeviceId();
      const map = loadStoredDevices();
      if (this.hasToken() && !map[curId]) {
        map[curId] = { label: detectDeviceLabel(), lastSeen: Date.now() };
      }
      return Object.entries(map)
        .map(([id, v]) => ({
          id: id,
          label: (v && v.label) ? String(v.label) : "Dispositivo",
          lastSeen: Number(v && v.lastSeen) || 0,
          isCurrent: id === curId
        }))
        .sort((a, b) => b.lastSeen - a.lastSeen);
    },

    updateStatusDot: function (overrideStatus) {
      const dot = document.getElementById("syncStatusDot");
      const label = document.getElementById("syncStatusText");
      const topLabel = document.getElementById("syncTopStatus");
      if (!dot) return;

      let status = overrideStatus;
      if (!status) {
        if (!this.getGistId() || !this.hasToken()) status = "no_key";
        else if (Date.now() < rateLimitedUntil) status = "rate_limited";
        else if (isSyncing) status = "syncing";
        else status = "synced";
      }

      const now = Date.now();
      const recentDevs = this.getConnectedDevices().filter(d => d.lastSeen > 0 && (now - d.lastSeen) < 24 * 60 * 60 * 1000).length;
      const devSuffix = (status === "synced" && recentDevs > 1) ? ` · ${recentDevs} disp.` : "";

      dot.className = "sync-dot";
      if (status === "synced") {
        dot.classList.add("synced");
        dot.title = "Cloud Database: Sincronizzato";
        if (label) label.textContent = "Sincronizzato";
        if (topLabel) topLabel.textContent = `Sync OK${devSuffix}`;
      } else if (status === "syncing" || status === "pending") {
        dot.classList.add("syncing");
        dot.title = "Cloud Database: Sincronizzazione in corso...";
        if (label) label.textContent = "Sincronizzazione...";
        if (topLabel) topLabel.textContent = "Sync...";
      } else if (status === "rate_limited") {
        dot.classList.add("offline");
        dot.title = "Cloud Database: Limite API GitHub raggiunto";
        if (label) label.textContent = "Limite API";
        if (topLabel) topLabel.textContent = "Limite API";
      } else if (status === "offline") {
        dot.classList.add("offline");
        dot.title = "Cloud Database: Offline (salvato localmente)";
        if (label) label.textContent = "Offline (Locale)";
        if (topLabel) topLabel.textContent = "Offline";
      } else {
        dot.classList.add("no-key");
        dot.title = "Cloud Database: Token mancante (solo locale)";
        if (label) label.textContent = "Solo locale (senza token)";
        if (topLabel) topLabel.textContent = "Solo locale";
      }
    },

    // Helper per test automatici
    _resetInternalStateForTests: function () {
      if (debounceTimer) clearTimeout(debounceTimer);
      if (maxWaitTimer) clearTimeout(maxWaitTimer);
      debounceTimer = null;
      maxWaitTimer = null;
      isSyncing = false;
      inFlightPull = null;
      inFlightPush = null;
      lastPushAt = 0;
      lastPullAt = 0;
      lastEtag = null;
      lastPushedFingerprint = null;
      rateLimitedUntil = 0;
    }
  };

  QuizCloudSync.initFromUrl();

  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") QuizCloudSync.flush();
    });
  }
  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", () => QuizCloudSync.flush());
  }

  window.QuizCloudSync = QuizCloudSync;
})();
