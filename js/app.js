/**
 * app.js - Engine Applicativo Multi-Corso per Quiz Interattivo
 *
 * Implementa:
 * - SEC-02/04: sanitizzazione HTML allowlist, validazione import corsi.
 * - BUG-01..12: separazione persistLocal/saveState, normalizzazione difensiva,
 *   protezione sessione attiva su sync/cambio corso, filtro difficoltà,
 *   scorciatoie sicure, timer a timestamp, indice di ricerca + debounce + paginazione.
 * - INF-01..06: tombstone resetAt/closedSessions, backup stato corrotto,
 *   gestione quota, getQStat read-only, import/export stats validato.
 */
(function () {
  "use strict";

  const Sanitize = window.QuizSanitize || {
    escapeHtml: s => String(s || ""),
    sanitizeHtml: s => String(s || ""),
    stripHtmlSafe: s => String(s || "").replace(/<[^>]*>/g, " ")
  };
  const Schema = window.QuizSchema;

  const THEME_KEY = "quiz_global_theme_v2";
  const CUSTOM_COURSES_KEY = "quiz_persisted_custom_courses";
  const DISPLAY_LETTERS = ["a", "b", "c", "d", "e", "f"];
  const BROWSE_PAGE_SIZE = 30;
  const LOCAL_TIMER_PERSIST_MS = 5000;

  window.QUIZ_COURSES = window.QUIZ_COURSES || {};

  let lastCorruptBackupKey = null;
  let lastTriggerElement = null;
  let timerInterval = null;
  let segmentStartedAt = 0;
  let lastLocalTimerPersistAt = 0;
  let lastCompletedSummary = null;
  let browseTopic = "all";
  let browseVisibleLimit = BROWSE_PAGE_SIZE;
  let browseDebounceTimer = null;
  let searchIndex = new Map();

  // === SYSTEM ALERT BANNER (INF-02 / INF-03) ===
  function showSystemAlert(msg, corruptKey) {
    const banner = document.getElementById("systemAlertBanner");
    const msgEl = document.getElementById("systemAlertMsg");
    const exportBtn = document.getElementById("btnExportCorruptBackup");
    if (!banner || !msgEl) return;
    msgEl.textContent = msg;
    lastCorruptBackupKey = corruptKey || null;
    if (exportBtn) exportBtn.classList.toggle("hidden", !lastCorruptBackupKey);
    banner.classList.remove("hidden");
  }

  function backupCorruptRaw(storageKey, rawValue) {
    if (!rawValue) return null;
    const prefix = storageKey + "__corrupt_";
    const backupKey = prefix + Date.now();
    try {
      const existing = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(prefix)) existing.push(k);
      }
      existing.sort();
      while (existing.length >= 3) {
        const oldest = existing.shift();
        localStorage.removeItem(oldest);
      }
      localStorage.setItem(backupKey, rawValue);
      return backupKey;
    } catch (e) {
      return null;
    }
  }

  // === MULTI-COURSE REGISTRY ===
  function loadPersistedCustomCourses() {
    try {
      const saved = localStorage.getItem(CUSTOM_COURSES_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return;
      Object.keys(parsed).forEach(cid => {
        if (Schema && Schema.RESERVED_COURSE_IDS.has(cid)) return;
        if (!cid.startsWith("user_")) return;
        if (Schema) {
          const v = Schema.validateCourse(parsed[cid], { requireUserPrefix: true, forbidReserved: true });
          if (v.ok) window.QUIZ_COURSES[cid] = v.normalized;
        } else {
          window.QUIZ_COURSES[cid] = parsed[cid];
        }
      });
    } catch (e) {
      const raw = localStorage.getItem(CUSTOM_COURSES_KEY);
      const bk = backupCorruptRaw(CUSTOM_COURSES_KEY, raw);
      showSystemAlert("I corsi personalizzati salvati erano corrotti. Una copia di recupero è stata preservata.", bk);
    }
  }
  loadPersistedCustomCourses();

  function savePersistedCustomCourse(courseData) {
    let saved = {};
    try {
      const raw = localStorage.getItem(CUSTOM_COURSES_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (e) {
      saved = {};
    }
    saved[courseData.course_id] = courseData;
    const serialized = JSON.stringify(saved);
    localStorage.setItem(CUSTOM_COURSES_KEY, serialized);
    if (localStorage.getItem(CUSTOM_COURSES_KEY) !== serialized) {
      throw new Error("Verifica scrittura fallita.");
    }
  }

  function getAvailableCourseList() {
    return Object.keys(window.QUIZ_COURSES).map(cid => ({
      id: cid,
      title: window.QUIZ_COURSES[cid].course_title || cid,
      badge: window.QUIZ_COURSES[cid].course_badge || cid.toUpperCase().slice(0, 4),
      count: (window.QUIZ_COURSES[cid].questions || []).length
    }));
  }

  let currentCourseId = localStorage.getItem("quiz_active_course") || "telecomunicazioni";
  if (!window.QUIZ_COURSES[currentCourseId]) {
    const keys = Object.keys(window.QUIZ_COURSES);
    currentCourseId = keys.length > 0 ? keys[0] : "telecomunicazioni";
  }

  let CURRENT_COURSE = window.QUIZ_COURSES[currentCourseId] || {
    course_id: "telecomunicazioni",
    course_title: "Reti di Telecomunicazioni",
    course_badge: "TLC",
    topics: {},
    questions: []
  };

  let TOPICS = CURRENT_COURSE.topics || {};
  let QUESTIONS = CURRENT_COURSE.questions || [];
  let VALID_QIDS = new Set(QUESTIONS.map(q => q.id));
  let STORAGE_KEY = "quiz_state_" + CURRENT_COURSE.course_id;

  function getExplanationList(q) {
    if (!q || !q.explanation) return [];
    return Array.isArray(q.explanation) ? q.explanation : [String(q.explanation)];
  }

  function rebuildSearchIndex() {
    searchIndex = new Map();
    QUESTIONS.forEach(q => {
      const parts = [
        `#${q.id}`,
        String(q.id),
        q.title || "",
        Sanitize.stripHtmlSafe(q.question || ""),
        q.refs || "",
        ...(q.options || []).map(o => Sanitize.stripHtmlSafe(o.text || "")),
        ...getExplanationList(q).map(p => Sanitize.stripHtmlSafe(p)),
        Sanitize.stripHtmlSafe(q.wrongReasons || "")
      ];
      searchIndex.set(q.id, parts.join(" ").toLowerCase());
    });
  }
  rebuildSearchIndex();

  // === SETUP CONFIGURATION (definita prima di switchCourse — BUG-10) ===
  const SCORING_PRESETS = {
    standard: { label: "Standard", correct: 1, wrong: 0, blank: 0, scale: 30, pass: 18 },
    penalty: { label: "Penalità", correct: 1, wrong: -0.25, blank: 0, scale: 30, pass: 18 },
    pajc10: { label: "PAJC /10", correct: 1, wrong: -0.25, blank: 0, scale: 10, pass: 5 },
    normativa: { label: "Normativa TLC", correct: 1, wrong: -0.5, blank: 0, scale: 30, pass: 18 },
    analisi6: { label: "Analisi II /6", correct: 1, wrong: 0, blank: 0, scale: 6, pass: 4 },
    severe: { label: "Severo", correct: 1, wrong: -0.5, blank: 0, scale: 30, pass: 18 }
  };

  const SAFE_IMAGE_PATH_RE = /^data\/img\/[a-z0-9_/-]+\.(png|webp|jpg)$/i;

  function isSafeImagePath(p) {
    return typeof p === "string" && SAFE_IMAGE_PATH_RE.test(p.trim());
  }

  function createSafeImageNode(imgPath, altText) {
    if (!isSafeImagePath(imgPath)) return null;
    const img = document.createElement("img");
    img.className = "question-img";
    img.loading = "lazy";
    img.src = imgPath.trim();
    img.alt = altText || "Figura o traccia esercizio";
    return img;
  }

  function getQuestionType(q) {
    return (q && typeof q.type === "string" && q.type) ? q.type : "mcq";
  }

  function parseNumericInput(raw) {
    if (typeof raw !== "string") return NaN;
    let s = raw.trim().replace(/,/g, ".").replace(/\s+/g, "");
    // Supporta notazione scientifica tipo 1.5*10^-3 o 1.5×10^-3 o 1.5x10^-3
    const sciMatch = s.match(/^([+-]?\d+(?:\.\d+)?)[*x×]10\^?\(?([+-]?\d+)\)?$/i);
    if (sciMatch) {
      const mant = Number(sciMatch[1]);
      const exp = Number(sciMatch[2]);
      if (Number.isFinite(mant) && Number.isFinite(exp)) return mant * Math.pow(10, exp);
    }
    return Number(s);
  }

  function isNumericAnswerCorrect(q, rawInput) {
    if (!q || typeof rawInput !== "string") return false;
    const trimmed = rawInput.trim();
    if (!trimmed) return false;
    if (typeof q.numericAnswer === "number" && Number.isFinite(q.numericAnswer)) {
      const parsed = parseNumericInput(trimmed);
      if (Number.isFinite(parsed)) {
        const tol = (typeof q.tolerance === "number" && Number.isFinite(q.tolerance) && q.tolerance >= 0) ? q.tolerance : 0.02;
        const target = q.numericAnswer;
        if (Math.abs(target) < 0.05) return Math.abs(parsed - target) <= Math.max(0.01, Math.abs(target) * tol);
        return Math.abs(parsed - target) <= Math.abs(target) * tol + 1e-9;
      }
    }
    if (typeof q.answerText === "string" && q.answerText.trim()) {
      const norm = s => s.toLowerCase().replace(/\s+/g, "").replace(",", ".");
      return norm(trimmed) === norm(q.answerText);
    }
    return false;
  }

  function isItemAnswered(it, q) {
    if (!it) return false;
    const qt = getQuestionType(q);
    if (qt === "open") return it.selfGrade === "correct" || it.selfGrade === "wrong";
    if (qt === "numeric") return typeof it.userAnswerText === "string" && it.userAnswerText.trim().length > 0;
    return it.selectedOrigKey !== null;
  }

  function isItemCorrect(it, q) {
    if (!it || !q) return false;
    const qt = getQuestionType(q);
    if (qt === "open") return it.selfGrade === "correct";
    if (qt === "numeric") return isNumericAnswerCorrect(q, it.userAnswerText || "");
    return it.selectedOrigKey !== null && it.selectedOrigKey === q.correctKey;
  }

  window.QuizFormatHelpers = {
    getQuestionType: getQuestionType,
    isNumericAnswerCorrect: isNumericAnswerCorrect,
    isItemAnswered: isItemAnswered,
    isItemCorrect: isItemCorrect
  };

  function getEffectiveScoringConfig(scoringKey, customCfg) {
    if (scoringKey === "custom" && customCfg) {
      return {
        label: "Personalizzato",
        correct: Number.isFinite(Number(customCfg.correct)) ? Number(customCfg.correct) : 1,
        wrong: Number.isFinite(Number(customCfg.wrong)) ? Number(customCfg.wrong) : 0,
        blank: Number.isFinite(Number(customCfg.blank)) ? Number(customCfg.blank) : 0,
        scale: Math.max(1, Number(customCfg.scale) || 30),
        pass: Math.max(0, Number(customCfg.pass) || 18)
      };
    }
    return SCORING_PRESETS[scoringKey] || SCORING_PRESETS.standard;
  }

  function computeSessionScore(correctCount, wrongCount, blankCount, total, scoringKey, customCfg) {
    const cfg = getEffectiveScoringConfig(scoringKey, customCfg);
    const maxRaw = total * Math.max(0.0001, cfg.correct);
    const rawUnclamped = correctCount * cfg.correct + wrongCount * cfg.wrong + blankCount * cfg.blank;
    const rawScore = Math.max(0, Math.round(rawUnclamped * 100) / 100);
    const ratio = maxRaw > 0 ? Math.min(1, rawScore / maxRaw) : 0;
    const pct = ratio * 100;
    const scaledGrade = Math.round(ratio * cfg.scale * 10) / 10;
    const grade30 = Math.round(ratio * 30 * 10) / 10;
    return {
      cfg: cfg,
      maxRaw: Math.round(maxRaw * 100) / 100,
      rawScore: rawScore,
      pct: pct,
      scaledGrade: scaledGrade,
      grade30: grade30,
      passed: scaledGrade >= cfg.pass
    };
  }

  const CATEGORY_LABELS = {
    teoria: "📘 Teoria",
    esercizi: "🧮 Esercizi",
    gns3: "🖥️ GNS3"
  };

  const TYPE_LABELS = {
    mcq: "📝 Crocette",
    true_false: "✓✕ Vero/Falso",
    numeric: "🔢 Numerici",
    open: "✍️ Aperti"
  };

  const setupCfg = {
    origin: "all",
    status: "all",
    categories: [],
    types: [],
    difficulties: ["facile", "medio", "difficile"],
    selectedTopics: Object.keys(TOPICS),
    limit: Math.min(Math.max(1, QUESTIONS.length), 20),
    feedbackMode: "study",
    shuffleQ: true,
    shuffleOpts: true,
    timerMinutes: 0,
    scoring: "standard",
    scoringConfig: { correct: 1, wrong: -0.25, blank: 0, scale: 30, pass: 18 }
  };

  // === STATE LOAD / SAVE (BUG-01, BUG-02, INF-01, INF-02, INF-03, INF-04) ===
  function emptyState() {
    return { questionStats: {}, history: [], activeSession: null, resetAt: 0, closedSessions: [] };
  }

  function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    try {
      const parsed = JSON.parse(raw);
      return Schema ? Schema.normalizeCourseState(parsed, VALID_QIDS) : Object.assign(emptyState(), parsed);
    } catch (e) {
      const bk = backupCorruptRaw(STORAGE_KEY, raw);
      showSystemAlert("Lo stato salvato del corso risultava corrotto ed è stato salvato in backup. Puoi esportarlo qui.", bk);
      return emptyState();
    }
  }

  let appState = loadState();

  function persistLocal() {
    try {
      const serialized = JSON.stringify(appState);
      localStorage.setItem(STORAGE_KEY, serialized);
      return true;
    } catch (e) {
      showSystemAlert("Spazio di archiviazione del browser esaurito: esporta un backup JSON delle tue statistiche.", null);
      return false;
    }
  }

  function saveState(opts) {
    const options = typeof opts === "boolean" ? { immediate: opts, sync: true } : (opts || { sync: true });
    const shouldSync = options.sync !== false;
    const immediate = Boolean(options.immediate);
    const ok = persistLocal();
    if (!ok) return false;
    if (shouldSync) {
      try {
        localStorage.setItem("quiz_local_last_edit_ts", String(Date.now()));
      } catch (e) {}
      if (window.QuizCloudSync) {
        window.QuizCloudSync.schedulePush(immediate);
      }
    }
    return true;
  }

  // INF-04: lettura pura senza mutare appState.questionStats
  const DEFAULT_QSTAT = Object.freeze({
    attempts: 0,
    correct: 0,
    lastWrong: false,
    streak: 0,
    bookmarked: false,
    updatedAt: 0
  });

  function getQStat(qid) {
    return appState.questionStats[String(qid)] || DEFAULT_QSTAT;
  }

  function getMutableQStat(qid) {
    const k = String(qid);
    if (!appState.questionStats[k]) {
      appState.questionStats[k] = {
        attempts: 0,
        correct: 0,
        lastWrong: false,
        streak: 0,
        bookmarked: false,
        updatedAt: Date.now()
      };
    }
    return appState.questionStats[k];
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderExplanationText(html, optionOrder) {
    if (!html) return "";
    const safe = Sanitize.sanitizeHtml(html);
    const map = {};
    optionOrder.forEach((origKey, idx) => {
      map[origKey] = DISPLAY_LETTERS[idx] || origKey;
    });
    return safe.replace(/\{\{opt:([a-f])\}\}/g, (_, k) => map[k] || k);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getQuestionById(id) {
    return QUESTIONS.find(q => q.id === id) || null;
  }

  // === THEME (BUG-11: default coerente con <html class="dark">) ===
  function applyTheme(dark) {
    document.documentElement.classList.toggle("dark", dark);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = dark ? "☀️ Chiaro" : "🌙 Scuro";
  }
  let isDark = localStorage.getItem(THEME_KEY) !== "light";
  applyTheme(isDark);
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      isDark = !isDark;
      try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch (e) {}
      applyTheme(isDark);
    });
  }

  // === COURSE SELECT & SWITCH (BUG-04) ===
  function populateCourseSelect() {
    const sel = document.getElementById("courseSelect");
    if (!sel) return;
    sel.innerHTML = "";
    getAvailableCourseList().forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.title} (${c.count} dom.)`;
      if (c.id === currentCourseId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function switchCourse(newId) {
    if (!window.QUIZ_COURSES[newId] || newId === currentCourseId) return;

    const quizView = document.getElementById("view-quiz");
    const inQuiz = quizView && !quizView.classList.contains("hidden");
    if (inQuiz && appState.activeSession) {
      const ok = confirm("Hai un quiz in corso. Vuoi metterlo in pausa e cambiare corso?");
      if (!ok) {
        const sel = document.getElementById("courseSelect");
        if (sel) sel.value = currentCourseId;
        return;
      }
      flushElapsedToSession();
      stopTimerLoop();
      persistLocal();
    } else {
      stopTimerLoop();
    }

    currentCourseId = newId;
    try { localStorage.setItem("quiz_active_course", currentCourseId); } catch (e) {}
    CURRENT_COURSE = window.QUIZ_COURSES[currentCourseId];
    TOPICS = CURRENT_COURSE.topics || {};
    QUESTIONS = CURRENT_COURSE.questions || [];
    VALID_QIDS = new Set(QUESTIONS.map(q => q.id));
    STORAGE_KEY = "quiz_state_" + CURRENT_COURSE.course_id;
    rebuildSearchIndex();

    appState = loadState();
    setupCfg.origin = "all";
    setupCfg.status = "all";
    setupCfg.difficulties = ["facile", "medio", "difficile"];
    setupCfg.selectedTopics = Object.keys(TOPICS);
    setupCfg.limit = Math.min(Math.max(1, QUESTIONS.length), 20);
    document.querySelectorAll("#originModePills .pill").forEach(p => p.classList.toggle("active", p.dataset.origin === "all"));
    document.querySelectorAll("#statusModePills .pill").forEach(p => p.classList.toggle("active", p.dataset.status === "all"));
    document.querySelectorAll("#difficultyModePills .pill").forEach(p => p.classList.add("active"));
    document.querySelectorAll("#limitModePills .pill").forEach(p => p.classList.toggle("active", parseInt(p.dataset.limit, 10) === setupCfg.limit));
    const limInp = document.getElementById("customNInput");
    if (limInp) limInp.value = String(setupCfg.limit);

    updateCourseHeaderAndBrand();
    initCategoryAndTypeFilters();
    initTopicCheckboxes();
    initBrowseTopicPills();
    switchTab("setup");
    renderBrowse();
    renderStats();
  }

  function updateCourseHeaderAndBrand() {
    const titleEl = document.getElementById("brandTitle");
    if (titleEl) titleEl.textContent = CURRENT_COURSE.course_title || "Quiz";
    const badgeEl = document.getElementById("brandBadge");
    if (badgeEl) badgeEl.textContent = `${QUESTIONS.length} Domande`;
    document.title = `${CURRENT_COURSE.course_title || "Quiz"} — (${QUESTIONS.length} Domande)`;

    const sub = document.getElementById("setupSubtitle");
    if (sub) sub.textContent = `Allenati sulle ${QUESTIONS.length} domande di ${CURRENT_COURSE.course_title || "questo corso"} con spiegazioni verificate.`;

    const offCount = QUESTIONS.filter(q => !q.custom).length;
    const custCount = QUESTIONS.length - offCount;
    const origAll = document.querySelector("#originModePills .pill[data-origin='all']");
    const origOff = document.querySelector("#originModePills .pill[data-origin='official']");
    const origCust = document.querySelector("#originModePills .pill[data-origin='custom']");
    if (origAll) origAll.textContent = `Entrambe (${QUESTIONS.length})`;
    if (origOff) origOff.textContent = `🎓 Solo Ufficiali (${offCount})`;
    if (origCust) origCust.textContent = `✨ Solo Aggiunte (${custCount})`;

    const customInput = document.getElementById("customNInput");
    if (customInput) customInput.max = String(Math.max(1, QUESTIONS.length));

    const browseH1 = document.querySelector("#view-browse h1");
    if (browseH1) browseH1.textContent = `Archivio Domande (${QUESTIONS.length})`;
  }

  // === NAVIGATION ===
  function switchTab(tabName) {
    ["setup", "quiz", "summary", "browse", "stats"].forEach(v => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.classList.toggle("hidden", v !== tabName);
    });
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    if (tabName === "setup") refreshSetupView();
    if (tabName === "browse") { browseVisibleLimit = BROWSE_PAGE_SIZE; renderBrowse(); }
    if (tabName === "stats") renderStats();
  }

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // === SETUP & FILTRI COMPONIBILI (ORTOGONALI) ===
  function getActiveAnsweredSet() {
    const set = new Set();
    const s = appState && appState.activeSession;
    if (s && Array.isArray(s.items)) {
      s.items.forEach(it => {
        if (!it) return;
        const q = getQuestionById(it.qid);
        if (isItemAnswered(it, q)) set.add(it.qid);
      });
    }
    return set;
  }

  function getCourseCategories() {
    const order = ["teoria", "esercizi", "gns3"];
    const present = new Set();
    QUESTIONS.forEach(q => {
      if (q && typeof q.category === "string" && CATEGORY_LABELS[q.category]) {
        present.add(q.category);
      }
    });
    return order.filter(c => present.has(c));
  }

  function getCourseTypes() {
    const order = ["mcq", "true_false", "numeric", "open"];
    const present = new Set();
    QUESTIONS.forEach(q => present.add(getQuestionType(q)));
    return order.filter(t => present.has(t));
  }

  function initCategoryAndTypeFilters() {
    const cats = getCourseCategories();
    const types = getCourseTypes();
    setupCfg.categories = cats.slice();
    setupCfg.types = types.slice();

    const catBlock = document.getElementById("categoryFilterBlock");
    const catWrap = document.getElementById("categoryModePills");
    const brCat = document.getElementById("browseCategoryFilter");
    if (catBlock && catWrap) {
      catWrap.innerHTML = "";
      if (cats.length >= 2) {
        catBlock.classList.remove("hidden");
        cats.forEach(c => {
          const btn = document.createElement("button");
          btn.className = "pill active";
          btn.dataset.category = c;
          const cnt = QUESTIONS.filter(q => q.category === c).length;
          btn.textContent = `${CATEGORY_LABELS[c]} (${cnt})`;
          btn.addEventListener("click", () => {
            const idx = setupCfg.categories.indexOf(c);
            if (idx >= 0) {
              setupCfg.categories.splice(idx, 1);
              btn.classList.remove("active");
            } else {
              setupCfg.categories.push(c);
              btn.classList.add("active");
            }
            updateMatchingCount();
          });
          catWrap.appendChild(btn);
        });
      } else {
        catBlock.classList.add("hidden");
      }
    }
    if (brCat) {
      brCat.value = "all";
      brCat.classList.toggle("hidden", cats.length < 2);
    }

    const typeBlock = document.getElementById("typeFilterBlock");
    const typeWrap = document.getElementById("typeModePills");
    const brType = document.getElementById("browseTypeFilter");
    if (typeBlock && typeWrap) {
      typeWrap.innerHTML = "";
      if (types.length >= 2) {
        typeBlock.classList.remove("hidden");
        types.forEach(tp => {
          const btn = document.createElement("button");
          btn.className = "pill active";
          btn.dataset.qtype = tp;
          const cnt = QUESTIONS.filter(q => getQuestionType(q) === tp).length;
          btn.textContent = `${TYPE_LABELS[tp]} (${cnt})`;
          btn.addEventListener("click", () => {
            const idx = setupCfg.types.indexOf(tp);
            if (idx >= 0) {
              setupCfg.types.splice(idx, 1);
              btn.classList.remove("active");
            } else {
              setupCfg.types.push(tp);
              btn.classList.add("active");
            }
            updateMatchingCount();
          });
          typeWrap.appendChild(btn);
        });
      } else {
        typeBlock.classList.add("hidden");
      }
    }
    if (brType) {
      brType.value = "all";
      brType.classList.toggle("hidden", types.length < 2);
    }
  }

  function matchesOriginAndDifficulty(q) {
    if (setupCfg.origin === "official" && q.custom) return false;
    if (setupCfg.origin === "custom" && !q.custom) return false;
    const cats = getCourseCategories();
    if (cats.length >= 2) {
      if (!q.category || !setupCfg.categories.includes(q.category)) return false;
    }
    const types = getCourseTypes();
    if (types.length >= 2) {
      if (!setupCfg.types.includes(getQuestionType(q))) return false;
    }
    const diff = q.difficulty || "medio";
    if (!Array.isArray(setupCfg.difficulties) || !setupCfg.difficulties.includes(diff)) return false;
    return true;
  }

  function matchesStatus(q, statusVal, activeAnswered) {
    if (statusVal === "all") return true;
    const st = getQStat(q.id);
    if (statusVal === "wrong") return Boolean(st.lastWrong);
    if (statusVal === "unseen") return st.attempts === 0 && !(activeAnswered && activeAnswered.has(q.id));
    if (statusVal === "bookmarked") return Boolean(st.bookmarked);
    return true;
  }

  function getCandidateQuestions() {
    const activeAnswered = getActiveAnsweredSet();
    return QUESTIONS.filter(q => {
      if (!matchesOriginAndDifficulty(q)) return false;
      if (!setupCfg.selectedTopics.includes(q.topic)) return false;
      if (!matchesStatus(q, setupCfg.status, activeAnswered)) return false;
      return true;
    });
  }

  function updateMatchingCount() {
    const activeAnswered = getActiveAnsweredSet();
    const candidates = getCandidateQuestions();
    const totalMatch = candidates.length;
    const count = (setupCfg.limit > 0) ? Math.min(setupCfg.limit, totalMatch) : totalMatch;

    const badge = document.getElementById("matchingCountBadge");
    if (badge) {
      if (setupCfg.limit > 0 && count < totalMatch) {
        badge.textContent = `${count} di ${totalMatch} corrispondenti`;
      } else {
        badge.textContent = `${count} domand${count === 1 ? "a" : "e"} selezionat${count === 1 ? "a" : "e"}`;
      }
    }
    const allLimPill = document.querySelector("#limitModePills .pill[data-limit='0']");
    if (allLimPill) allLimPill.textContent = `Tutte (${totalMatch})`;

    const startBtn = document.getElementById("btnStartQuiz");
    if (startBtn) startBtn.disabled = count === 0;

    // Aggiorna conteggi live Stato (filtrati per Origine + Difficoltà + Argomenti)
    const baseForStatus = QUESTIONS.filter(q => matchesOriginAndDifficulty(q) && setupCfg.selectedTopics.includes(q.topic));
    const elW = document.getElementById("smartWrongCount");
    const elU = document.getElementById("smartUnseenCount");
    const elB = document.getElementById("smartBookmarkCount");
    if (elW) elW.textContent = `(${baseForStatus.filter(q => matchesStatus(q, "wrong", activeAnswered)).length})`;
    if (elU) elU.textContent = `(${baseForStatus.filter(q => matchesStatus(q, "unseen", activeAnswered)).length})`;
    if (elB) elB.textContent = `(${baseForStatus.filter(q => matchesStatus(q, "bookmarked", activeAnswered)).length})`;

    // Aggiorna conteggi live per Argomento (filtrati per Origine + Stato + Difficoltà)
    document.querySelectorAll("#topicCheckboxes .topic-count-span").forEach(sp => {
      const tKey = sp.dataset.topic;
      const n = QUESTIONS.filter(q => q.topic === tKey && matchesOriginAndDifficulty(q) && matchesStatus(q, setupCfg.status, activeAnswered)).length;
      sp.textContent = ` (${n})`;
    });
  }

  function initTopicCheckboxes() {
    const wrap = document.getElementById("topicCheckboxes");
    if (!wrap) return;
    wrap.innerHTML = "";
    Object.entries(TOPICS).forEach(([key, label]) => {
      const total = QUESTIONS.filter(q => q.topic === key).length;
      const row = document.createElement("label");
      row.className = "check-row";
      const inp = document.createElement("input");
      inp.type = "checkbox";
      inp.value = key;
      inp.checked = true;
      const span = document.createElement("span");
      const strong = document.createElement("strong");
      strong.textContent = label;
      const countSpan = document.createElement("span");
      countSpan.className = "soft topic-count-span";
      countSpan.dataset.topic = key;
      countSpan.textContent = ` (${total})`;
      span.appendChild(strong);
      span.appendChild(countSpan);
      row.appendChild(inp);
      row.appendChild(span);
      inp.addEventListener("change", () => {
        setupCfg.selectedTopics = Array.from(wrap.querySelectorAll("input:checked")).map(i => i.value);
        updateMatchingCount();
      });
      wrap.appendChild(row);
    });
  }

  function refreshSetupView() {
    const banner = document.getElementById("resumeBanner");
    const quizTabBtn = document.getElementById("tabQuizBtn");
    const s = appState.activeSession;
    if (s && Array.isArray(s.items) && s.items.length > 0) {
      const answered = s.items.filter(it => isItemAnswered(it, getQuestionById(it.qid))).length;
      if (banner) banner.classList.remove("hidden");
      if (quizTabBtn) quizTabBtn.classList.remove("hidden");
      const info = document.getElementById("resumeBannerInfo");
      if (info) {
        info.textContent = `Modalità ${s.feedbackMode === "study" ? "Studio" : "Esame"} · ${answered}/${s.items.length} risposte date`;
      }
    } else {
      if (banner) banner.classList.add("hidden");
      if (quizTabBtn) quizTabBtn.classList.add("hidden");
    }
    updateMatchingCount();
  }

  // === TIMER A TIMESTAMP (BUG-01 + BUG-07) ===
  function getSessionElapsedSec(s) {
    if (!s) return 0;
    const baseMs = typeof s.accumulatedMs === "number" ? s.accumulatedMs : ((s.elapsedSec || 0) * 1000);
    const liveMs = segmentStartedAt > 0 ? Math.max(0, Date.now() - segmentStartedAt) : 0;
    return Math.floor((baseMs + liveMs) / 1000);
  }

  function flushElapsedToSession() {
    const s = appState.activeSession;
    if (!s || segmentStartedAt <= 0) return;
    const now = Date.now();
    const baseMs = typeof s.accumulatedMs === "number" ? s.accumulatedMs : ((s.elapsedSec || 0) * 1000);
    s.accumulatedMs = baseMs + Math.max(0, now - segmentStartedAt);
    s.elapsedSec = Math.floor(s.accumulatedMs / 1000);
    s.lastTickAt = now;
    segmentStartedAt = now;
  }

  function stopTimerLoop() {
    flushElapsedToSession();
    segmentStartedAt = 0;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimerLoop() {
    stopTimerLoop();
    if (!appState.activeSession) return;
    segmentStartedAt = Date.now();
    lastLocalTimerPersistAt = Date.now();
    updateTimerUI();
    timerInterval = setInterval(() => {
      const s = appState.activeSession;
      if (!s) return stopTimerLoop();
      const elapsed = getSessionElapsedSec(s);
      s.elapsedSec = elapsed;
      if (s.timerTotalSec > 0 && elapsed >= s.timerTotalSec) {
        stopTimerLoop();
        finishActiveSession(true);
        return;
      }
      const now = Date.now();
      if (now - lastLocalTimerPersistAt >= LOCAL_TIMER_PERSIST_MS) {
        flushElapsedToSession();
        // BUG-01: solo persistLocal(), MAI schedulePush() dal tick!
        persistLocal();
        lastLocalTimerPersistAt = now;
      }
      updateTimerUI();
    }, 1000);
  }

  function updateTimerUI() {
    const s = appState.activeSession;
    const badge = document.getElementById("quizTimerBadge");
    if (!badge) return;
    if (!s || !s.timerTotalSec) {
      badge.classList.add("hidden");
      return;
    }
    badge.classList.remove("hidden", "badge-warning", "badge-danger");
    const elapsed = getSessionElapsedSec(s);
    const remaining = Math.max(0, s.timerTotalSec - elapsed);
    badge.textContent = `⏱ ${formatTime(remaining)}`;
    if (remaining <= 60) badge.classList.add("badge-danger");
    else if (remaining <= 300) badge.classList.add("badge-warning");
  }

  function getQuestionStatusBucket(q) {
    const st = getQStat(q.id);
    if (st.lastWrong) return "wrong";
    if (st.bookmarked) return "bookmarked";
    if (st.attempts === 0) return "unseen";
    return "seen";
  }

  // === SESSION LAUNCH & RENDER ===
  function launchSessionWithQuestions(qList, overrides) {
    const ov = overrides || {};
    const mode = ov.feedbackMode || setupCfg.feedbackMode;
    const shuffleQ = ov.shuffleQ !== undefined ? ov.shuffleQ : setupCfg.shuffleQ;
    const shuffleOpts = ov.shuffleOpts !== undefined ? ov.shuffleOpts : setupCfg.shuffleOpts;
    const timerMin = ov.timerMinutes !== undefined ? ov.timerMinutes : setupCfg.timerMinutes;
    const scoring = ov.scoring || setupCfg.scoring;
    const scoringConfig = scoring === "custom" ? Object.assign({}, ov.scoringConfig || setupCfg.scoringConfig) : null;

    const ordered = shuffleQ
      ? ((window.QuizShuffle && typeof window.QuizShuffle.smartSelectAndShuffle === "function")
          ? window.QuizShuffle.smartSelectAndShuffle(qList, { limit: 0, getStatusBucket: getQuestionStatusBucket })
          : shuffleArray(qList))
      : qList.slice();
    const items = ordered.map(q => {
      const qt = getQuestionType(q);
      if (qt === "true_false") {
        return {
          qid: q.id,
          optionOrder: ["v", "f"],
          selectedOrigKey: null,
          flagged: false,
          locked: false
        };
      }
      if (qt === "open" || qt === "numeric") {
        return {
          qid: q.id,
          optionOrder: [],
          selectedOrigKey: null,
          userAnswerText: "",
          selfGrade: null,
          revealed: false,
          flagged: false,
          locked: false
        };
      }
      const keys = (q.options || []).map(o => o.origKey);
      const shouldShuffleOpts = shuffleOpts && !q.keepOptionOrder;
      return {
        qid: q.id,
        optionOrder: shouldShuffleOpts ? shuffleArray(keys) : keys.slice(),
        selectedOrigKey: null,
        flagged: false,
        locked: false
      };
    });

    const now = Date.now();
    appState.activeSession = {
      id: `sess_${now}_${Math.floor(Math.random() * 10000)}`,
      startedAt: now,
      elapsedSec: 0,
      accumulatedMs: 0,
      lastTickAt: now,
      feedbackMode: mode,
      scoring: scoring,
      scoringConfig: scoringConfig,
      timerTotalSec: timerMin * 60,
      currentIndex: 0,
      items: items
    };
    persistLocal();
    const tabBtn = document.getElementById("tabQuizBtn");
    if (tabBtn) tabBtn.classList.remove("hidden");
    startTimerLoop();
    switchTab("quiz");
    renderQuizQuestion();
  }

  function buildExplanationHTML(q, optionOrder, statusClass, headerLabel) {
    const qt = getQuestionType(q);
    let answerLineHtml = "";
    if (qt === "true_false") {
      const tfLabel = q.correctKey === "v" ? "VERO" : "FALSO";
      answerLineHtml = `<p><strong>Risposta corretta:</strong> ${tfLabel}</p>`;
    } else if (qt === "numeric") {
      const valStr = q.answerText || (q.numericAnswer !== undefined ? `${q.numericAnswer}${q.unit ? " " + q.unit : ""}` : "");
      answerLineHtml = valStr ? `<p><strong>Risultato atteso:</strong> <code>${Sanitize.escapeHtml(valStr)}</code></p>` : "";
    } else if (qt === "open") {
      answerLineHtml = "";
    } else {
      const correctIdx = optionOrder.indexOf(q.correctKey);
      const correctLetter = DISPLAY_LETTERS[correctIdx] || q.correctKey;
      const corrOpt = (q.options || []).find(o => o.origKey === q.correctKey);
      const correctText = corrOpt ? Sanitize.sanitizeHtml(corrOpt.text) : "";
      answerLineHtml = `<p><strong>Risposta corretta (${Sanitize.escapeHtml(String(correctLetter).toUpperCase())}):</strong> ${correctText}</p>`;
    }

    const paragraphs = getExplanationList(q).map(p => `<p>${renderExplanationText(p, optionOrder || [])}</p>`).join("");
    const wrongHtml = q.wrongReasons
      ? `<p><strong>Perché le altre sono errate:</strong> ${renderExplanationText(q.wrongReasons, optionOrder || [])}</p>`
      : "";
    const noteHtml = q.sourceNote
      ? `<div class="note-callout"><strong>Nota:</strong> ${Sanitize.sanitizeHtml(q.sourceNote)}</div>`
      : "";

    return `
      <div class="explanation-box ${Sanitize.escapeHtml(statusClass)}">
        <div class="explanation-title">
          <span>${Sanitize.escapeHtml(headerLabel)}</span>
          <span class="soft" style="font-weight:600;">Rif. ${Sanitize.escapeHtml(q.refs || "")}</span>
        </div>
        ${answerLineHtml}
        <div style="margin-top:0.55rem;"><strong>${qt === "open" ? "Scaletta / Soluzione:" : "Spiegazione da zero:"}</strong>${paragraphs}</div>
        ${wrongHtml}
        ${noteHtml}
      </div>
    `;
  }

  function renderQuizQuestion() {
    const s = appState.activeSession;
    if (!s || !Array.isArray(s.items) || s.items.length === 0) return;
    if (s.currentIndex < 0 || s.currentIndex >= s.items.length) s.currentIndex = 0;

    const item = s.items[s.currentIndex];
    const q = getQuestionById(item.qid);
    if (!q) return;

    const qt = getQuestionType(q);
    const qStat = getQStat(q.id);
    const isStudy = s.feedbackMode === "study";

    document.getElementById("quizProgressText").textContent = `Domanda ${s.currentIndex + 1} di ${s.items.length}`;
    const answeredCount = s.items.filter(it => isItemAnswered(it, getQuestionById(it.qid))).length;
    document.getElementById("quizProgressBar").style.width = `${Math.round(((s.currentIndex + 1) / s.items.length) * 100)}%`;
    document.getElementById("quizModeBadge").textContent = isStudy ? "Studio" : "Esame";
    const catBadge = document.getElementById("quizCategoryBadge");
    if (catBadge) {
      if (q.category && CATEGORY_LABELS[q.category]) {
        catBadge.textContent = CATEGORY_LABELS[q.category];
        catBadge.className = "badge badge-primary";
      } else {
        catBadge.className = "badge hidden";
      }
    }
    const typeBadge = document.getElementById("quizTypeBadge");
    if (typeBadge) {
      if (qt === "true_false") {
        typeBadge.textContent = "Vero / Falso";
        typeBadge.className = "badge badge-primary";
      } else if (qt === "numeric") {
        typeBadge.textContent = "Numerica";
        typeBadge.className = "badge badge-warning";
      } else if (qt === "open") {
        typeBadge.textContent = "Aperta / Esercizio";
        typeBadge.className = "badge badge-warning";
      } else {
        typeBadge.className = "badge hidden";
      }
    }
    document.getElementById("quizTopicBadge").textContent = TOPICS[q.topic] || q.topic;
    document.getElementById("quizOrigIdBadge").textContent = `Domanda #${q.id}`;
    const originBadge = document.getElementById("quizOriginBadge");
    if (originBadge) {
      originBadge.textContent = q.custom ? "✨ Aggiunta" : "🎓 Ufficiale";
      originBadge.className = `badge ${q.custom ? "badge-warning" : "badge-success"}`;
    }

    const bmBtn = document.getElementById("btnBookmarkQ");
    bmBtn.textContent = qStat.bookmarked ? "★ Segnalibro" : "☆ Segnalibro";
    bmBtn.classList.toggle("btn-primary", qStat.bookmarked);

    const flagBtn = document.getElementById("btnFlagQ");
    flagBtn.textContent = item.flagged ? "⚑ Segnata" : "⚑ Revisione";
    flagBtn.classList.toggle("btn-primary", item.flagged);

    document.getElementById("quizQuestionTitle").textContent = `${q.id}. ${q.title}`;
    document.getElementById("quizQuestionText").innerHTML = Sanitize.sanitizeHtml(q.question);

    const imgWrap = document.getElementById("quizImageWrap");
    if (imgWrap) {
      imgWrap.innerHTML = "";
      const imgNode = createSafeImageNode(q.image, `Traccia o figura domanda #${q.id}`);
      if (imgNode) {
        imgWrap.appendChild(imgNode);
        imgWrap.classList.remove("hidden");
      } else {
        imgWrap.classList.add("hidden");
      }
    }

    const optsWrap = document.getElementById("quizOptions");
    optsWrap.innerHTML = "";
    const expArea = document.getElementById("quizExplanationArea");

    if (qt === "true_false") {
      const tfChoices = [
        { origKey: "v", label: "✓ VERO", shortcut: "V / 1" },
        { origKey: "f", label: "✕ FALSO", shortcut: "F / 2" }
      ];
      tfChoices.forEach(ch => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.dataset.origKey = ch.origKey;
        const isSelected = item.selectedOrigKey === ch.origKey;
        const isCorrect = ch.origKey === q.correctKey;
        if (isStudy && item.locked) {
          btn.disabled = true;
          if (isCorrect) btn.classList.add("correct");
          else if (isSelected && !isCorrect) btn.classList.add("wrong");
        } else if (isSelected) {
          btn.classList.add("selected");
        }
        btn.innerHTML = `
          <span class="option-key">${ch.origKey.toUpperCase()}</span>
          <span style="flex:1; font-weight:600;">${ch.label}</span>
          <span class="option-shortcut">${ch.shortcut}</span>
        `;
        btn.addEventListener("click", () => selectOption(ch.origKey));
        optsWrap.appendChild(btn);
      });
    } else if (qt === "numeric") {
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex; flex-direction:column; gap:0.65rem;";
      const row = document.createElement("div");
      row.style.cssText = "display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;";
      const inp = document.createElement("input");
      inp.type = "text";
      inp.id = "quizNumericInput";
      inp.className = "input-sm";
      inp.style.cssText = "flex:1; min-width:180px; padding:0.65rem 0.85rem; font-size:1rem;";
      inp.placeholder = "Inserisci il risultato numerico (es. 12.5 o 12,5)...";
      inp.value = item.userAnswerText || "";
      inp.disabled = isStudy && item.locked;
      row.appendChild(inp);
      if (q.unit) {
        const unitSpan = document.createElement("span");
        unitSpan.className = "badge";
        unitSpan.textContent = q.unit;
        row.appendChild(unitSpan);
      }
      const btnSubmit = document.createElement("button");
      btnSubmit.className = "btn btn-primary";
      btnSubmit.id = "btnSubmitNumeric";
      btnSubmit.textContent = isStudy ? "Verifica risposta" : "Salva risposta";
      btnSubmit.disabled = isStudy && item.locked;
      const submitNumeric = () => {
        const val = inp.value.trim();
        if (!val) return;
        item.userAnswerText = val;
        if (isStudy) {
          item.locked = true;
          recordQuestionStat(q.id, isNumericAnswerCorrect(q, val));
        }
        flushElapsedToSession();
        saveState({ sync: true });
        renderQuizQuestion();
      };
      btnSubmit.addEventListener("click", submitNumeric);
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitNumeric();
        }
      });
      if (!isStudy) {
        inp.addEventListener("input", () => {
          item.userAnswerText = inp.value;
          persistLocal();
        });
      }
      row.appendChild(btnSubmit);
      wrap.appendChild(row);
      optsWrap.appendChild(wrap);
    } else if (qt === "open") {
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex; flex-direction:column; gap:0.65rem;";
      const ta = document.createElement("textarea");
      ta.id = "quizOpenTextarea";
      ta.className = "input-sm";
      ta.rows = 5;
      ta.style.cssText = "width:100%; padding:0.75rem; font-family:inherit; resize:vertical; line-height:1.45;";
      ta.placeholder = "Scrivi qui svolgimento, passaggi o appunti prima di confrontare con la scaletta...";
      ta.value = item.userAnswerText || "";
      ta.addEventListener("input", () => {
        item.userAnswerText = ta.value;
        persistLocal();
      });
      wrap.appendChild(ta);

      const actionRow = document.createElement("div");
      actionRow.style.cssText = "display:flex; gap:0.55rem; flex-wrap:wrap; align-items:center;";
      if (!item.revealed && !item.locked) {
        const btnRev = document.createElement("button");
        btnRev.className = "btn btn-primary";
        btnRev.id = "btnRevealOpenSolution";
        btnRev.textContent = "Mostra Soluzione / Scaletta";
        btnRev.addEventListener("click", () => {
          item.revealed = true;
          persistLocal();
          renderQuizQuestion();
        });
        actionRow.appendChild(btnRev);
      } else {
        const btnOk = document.createElement("button");
        btnOk.className = `btn ${item.selfGrade === "correct" ? "btn-primary" : ""}`;
        btnOk.id = "btnSelfGradeCorrect";
        btnOk.textContent = "✓ Svolto correttamente";
        btnOk.disabled = isStudy && item.locked;
        btnOk.addEventListener("click", () => {
          item.selfGrade = "correct";
          if (isStudy) {
            item.locked = true;
            recordQuestionStat(q.id, true);
          }
          flushElapsedToSession();
          saveState({ sync: true });
          renderQuizQuestion();
        });

        const btnKo = document.createElement("button");
        btnKo.className = `btn ${item.selfGrade === "wrong" ? "btn-danger" : ""}`;
        btnKo.id = "btnSelfGradeWrong";
        btnKo.textContent = "✕ Da rivedere";
        btnKo.disabled = isStudy && item.locked;
        btnKo.addEventListener("click", () => {
          item.selfGrade = "wrong";
          if (isStudy) {
            item.locked = true;
            recordQuestionStat(q.id, false);
          }
          flushElapsedToSession();
          saveState({ sync: true });
          renderQuizQuestion();
        });
        actionRow.appendChild(btnOk);
        actionRow.appendChild(btnKo);
      }
      wrap.appendChild(actionRow);
      optsWrap.appendChild(wrap);
    } else {
      item.optionOrder.forEach((origKey, idx) => {
        const optObj = (q.options || []).find(o => o.origKey === origKey);
        if (!optObj) return;
        const btn = document.createElement("button");
        btn.className = "option-btn";
        const dispLetter = DISPLAY_LETTERS[idx] || origKey;
        const isSelected = item.selectedOrigKey === origKey;
        const isCorrect = origKey === q.correctKey;

        if (isStudy && item.locked) {
          btn.disabled = true;
          if (isCorrect) btn.classList.add("correct");
          else if (isSelected && !isCorrect) btn.classList.add("wrong");
        } else if (isSelected) {
          btn.classList.add("selected");
        }

        btn.innerHTML = `
          <span class="option-key">${Sanitize.escapeHtml(dispLetter)}</span>
          <span style="flex:1;">${Sanitize.sanitizeHtml(optObj.text)}</span>
          <span class="option-shortcut">${idx + 1}</span>
        `;
        btn.addEventListener("click", () => selectOption(origKey));
        optsWrap.appendChild(btn);
      });
    }

    if (qt === "open" && (item.revealed || item.locked)) {
      expArea.classList.remove("hidden");
      const statusCls = item.selfGrade === "correct" ? "ok" : (item.selfGrade === "wrong" ? "ko" : "neutral");
      const hdr = item.selfGrade === "correct"
        ? "✓ Segnato come svolto correttamente"
        : (item.selfGrade === "wrong" ? "✕ Segnato da rivedere" : "Soluzione / Scaletta (autovaluta qui sopra)");
      expArea.innerHTML = buildExplanationHTML(q, item.optionOrder, statusCls, hdr);
    } else if (isStudy && item.locked) {
      const ok = isItemCorrect(item, q);
      expArea.classList.remove("hidden");
      expArea.innerHTML = buildExplanationHTML(
        q, item.optionOrder, ok ? "ok" : "ko",
        ok ? "✓ Risposta esatta!" : "✕ Risposta errata"
      );
    } else {
      expArea.classList.add("hidden");
      expArea.innerHTML = "";
    }

    document.getElementById("btnPrevQ").disabled = s.currentIndex === 0;
    const isLast = s.currentIndex === s.items.length - 1;
    document.getElementById("btnNextQ").textContent = isLast ? "Consegna / Termina ✓" : "Successiva →";
    document.getElementById("btnClearChoice").classList.toggle("hidden", isStudy || !isItemAnswered(item, q));
    document.getElementById("navAnsweredSummary").textContent = `${answeredCount} / ${s.items.length} risposte`;
    renderNavGrid();
  }

  function renderNavGrid() {
    const s = appState.activeSession;
    if (!s) return;
    const grid = document.getElementById("quizNavGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const isStudy = s.feedbackMode === "study";
    s.items.forEach((it, idx) => {
      const q = getQuestionById(it.qid);
      const cell = document.createElement("button");
      cell.className = "nav-cell";
      cell.textContent = String(idx + 1);
      cell.setAttribute("aria-label", `Vai alla domanda ${idx + 1}`);
      if (idx === s.currentIndex) cell.classList.add("current");
      if (it.flagged) cell.classList.add("flagged");
      if (isItemAnswered(it, q)) {
        if (isStudy && it.locked && q) {
          cell.classList.add(isItemCorrect(it, q) ? "correct" : "wrong");
        } else {
          cell.classList.add("answered");
        }
      }
      cell.addEventListener("click", () => {
        s.currentIndex = idx;
        persistLocal();
        renderQuizQuestion();
      });
      grid.appendChild(cell);
    });
  }

  function recordQuestionStat(qid, isCorrect) {
    const st = getMutableQStat(qid);
    st.attempts += 1;
    st.updatedAt = Date.now();
    if (isCorrect) {
      st.correct += 1;
      st.lastWrong = false;
      st.streak += 1;
    } else {
      st.lastWrong = true;
      st.streak = 0;
    }
  }

  function selectOption(origKey) {
    const s = appState.activeSession;
    if (!s) return;
    const item = s.items[s.currentIndex];
    const q = getQuestionById(item.qid);
    if (!q) return;
    if (s.feedbackMode === "study") {
      if (item.locked) return;
      item.selectedOrigKey = origKey;
      item.locked = true;
      recordQuestionStat(q.id, origKey === q.correctKey);
    } else {
      item.selectedOrigKey = origKey;
    }
    flushElapsedToSession();
    saveState({ sync: true });
    renderQuizQuestion();
  }

  function confirmAndFinish() {
    const s = appState.activeSession;
    if (!s) return;
    const unanswered = s.items.filter(it => !isItemAnswered(it, getQuestionById(it.qid))).length;
    if (unanswered > 0) {
      const ok = confirm(`Ci sono ancora ${unanswered} domand${unanswered === 1 ? "a" : "e"} senza risposta. Vuoi consegnare comunque?`);
      if (!ok) return;
    }
    finishActiveSession(false);
  }

  function finishActiveSession(timedOut) {
    const s = appState.activeSession;
    if (!s) return;
    stopTimerLoop();

    if (s.feedbackMode === "exam") {
      s.items.forEach(it => {
        const q = getQuestionById(it.qid);
        if (q && isItemAnswered(it, q)) {
          recordQuestionStat(q.id, isItemCorrect(it, q));
        }
      });
    }

    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;
    const topicBreakdown = {};
    Object.keys(TOPICS).forEach(k => (topicBreakdown[k] = { total: 0, correct: 0 }));

    s.items.forEach(it => {
      const q = getQuestionById(it.qid);
      if (!q) return;
      if (!topicBreakdown[q.topic]) topicBreakdown[q.topic] = { total: 0, correct: 0 };
      topicBreakdown[q.topic].total += 1;
      if (!isItemAnswered(it, q)) {
        blankCount += 1;
      } else if (isItemCorrect(it, q)) {
        correctCount += 1;
        topicBreakdown[q.topic].correct += 1;
      } else {
        wrongCount += 1;
      }
    });

    const total = s.items.length;
    const scored = computeSessionScore(correctCount, wrongCount, blankCount, total, s.scoring, s.scoringConfig);
    const rawScore = scored.rawScore;
    const pct = scored.pct;
    const grade30 = scored.grade30;

    const summary = {
      finishedAt: Date.now(),
      feedbackMode: s.feedbackMode,
      scoring: s.scoring,
      scoringConfig: scored.cfg,
      maxRaw: scored.maxRaw,
      scaledGrade: scored.scaledGrade,
      passed: scored.passed,
      timedOut: Boolean(timedOut),
      durationSec: s.elapsedSec || 0,
      total: total,
      correctCount: correctCount,
      wrongCount: wrongCount,
      blankCount: blankCount,
      rawScore: rawScore,
      pct: pct,
      grade30: grade30,
      topicBreakdown: topicBreakdown,
      items: s.items
    };

    appState.history.unshift({
      finishedAt: summary.finishedAt,
      feedbackMode: summary.feedbackMode,
      scoring: summary.scoring,
      durationSec: summary.durationSec,
      total: total,
      correctCount: correctCount,
      wrongCount: wrongCount,
      blankCount: blankCount,
      rawScore: rawScore,
      pct: Math.round(pct * 10) / 10,
      grade30: grade30
    });
    if (appState.history.length > 100) appState.history = appState.history.slice(0, 100);

    // INF-01: tombstone della sessione consegnata
    if (!Array.isArray(appState.closedSessions)) appState.closedSessions = [];
    if (s.id && !appState.closedSessions.includes(s.id)) {
      appState.closedSessions.push(s.id);
      if (appState.closedSessions.length > 200) appState.closedSessions = appState.closedSessions.slice(-200);
    }

    appState.activeSession = null;
    lastCompletedSummary = summary;
    saveState({ sync: true, immediate: true });
    const tabBtn = document.getElementById("tabQuizBtn");
    if (tabBtn) tabBtn.classList.add("hidden");
    renderSummaryView(summary, "all");
    switchTab("summary");
  }

  function renderSummaryView(sum, filter) {
    document.getElementById("summarySubtitle").textContent =
      `${sum.timedOut ? "Tempo scaduto · " : ""}Modalità ${sum.feedbackMode === "study" ? "Studio" : "Esame"} · ${sum.correctCount} esatte, ${sum.wrongCount} errate, ${sum.blankCount} non risposte`;

    const maxRaw = sum.maxRaw !== undefined ? sum.maxRaw : sum.total;
    const fmtNum = n => (Number.isInteger(n) ? String(n) : Number(n).toFixed(2));
    document.getElementById("sumScore").textContent = `${fmtNum(sum.rawScore)} / ${fmtNum(maxRaw)}`;
    document.getElementById("sumPercent").textContent = `${sum.pct.toFixed(1)}%`;
    const gradeEl = document.getElementById("sumGrade");
    const scCfg = sum.scoringConfig || getEffectiveScoringConfig(sum.scoring);
    const dispGrade = sum.scaledGrade !== undefined ? sum.scaledGrade : sum.grade30;
    const isPass = sum.passed !== undefined ? sum.passed : (dispGrade >= scCfg.pass);
    gradeEl.textContent = `${dispGrade} / ${scCfg.scale}`;
    gradeEl.style.color = isPass ? "var(--success)" : "var(--danger)";
    document.getElementById("sumDuration").textContent = formatTime(sum.durationSec);

    const tbWrap = document.getElementById("sumTopicBreakdown");
    tbWrap.innerHTML = "";
    Object.entries(sum.topicBreakdown).forEach(([k, v]) => {
      if (v.total === 0) return;
      const p = Math.round((v.correct / v.total) * 100);
      const div = document.createElement("div");
      div.className = "kpi-card";
      div.style.textAlign = "left";
      div.innerHTML = `
        <div class="row-between"><strong>${Sanitize.escapeHtml(TOPICS[k] || k)}</strong><span>${v.correct}/${v.total} (${p}%)</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%; background:${p >= 60 ? "var(--success)" : "var(--warning)"}"></div></div>
      `;
      tbWrap.appendChild(div);
    });

    const wrongIds = sum.items.filter(it => {
      const q = getQuestionById(it.qid);
      return q && isItemAnswered(it, q) && !isItemCorrect(it, q);
    }).map(it => it.qid);
    const retryBtn = document.getElementById("btnRetryWrong");
    if (wrongIds.length > 0) {
      retryBtn.classList.remove("hidden");
      retryBtn.textContent = `Ripeti solo gli errori (${wrongIds.length})`;
    } else {
      retryBtn.classList.add("hidden");
    }

    document.querySelectorAll("#summaryFilterPills .pill").forEach(p => {
      p.classList.toggle("active", p.dataset.sfilter === filter);
    });

    const listWrap = document.getElementById("summaryReviewList");
    listWrap.innerHTML = "";
    const filtered = sum.items.filter(it => {
      const q = getQuestionById(it.qid);
      if (!q) return false;
      if (filter === "wrong") return isItemAnswered(it, q) && !isItemCorrect(it, q);
      if (filter === "unanswered") return !isItemAnswered(it, q);
      if (filter === "flagged") return it.flagged;
      return true;
    });

    if (filtered.length === 0) {
      listWrap.innerHTML = `<p class="soft">Nessuna domanda corrisponde al filtro selezionato.</p>`;
      return;
    }

    filtered.forEach(it => {
      const q = getQuestionById(it.qid);
      if (!q) return;
      const qt = getQuestionType(q);
      const isBlank = !isItemAnswered(it, q);
      const isCorrect = !isBlank && isItemCorrect(it, q);
      const idx = sum.items.indexOf(it) + 1;
      let yourLabelHtml = "Nessuna risposta";
      if (!isBlank) {
        if (qt === "open") {
          const notePreview = (it.userAnswerText || "").trim();
          yourLabelHtml = (it.selfGrade === "correct" ? "Autovalutato: ✓ Corretto" : "Autovalutato: ✕ Da rivedere")
            + (notePreview ? ` — <em>${Sanitize.escapeHtml(notePreview.slice(0, 180))}</em>` : "");
        } else if (qt === "numeric") {
          yourLabelHtml = `<code>${Sanitize.escapeHtml(it.userAnswerText || "")}</code>`;
        } else if (qt === "true_false") {
          yourLabelHtml = it.selectedOrigKey === "v" ? "VERO" : "FALSO";
        } else {
          const dispIdx = it.optionOrder.indexOf(it.selectedOrigKey);
          const opt = (q.options || []).find(o => o.origKey === it.selectedOrigKey);
          const letter = (DISPLAY_LETTERS[dispIdx] || it.selectedOrigKey).toUpperCase();
          yourLabelHtml = `${Sanitize.escapeHtml(letter)}. ${Sanitize.sanitizeHtml(opt ? opt.text : "")}`;
        }
      }

      const card = document.createElement("div");
      card.className = "browse-item";
      const statusBadge = isBlank
        ? `<span class="badge badge-warning">Non risposta</span>`
        : isCorrect
          ? `<span class="badge badge-success">✓ Esatta</span>`
          : `<span class="badge badge-danger">✕ Errata</span>`;

      const originBadgeHtml = q.custom
        ? `<span class="badge badge-warning">✨ Aggiunta</span>`
        : `<span class="badge badge-success">🎓 Ufficiale</span>`;

      card.innerHTML = `
        <div class="row-between" style="margin-bottom:0.4rem;">
          <div><strong>#${idx} · Domanda #${q.id} — ${Sanitize.escapeHtml(q.title)}</strong> ${originBadgeHtml}</div>
          <div style="display:flex; gap:0.35rem; align-items:center;">
            ${it.flagged ? `<span class="badge badge-warning">⚑ Segnalata</span>` : ""}
            ${statusBadge}
          </div>
        </div>
        <div style="margin-bottom:0.55rem;">${Sanitize.sanitizeHtml(q.question)}</div>
        <div class="summary-img-slot"></div>
        <div class="soft" style="margin-bottom:0.45rem;"><strong>Tua risposta:</strong> ${yourLabelHtml}</div>
        ${buildExplanationHTML(q, it.optionOrder, isBlank ? "neutral" : isCorrect ? "ok" : "ko", isBlank ? "Soluzione" : isCorrect ? "✓ Risposta esatta" : "✕ Risposta errata")}
      `;
      const sumImgSlot = card.querySelector(".summary-img-slot");
      if (sumImgSlot && isSafeImagePath(q.image)) {
        const w = document.createElement("div");
        w.className = "question-img-wrap";
        w.appendChild(createSafeImageNode(q.image, `Figura domanda #${q.id}`));
        sumImgSlot.appendChild(w);
      }
      listWrap.appendChild(card);
    });
  }

  // === BROWSE VIEW (BUG-05 + BUG-08 + SEC-02) ===
  function initBrowseTopicPills() {
    const wrap = document.getElementById("browseTopicPills");
    if (!wrap) return;
    wrap.innerHTML = "";
    browseTopic = "all";

    const allBtn = document.createElement("button");
    allBtn.className = "pill active";
    allBtn.dataset.btopic = "all";
    allBtn.textContent = "Tutti gli argomenti";
    wrap.appendChild(allBtn);

    Object.entries(TOPICS).forEach(([k, label]) => {
      const btn = document.createElement("button");
      btn.className = "pill";
      btn.dataset.btopic = k;
      btn.textContent = label;
      wrap.appendChild(btn);
    });
    wrap.querySelectorAll(".pill").forEach(p => {
      p.addEventListener("click", () => {
        wrap.querySelectorAll(".pill").forEach(x => x.classList.remove("active"));
        p.classList.add("active");
        browseTopic = p.dataset.btopic;
        browseVisibleLimit = BROWSE_PAGE_SIZE;
        renderBrowse();
      });
    });
  }

  function renderBrowse() {
    const searchEl = document.getElementById("browseSearch");
    const statusEl = document.getElementById("browseStatusFilter");
    const diffEl = document.getElementById("browseDiffFilter");
    const showAnsEl = document.getElementById("browseShowAnswers");
    const list = document.getElementById("browseList");
    if (!list) return;

    const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
    const statusF = statusEl ? statusEl.value : "all";
    const diffF = diffEl ? diffEl.value : "all";
    const originEl = document.getElementById("browseOriginFilter");
    const originF = originEl ? originEl.value : "all";
    const catEl = document.getElementById("browseCategoryFilter");
    const catF = catEl ? catEl.value : "all";
    const typeEl = document.getElementById("browseTypeFilter");
    const typeF = typeEl ? typeEl.value : "all";
    const showAns = showAnsEl ? showAnsEl.checked : true;

    const filtered = QUESTIONS.filter(q => {
      if (browseTopic !== "all" && q.topic !== browseTopic) return false;
      if (diffF !== "all" && (q.difficulty || "medio") !== diffF) return false;
      if (originF === "official" && q.custom) return false;
      if (originF === "custom" && !q.custom) return false;
      if (catF !== "all" && q.category !== catF) return false;
      if (typeF !== "all" && getQuestionType(q) !== typeF) return false;
      const st = getQStat(q.id);
      if (statusF === "wrong" && !st.lastWrong) return false;
      if (statusF === "unseen" && st.attempts > 0) return false;
      if (statusF === "bookmarked" && !st.bookmarked) return false;
      if (query) {
        const hay = searchIndex.get(q.id) || "";
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const slice = filtered.slice(0, browseVisibleLimit);
    const infoEl = document.getElementById("browseCountInfo");
    if (infoEl) infoEl.textContent = `${filtered.length} di ${QUESTIONS.length} domande trovate (mostrate ${slice.length})`;

    const loadMoreBtn = document.getElementById("btnBrowseLoadMore");
    if (loadMoreBtn) {
      const hasMore = filtered.length > browseVisibleLimit;
      loadMoreBtn.classList.toggle("hidden", !hasMore);
      if (hasMore) {
        loadMoreBtn.textContent = `Mostra altre domande (${filtered.length - browseVisibleLimit} rimanenti)`;
      }
    }

    list.innerHTML = "";
    slice.forEach(q => {
      const st = getQStat(q.id);
      const div = document.createElement("div");
      div.className = "browse-item";
      const accBadge = st.attempts > 0
        ? `<span class="badge ${st.lastWrong ? "badge-danger" : "badge-success"}">${st.correct}/${st.attempts}</span>`
        : `<span class="badge">Mai vista</span>`;

      const qt = getQuestionType(q);
      const typeTag = qt === "true_false" ? "V/F" : (qt === "open" ? "Aperta" : (qt === "numeric" ? "Numerica" : ""));
      const typeBadgeHtml = typeTag ? `<span class="badge badge-primary" style="margin-left:0.4rem;">${typeTag}</span>` : "";
      const catBadgeHtml = (q.category && CATEGORY_LABELS[q.category])
        ? `<span class="badge" style="margin-left:0.4rem;">${CATEGORY_LABELS[q.category]}</span>`
        : "";

      const optsHtml = (q.options || []).map(o => {
        const isCorr = showAns && o.origKey === q.correctKey;
        return `<div style="padding:0.35rem 0.6rem; border-radius:6px; margin-top:0.3rem; ${isCorr ? "background:var(--success-soft); border:1px solid rgba(22,163,74,0.35);" : "background:var(--surface-2);"}">
          <strong>${Sanitize.escapeHtml(o.origKey.toUpperCase())}.</strong> ${Sanitize.sanitizeHtml(o.text)}
        </div>`;
      }).join("");

      const diffVal = q.difficulty || "medio";
      const diffLabel = diffVal === "facile" ? "Base" : (diffVal === "difficile" ? "Avanzato" : "Intermedio");
      const orderKeys = (q.options || []).map(o => o.origKey);

      div.innerHTML = `
        <div class="row-between" style="margin-bottom:0.35rem;">
          <div>
            <strong>${q.id}. ${Sanitize.escapeHtml(q.title)}</strong>
            ${catBadgeHtml}
            ${typeBadgeHtml}
            <span class="badge" style="margin-left:0.4rem;">${Sanitize.escapeHtml(TOPICS[q.topic] || q.topic)}</span>
            <span class="badge badge-diff diff-${Sanitize.escapeHtml(diffVal)}" style="margin-left:0.4rem;">${diffLabel}</span>
            <span class="badge ${q.custom ? "badge-warning" : "badge-success"}" style="margin-left:0.4rem;">${q.custom ? "✨ Aggiunta" : "🎓 Ufficiale"}</span>
          </div>
          <div style="display:flex; gap:0.4rem; align-items:center;">
            ${accBadge}
            <button class="btn btn-sm browse-bm-btn" aria-label="Segnalibro domanda ${q.id}">${st.bookmarked ? "★" : "☆"}</button>
          </div>
        </div>
        <div style="margin-bottom:0.5rem;">${Sanitize.sanitizeHtml(q.question)}</div>
        <div class="browse-img-slot"></div>
        <div>${optsHtml}</div>
        <details style="margin-top:0.65rem;">
          <summary style="cursor:pointer; font-weight:600; color:var(--primary); font-size:0.9rem;">Mostra spiegazione completa</summary>
          ${buildExplanationHTML(q, orderKeys, "neutral", "Soluzione e Spiegazione")}
        </details>
      `;
      const brImgSlot = div.querySelector(".browse-img-slot");
      if (brImgSlot && isSafeImagePath(q.image)) {
        const w = document.createElement("div");
        w.className = "question-img-wrap";
        w.appendChild(createSafeImageNode(q.image, `Figura domanda #${q.id}`));
        brImgSlot.appendChild(w);
      }
      const bmBtn = div.querySelector(".browse-bm-btn");
      if (bmBtn) {
        bmBtn.addEventListener("click", () => {
          const mut = getMutableQStat(q.id);
          mut.bookmarked = !mut.bookmarked;
          mut.updatedAt = Date.now();
          saveState({ sync: true, immediate: true });
          renderBrowse();
        });
      }
      list.appendChild(div);
    });
  }

  // === STATS VIEW ===
  function renderStats() {
    let seen = 0, totalAtt = 0, totalCorr = 0;
    QUESTIONS.forEach(q => {
      const st = getQStat(q.id);
      if (st.attempts > 0) seen += 1;
      totalAtt += st.attempts;
      totalCorr += st.correct;
    });
    const acc = totalAtt > 0 ? Math.round((totalCorr / totalAtt) * 100) : 0;
    const runs = appState.history.length;
    const avgGrade = runs > 0
      ? (appState.history.reduce((a, h) => a + (Number(h.grade30) || 0), 0) / runs).toFixed(1)
      : "—";

    document.getElementById("stSeen").textContent = `${seen} / ${QUESTIONS.length}`;
    document.getElementById("stAccuracy").textContent = `${acc}%`;
    document.getElementById("stRuns").textContent = String(runs);
    document.getElementById("stAvgGrade").textContent = runs > 0 ? `${avgGrade} / 30` : "—";

    const topicWrap = document.getElementById("stTopicStats");
    topicWrap.innerHTML = "";
    Object.entries(TOPICS).forEach(([k, label]) => {
      const qs = QUESTIONS.filter(q => q.topic === k);
      let att = 0, corr = 0, sCount = 0;
      qs.forEach(q => {
        const st = getQStat(q.id);
        if (st.attempts > 0) sCount += 1;
        att += st.attempts;
        corr += st.correct;
      });
      const p = att > 0 ? Math.round((corr / att) * 100) : 0;
      const box = document.createElement("div");
      box.className = "kpi-card";
      box.style.textAlign = "left";
      box.innerHTML = `
        <div class="row-between"><strong>${Sanitize.escapeHtml(label)}</strong><span class="soft">${sCount}/${qs.length} viste · ${p}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%;"></div></div>
      `;
      topicWrap.appendChild(box);
    });

    const hardest = QUESTIONS
      .map(q => ({ q, st: getQStat(q.id) }))
      .filter(x => x.st.attempts > 0 && x.st.correct < x.st.attempts)
      .sort((a, b) => (a.st.correct / a.st.attempts) - (b.st.correct / b.st.attempts) || (b.st.attempts - b.st.correct) - (a.st.attempts - a.st.correct))
      .slice(0, 10);

    const hardestWrap = document.getElementById("stHardestList");
    const trainHardBtn = document.getElementById("btnTrainHardest");
    if (hardest.length === 0) {
      hardestWrap.innerHTML = `<p class="soft">Nessun errore registrato finora.</p>`;
      trainHardBtn.classList.add("hidden");
    } else {
      trainHardBtn.classList.remove("hidden");
      trainHardBtn.onclick = () => launchSessionWithQuestions(hardest.map(x => x.q), { feedbackMode: "study", timerMinutes: 0 });
      hardestWrap.innerHTML = hardest.map(({ q, st }) => {
        const p = Math.round((st.correct / st.attempts) * 100);
        return `<div class="row-between" style="padding:0.4rem 0; border-bottom:1px solid var(--border); font-size:0.88rem;">
          <span><strong>#${q.id}</strong> ${Sanitize.escapeHtml(q.title)}</span>
          <span class="badge badge-danger">${st.correct}/${st.attempts} (${p}%)</span>
        </div>`;
      }).join("");
    }

    const histWrap = document.getElementById("stHistoryWrap");
    if (appState.history.length === 0) {
      histWrap.innerHTML = `<p class="soft">Nessuna sessione completata.</p>`;
    } else {
      histWrap.innerHTML = `<table>
        <thead><tr><th>Data</th><th>Modalità</th><th>Punteggio</th><th>Voto /30</th><th>Tempo</th></tr></thead>
        <tbody>
          ${appState.history.map(h => {
            const rs = Number(h.rawScore) || 0;
            const rsTxt = Number.isInteger(rs) ? String(rs) : rs.toFixed(2);
            return `<tr>
              <td>${Sanitize.escapeHtml(new Date(h.finishedAt).toLocaleString("it-IT"))}</td>
              <td>${h.feedbackMode === "study" ? "Studio" : "Esame"}${h.scoring === "penalty" ? " (Penalità)" : ""}</td>
              <td>${rsTxt} / ${Number(h.total) || 0} (${Number(h.pct) || 0}%)</td>
              <td><strong>${Number(h.grade30) || 0}</strong></td>
              <td>${formatTime(h.durationSec || 0)}</td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>`;
    }
  }

  // === EVENT BINDINGS (isolati in try/catch — BUG-02) ===
  function bindSetupAndQuizEvents() {
    const btnDismissAlert = document.getElementById("btnDismissSystemAlert");
    if (btnDismissAlert) {
      btnDismissAlert.addEventListener("click", () => {
        const b = document.getElementById("systemAlertBanner");
        if (b) b.classList.add("hidden");
      });
    }
    const btnExportCorrupt = document.getElementById("btnExportCorruptBackup");
    if (btnExportCorrupt) {
      btnExportCorrupt.addEventListener("click", () => {
        if (!lastCorruptBackupKey) return;
        const raw = localStorage.getItem(lastCorruptBackupKey) || "";
        const blob = new Blob([raw], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${lastCorruptBackupKey}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    document.getElementById("btnToggleAllTopics").addEventListener("click", () => {
      const inputs = Array.from(document.querySelectorAll("#topicCheckboxes input"));
      const allChecked = inputs.every(i => i.checked);
      inputs.forEach(i => (i.checked = !allChecked));
      setupCfg.selectedTopics = inputs.filter(i => i.checked).map(i => i.value);
      updateMatchingCount();
    });

    document.querySelectorAll("#originModePills .pill").forEach(pill => {
      pill.addEventListener("click", () => {
        setupCfg.origin = pill.dataset.origin;
        document.querySelectorAll("#originModePills .pill").forEach(p => p.classList.toggle("active", p === pill));
        updateMatchingCount();
      });
    });

    document.querySelectorAll("#statusModePills .pill").forEach(pill => {
      pill.addEventListener("click", () => {
        setupCfg.status = pill.dataset.status;
        document.querySelectorAll("#statusModePills .pill").forEach(p => p.classList.toggle("active", p === pill));
        updateMatchingCount();
      });
    });

    document.querySelectorAll("#difficultyModePills .pill").forEach(pill => {
      pill.addEventListener("click", () => {
        const d = pill.dataset.diff;
        const idx = setupCfg.difficulties.indexOf(d);
        if (idx >= 0) {
          setupCfg.difficulties.splice(idx, 1);
          pill.classList.remove("active");
        } else {
          setupCfg.difficulties.push(d);
          pill.classList.add("active");
        }
        updateMatchingCount();
      });
    });

    document.querySelectorAll("#limitModePills .pill").forEach(pill => {
      pill.addEventListener("click", () => {
        const lim = parseInt(pill.dataset.limit, 10) || 0;
        setupCfg.limit = lim;
        document.querySelectorAll("#limitModePills .pill").forEach(p => p.classList.toggle("active", p === pill));
        const inp = document.getElementById("customNInput");
        if (inp) inp.value = String(lim);
        updateMatchingCount();
      });
    });

    const customNEl = document.getElementById("customNInput");
    if (customNEl) {
      customNEl.addEventListener("input", e => {
        const raw = parseInt(e.target.value, 10);
        const val = Number.isNaN(raw) ? 0 : Math.min(Math.max(0, raw), QUESTIONS.length);
        setupCfg.limit = val;
        document.querySelectorAll("#limitModePills .pill").forEach(p => {
          p.classList.toggle("active", parseInt(p.dataset.limit, 10) === val);
        });
        updateMatchingCount();
      });
    }

    document.querySelectorAll("#feedbackModePills .pill").forEach(pill => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#feedbackModePills .pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        setupCfg.feedbackMode = pill.dataset.mode;
      });
    });

    document.getElementById("optShuffleQ").addEventListener("change", e => (setupCfg.shuffleQ = e.target.checked));
    document.getElementById("optShuffleOpts").addEventListener("change", e => (setupCfg.shuffleOpts = e.target.checked));
    document.getElementById("optTimer").addEventListener("change", e => (setupCfg.timerMinutes = parseInt(e.target.value, 10)));
    const optScoringEl = document.getElementById("optScoring");
    const customPanel = document.getElementById("customScoringPanel");
    function syncCustomScoringFromInputs() {
      const readNum = (id, fb) => {
        const el = document.getElementById(id);
        if (!el) return fb;
        const v = parseFloat(el.value);
        return Number.isFinite(v) ? v : fb;
      };
      setupCfg.scoringConfig = {
        correct: readNum("scoreCustomCorrect", 1),
        wrong: readNum("scoreCustomWrong", -0.25),
        blank: readNum("scoreCustomBlank", 0),
        scale: Math.max(1, readNum("scoreCustomScale", 30)),
        pass: Math.max(0, readNum("scoreCustomPass", 18))
      };
    }
    if (optScoringEl) {
      optScoringEl.addEventListener("change", e => {
        setupCfg.scoring = e.target.value;
        if (customPanel) customPanel.classList.toggle("hidden", setupCfg.scoring !== "custom");
        if (setupCfg.scoring === "custom") syncCustomScoringFromInputs();
      });
    }
    ["scoreCustomCorrect", "scoreCustomWrong", "scoreCustomBlank", "scoreCustomScale", "scoreCustomPass"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", syncCustomScoringFromInputs);
    });

    document.getElementById("btnStartQuiz").addEventListener("click", () => {
      let pool = getCandidateQuestions();
      if (pool.length === 0) return;
      if (setupCfg.shuffleQ) {
        pool = (window.QuizShuffle && typeof window.QuizShuffle.smartSelectAndShuffle === "function")
          ? window.QuizShuffle.smartSelectAndShuffle(pool, { limit: setupCfg.limit, getStatusBucket: getQuestionStatusBucket })
          : shuffleArray(pool).slice(0, setupCfg.limit > 0 ? Math.min(setupCfg.limit, pool.length) : pool.length);
      } else if (setupCfg.limit > 0) {
        pool = pool.slice(0, Math.min(setupCfg.limit, pool.length));
      }
      launchSessionWithQuestions(pool, { shuffleQ: false });
    });

    document.getElementById("btnResume").addEventListener("click", () => {
      if (!appState.activeSession) return;
      startTimerLoop();
      switchTab("quiz");
      renderQuizQuestion();
    });

    document.getElementById("btnDiscardResume").addEventListener("click", () => {
      if (appState.activeSession && appState.activeSession.id) {
        if (!Array.isArray(appState.closedSessions)) appState.closedSessions = [];
        if (!appState.closedSessions.includes(appState.activeSession.id)) {
          appState.closedSessions.push(appState.activeSession.id);
        }
      }
      appState.activeSession = null;
      stopTimerLoop();
      saveState({ sync: true, immediate: true });
      refreshSetupView();
    });

    document.getElementById("btnClearChoice").addEventListener("click", () => {
      const s = appState.activeSession;
      if (!s || s.feedbackMode === "study") return;
      const it = s.items[s.currentIndex];
      it.selectedOrigKey = null;
      it.userAnswerText = "";
      it.selfGrade = null;
      saveState({ sync: true });
      renderQuizQuestion();
    });

    document.getElementById("btnBookmarkQ").addEventListener("click", () => {
      const s = appState.activeSession;
      if (!s) return;
      const st = getMutableQStat(s.items[s.currentIndex].qid);
      st.bookmarked = !st.bookmarked;
      st.updatedAt = Date.now();
      saveState({ sync: true, immediate: true });
      renderQuizQuestion();
    });

    document.getElementById("btnFlagQ").addEventListener("click", () => {
      const s = appState.activeSession;
      if (!s) return;
      s.items[s.currentIndex].flagged = !s.items[s.currentIndex].flagged;
      persistLocal();
      renderQuizQuestion();
    });

    document.getElementById("btnPrevQ").addEventListener("click", () => {
      const s = appState.activeSession;
      if (!s || s.currentIndex === 0) return;
      s.currentIndex -= 1;
      persistLocal();
      renderQuizQuestion();
    });

    document.getElementById("btnNextQ").addEventListener("click", () => {
      const s = appState.activeSession;
      if (!s) return;
      if (s.currentIndex < s.items.length - 1) {
        s.currentIndex += 1;
        persistLocal();
        renderQuizQuestion();
      } else {
        confirmAndFinish();
      }
    });

    document.getElementById("btnFinishQuiz").addEventListener("click", confirmAndFinish);

    // Lavagna a mano libera (tavoletta grafica / touch / mouse)
    (function initScratchpad() {
      const btnToggle = document.getElementById("btnToggleScratchpad");
      const panel = document.getElementById("scratchpadPanel");
      const canvas = document.getElementById("scratchpadCanvas");
      if (!btnToggle || !panel || !canvas) return;

      btnToggle.addEventListener("click", () => {
        const nowHidden = panel.classList.toggle("hidden");
        btnToggle.classList.toggle("btn-primary", !nowHidden);
      });

      let ctx = null;
      try { ctx = canvas.getContext("2d"); } catch (e) { ctx = null; }
      if (!ctx) return;

      let tool = "pen";
      let color = "#1e293b";
      let drawing = false;
      let lastX = 0;
      let lastY = 0;

      const btnPen = document.getElementById("btnScratchPen");
      const btnEraser = document.getElementById("btnScratchEraser");
      const btnClear = document.getElementById("btnScratchClear");

      if (btnPen) {
        btnPen.addEventListener("click", () => {
          tool = "pen";
          btnPen.classList.add("btn-primary");
          if (btnEraser) btnEraser.classList.remove("btn-primary");
        });
      }
      if (btnEraser) {
        btnEraser.addEventListener("click", () => {
          tool = "eraser";
          btnEraser.classList.add("btn-primary");
          if (btnPen) btnPen.classList.remove("btn-primary");
        });
      }
      document.querySelectorAll(".scratch-color").forEach(btn => {
        btn.addEventListener("click", () => {
          color = btn.dataset.color || "#1e293b";
          tool = "pen";
          if (btnPen) btnPen.classList.add("btn-primary");
          if (btnEraser) btnEraser.classList.remove("btn-primary");
        });
      });
      if (btnClear) {
        btnClear.addEventListener("click", () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        });
      }

      function getCoords(ev) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = rect.width > 0 ? canvas.width / rect.width : 1;
        const scaleY = rect.height > 0 ? canvas.height / rect.height : 1;
        return {
          x: (ev.clientX - rect.left) * scaleX,
          y: (ev.clientY - rect.top) * scaleY
        };
      }

      canvas.addEventListener("pointerdown", ev => {
        drawing = true;
        const pt = getCoords(ev);
        lastX = pt.x;
        lastY = pt.y;
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
        }
      });
      canvas.addEventListener("pointermove", ev => {
        if (!drawing) return;
        const pt = getCoords(ev);
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(pt.x, pt.y);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (tool === "eraser") {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 18;
        } else {
          ctx.strokeStyle = color;
          const pressure = (typeof ev.pressure === "number" && ev.pressure > 0) ? ev.pressure : 0.5;
          ctx.lineWidth = Math.max(1.5, Math.min(5, pressure * 4.5));
        }
        ctx.stroke();
        lastX = pt.x;
        lastY = pt.y;
      });
      const stopDraw = () => { drawing = false; };
      canvas.addEventListener("pointerup", stopDraw);
      canvas.addEventListener("pointercancel", stopDraw);
      canvas.addEventListener("pointerleave", stopDraw);
    })();

    document.querySelectorAll("#summaryFilterPills .pill").forEach(pill => {
      pill.addEventListener("click", () => {
        if (!lastCompletedSummary) return;
        renderSummaryView(lastCompletedSummary, pill.dataset.sfilter);
      });
    });

    document.getElementById("btnRetryWrong").addEventListener("click", () => {
      if (!lastCompletedSummary) return;
      const wrongQs = lastCompletedSummary.items
        .filter(it => {
          const q = getQuestionById(it.qid);
          return q && isItemAnswered(it, q) && !isItemCorrect(it, q);
        })
        .map(it => getQuestionById(it.qid))
        .filter(Boolean);
      if (wrongQs.length === 0) return;
      launchSessionWithQuestions(wrongQs, { feedbackMode: "study", timerMinutes: 0 });
    });

    document.getElementById("btnNewSessionFromSummary").addEventListener("click", () => switchTab("setup"));

    // Keyboard shortcuts (BUG-06 + BUG-12)
    document.addEventListener("keydown", e => {
      const modal = document.getElementById("syncModal");
      if (modal && !modal.classList.contains("hidden")) {
        if (e.key === "Escape") {
          modal.classList.add("hidden");
          if (lastTriggerElement && typeof lastTriggerElement.focus === "function") {
            lastTriggerElement.focus();
          }
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const quizView = document.getElementById("view-quiz");
      if (!quizView || quizView.classList.contains("hidden")) return;

      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (target && target.isContentEditable)) return;

      const s = appState.activeSession;
      if (!s) return;
      const curItem = s.items[s.currentIndex];
      const curQ = curItem ? getQuestionById(curItem.qid) : null;
      const curType = getQuestionType(curQ);
      const k = e.key.toLowerCase();
      if (curType === "true_false" && (k === "1" || k === "v")) {
        selectOption("v");
      } else if (curType === "true_false" && (k === "2" || k === "f")) {
        selectOption("f");
      } else if (curType === "mcq" && ["1", "2", "3", "4", "5", "6"].includes(k)) {
        const optIdx = parseInt(k, 10) - 1;
        const origKey = curItem.optionOrder[optIdx];
        if (origKey) selectOption(origKey);
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        document.getElementById("btnNextQ").click();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        document.getElementById("btnPrevQ").click();
      } else if (k === "f") {
        document.getElementById("btnFlagQ").click();
      } else if (k === "b") {
        document.getElementById("btnBookmarkQ").click();
      }
    });

    // Browse listeners con debounce 150 ms (BUG-08)
    document.getElementById("browseSearch").addEventListener("input", () => {
      if (browseDebounceTimer) clearTimeout(browseDebounceTimer);
      browseDebounceTimer = setTimeout(() => {
        browseVisibleLimit = BROWSE_PAGE_SIZE;
        renderBrowse();
      }, 150);
    });
    document.getElementById("browseStatusFilter").addEventListener("change", () => {
      browseVisibleLimit = BROWSE_PAGE_SIZE;
      renderBrowse();
    });
    const selBrowseDiff = document.getElementById("browseDiffFilter");
    if (selBrowseDiff) {
      selBrowseDiff.addEventListener("change", () => {
        browseVisibleLimit = BROWSE_PAGE_SIZE;
        renderBrowse();
      });
    }
    const selBrowseOrigin = document.getElementById("browseOriginFilter");
    if (selBrowseOrigin) {
      selBrowseOrigin.addEventListener("change", () => {
        browseVisibleLimit = BROWSE_PAGE_SIZE;
        renderBrowse();
      });
    }
    const selBrowseCat = document.getElementById("browseCategoryFilter");
    if (selBrowseCat) {
      selBrowseCat.addEventListener("change", () => {
        browseVisibleLimit = BROWSE_PAGE_SIZE;
        renderBrowse();
      });
    }
    const selBrowseType = document.getElementById("browseTypeFilter");
    if (selBrowseType) {
      selBrowseType.addEventListener("change", () => {
        browseVisibleLimit = BROWSE_PAGE_SIZE;
        renderBrowse();
      });
    }
    document.getElementById("browseShowAnswers").addEventListener("change", renderBrowse);
    const btnLoadMore = document.getElementById("btnBrowseLoadMore");
    if (btnLoadMore) {
      btnLoadMore.addEventListener("click", () => {
        browseVisibleLimit += BROWSE_PAGE_SIZE;
        renderBrowse();
      });
    }
  }

  function bindImportExportAndStatsEvents() {
    // INF-06: Export singolo corso con metadati
    document.getElementById("btnExportStats").addEventListener("click", () => {
      const payload = {
        app: "quiz-interattivo",
        version: 3,
        course_id: currentCourseId,
        exportedAt: new Date().toISOString(),
        state: appState
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `quiz_${currentCourseId}_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    // INF-06: Export completo multi-corso
    const btnExportAll = document.getElementById("btnExportAllStats");
    if (btnExportAll) {
      btnExportAll.addEventListener("click", () => {
        const full = window.QuizCloudSync ? window.QuizCloudSync.collectLocalData() : { version: 3, courses: {} };
        const blob = new Blob([JSON.stringify(full, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `quiz_backup_completo_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    document.getElementById("btnImportStats").addEventListener("click", () => {
      document.getElementById("importStatsFile").click();
    });

    document.getElementById("importStatsFile").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            throw new Error("Formato JSON non valido.");
          }
          if (parsed.course_id && parsed.course_id !== currentCourseId) {
            throw new Error(`Il backup appartiene al corso "${parsed.course_id}", ma il corso attivo è "${currentCourseId}".`);
          }
          const rawState = parsed.state && typeof parsed.state === "object" ? parsed.state : parsed;
          const normalized = Schema ? Schema.normalizeCourseState(rawState, VALID_QIDS) : rawState;
          const qCount = Object.keys(normalized.questionStats || {}).length;
          const hCount = (normalized.history || []).length;

          const replaceMode = confirm(
            `Backup valido (${qCount} domande con statistiche, ${hCount} sessioni).\n` +
            `Premi OK per SOSTITUIRE i dati correnti (verrà creato un backup preventivo), oppure Annulla per UNIRE con quelli attuali.`
          );
          backupCorruptRaw(STORAGE_KEY, localStorage.getItem(STORAGE_KEY));

          if (replaceMode) {
            appState = normalized;
          } else {
            const mergedStats = Object.assign({}, appState.questionStats);
            Object.entries(normalized.questionStats || {}).forEach(([k, v]) => {
              const cur = mergedStats[k];
              if (!cur) mergedStats[k] = v;
              else {
                const maxAtt = Math.max(cur.attempts || 0, v.attempts || 0);
                mergedStats[k] = {
                  attempts: maxAtt,
                  correct: Math.min(maxAtt, Math.max(cur.correct || 0, v.correct || 0)),
                  lastWrong: (v.attempts || 0) >= (cur.attempts || 0) ? v.lastWrong : cur.lastWrong,
                  streak: Math.max(cur.streak || 0, v.streak || 0),
                  bookmarked: cur.bookmarked || v.bookmarked,
                  updatedAt: Math.max(cur.updatedAt || 0, v.updatedAt || 0)
                };
              }
            });
            const hMap = new Map();
            [...(appState.history || []), ...(normalized.history || [])].forEach(h => {
              if (h && h.finishedAt && !hMap.has(h.finishedAt)) hMap.set(h.finishedAt, h);
            });
            appState = {
              questionStats: mergedStats,
              history: Array.from(hMap.values()).sort((a, b) => b.finishedAt - a.finishedAt).slice(0, 100),
              activeSession: appState.activeSession || normalized.activeSession,
              resetAt: Math.max(appState.resetAt || 0, normalized.resetAt || 0),
              closedSessions: Array.from(new Set([...(appState.closedSessions || []), ...(normalized.closedSessions || [])])).slice(-200)
            };
          }

          if (saveState({ sync: true, immediate: true })) {
            renderStats();
            refreshSetupView();
            alert("Statistiche importate con successo!");
          }
        } catch (err) {
          alert(`Errore importazione statistiche: ${err.message}`);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // INF-01: Reset con tombstone resetAt
    document.getElementById("btnResetStats").addEventListener("click", () => {
      if (!confirm("Vuoi davvero azzerare tutte le statistiche, i segnalibri e lo storico delle sessioni?")) return;
      stopTimerLoop();
      const closed = Array.isArray(appState.closedSessions) ? appState.closedSessions.slice() : [];
      if (appState.activeSession && appState.activeSession.id) {
        closed.push(appState.activeSession.id);
      }
      appState = {
        questionStats: {},
        history: [],
        activeSession: null,
        resetAt: Date.now(),
        closedSessions: closed.slice(-200)
      };
      saveState({ sync: true, immediate: true });
      renderStats();
      refreshSetupView();
    });

    // SEC-04: Import corso con validazione completa Schema 7.3
    const btnImport = document.getElementById("btnImportCourse");
    const fileInput = document.getElementById("fileImportCourse");
    if (btnImport && fileInput) {
      btnImport.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (!file) return;
        if (Schema && file.size > Schema.MAX_COURSE_BYTES) {
          alert("Errore: il file supera il limite massimo di 2 MB.");
          e.target.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          try {
            const rawText = String(ev.target.result || "");
            const parsed = JSON.parse(rawText);
            if (!Schema) throw new Error("Modulo validazione non disponibile.");
            const res = Schema.validateCourse(parsed, {
              requireUserPrefix: true,
              forbidReserved: true,
              rawByteLength: rawText.length
            });
            if (!res.ok) throw new Error(res.error);

            const cleanCourse = res.normalized;
            if (window.QUIZ_COURSES[cleanCourse.course_id]) {
              const overwrite = confirm(`Esiste già un corso con id "${cleanCourse.course_id}". Vuoi sovrascriverlo?`);
              if (!overwrite) return;
            }

            savePersistedCustomCourse(cleanCourse);
            window.QUIZ_COURSES[cleanCourse.course_id] = cleanCourse;
            populateCourseSelect();
            switchCourse(cleanCourse.course_id);
            if (window.QuizCloudSync) window.QuizCloudSync.schedulePush(true);
            alert(`Corso "${cleanCourse.course_title}" importato con successo (${cleanCourse.questions.length} domande)!`);
          } catch (err) {
            alert(`Errore nell'importazione JSON: ${err.message}`);
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });
    }

    const btnExport = document.getElementById("btnExportCourse");
    if (btnExport) {
      btnExport.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(CURRENT_COURSE, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${CURRENT_COURSE.course_id}_pool.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const selCourse = document.getElementById("courseSelect");
    if (selCourse) {
      selCourse.addEventListener("change", () => switchCourse(selCourse.value));
    }
  }

  // === CLOUD SYNC MODAL (SEC-01, BUG-01, BUG-03, BUG-12) ===
  function renderSyncQRCode(url) {
    const container = document.getElementById("qrCodeContainer");
    if (!container || typeof QRCode === "undefined") return;
    container.innerHTML = "";
    try {
      new QRCode(container, {
        text: url,
        width: 170,
        height: 170,
        colorDark: "#0f172a",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
      });
    } catch (e) {
      console.warn("Errore rendering QRCode:", e);
    }
  }

  function updateSyncModalUI() {
    if (!window.QuizCloudSync) return;
    const gistInput = document.getElementById("syncKeyInput");
    const tokenInput = document.getElementById("syncTokenInput");
    const linkText = document.getElementById("mobileDirectLinkText");
    const lastTime = document.getElementById("syncLastTime");

    if (gistInput) gistInput.value = window.QuizCloudSync.getGistId();
    if (tokenInput) {
      tokenInput.value = "";
      tokenInput.placeholder = window.QuizCloudSync.hasToken()
        ? "Token salvato (incolla per sostituirlo)"
        : "GitHub Token (scope gist)";
    }

    // SEC-01: link testuale a schermo SENZA token; QR con token nel solo frammento #
    const safeDisplayUrl = window.QuizCloudSync.getMobileSyncUrl(false);
    const qrUrl = window.QuizCloudSync.getMobileSyncUrl(true);
    if (linkText) {
      linkText.textContent = safeDisplayUrl;
      linkText.title = "Clicca per copiare il link (senza token)";
    }
    renderSyncQRCode(qrUrl);

    const lastTs = localStorage.getItem("quiz_sync_last_ts");
    if (lastTime) {
      if (!window.QuizCloudSync.hasToken()) {
        lastTime.textContent = "Stato: Token GitHub non configurato (solo locale)";
      } else if (lastTs) {
        const d = new Date(Number(lastTs));
        lastTime.textContent = `Ultima sync: ${d.toLocaleTimeString()} (${d.toLocaleDateString()})`;
      } else {
        lastTime.textContent = "Stato: Pronto per la sincronizzazione";
      }
    }

    const devWrap = document.getElementById("syncDevicesList");
    if (devWrap && typeof window.QuizCloudSync.getConnectedDevices === "function") {
      const devs = window.QuizCloudSync.getConnectedDevices();
      if (devs.length === 0) {
        devWrap.textContent = window.QuizCloudSync.hasToken()
          ? "Nessuna sincronizzazione registrata ancora. Premi «Salva nel Cloud»."
          : "Configura il token su questo dispositivo e sul telefono per vedere i dispositivi sincronizzati.";
      } else {
        const now = Date.now();
        const fmtAgo = ts => {
          const mins = Math.max(0, Math.floor((now - ts) / 60000));
          if (mins < 1) return "adesso";
          if (mins < 60) return `${mins} min fa`;
          const hrs = Math.floor(mins / 60);
          if (hrs < 24) return `${hrs} or${hrs === 1 ? "a" : "e"} fa`;
          const days = Math.floor(hrs / 24);
          return `${days} giorn${days === 1 ? "o" : "i"} fa`;
        };
        devWrap.innerHTML = devs.map(d => {
          const curTag = d.isCurrent ? ` <span class="badge badge-primary" style="font-size:0.72rem;">questo</span>` : "";
          return `<div style="display:flex; justify-content:space-between; padding:0.2rem 0;"><span>${Sanitize.escapeHtml(d.label)}${curTag}</span><span class="soft">${fmtAgo(d.lastSeen)}</span></div>`;
        }).join("");
      }
    }
  }

  function initSyncModal() {
    if (!window.QuizCloudSync) return;

    const modal = document.getElementById("syncModal");
    const btnOpen = document.getElementById("btnOpenSyncModal");
    const btnClose = document.getElementById("btnCloseSyncModal");
    const btnSave = document.getElementById("btnSaveSyncKey");
    const btnSaveToken = document.getElementById("btnSaveSyncToken");
    const btnClearToken = document.getElementById("btnClearSyncToken");
    const btnResetDefault = document.getElementById("btnResetDefaultGist");
    const btnPull = document.getElementById("btnManualPull");
    const btnPush = document.getElementById("btnManualPush");
    const linkText = document.getElementById("mobileDirectLinkText");

    function closeModal() {
      if (modal) modal.classList.add("hidden");
      if (lastTriggerElement && typeof lastTriggerElement.focus === "function") {
        lastTriggerElement.focus();
      }
    }

    if (btnOpen) {
      btnOpen.addEventListener("click", () => {
        lastTriggerElement = document.activeElement;
        updateSyncModalUI();
        if (modal) modal.classList.remove("hidden");
        const firstInput = document.getElementById("syncKeyInput");
        if (firstInput) firstInput.focus();
      });
    }

    if (btnClose && modal) {
      btnClose.addEventListener("click", closeModal);
      modal.addEventListener("click", e => {
        if (e.target === modal) closeModal();
      });
    }

    if (btnResetDefault) {
      btnResetDefault.addEventListener("click", () => {
        window.QuizCloudSync.resetToDefaultGist();
        updateSyncModalUI();
        alert("Gist ID predefinito ripristinato.");
      });
    }

    if (btnSave) {
      btnSave.addEventListener("click", async () => {
        const input = document.getElementById("syncKeyInput");
        const k = input ? input.value.trim() : "";
        if (!k || !window.QuizCloudSync.isValidGistId(k)) {
          alert("Inserisci un Gist ID esadecimale valido (20–40 caratteri).");
          return;
        }
        window.QuizCloudSync.setGistId(k);
        updateSyncModalUI();
        alert("Gist ID salvato.");
      });
    }

    if (btnSaveToken) {
      btnSaveToken.addEventListener("click", () => {
        const input = document.getElementById("syncTokenInput");
        const tok = input ? input.value.trim() : "";
        if (!tok) {
          alert("Incolla un Personal Access Token GitHub valido (scope gist).");
          return;
        }
        window.QuizCloudSync.setToken(tok);
        updateSyncModalUI();
        alert("Token salvato localmente nel browser.");
      });
    }

    if (btnClearToken) {
      btnClearToken.addEventListener("click", () => {
        window.QuizCloudSync.setToken("");
        updateSyncModalUI();
        alert("Token rimosso dal browser.");
      });
    }

    if (btnPush) {
      btnPush.addEventListener("click", async () => {
        btnPush.disabled = true;
        btnPush.textContent = "Salvataggio...";
        const res = await window.QuizCloudSync.pushToCloud({ force: true });
        btnPush.disabled = false;
        btnPush.textContent = "⬆️ Salva nel Cloud";
        if (res && res.success) {
          alert("Salvataggio nel Cloud completato!");
        } else {
          alert("Errore salvataggio: " + (res.error || res.reason || ""));
        }
        updateSyncModalUI();
      });
    }

    if (btnPull) {
      btnPull.addEventListener("click", async () => {
        btnPull.disabled = true;
        btnPull.textContent = "Download...";
        const res = await window.QuizCloudSync.pullFromCloud({ force: true });
        btnPull.disabled = false;
        btnPull.textContent = "⬇️ Scarica Ora";
        if (res && res.success) {
          applyRemoteChanges();
          alert("Dati scaricati e sincronizzati dal Cloud!");
        } else {
          alert("Errore download: " + (res.reason || res.error || ""));
        }
        updateSyncModalUI();
      });
    }

    if (linkText) {
      linkText.addEventListener("click", () => {
        const url = window.QuizCloudSync.getMobileSyncUrl(false);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            alert("Link copiato negli appunti (senza token).");
          }).catch(() => prompt("Copia questo link:", url));
        }
      });
    }

    // BUG-03: non sostituire activeSession mentre il quiz è aperto!
    function applyRemoteChanges() {
      const fresh = loadState();
      const quizView = document.getElementById("view-quiz");
      const inQuiz = quizView && !quizView.classList.contains("hidden");
      if (inQuiz && appState.activeSession) {
        appState.questionStats = fresh.questionStats;
        appState.history = fresh.history;
        appState.resetAt = fresh.resetAt;
        appState.closedSessions = fresh.closedSessions;
        persistLocal();
      } else {
        const prevSessId = appState.activeSession ? appState.activeSession.id : null;
        const nextSessId = fresh.activeSession ? fresh.activeSession.id : null;
        appState = fresh;
        if (prevSessId !== nextSessId) stopTimerLoop();
      }
      loadPersistedCustomCourses();
      populateCourseSelect();
      refreshSetupView();
      renderBrowse();
      renderStats();
    }

    // Un solo listener per pull (BUG-03: niente doppia applicazione!)
    window.addEventListener("quiz-cloud-synced", () => {
      applyRemoteChanges();
    });

    window.QuizCloudSync.updateStatusDot();
    window.QuizCloudSync.pullIfStale();

    const triggerStalePull = () => {
      if (document.visibilityState === "visible") {
        window.QuizCloudSync.pullIfStale();
      }
    };
    document.addEventListener("visibilitychange", triggerStalePull);
    window.addEventListener("focus", triggerStalePull);

    // Polling prudente ogni 2 minuti (BUG-01)
    setInterval(() => {
      if (document.visibilityState === "visible" && !document.hidden) {
        window.QuizCloudSync.pullIfStale();
      }
    }, 120000);
  }

  // === INITIALIZATION (ogni blocco isolato in try/catch — BUG-02) ===
  try { populateCourseSelect(); } catch (e) { console.error("Init course select:", e); }
  try { updateCourseHeaderAndBrand(); } catch (e) { console.error("Init header:", e); }
  try { initCategoryAndTypeFilters(); } catch (e) { console.error("Init cat/type filters:", e); }
  try { initTopicCheckboxes(); } catch (e) { console.error("Init topics:", e); }
  try { initBrowseTopicPills(); } catch (e) { console.error("Init browse pills:", e); }
  try { bindSetupAndQuizEvents(); } catch (e) { console.error("Init quiz events:", e); }
  try { bindImportExportAndStatsEvents(); } catch (e) { console.error("Init import/export:", e); }
  try { initSyncModal(); } catch (e) { console.error("Init sync modal:", e); }
  try { refreshSetupView(); } catch (e) { console.error("Init setup view:", e); }

  // Service Worker registration (BUG-14)
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator &&
      (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
