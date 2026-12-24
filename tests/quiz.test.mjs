import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { JSDOM } from "jsdom";

const ROOT = path.resolve(import.meta.dirname, "..");

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || "/").split("?")[0].split("#")[0];
      const rel = cleanUrl === "/" ? "index.html" : cleanUrl.replace(/^\/+/, "");
      const filePath = path.join(ROOT, rel);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      const mime = {
        ".html": "text/html; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".png": "image/png"
      }[ext] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": mime });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function createAppDom(baseUrl, { preStorage = {}, fetchImpl = null, confirmVal = true } = {}) {
  const errors = [];
  const fetchCalls = [];
  const dom = await JSDOM.fromURL(`${baseUrl}/index.html`, {
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    beforeParse(window) {
      window.addEventListener("error", e => errors.push(e.error || e.message));
      window.alert = () => {};
      window.confirm = () => confirmVal;
      window.prompt = () => null;
      window.URL.createObjectURL = () => "blob:test";
      window.URL.revokeObjectURL = () => {};
      Object.entries(preStorage).forEach(([k, v]) => {
        window.localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
      });
      window.fetch = async (url, opts = {}) => {
        fetchCalls.push({ url: String(url), method: opts.method || "GET", headers: opts.headers || {}, body: opts.body });
        if (fetchImpl) return fetchImpl(url, opts);
        return {
          ok: true,
          status: 200,
          headers: { get: () => null },
          json: async () => ({ files: {} }),
          text: async () => "{}"
        };
      };
    }
  });
  await new Promise(r => setTimeout(r, 250));
  return { dom, window: dom.window, document: dom.window.document, errors, fetchCalls };
}

test("SEC-01: nessun token o fromCharCode nei file sorgente", () => {
  const filesToScan = [
    "index.html",
    "js/sync.js",
    "js/app.js",
    "js/sanitize.js",
    "js/schema.js",
    "server.py",
    "sync_upstream.py"
  ];
  const forbiddenRe = /gho_|ghp_|github_pat_|fromCharCode|charCodeAt/;
  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.equal(forbiddenRe.test(content), false, `Trovato pattern vietato in ${rel}`);
  }
});

