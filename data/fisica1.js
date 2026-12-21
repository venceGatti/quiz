window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["fisica1"] = {
  "course_id": "fisica1",
  "course_title": "Fisica I (Raccolta Temi d'Esame 2017–2025)",
  "course_badge": "FIS1",
  "version": 1,
  "topics": {
    "vettori_cinematica": "01 · Vettori e Cinematica",
    "dinamica": "02 · Dinamica e Forze",
    "lavoro_energia_urti": "03 · Lavoro, Energia e Urti",
    "corpo_rigido_gravitazione": "04 · Corpo Rigido, Statica e Gravitazione",
    "fluidi_termodinamica": "05 · Fluidi e Termodinamica"
  },
  "questions": [
    {
      "id": 1,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 1 · Algebra vettoriale (Appello 10/04/2017)",
      "topic": "vettori_cinematica",
      "question": "Dati i vettori A = (3i − 2j + 4k), B = (4j + 2k) e C = (i − 5j), calcolare: a) D = A − B; b) E = 2D + C; c) F = (A · B) + (C · D).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "D = 3i − 6j + 2k; E = 7i − 17j + 4k; A·B = 0, C·D = 3 + 30 = 33 → F = 33."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 2,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 5 · Lancio verticale verso l'alto (Appello 12/01/2023)",
      "topic": "vettori_cinematica",
      "question": "Un sasso viene lanciato in alto con v0 = 20 m/s. Ad un certo istante la velocità (diretta verso l'alto) vale 6 m/s. a) Determinare tempo trascorso e quota. b) Esiste un altro istante in cui il modulo della velocità è 6 m/s?",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "v(t) = v0 − gt → t = (20 − 6)/9.81 ≈ 1.43 s; y = v0·t − ½gt² ≈ 18.55 m. Sì, nella fase di discesa con v = −6 m/s a t = 26/9.81 ≈ 2.65 s."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 3,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 6 · Semaforo e decelerazione (Appello 10/04/2017)",
      "topic": "vettori_cinematica",
      "question": "Un'auto viaggia a v0 = 80 km/h e vede un semaforo rosso a d = 100 m. Calcolare: a) decelerazione per fermarsi al semaforo; b) tempo impiegato; c) se il verde scatta dopo 6 s, decelerazione per passare al verde; d) supera il limite di 50 km/h?",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "v0 = 22.22 m/s; a) a = −v0²/(2d) = −2.47 m/s²; b) t = v0/|a| = 9.0 s; c) d = v0·t + ½at² → a = −1.85 m/s²; d) v(6) = 11.11 m/s = 40 km/h < 50 km/h (niente multa)."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 4,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 10 · Caduta da torre con vento (Appello 10/04/2017)",
      "topic": "vettori_cinematica",
      "question": "Un oggetto cade da una torre alta 30 m subendo un'accelerazione orizzontale costante ax = 15 m/s². Calcolare all'arrivo al suolo: a) tempo t0; b) distanza x0; c) componenti e modulo della velocità; d) angolo di incidenza.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "t0 = √(2h/g) ≈ 2.47 s; x0 = ½ ax t0² ≈ 45.8 m; vx = ax t0 ≈ 37.1 m/s, vy = g t0 ≈ 24.3 m/s."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 5,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "Es. 16 · Razzo con motore acceso per 3 s (Appello 08/01/2019)",
      "topic": "vettori_cinematica",
      "question": "Una catapulta lancia un razzo a 53° con v0 = 100 m/s. Il motore imprime a = 30.0 m/s² lungo la direzione iniziale per 3.00 s, poi si spegne (caduta libera). Trovare: a) massima altezza; b) tempo totale di volo; c) gittata orizzontale.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Dividere in Fase 1 (moto uniformemente accelerato rettilineo inclinato di 53° per 3 s) e Fase 2 (moto parabolico in caduta libera dalla posizione/velocità raggiunte a t = 3 s)."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 6,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 19 · Trattore e attrito (Appello 10/04/2017)",
      "topic": "dinamica",
      "question": "Un trattore trascina per d = 100 m un tronco di massa m = 100 kg a velocità costante v = 8 km/h esercitando F = 350 N orizzontale. Calcolare: a) F_tot; b) coefficiente d'attrito dinamico; c) lavoro di F; d) lavoro dell'attrito.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Velocità costante → F_tot = 0; μd = F/(mg) = 350/981 ≈ 0.357; WF = 35 000 J; W_attr = −35 000 J."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 7,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 20 · Persona su bilancia in ascensore (Appello 24/01/2018)",
      "topic": "dinamica",
      "question": "In ascensore la bilancia segna 591 N in avvio e 391 N in frenata (stesso modulo |a|). Determinare: a) peso della persona; b) massa; c) accelerazione dell'ascensore.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "mg + ma = 591 N e mg − ma = 391 N → mg = 491 N, m ≈ 50.0 kg, a = 100/50 = 2.0 m/s²."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 8,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 21 · Carrucola con attrito su tavolo (Intermedio 27/03/2018)",
      "topic": "dinamica",
      "question": "Una massa m1 = 10.0 kg sospesa è collegata tramite fune e puleggia ideale a m2 = 3.00 kg che scivola su un tavolo con μd = 0.300. Determinare la tensione della fune.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "a = (m1·g − μd·m2·g)/(m1 + m2); T = m1(g − a) ≈ 27.6 N."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 9,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 23 · Pendolo conico (Appello 27/03/2018)",
      "topic": "dinamica",
      "question": "Un pendolo conico ha m = 70.0 kg, filo L = 8.0 m e angolo θ = 4.00° con la verticale. Determinare: a) componenti verticale e orizzontale della tensione; b) accelerazione radiale.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Ty = mg ≈ 686.7 N; Tx = mg·tan(4°) ≈ 48.0 N; ar = g·tan(4°) ≈ 0.686 m/s²."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 10,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "Es. 25 · Attrazione gravitazionale di sbarra non uniforme (Appello 17/06/2024)",
      "topic": "dinamica",
      "question": "Una sbarra lunga L giace lungo l'asse x a distanza h dall'origine con densità lineare λ(x) = λ0 + Ax². Determinare la forza gravitazionale su una massa puntiforme m nell'origine.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Integrare dF = G·m·(λ0 + Ax²)dx / x² tra x = h e x = h + L: F = Gm[λ0(1/h − 1/(h+L)) + A·L]."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 11,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 40 · Proiettile fermato nella mano (Appello 12/07/2019)",
      "topic": "lavoro_energia_urti",
      "question": "Un proiettile di 7.80 g a 575 m/s si ferma in 5.50 cm. a) Trovare la forza media con teorema lavoro-energia. b) Assumendo forza costante, trovare il tempo di arresto.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "F_m = ½mv²/d ≈ 2.34×10⁴ N; t = 2d/v ≈ 1.91×10⁻⁴ s."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 12,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 41 · Urto completamente anelastico auto-furgone (Appello 15/06/2021)",
      "topic": "lavoro_energia_urti",
      "question": "Un'auto di massa m a velocità v1 tampona un furgone di massa 2m a velocità v2 &lt; v1 nella stessa direzione e restano incastrati. Trovare: a) vf dopo l'urto; b) variazione di energia cinetica ΔK.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "vf = (v1 + 2v2)/3; ΔK = −(m/3)(v1 − v2)² < 0."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 13,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 48 · Giro della morte (Appello 01/02/2024)",
      "topic": "lavoro_energia_urti",
      "question": "Un carrello di massa m parte da fermo da quota h e compie un giro della morte di raggio R senza attrito. Determinare il valore minimo di h affinché non si stacchi dalla rotaia.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "In cima: N ≥ 0 → v_top² ≥ gR; conservazione energia: mgh = mg(2R) + ½mv_top² → h_min = 5R/2."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 14,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 52 · Blocco su piano inclinato e molla (Appello 28/08/2023)",
      "topic": "lavoro_energia_urti",
      "question": "Un blocco m = 0.73 kg scivola da fermo lungo un piano inclinato liscio con dislivello h = 3.0 m e colpisce una molla k = 1200 N/m. Trovare: a) velocità all'impatto; b) compressione massima della molla.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "a) v = √(2gh) ≈ 7.67 m/s; b) ½kx² = mgh → x = √(2mgh/k) ≈ 0.189 m."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 15,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "Es. 58 · Ragazza su tavola su lago ghiacciato (Appello 25/06/2018)",
      "topic": "lavoro_energia_urti",
      "question": "Una ragazza di 50.0 kg cammina a v_rel = 2.50 m/s rispetto a una tavola di 200 kg su ghiaccio liscio (inizialmente ferme). Calcolare le velocità di tavola e ragazza rispetto al lago.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Conservazione P = 0: m_r(v_t + v_rel) + m_t·v_t = 0 → v_t = −0.50 m/s, v_r = +2.00 m/s."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 16,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 64 · Momento angolare disco (Appello 17/01/2024)",
      "topic": "corpo_rigido_gravitazione",
      "question": "Un disco uniforme m = 4.00 kg, r = 0.300 m ruota a ω = 5.00 rad/s attorno a un asse perpendicolare. Calcolare L se l'asse passa: a) per il CM; b) a metà tra centro e bordo (Steiner).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "a) I_cm = ½mr² = 0.18 kg·m² → L = 0.90 kg·m²/s; b) I = I_cm + m(r/2)² = ¾mr² = 0.27 → L = 1.35 kg·m²/s."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 17,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 69 · Terza legge di Keplero (Appello 13/07/2021)",
      "topic": "corpo_rigido_gravitazione",
      "question": "Un pianeta percorre un'orbita circolare di raggio R attorno a una stella di massa M. Dimostrare che T² è proporzionale a R³.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "GMm/R² = mω²R = m(4π²/T²)R → T² = (4π²/(GM))·R³."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 18,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 73 · Giostra messa in rotazione da una corda (Appello 08/01/2019)",
      "topic": "corpo_rigido_gravitazione",
      "question": "Un disco pieno m = 150 kg, R = 1.50 m parte da fermo e raggiunge 0.500 giri/s in 2.00 s tirato da una corda sul bordo. Calcolare la forza costante F.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "ωf = π rad/s, α = π/2 rad/s²; τ = F·R = I·α = ½mR²α → F = ½mRα ≈ 176.7 N."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 19,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 74 · Equilibrio di una scala appoggiata a muro liscio (Appello 12/06/2023)",
      "topic": "corpo_rigido_gravitazione",
      "question": "Una scala uniforme AB è appoggiata a un muro verticale liscio formando angolo θ con esso, e al suolo con attrito statico μs = 0.1. Calcolare il massimo angolo θ di equilibrio.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Equilibrio momenti rispetto alla base: ½L·mg·sinθ = L·N_muro·cosθ e N_muro = f_s ≤ μs·mg → tanθ_max = 2μs = 0.2 → θ_max ≈ 11.3°."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 20,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "Es. 85 · Momento angolare in orbita ellittica (Appello 19/07/2022)",
      "topic": "corpo_rigido_gravitazione",
      "question": "Un pianeta di massa m percorre un'orbita ellittica attorno a una stella di massa M con distanze minima R1 e massima R2. Calcolare il momento angolare L rispetto alla stella.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Conservazione energia e momento angolare tra perielio e afelio: L = m√(2GM · R1·R2 / (R1 + R2))."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 21,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 91 · Pressione di un gas ideale (Appello 17/06/2024)",
      "topic": "fluidi_termodinamica",
      "question": "Un gas ideale a T = 300 K ha densità molecolare n = 10²⁵ molecole/m³. Calcolare la pressione P.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "P = n·kB·T = 10²⁵ × 1.38×10⁻²³ × 300 ≈ 4.14×10⁴ Pa."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 22,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "Es. 94 · Proiettile di piombo nel ghiaccio (Appello 03/07/2017)",
      "topic": "fluidi_termodinamica",
      "question": "Un proiettile di piombo di 2.00 g a 35.0°C colpisce a 250 m/s un blocco di ghiaccio a 0°C conficcandosi. Quanto ghiaccio fonde? (c_Pb = 128 J/(kg°C), Lf = 3.33×10⁵ J/kg).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Q = ½mv² + m·c_Pb·ΔT = 62.5 + 8.96 = 71.46 J → m_ghiaccio = Q/Lf ≈ 0.215 g."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 23,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 101 · Calorimetria in thermos (Appello 01/02/2024)",
      "topic": "fluidi_termodinamica",
      "question": "Un thermos contiene m1 = 1 kg di acqua a 100°C. Si immerge m2 = 1 kg di materiale incognito a 25°C; all'equilibrio Tf = 96.6°C. Calcolare c2 (c_acqua = 4186 J/(kg°C)).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "m1·c1·(100 − 96.6) = m2·c2·(96.6 − 25) → c2 ≈ 199 J/(kg°C)."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 24,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "Es. 102 · Compressione isoterma di elio (Appello 15/06/2017)",
      "topic": "fluidi_termodinamica",
      "question": "2.00 mol di elio a 300 K e 0.400 atm subiscono una compressione isoterma fino a 1.20 atm. Trovare: a) Vf; b) lavoro sul gas; c) calore scambiato.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "Vf = nRT/Pf ≈ 41.0 L; W_sul_gas = nRT·ln(Pf/Pi) ≈ +5.48 kJ; Q = −5.48 kJ (ceduto)."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    },
    {
      "id": 25,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "Es. 108 · Vaporizzazione isobara di 1 kg d'acqua (Appello 15/01/2025)",
      "topic": "fluidi_termodinamica",
      "question": "1 kg di acqua a 100°C bolle a P = 1.01×10⁵ Pa passando da Vi = 10⁻³ m³ a Vf = 1.67 m³. Calcolare: a) lavoro DAL sistema; b) calore Q (Lv = 2.26×10⁶ J/kg); c) ΔU.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica I · Raccolta Completa Appelli 2017–2025",
      "explanation": [
        "a) W = P(Vf − Vi) ≈ 1.69×10⁵ J; b) Q = m·Lv = 2.26×10⁶ J; c) ΔU = Q − W ≈ 2.09×10⁶ J."
      ],
      "wrongReasons": "Confronta il tuo procedimento con la traccia risolutiva e segna «Da rivedere» se hai avuto incertezze."
    }
  ]
};
