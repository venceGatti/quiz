/**
 * schema.js - Validazione rigorosa di corsi, domande, stato locale e payload cloud
 * Conforme allo Schema 7.3 (SEC-03, SEC-04, BUG-02, INF-01, INF-06).
 */
(function () {
  "use strict";

  const RESERVED_COURSE_IDS = new Set([
    "telecomunicazioni",
    "pajc",
    "normativa_tlc",
    "complementi_tlc",
    "fisica2",
    "analisi2",
    "fisica1"
  ]);
  const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
  const COURSE_ID_RE = /^[a-z0-9_]{2,40}$/;
  const SAFE_IMAGE_PATH_RE = /^data\/img\/[a-z0-9_/-]+\.(png|webp|jpg)$/i;
  const VALID_TYPES = new Set(["mcq", "true_false", "numeric", "open"]);
  const VALID_MCQ_KEYS = new Set(["a", "b", "c", "d", "e", "f"]);
  const VALID_TF_KEYS = new Set(["v", "f"]);
  const VALID_ORIG_KEYS = new Set(["a", "b", "c", "d", "e", "f", "v", "f"]);
  const VALID_DIFFICULTIES = new Set(["facile", "medio", "difficile"]);
  const VALID_CATEGORIES = new Set(["teoria", "esercizi", "gns3"]);

  const MAX_COURSE_BYTES = 2 * 1024 * 1024;
  const MAX_CLOUD_BYTES = 1024 * 1024;
  const MAX_QUESTIONS = 2000;
  const MAX_HISTORY = 100;
  const MAX_CLOSED_SESSIONS = 200;

  function sanitizeHtml(s) {
    return window.QuizSanitize ? window.QuizSanitize.sanitizeHtml(s) : String(s || "");
  }

  function safeKey(k) {
    return typeof k === "string" && k.length > 0 && !FORBIDDEN_KEYS.has(k);
  }

  function isPlainObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function safeNonNegInt(v, fallback = 0) {
    if (typeof v !== "number" || !Number.isFinite(v) || v < 0) return fallback;
    return Math.floor(v);
  }

  function safeNumber(v, fallback = 0) {
    if (typeof v !== "number" || !Number.isFinite(v)) return fallback;
    return v;
  }

  function validateQuestion(raw, validTopicsSet) {
    if (!isPlainObject(raw)) {
      return { ok: false, error: "Domanda non è un oggetto valido." };
    }

    const id = Number(raw.id);
    if (!Number.isInteger(id) || id <= 0) {
      return { ok: false, error: `ID domanda non valido: ${raw.id}` };
    }

    const title = typeof raw.title === "string" ? raw.title.trim() : "";
    if (!title || title.length > 200) {
      return { ok: false, error: `Domanda #${id}: 'title' mancante o > 200 caratteri.` };
    }

    const topic = typeof raw.topic === "string" ? raw.topic.trim() : "";
    if (!safeKey(topic) || (validTopicsSet && !validTopicsSet.has(topic))) {
      return { ok: false, error: `Domanda #${id}: 'topic' ("${topic}") non presente in course.topics.` };
    }

    const qType = typeof raw.type === "string" && raw.type.trim() ? raw.type.trim().toLowerCase() : "mcq";
    if (!VALID_TYPES.has(qType)) {
      return { ok: false, error: `Domanda #${id}: 'type' non valido ("${qType}").` };
    }

    const qRaw = typeof raw.question === "string" ? raw.question.trim() : "";
    if (!qRaw || qRaw.length > 8000) {
      return { ok: false, error: `Domanda #${id}: 'question' mancante o > 8000 caratteri.` };
    }
    const question = sanitizeHtml(qRaw);

    const normOptions = [];
    let correctKey = "";

    if (qType === "mcq") {
      if (!Array.isArray(raw.options) || raw.options.length < 2 || raw.options.length > 6) {
        return { ok: false, error: `Domanda #${id}: 'options' deve contenere tra 2 e 6 elementi.` };
      }
      const seenKeys = new Set();
      for (let i = 0; i < raw.options.length; i++) {
        const opt = raw.options[i];
        if (!isPlainObject(opt)) {
          return { ok: false, error: `Domanda #${id}: opzione #${i + 1} non valida.` };
        }
        const okKey = typeof opt.origKey === "string" ? opt.origKey.trim().toLowerCase() : "";
        if (!VALID_MCQ_KEYS.has(okKey) || seenKeys.has(okKey)) {
          return { ok: false, error: `Domanda #${id}: 'origKey' duplicata o non valida ("${okKey}").` };
        }
        seenKeys.add(okKey);

        const optText = typeof opt.text === "string" ? opt.text.trim() : "";
        if (!optText || optText.length > 2000) {
          return { ok: false, error: `Domanda #${id}: testo opzione "${okKey}" mancante o > 2000 caratteri.` };
        }
        normOptions.push({ origKey: okKey, text: sanitizeHtml(optText) });
      }
      correctKey = typeof raw.correctKey === "string" ? raw.correctKey.trim().toLowerCase() : "";
      if (!seenKeys.has(correctKey)) {
        return { ok: false, error: `Domanda #${id}: 'correctKey' ("${correctKey}") non presente in options.` };
      }
    } else if (qType === "true_false") {
      if (!Array.isArray(raw.options) || raw.options.length !== 2) {
        return { ok: false, error: `Domanda #${id}: 'true_false' richiede esattamente 2 opzioni (v/f).` };
      }
      const seenKeys = new Set();
      for (let i = 0; i < raw.options.length; i++) {
        const opt = raw.options[i];
        if (!isPlainObject(opt)) {
          return { ok: false, error: `Domanda #${id}: opzione #${i + 1} non valida.` };
        }
        const okKey = typeof opt.origKey === "string" ? opt.origKey.trim().toLowerCase() : "";
        if (!VALID_TF_KEYS.has(okKey) || seenKeys.has(okKey)) {
          return { ok: false, error: `Domanda #${id}: 'origKey' true_false non valida ("${okKey}").` };
        }
        seenKeys.add(okKey);
        const optText = typeof opt.text === "string" ? opt.text.trim() : "";
        if (!optText || optText.length > 200) {
          return { ok: false, error: `Domanda #${id}: testo opzione "${okKey}" mancante.` };
        }
        normOptions.push({ origKey: okKey, text: sanitizeHtml(optText) });
      }
      correctKey = typeof raw.correctKey === "string" ? raw.correctKey.trim().toLowerCase() : "";
      if (!VALID_TF_KEYS.has(correctKey)) {
        return { ok: false, error: `Domanda #${id}: 'correctKey' true_false deve essere 'v' o 'f'.` };
      }
    } else if (qType === "numeric") {
      const hasNum = typeof raw.numericAnswer === "number" && Number.isFinite(raw.numericAnswer);
      const hasTxt = typeof raw.answerText === "string" && raw.answerText.trim().length > 0;
      if (!hasNum && !hasTxt) {
        return { ok: false, error: `Domanda #${id}: 'numeric' richiede 'numericAnswer' o 'answerText'.` };
      }
    } else {
      // open: options può essere [] o omesso
    }

    const refs = typeof raw.refs === "string" ? raw.refs.trim() : "";
    if (!refs || refs.length > 200) {
      return { ok: false, error: `Domanda #${id}: 'refs' mancante o > 200 caratteri.` };
    }

    if (!Array.isArray(raw.explanation) || raw.explanation.length < 1 || raw.explanation.length > 20) {
      return { ok: false, error: `Domanda #${id}: 'explanation' deve essere un array di 1–20 stringhe.` };
    }
    const normExpl = [];
    for (let i = 0; i < raw.explanation.length; i++) {
      const p = typeof raw.explanation[i] === "string" ? raw.explanation[i].trim() : "";
      if (!p) {
        return { ok: false, error: `Domanda #${id}: paragrafo spiegazione #${i + 1} vuoto.` };
      }
      normExpl.push(sanitizeHtml(p));
    }

    const difficulty = VALID_DIFFICULTIES.has(raw.difficulty) ? raw.difficulty : "medio";
    const wrongReasons = typeof raw.wrongReasons === "string" && raw.wrongReasons.trim()
      ? sanitizeHtml(raw.wrongReasons.trim())
      : "";
    const sourceNote = typeof raw.sourceNote === "string" && raw.sourceNote.trim()
      ? sanitizeHtml(raw.sourceNote.trim())
      : "";

    const normalized = {
      id: id,
      type: qType,
      title: title,
      topic: topic,
      question: question,
      options: normOptions,
      correctKey: correctKey,
      refs: refs,
      explanation: normExpl,
      difficulty: difficulty,
      custom: Boolean(raw.custom)
    };
    if (qType === "numeric") {
      if (typeof raw.numericAnswer === "number" && Number.isFinite(raw.numericAnswer)) {
        normalized.numericAnswer = raw.numericAnswer;
      }
      if (typeof raw.answerText === "string" && raw.answerText.trim()) {
        normalized.answerText = raw.answerText.trim().slice(0, 200);
      }
      if (typeof raw.tolerance === "number" && Number.isFinite(raw.tolerance) && raw.tolerance >= 0) {
        normalized.tolerance = raw.tolerance;
      }
      if (typeof raw.unit === "string" && raw.unit.trim()) {
        normalized.unit = raw.unit.trim().slice(0, 40);
      }
    }
    if (wrongReasons) normalized.wrongReasons = wrongReasons;
    if (sourceNote) normalized.sourceNote = sourceNote;
    if (typeof raw.category === "string" && VALID_CATEGORIES.has(raw.category.trim().toLowerCase())) {
      normalized.category = raw.category.trim().toLowerCase();
    }
    if (raw.keepOptionOrder === true) normalized.keepOptionOrder = true;
    if (raw.image !== undefined && raw.image !== null && raw.image !== "") {
      if (typeof raw.image !== "string" || !SAFE_IMAGE_PATH_RE.test(raw.image.trim())) {
        return { ok: false, error: `Domanda #${id}: percorso 'image' non sicuro o non valido.` };
      }
      normalized.image = raw.image.trim();
    }

    return { ok: true, normalized: normalized };
  }

  function validateCourse(raw, opts) {
    const options = opts || {};
    const requireUserPrefix = Boolean(options.requireUserPrefix);
    const forbidReserved = options.forbidReserved !== false;

    if (!isPlainObject(raw)) {
      return { ok: false, error: "Il file corso deve essere un oggetto JSON." };
    }

    if (options.rawByteLength && options.rawByteLength > MAX_COURSE_BYTES) {
      return { ok: false, error: "Il file corso supera il limite massimo di 2 MB." };
    }

    const cid = typeof raw.course_id === "string" ? raw.course_id.trim() : "";
    if (!safeKey(cid) || !COURSE_ID_RE.test(cid)) {
      return { ok: false, error: `'course_id' non valido ("${cid}"). Usa 2–40 caratteri [a-z0-9_].` };
    }
    if (forbidReserved && RESERVED_COURSE_IDS.has(cid)) {
      return { ok: false, error: `Il 'course_id' "${cid}" è riservato a un corso ufficiale e non può essere sovrascritto.` };
    }
    if (requireUserPrefix && !cid.startsWith("user_")) {
      return { ok: false, error: `I corsi personali devono avere 'course_id' con prefisso "user_" (ricevuto "${cid}").` };
    }

    const courseTitle = typeof raw.course_title === "string" ? raw.course_title.trim() : cid;
    if (!courseTitle || courseTitle.length > 120) {
      return { ok: false, error: "'course_title' deve avere al massimo 120 caratteri." };
    }

    const courseBadge = typeof raw.course_badge === "string" && raw.course_badge.trim()
      ? raw.course_badge.trim().slice(0, 12)
      : cid.toUpperCase().slice(0, 4);

    if (!isPlainObject(raw.topics) || Object.keys(raw.topics).length === 0) {
      return { ok: false, error: "'topics' deve essere una mappa non vuota chiave -> etichetta." };
    }
    const cleanTopics = Object.create(null);
    const validTopicsSet = new Set();
    for (const [k, v] of Object.entries(raw.topics)) {
      if (!safeKey(k) || typeof v !== "string" || !v.trim()) {
        return { ok: false, error: `Argomento non valido in 'topics': "${k}".` };
      }
      cleanTopics[k] = v.trim().slice(0, 120);
      validTopicsSet.add(k);
    }

    if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
      return { ok: false, error: "'questions' deve essere un array non vuoto." };
    }
    if (raw.questions.length > MAX_QUESTIONS) {
      return { ok: false, error: `Troppi quesiti (${raw.questions.length} > limite ${MAX_QUESTIONS}).` };
    }

    const seenIds = new Set();
    const normQuestions = [];
    for (let i = 0; i < raw.questions.length; i++) {
      const res = validateQuestion(raw.questions[i], validTopicsSet);
      if (!res.ok) return res;
      if (seenIds.has(res.normalized.id)) {
        return { ok: false, error: `ID domanda duplicato nel corso: #${res.normalized.id}.` };
      }
      seenIds.add(res.normalized.id);
      normQuestions.push(res.normalized);
    }

    const plainTopics = {};
    for (const k of validTopicsSet) plainTopics[k] = cleanTopics[k];

    return {
      ok: true,
      normalized: {
        course_id: cid,
        course_title: courseTitle,
        course_badge: courseBadge,
        version: typeof raw.version === "string" ? raw.version.slice(0, 20) : "1.0.0",
        topics: plainTopics,
        questions: normQuestions
      }
    };
  }

  function normalizeQuestionStats(rawStats, validIdsSet) {
    const out = {};
    if (!isPlainObject(rawStats)) return out;
    const keys = Object.keys(rawStats);
    if (keys.length > MAX_QUESTIONS * 2) return out;

    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!safeKey(k)) continue;
      const numId = Number(k);
      if (!Number.isInteger(numId) || numId <= 0) continue;
      if (validIdsSet && !validIdsSet.has(numId)) continue;

      const s = rawStats[k];
      if (!isPlainObject(s)) continue;
      const attempts = safeNonNegInt(s.attempts, 0);
      const correct = Math.min(attempts, safeNonNegInt(s.correct, 0));
      const streak = Math.min(correct, safeNonNegInt(s.streak, 0));
      const bookmarked = Boolean(s.bookmarked);
      const lastWrong = attempts > 0 ? Boolean(s.lastWrong) : false;
      const updatedAt = safeNonNegInt(s.updatedAt, 0);

      // INF-04: non conservare voci completamente vuote
      if (attempts === 0 && !bookmarked && updatedAt === 0) continue;

      out[String(numId)] = {
        attempts: attempts,
        correct: correct,
        lastWrong: lastWrong,
        streak: streak,
        bookmarked: bookmarked,
        updatedAt: updatedAt
      };
    }
    return out;
  }

  function normalizeHistory(rawHistory) {
    if (!Array.isArray(rawHistory)) return [];
    const out = [];
    for (let i = 0; i < rawHistory.length && out.length < MAX_HISTORY; i++) {
      const h = rawHistory[i];
      if (!isPlainObject(h)) continue;
      const finishedAt = safeNonNegInt(h.finishedAt, 0);
      const total = safeNonNegInt(h.total, 0);
      if (finishedAt <= 0 || total <= 0) continue;
      const correctCount = Math.min(total, safeNonNegInt(h.correctCount, 0));
      const wrongCount = Math.min(total - correctCount, safeNonNegInt(h.wrongCount, 0));
      const blankCount = Math.max(0, total - correctCount - wrongCount);
      const rawScore = Math.max(0, safeNumber(h.rawScore, correctCount));
      const pct = Math.max(0, Math.min(100, safeNumber(h.pct, (rawScore / total) * 100)));
      const grade30 = Math.max(0, Math.min(30, safeNumber(h.grade30, Math.round((rawScore / total) * 30 * 10) / 10)));
      out.push({
        finishedAt: finishedAt,
        feedbackMode: h.feedbackMode === "exam" ? "exam" : "study",
        scoring: h.scoring === "penalty" ? "penalty" : "standard",
        durationSec: safeNonNegInt(h.durationSec, 0),
        total: total,
        correctCount: correctCount,
        wrongCount: wrongCount,
        blankCount: blankCount,
        rawScore: rawScore,
        pct: Math.round(pct * 10) / 10,
        grade30: grade30
      });
    }
    return out;
  }

  function normalizeActiveSession(rawSess, validIdsSet) {
    if (!isPlainObject(rawSess)) return null;
    if (!Array.isArray(rawSess.items) || rawSess.items.length === 0 || rawSess.items.length > MAX_QUESTIONS) {
      return null;
    }

    const normItems = [];
    for (let i = 0; i < rawSess.items.length; i++) {
      const it = rawSess.items[i];
      if (!isPlainObject(it)) return null;
      const qid = Number(it.qid);
      if (!Number.isInteger(qid) || qid <= 0) return null;
      if (validIdsSet && !validIdsSet.has(qid)) return null;

      if (!Array.isArray(it.optionOrder) || it.optionOrder.length > 6) return null;
      const orderSet = new Set(it.optionOrder);
      if (orderSet.size !== it.optionOrder.length) return null;
      for (const k of orderSet) {
        if (!VALID_ORIG_KEYS.has(k)) return null;
      }

      const sel = it.selectedOrigKey === null || it.selectedOrigKey === undefined
        ? null
        : (VALID_ORIG_KEYS.has(it.selectedOrigKey) ? it.selectedOrigKey : null);

      const normItem = {
        qid: qid,
        optionOrder: it.optionOrder.slice(),
        selectedOrigKey: sel,
        flagged: Boolean(it.flagged),
        locked: Boolean(it.locked)
      };
      if (typeof it.userAnswerText === "string") {
        normItem.userAnswerText = it.userAnswerText.slice(0, 4000);
      }
      if (it.selfGrade === "correct" || it.selfGrade === "wrong") {
        normItem.selfGrade = it.selfGrade;
      }
      if (it.revealed === true) {
        normItem.revealed = true;
      }
      normItems.push(normItem);
    }

    const startedAt = safeNonNegInt(rawSess.startedAt, Date.now());
    const id = typeof rawSess.id === "string" && rawSess.id.length > 0 && rawSess.id.length <= 64
      ? rawSess.id
      : `sess_${startedAt}`;
    const currentIndex = Math.min(normItems.length - 1, safeNonNegInt(rawSess.currentIndex, 0));
    const elapsedSec = safeNonNegInt(rawSess.elapsedSec, 0);
    const accumulatedMs = safeNonNegInt(rawSess.accumulatedMs, elapsedSec * 1000);

    const validScoring = new Set(["standard", "penalty", "pajc10", "severe", "normativa", "analisi6", "custom"]);
    const scoring = validScoring.has(rawSess.scoring) ? rawSess.scoring : "standard";
    let scoringConfig = null;
    if (isPlainObject(rawSess.scoringConfig)) {
      const sc = rawSess.scoringConfig;
      const numOr = (v, fb) => (typeof v === "number" && Number.isFinite(v) ? v : fb);
      scoringConfig = {
        correct: numOr(sc.correct, 1),
        wrong: numOr(sc.wrong, 0),
        blank: numOr(sc.blank, 0),
        scale: Math.max(1, Math.min(110, numOr(sc.scale, 30))),
        pass: Math.max(0, Math.min(110, numOr(sc.pass, 18)))
      };
    }

    const sessOut = {
      id: id,
      startedAt: startedAt,
      elapsedSec: elapsedSec,
      accumulatedMs: accumulatedMs,
      lastTickAt: safeNonNegInt(rawSess.lastTickAt, startedAt),
      feedbackMode: rawSess.feedbackMode === "exam" ? "exam" : "study",
      scoring: scoring,
      timerTotalSec: safeNonNegInt(rawSess.timerTotalSec, 0),
      currentIndex: currentIndex,
      items: normItems
    };
    if (scoringConfig) sessOut.scoringConfig = scoringConfig;
    return sessOut;
  }

  function normalizeClosedSessions(rawClosed) {
    if (!Array.isArray(rawClosed)) return [];
    const out = [];
    const seen = new Set();
    for (let i = 0; i < rawClosed.length && out.length < MAX_CLOSED_SESSIONS; i++) {
      const id = rawClosed[i];
      if (typeof id === "string" && id.length > 0 && id.length <= 64 && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  }

  function normalizeCourseState(raw, validIdsSet) {
    if (!isPlainObject(raw)) {
      return { questionStats: {}, history: [], activeSession: null, resetAt: 0, closedSessions: [] };
    }
    const closedSessions = normalizeClosedSessions(raw.closedSessions);
    let activeSession = normalizeActiveSession(raw.activeSession, validIdsSet);
    if (activeSession && closedSessions.includes(activeSession.id)) {
      activeSession = null;
    }
    return {
      questionStats: normalizeQuestionStats(raw.questionStats, validIdsSet),
      history: normalizeHistory(raw.history),
      activeSession: activeSession,
      resetAt: safeNonNegInt(raw.resetAt, 0),
      closedSessions: closedSessions
    };
  }

  function validateCloudPayload(raw, allowedCourseIdsSet) {
    if (!isPlainObject(raw)) {
      return { ok: false, error: "Payload cloud non è un oggetto JSON." };
    }

    let serializedSize = 0;
    try {
      serializedSize = JSON.stringify(raw).length;
    } catch (e) {
      return { ok: false, error: "Payload cloud non serializzabile." };
    }
    if (serializedSize > MAX_CLOUD_BYTES) {
      return { ok: false, error: "Payload cloud supera 1 MB." };
    }

    const version = Number(raw.version);
    if (version !== 2 && version !== 3) {
      return { ok: false, error: `Versione payload cloud non supportata: ${raw.version}` };
    }

    if (!isPlainObject(raw.courses)) {
      return { ok: false, error: "Campo 'courses' mancante o non valido nel payload cloud." };
    }

    const courseKeys = Object.keys(raw.courses);
    if (courseKeys.length > 50) {
      return { ok: false, error: "Troppi corsi nel payload cloud." };
    }

    // Valida customCourses prima (solo prefisso user_, mai riservati)
    const cleanCustomCourses = {};
    if (raw.customCourses !== undefined) {
      if (!isPlainObject(raw.customCourses)) {
        return { ok: false, error: "'customCourses' non valido nel payload cloud." };
      }
      const customKeys = Object.keys(raw.customCourses);
      if (customKeys.length > 20) {
        return { ok: false, error: "Troppi customCourses nel payload cloud." };
      }
      for (let i = 0; i < customKeys.length; i++) {
        const ck = customKeys[i];
        if (!safeKey(ck) || RESERVED_COURSE_IDS.has(ck) || !ck.startsWith("user_")) {
          return { ok: false, error: `ID customCourse non consentito dal cloud: "${ck}".` };
        }
        const cRes = validateCourse(raw.customCourses[ck], { requireUserPrefix: true, forbidReserved: true });
        if (!cRes.ok) {
          return { ok: false, error: `customCourse "${ck}" non valido: ${cRes.error}` };
        }
        if (cRes.normalized.course_id !== ck) {
          return { ok: false, error: `Chiave customCourse "${ck}" diversa da course_id.` };
        }
        cleanCustomCourses[ck] = cRes.normalized;
      }
    }

    const permitted = new Set(RESERVED_COURSE_IDS);
    if (allowedCourseIdsSet) {
      allowedCourseIdsSet.forEach(id => permitted.add(id));
    }
    Object.keys(cleanCustomCourses).forEach(id => permitted.add(id));

    const cleanCourses = {};
    for (let i = 0; i < courseKeys.length; i++) {
      const cid = courseKeys[i];
      if (!safeKey(cid) || !permitted.has(cid)) {
        return { ok: false, error: `Corso non autorizzato nel payload cloud: "${cid}".` };
      }
      const cState = raw.courses[cid];
      if (!isPlainObject(cState)) {
        return { ok: false, error: `Stato corso "${cid}" non valido.` };
      }
      // Controllo severo su chiavi proibite / tipi ostili in questionStats
      if (cState.questionStats !== undefined) {
        if (!isPlainObject(cState.questionStats)) {
          return { ok: false, error: `questionStats di "${cid}" non valido.` };
        }
        const qKeys = Object.keys(cState.questionStats);
        if (qKeys.length > MAX_QUESTIONS * 2) {
          return { ok: false, error: `Troppe voci questionStats in "${cid}".` };
        }
        for (let j = 0; j < qKeys.length; j++) {
          const qk = qKeys[j];
          if (!safeKey(qk)) {
            return { ok: false, error: `Chiave proibita in questionStats: "${qk}".` };
          }
          const qv = cState.questionStats[qk];
          if (!isPlainObject(qv)) {
            return { ok: false, error: `Voce statistica non valida per #${qk}.` };
          }
          if ((qv.attempts !== undefined && (typeof qv.attempts !== "number" || qv.attempts < 0)) ||
              (qv.correct !== undefined && (typeof qv.correct !== "number" || qv.correct < 0))) {
            return { ok: false, error: `Valori numerici non validi in questionStats #${qk}.` };
          }
        }
      }
      cleanCourses[cid] = normalizeCourseState(cState, null);
    }

    const cleanDevices = {};
    if (raw.devices !== undefined && isPlainObject(raw.devices)) {
      const devKeys = Object.keys(raw.devices).slice(0, 12);
      for (let i = 0; i < devKeys.length; i++) {
        const dk = devKeys[i];
        if (!safeKey(dk) || !/^[A-Za-z0-9_-]{4,40}$/.test(dk)) continue;
        const dv = raw.devices[dk];
        if (!isPlainObject(dv)) continue;
        const label = typeof dv.label === "string" && dv.label.trim() ? dv.label.trim().slice(0, 48) : "Dispositivo";
        const lastSeen = safeNonNegInt(dv.lastSeen, 0);
        if (lastSeen > 0) {
          cleanDevices[dk] = { label: label, lastSeen: lastSeen };
        }
      }
    }

    return {
      ok: true,
      normalized: {
        version: 3,
        lastUpdated: safeNonNegInt(raw.lastUpdated, 0),
        courses: cleanCourses,
        customCourses: cleanCustomCourses,
        devices: cleanDevices
      }
    };
  }

  window.QuizSchema = {
    RESERVED_COURSE_IDS: RESERVED_COURSE_IDS,
    MAX_COURSE_BYTES: MAX_COURSE_BYTES,
    MAX_CLOUD_BYTES: MAX_CLOUD_BYTES,
    MAX_QUESTIONS: MAX_QUESTIONS,
    MAX_HISTORY: MAX_HISTORY,
    validateQuestion: validateQuestion,
    validateCourse: validateCourse,
    normalizeCourseState: normalizeCourseState,
    validateCloudPayload: validateCloudPayload
  };
})();