test("Suite completa JSDOM (SEC-02..04, BUG-01..07, INF-01..04)", async (t) => {
  const { server, url } = await startStaticServer();
  t.after(() => server.close());

  await t.test("SEC-02: payload XSS onerror sanitizzato in tutti i campi", async () => {
    const payload = `<img src=x onerror="window.__pwned=localStorage.getItem('quiz_sync_github_token')">Test`;
    const { dom, window, document } = await createAppDom(url, {
      preStorage: { quiz_sync_github_token: "test_secret_token_123" }
    });
    try {
      const clean = window.QuizSanitize.sanitizeHtml(payload);
      assert.equal(clean.includes("onerror"), false);
      assert.equal(clean.includes("<img"), false);
      const stripped = window.QuizSanitize.stripHtmlSafe(payload);
      assert.equal(window.__pwned, undefined);
      assert.ok(stripped.includes("Test"));

      // Valida un corso ostile con payload in 8 campi
      const hostileCourse = {
        course_id: "user_xss_test",
        course_title: payload,
        topics: { t1: payload },
        questions: [{
          id: 1,
          title: payload,
          topic: "t1",
          question: payload,
          options: [
            { origKey: "a", text: payload },
            { origKey: "b", text: "B" },
            { origKey: "c", text: "C" },
            { origKey: "d", text: "D" }
          ],
          correctKey: "a",
          refs: payload,
          explanation: [payload],
          wrongReasons: payload,
          sourceNote: payload,
          difficulty: "facile",
          custom: true
        }]
      };
      const v = window.QuizSchema.validateCourse(hostileCourse, { requireUserPrefix: true });
      assert.equal(v.ok, true);
      const q = v.normalized.questions[0];
      const div = document.createElement("div");
      div.innerHTML = q.question + q.options[0].text + q.explanation[0] + q.wrongReasons + q.sourceNote;
      document.body.appendChild(div);
      assert.equal(div.querySelectorAll("[onerror], img, script").length, 0);
      assert.equal(window.__pwned, undefined);
    } finally {
      dom.window.close();
    }
  });

  await t.test("SEC-03: mergeStateData rifiuta payload ostili senza scrivere in localStorage", async () => {
    const { dom, window } = await createAppDom(url);
    try {
      const hostilePayloads = [
        // Id riservato in customCourses
        { version: 2, courses: {}, customCourses: { telecomunicazioni: { course_id: "telecomunicazioni", questions: [] } } },
        // Corso non autorizzato
        { version: 2, courses: { evil_arbitrary_key: { questionStats: {}, history: [], activeSession: null } } },
        // Numeri negativi
        { version: 2, courses: { telecomunicazioni: { questionStats: { "1": { attempts: -5, correct: 1 } }, history: [] } } },
        // Stringhe al posto di numeri
        { version: 2, courses: { telecomunicazioni: { questionStats: { "1": { attempts: "abc", correct: 0 } }, history: [] } } },
        // Chiave __proto__ esplicita via JSON.parse
        JSON.parse('{"version":2,"courses":{"telecomunicazioni":{"questionStats":{"__proto__":{"attempts":1,"correct":1}},"history":[]}}}')
      ];
      for (const p of hostilePayloads) {
        const changed = window.QuizCloudSync.mergeStateData(p);
        assert.equal(changed, false);
      }
      assert.equal(window.localStorage.getItem("quiz_state_evil_arbitrary_key"), null);
    } finally {
      dom.window.close();
    }
  });

  await t.test("SEC-04: validateCourse rifiuta duplicati, <2 opzioni, correctKey assente e id riservati", async () => {
    const { dom, window } = await createAppDom(url);
    try {
      const baseQ = (id) => ({
        id, title: "T", topic: "t1", question: "Q?",
        options: [
          { origKey: "a", text: "A" }, { origKey: "b", text: "B" },
          { origKey: "c", text: "C" }, { origKey: "d", text: "D" }
        ],
        correctKey: "a", refs: "R", explanation: ["E"], difficulty: "facile", custom: true
      });
      // Id riservato
      assert.equal(window.QuizSchema.validateCourse({ course_id: "pajc", topics: { t1: "T1" }, questions: [baseQ(1)] }, { requireUserPrefix: true }).ok, false);
      assert.equal(window.QuizSchema.validateCourse({ course_id: "normativa_tlc", topics: { t1: "T1" }, questions: [baseQ(1)] }, { requireUserPrefix: true }).ok, false);
      // Id duplicati
      assert.equal(window.QuizSchema.validateCourse({ course_id: "user_dup", topics: { t1: "T1" }, questions: [baseQ(1), baseQ(1)] }, { requireUserPrefix: true }).ok, false);
      // < 2 opzioni (1 sola opzione)
      const q1 = baseQ(1); q1.options = [q1.options[0]];
      assert.equal(window.QuizSchema.validateCourse({ course_id: "user_1opt", topics: { t1: "T1" }, questions: [q1] }, { requireUserPrefix: true }).ok, false);
      // 3 opzioni è ora valido (es. Normativa TLC)
      const q3 = baseQ(1); q3.options.pop();
      assert.equal(window.QuizSchema.validateCourse({ course_id: "user_3opt", topics: { t1: "T1" }, questions: [q3] }, { requireUserPrefix: true }).ok, true);
      // correctKey inesistente
      const qBadCk = baseQ(1); qBadCk.correctKey = "z";
      assert.equal(window.QuizSchema.validateCourse({ course_id: "user_ck", topics: { t1: "T1" }, questions: [qBadCk] }, { requireUserPrefix: true }).ok, false);
    } finally {
      dom.window.close();
    }
  });

  await t.test("BUG-01: 0 PATCH durante sessione aperta senza risposte; 1 PATCH dopo risposta", async () => {
    const { dom, window, document, fetchCalls } = await createAppDom(url, {
      preStorage: {
        quiz_sync_github_token: "pat_valid_for_test",
        quiz_sync_sec01_migrated_v1: "1"
      }
    });
    try {
      // Avvia sessione
      document.getElementById("btnStartQuiz").click();
      // Aspetta 2.2 s (2 tick timer) — con il vecchio codice avrebbe fatto 2+ PATCH!
      await new Promise(r => setTimeout(r, 2200));
      const patchesBeforeAnswer = fetchCalls.filter(c => c.method === "PATCH");
      assert.equal(patchesBeforeAnswer.length, 0, "Nessun PATCH deve partire dal timer!");

      // Risponde alla prima domanda e forza flush
      const firstOpt = document.querySelector("#quizOptions .option-btn");
      assert.ok(firstOpt);
      firstOpt.click();
      window.QuizCloudSync.flush();
      await new Promise(r => setTimeout(r, 100));
      const patchesAfterAnswer = fetchCalls.filter(c => c.method === "PATCH");
      assert.equal(patchesAfterAnswer.length, 1, "Deve partire 1 PATCH dopo una risposta!");
    } finally {
      dom.window.close();
    }
  });

  await t.test("BUG-02 & INF-02: stati corrotti non mandano in crash l'app e creano backup", async () => {
    // 1. JSON troncato -> backup + banner visibile + Sync apribile
    {
      const { dom, window, document, errors } = await createAppDom(url, {
        preStorage: { quiz_state_telecomunicazioni: '{"questionStats": ' }
      });
      try {
        assert.equal(errors.length, 0);
        const banner = document.getElementById("systemAlertBanner");
        assert.equal(banner.classList.contains("hidden"), false);
        const backupKeys = Object.keys(window.localStorage).filter(k => k.startsWith("quiz_state_telecomunicazioni__corrupt_"));
        assert.equal(backupKeys.length, 1);
        document.getElementById("btnOpenSyncModal").click();
        assert.equal(document.getElementById("syncModal").classList.contains("hidden"), false);
      } finally {
        dom.window.close();
      }
    }
    // 2. activeSession senza items + history.rawScore non numerico + qid inesistente
    {
      const { dom, document, errors } = await createAppDom(url, {
        preStorage: {
          quiz_state_telecomunicazioni: {
            questionStats: {},
            history: [{ finishedAt: Date.now(), total: 10, rawScore: "NOT_A_NUMBER", grade30: 18 }],
            activeSession: { startedAt: Date.now() }
          }
        }
      });
      try {
        assert.equal(errors.length, 0);
        document.querySelector('.tab-btn[data-tab="stats"]').click();
        assert.equal(errors.length, 0);
      } finally {
        dom.window.close();
      }
    }
  });

  await t.test("BUG-03 & BUG-04: sync remoto e cambio corso non rompono la sessione attiva", async () => {
    const { dom, window, document, errors } = await createAppDom(url, { confirmVal: true });
    try {
      document.getElementById("btnStartQuiz").click();
      const beforeTitle = document.getElementById("quizQuestionTitle").textContent;

      // BUG-03: simula arrivo evento sync con sessione remota diversa
      window.dispatchEvent(new window.CustomEvent("quiz-cloud-synced", { detail: {} }));
      assert.equal(document.getElementById("quizQuestionTitle").textContent, beforeTitle);

      // BUG-04: cambio corso a PAJC -> deve tornare alla vista setup senza errori
      const sel = document.getElementById("courseSelect");
      sel.value = "pajc";
      sel.dispatchEvent(new window.Event("change"));
      assert.equal(document.getElementById("view-setup").classList.contains("hidden"), false);
      assert.equal(document.getElementById("view-quiz").classList.contains("hidden"), true);
      assert.equal(errors.length, 0);
    } finally {
      dom.window.close();
    }
  });

  await t.test("BUG-05: filtri componibili (Origine x Stato x Difficoltà x Argomenti x Quantità) + devices merge", async () => {
    const { dom, window, document } = await createAppDom(url);
    try {
      const qs = window.QUIZ_COURSES.telecomunicazioni.questions;
      const expected = qs.filter(q => !q.custom && (q.difficulty || "medio") === "facile" && q.topic === "fondamenti").length;

      // Imposta "Tutte le corrispondenti" (limit=0)
      document.querySelector('#limitModePills .pill[data-limit="0"]').click();
      // Seleziona Solo Ufficiali
      document.querySelector('#originModePills .pill[data-origin="official"]').click();
      // Disattiva Intermedio e Avanzato lasciando solo Base
      document.querySelector('#difficultyModePills .pill[data-diff="medio"]').click();
      document.querySelector('#difficultyModePills .pill[data-diff="difficile"]').click();
      // Deseleziona tutti gli argomenti tranne "fondamenti"
      document.querySelectorAll('#topicCheckboxes input').forEach(inp => {
        if (inp.value !== "fondamenti" && inp.checked) {
          inp.checked = false;
          inp.dispatchEvent(new window.Event("change"));
        }
      });

      const badgeText = document.getElementById("matchingCountBadge").textContent;
      assert.ok(badgeText.startsWith(`${expected} `), `Atteso ${expected}, ottenuto: ${badgeText}`);

      // Verifica merge sicuro del campo devices (zero overhead API)
      const ok = window.QuizCloudSync.mergeStateData({
        version: 3,
        lastUpdated: Date.now(),
        courses: { telecomunicazioni: { questionStats: {}, history: [], activeSession: null, resetAt: 0, closedSessions: [] } },
        devices: {
          dev_phone01: { label: "iPhone · Safari", lastSeen: Date.now() - 60000 }
        }
      });
      assert.equal(ok, true);
      const devs = window.QuizCloudSync.getConnectedDevices();
      assert.ok(devs.some(d => d.id === "dev_phone01" && d.label === "iPhone · Safari"));
    } finally {
      dom.window.close();
    }
  });

  await t.test("BUG-06: scorciatoie ignorano Ctrl/Meta/Alt", async () => {
    const { dom, window, document } = await createAppDom(url);
    try {
      document.getElementById("btnStartQuiz").click();
      const flagBtn = document.getElementById("btnFlagQ");
      const bmBtn = document.getElementById("btnBookmarkQ");
      document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "f", ctrlKey: true, bubbles: true }));
      document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "b", metaKey: true, bubbles: true }));
      assert.equal(flagBtn.classList.contains("btn-primary"), false);
      assert.equal(bmBtn.classList.contains("btn-primary"), false);
    } finally {
      dom.window.close();
    }
  });

  await t.test("INF-01 & INF-04: tombstone resetAt/closedSessions e getQStat read-only", async () => {
    const { dom, window } = await createAppDom(url);
    try {
      // INF-04: dopo il solo caricamento, questionStats non deve avere 476 voci a zero
      const rawInit = JSON.parse(window.localStorage.getItem("quiz_state_telecomunicazioni") || "{}");
      assert.equal(Object.keys(rawInit.questionStats || {}).length, 0);

      // INF-01a: dispositivo A azzera a t=2000; remoto stale ha dati a t=1000 -> restano vuoti
      window.localStorage.setItem("quiz_state_telecomunicazioni", JSON.stringify({
        questionStats: {}, history: [], activeSession: null, resetAt: 2000, closedSessions: ["sess_done_1"]
      }));
      window.localStorage.setItem("quiz_local_last_edit_ts", "2000");

      const staleRemote = {
        version: 2,
        lastUpdated: 1000,
        courses: {
          telecomunicazioni: {
            questionStats: { "1": { attempts: 7, correct: 5, lastWrong: false, streak: 2, bookmarked: true } },
            history: [{ finishedAt: 1000, total: 10, correctCount: 8, wrongCount: 2, blankCount: 0, rawScore: 8, pct: 80, grade30: 24 }],
            activeSession: {
              id: "sess_done_1", startedAt: 900, elapsedSec: 10, lastTickAt: 950,
              feedbackMode: "study", scoring: "standard", timerTotalSec: 0, currentIndex: 0,
              items: [{ qid: 1, optionOrder: ["a", "b", "c", "d"], selectedOrigKey: null, flagged: false, locked: false }]
            }
          }
        }
      };

      window.QuizCloudSync.mergeStateData(staleRemote);
      const after = JSON.parse(window.localStorage.getItem("quiz_state_telecomunicazioni"));
      assert.equal(Object.keys(after.questionStats).length, 0, "Le statistiche azzerate non devono risorgere");
      assert.equal(after.history.length, 0, "Lo storico azzerato non deve risorgere");
      assert.equal(after.activeSession, null, "La sessione chiusa non deve risorgere");
    } finally {
      dom.window.close();
    }
  });

  await t.test("SHUFFLE: mescolatura stratificata copre tutti i topic/difficoltà/origini ed evita cluster", async () => {
    const { dom, window } = await createAppDom(url);
    try {
      const qs = window.QUIZ_COURSES.telecomunicazioni.questions;
      const out = window.QuizShuffle.smartSelectAndShuffle(qs, {
        limit: 15,
        getStatusBucket: q => (q.id % 3 === 0 ? "wrong" : (q.id % 2 === 0 ? "unseen" : "seen"))
      });
      assert.equal(out.length, 15);

      const topicsSeen = new Set(out.map(q => q.topic));
      const diffsSeen = new Set(out.map(q => q.difficulty || "medio"));
      const originsSeen = new Set(out.map(q => q.custom ? "custom" : "official"));
      assert.equal(topicsSeen.size, 5, "Tutte e 5 le aree devono comparire in 15 domande");
      assert.equal(diffsSeen.size, 3, "Tutte e 3 le difficoltà devono comparire in 15 domande");
      assert.equal(originsSeen.size, 2, "Sia Ufficiali sia Aggiunte devono comparire");

      let adjacentSameTopic = 0;
      for (let i = 1; i < out.length; i++) {
        if (out[i].topic === out[i - 1].topic) adjacentSameTopic += 1;
      }
      assert.equal(adjacentSameTopic, 0, "Nessuna coppia consecutiva dello stesso argomento");

      // Adattamento mono-topic: se l'utente filtra su 1 solo capitolo, diversifica su difficoltà e origine
      const singleTopic = qs.filter(q => q.topic === "fondamenti");
      const outMono = window.QuizShuffle.smartSelectAndShuffle(singleTopic, { limit: 12 });
      assert.equal(outMono.length, 12);
      assert.ok(new Set(outMono.map(q => q.difficulty || "medio")).size >= 2);
      assert.equal(new Set(outMono.map(q => q.custom ? "custom" : "official")).size, 2);
    } finally {
      dom.window.close();
    }
  });

  await t.test("SCORING: punteggio personalizzato (+2 / -0.5 / 0 su scala /20)", async () => {
    const { dom, window, document } = await createAppDom(url, { confirmVal: true });
    try {
      const sel = document.getElementById("optScoring");
      sel.value = "custom";
      sel.dispatchEvent(new window.Event("change"));
      assert.equal(document.getElementById("customScoringPanel").classList.contains("hidden"), false);

      const setVal = (id, val) => {
        const el = document.getElementById(id);
        el.value = String(val);
        el.dispatchEvent(new window.Event("input"));
      };
      setVal("scoreCustomCorrect", 2);
      setVal("scoreCustomWrong", -0.5);
      setVal("scoreCustomBlank", 0);
      setVal("scoreCustomScale", 20);
      setVal("scoreCustomPass", 12);

      // Imposta 4 domande
      const limInp = document.getElementById("customNInput");
      limInp.value = "4";
      limInp.dispatchEvent(new window.Event("input"));
      document.getElementById("btnStartQuiz").click();

      // Rispondi correttamente alle prime 3 e sbaglia la 4ª
      const qsById = new Map(window.QUIZ_COURSES.telecomunicazioni.questions.map(q => [q.id, q]));
      for (let i = 0; i < 4; i++) {
        const sess = JSON.parse(window.localStorage.getItem("quiz_state_telecomunicazioni")).activeSession;
        const item = sess.items[sess.currentIndex];
        const q = qsById.get(item.qid);
        const wantCorrect = i < 3;
        const targetKey = wantCorrect
          ? q.correctKey
          : item.optionOrder.find(k => k !== q.correctKey);
        const btnIdx = item.optionOrder.indexOf(targetKey);
        document.querySelectorAll("#quizOptions .option-btn")[btnIdx].click();
        if (i < 3) document.getElementById("btnNextQ").click();
      }
      document.getElementById("btnFinishQuiz").click();

      // 3 * 2 + 1 * (-0.5) = 5.5 / 8 -> ratio 0.6875 -> 13.8 / 20
      assert.equal(document.getElementById("sumScore").textContent, "5.50 / 8");
      assert.equal(document.getElementById("sumGrade").textContent, "13.8 / 20");
    } finally {
      dom.window.close();
    }
  });

  await t.test("MULTI-EXAM: tutti i 7 corsi caricati + 3-opt MCQ, Vero/Falso, Aperta e Numerica", async () => {
    const { dom, window, document, errors } = await createAppDom(url, { confirmVal: true });
    try {
      const expectedCourses = [
        "telecomunicazioni",
        "pajc",
        "normativa_tlc",
        "complementi_tlc",
        "fisica2",
        "analisi2",
        "fisica1"
      ];
      for (const cid of expectedCourses) {
        assert.ok(window.QUIZ_COURSES[cid], `Corso ${cid} non caricato`);
        assert.ok(window.QUIZ_COURSES[cid].questions.length > 0, `Corso ${cid} vuoto`);
      }

      // 1) Normativa TLC: 3 opzioni MCQ
      const sel = document.getElementById("courseSelect");
      sel.value = "normativa_tlc";
      sel.dispatchEvent(new window.Event("change"));
      const limInp = document.getElementById("customNInput");
      limInp.value = "2";
      limInp.dispatchEvent(new window.Event("input"));
      document.getElementById("btnStartQuiz").click();
      const normBtns = document.querySelectorAll("#quizOptions .option-btn");
      assert.equal(normBtns.length, 3, "Normativa TLC deve renderizzare esattamente 3 opzioni");
      normBtns[0].click();
      document.getElementById("btnFinishQuiz").click();

      // 2) Complementi TLC: Vero / Falso in ordine fisso [v, f]
      sel.value = "complementi_tlc";
      sel.dispatchEvent(new window.Event("change"));
      // Filtra solo argomento che ha domande V/F
      document.getElementById("optShuffleQ").checked = false;
      document.getElementById("optShuffleQ").dispatchEvent(new window.Event("change"));
      limInp.value = "1";
      limInp.dispatchEvent(new window.Event("input"));
      document.getElementById("btnStartQuiz").click();
      const tfBtns = document.querySelectorAll("#quizOptions .option-btn");
      assert.equal(tfBtns.length, 2, "Vero/Falso deve avere 2 pulsanti");
      assert.equal(tfBtns[0].dataset.origKey, "v");
      assert.equal(tfBtns[1].dataset.origKey, "f");
      tfBtns[0].click();
      assert.equal(document.getElementById("quizExplanationArea").classList.contains("hidden"), false);
      document.getElementById("btnFinishQuiz").click();

      // 3) Fisica II: domanda aperta con textarea, mostra soluzione e autovalutazione
      sel.value = "fisica2";
      sel.dispatchEvent(new window.Event("change"));
      limInp.value = "1";
      limInp.dispatchEvent(new window.Event("input"));
      document.getElementById("btnStartQuiz").click();
      const ta = document.getElementById("quizOpenTextarea");
      assert.ok(ta, "Domanda aperta deve mostrare textarea");
      ta.value = "Applico il teorema di Gauss sul cilindro coassiale.";
      ta.dispatchEvent(new window.Event("input"));
      document.getElementById("btnRevealOpenSolution").click();
      assert.equal(document.getElementById("quizExplanationArea").classList.contains("hidden"), false);
      document.getElementById("btnSelfGradeCorrect").click();
      const f2State = JSON.parse(window.localStorage.getItem("quiz_state_fisica2"));
      const statVals = Object.values(f2State.questionStats);
      assert.equal(statVals.length, 1);
      assert.equal(statVals[0].correct, 1);

      // 4) Numeric helper con tolleranza ±2%, virgola italiana e notazione scientifica
      const numQ = { type: "numeric", numericAnswer: 12.5, tolerance: 0.02 };
      assert.equal(window.QuizFormatHelpers.isNumericAnswerCorrect(numQ, "12,5"), true);
      assert.equal(window.QuizFormatHelpers.isNumericAnswerCorrect(numQ, "12.7"), true);
      assert.equal(window.QuizFormatHelpers.isNumericAnswerCorrect(numQ, "14.0"), false);
      const sciQ = { type: "numeric", numericAnswer: 0.0015, tolerance: 0.02 };
      assert.equal(window.QuizFormatHelpers.isNumericAnswerCorrect(sciQ, "1.5e-3"), true);
      assert.equal(window.QuizFormatHelpers.isNumericAnswerCorrect(sciQ, "1,5*10^-3"), true);

      // 5) Analisi II (Colombo): immagine ritagliata + 4 opzioni fisse A/B/C/D + lavagna
      sel.value = "analisi2";
      sel.dispatchEvent(new window.Event("change"));
      limInp.value = "1";
      limInp.dispatchEvent(new window.Event("input"));
      document.getElementById("btnStartQuiz").click();
      assert.equal(document.getElementById("quizImageWrap").classList.contains("hidden"), false, "Analisi II deve mostrare immagine LaTeX");
      assert.ok(document.querySelector("#quizImageWrap img.question-img"), "Tag img presente");
      assert.equal(document.querySelectorAll("#quizOptions .option-btn").length, 4);
      // Toggle lavagna
      const spPanel = document.getElementById("scratchpadPanel");
      assert.equal(spPanel.classList.contains("hidden"), true);
      document.getElementById("btnToggleScratchpad").click();
      assert.equal(spPanel.classList.contains("hidden"), false, "Lavagna deve aprirsi al click");
      document.getElementById("btnFinishQuiz").click();

      // 6) Fisica I (Moodle Q1 + Q2): contiene sia mcq sia numeric
      const f1Qs = window.QUIZ_COURSES.fisica1.questions;
      assert.ok(f1Qs.some(q => q.type === "mcq"), "Fisica I deve avere domande MCQ");
      assert.ok(f1Qs.some(q => q.type === "numeric"), "Fisica I deve avere domande numeriche");

      // 7) Validazione sicura percorso image in QuizSchema
      const badImgCourse = {
        course_id: "user_badimg",
        topics: { t1: "T1" },
        questions: [{
          id: 1, type: "mcq", title: "T", topic: "t1", question: "Q",
          image: "https://evil.example/x.png",
          options: [{ origKey: "a", text: "A" }, { origKey: "b", text: "B" }],
          correctKey: "a", refs: "R", explanation: ["E"], difficulty: "facile"
        }]
      };
      assert.equal(window.QuizSchema.validateCourse(badImgCourse, { requireUserPrefix: true }).ok, false);

      // 8) Filtri dinamici Tipologia (Teoria/Esercizi/GNS3) e Formato su Complementi TLC
      sel.value = "complementi_tlc";
      sel.dispatchEvent(new window.Event("change"));
      assert.equal(document.getElementById("categoryFilterBlock").classList.contains("hidden"), false, "Complementi deve mostrare filtro Tipologia");
      assert.equal(document.getElementById("typeFilterBlock").classList.contains("hidden"), false, "Complementi deve mostrare filtro Formato");
      const catPills = Array.from(document.querySelectorAll("#categoryModePills .pill"));
      assert.equal(catPills.length, 3, "Complementi deve avere 3 tipologie: Teoria, Esercizi, GNS3");
      // Deseleziona Teoria ed Esercizi per tenere solo GNS3 (18 domande)
      catPills.find(p => p.dataset.category === "teoria").click();
      catPills.find(p => p.dataset.category === "esercizi").click();
      const allBtnTxt = document.querySelector("#limitModePills .pill[data-limit='0']").textContent;
      assert.equal(allBtnTxt, "Tutte (18)", "Filtrando solo GNS3 devono risultare esattamente 18 domande");

      // Su corso mono-formato/mono-categoria (telecomunicazioni) i blocchi restano nascosti
      sel.value = "telecomunicazioni";
      sel.dispatchEvent(new window.Event("change"));
      assert.equal(document.getElementById("categoryFilterBlock").classList.contains("hidden"), true);
      assert.equal(document.getElementById("typeFilterBlock").classList.contains("hidden"), true);

      assert.equal(errors.length, 0, `Errori JS imprevisti: ${errors.join("; ")}`);
    } finally {
      dom.window.close();
    }
  });
});
