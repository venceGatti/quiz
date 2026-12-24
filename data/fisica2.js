window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["fisica2"] = {
  "course_id": "fisica2",
  "course_title": "Fisica Sperimentale II (Orali & Scritti)",
  "course_badge": "FIS2",
  "version": 1,
  "topics": {
    "elettrostatica": "01 · Elettrostatica, Gauss, Conduttori & Dielettrici",
    "correnti_circuiti": "02 · Correnti, Ohm & Circuiti RC/RL",
    "magnetostatica": "03 · Magnetostatica, Lorentz, Ampère & Materiali",
    "induzione_onde": "04 · Induzione EM, Equazioni di Maxwell & Onde"
  },
  "questions": [
    {
      "id": 1,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "[Orale Fisica II] Legge di Coulomb, Principio di Sovrapposizione e Campo Elettrostatico",
      "topic": "elettrostatica",
      "question": "Enuncia la legge di Coulomb, definisci il campo elettrostatico $\\vec{E}$ e il potenziale elettrostatico $V$, spiegando perché il campo elettrostatico è conservativo ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$, $\\nabla \\times \\vec{E} = 0$).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Legge di Coulomb: $\\vec{F} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r^2}\\hat{r}$.",
        "Campo $\\vec{E} = \\vec{F}/q_0$; campo centrale a simmetria sferica $\\implies$ conservativo $\\implies \\vec{E} = -\\nabla V$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 2,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "[Orale Fisica II] Teorema di Gauss in forma integrale e differenziale (e applicazioni)",
      "topic": "elettrostatica",
      "question": "Enuncia e dimostra il Teorema di Gauss in forma integrale ($\\Phi(\\vec{E}) = Q_{int}/\\varepsilon_0$) e differenziale ($\\nabla \\cdot \\vec{E} = \\rho/\\varepsilon_0$). Applica il teorema al filo infinito, al piano infinito e alla sfera uniformemente carica.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Dimostrazione tramite angolo solido $d\\Omega = \\frac{\\hat{r}\\cdot\\hat{n}\\,dS}{r^2}$ (carica interna: $4\\pi$; esterna: $0$).",
        "Forma differenziale tramite teorema della divergenza.",
        "Piano infinito: $E = \\sigma/(2\\varepsilon_0)$; Filo: $E = \\lambda/(2\\pi\\varepsilon_0 r)$; Sfera piena: lineare in $r$ dentro, $1/r^2$ fuori."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 3,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Orale Fisica II] Conduttori in equilibrio elettrostatico, Teorema di Coulomb e Schermo Elettrostatico",
      "topic": "elettrostatica",
      "question": "Descrivi le proprietà di un conduttore in equilibrio elettrostatico ($\\vec{E}_{int}=0$, $V=\\text{cost}$, carica in superficie), dimostra il Teorema di Coulomb ($E = \\sigma/\\varepsilon_0$) e spiega il funzionamento della gabbia di Faraday / induzione completa.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "All'interno $\\vec{E}=0$ altrimenti le cariche libere si muoverebbero; per Gauss $\\rho_{int}=0$.",
        "Cilindretto di Gauss a cavallo della superficie: $E\\,dS = \\sigma\\,dS/\\varepsilon_0 \\implies E = \\sigma/\\varepsilon_0$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 4,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Orale Fisica II] Dielettrici, Polarizzazione, Vettore Spostamento Elettrico D e Condizioni al Contorno",
      "topic": "elettrostatica",
      "question": "Definisci il vettore polarizzazione $\\vec{P}$, le densità di carica di polarizzazione ($\\sigma_p = \\vec{P}\\cdot\\hat{n}$, $\\rho_p = -\\nabla\\cdot\\vec{P}$) e il vettore spostamento elettrico $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$. Ricava le condizioni al contorno tra due dielettrici.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Teorema di Gauss nella materia: $\\nabla\\cdot\\vec{D} = \\rho_{libera}$.",
        "Dielettrici LIH: $\\vec{P} = \\varepsilon_0 \\chi_e \\vec{E}$, $\\vec{D} = \\varepsilon_0 \\varepsilon_r \\vec{E}$.",
        "Al contorno (senza cariche libere): $E_{1t} = E_{2t}$ e $D_{1n} = D_{2n}$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 5,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "[Orale Fisica II] Condensatori, Capacità, Energia Elettrostatica e Pressione Elettrostatica",
      "topic": "elettrostatica",
      "question": "Calcola la capacità di un condensatore piano, cilindrico e sferico (nel vuoto e con dielettrico). Ricava la densità di energia elettrostatica $u_e = \\frac{1}{2}\\varepsilon_0 E^2$ e la forza tra le armature (a carica costante vs a tensione costante).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Condensatore piano: $C = \\varepsilon_0 \\varepsilon_r S / d$.",
        "Energia $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\int \\frac{1}{2}\\vec{E}\\cdot\\vec{D}\\,d\\tau$.",
        "A $Q$ costante $F = -\\partial U/\\partial x$; a $V$ costante entra il lavoro del generatore $dW_{gen} = V\\,dQ$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 6,
      "type": "open",
      "custom": false,
      "difficulty": "facile",
      "title": "[Orale Fisica II] Legge di Ohm microscopica e macroscopica, Equazione di Continuità ed Effetto Joule",
      "topic": "correnti_circuiti",
      "question": "Ricava la legge di Ohm in forma locale ($\\vec{J} = \\sigma \\vec{E}$, modello di Drude) e integrale ($V = RI$), l'equazione di continuità della carica ($\\nabla\\cdot\\vec{J} + \\partial\\rho/\\partial t = 0$) e la potenza dissipata per effetto Joule ($p = \\vec{J}\\cdot\\vec{E}$).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Modello di Drude: $\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E} \\implies \\sigma = \\frac{n e^2 \\tau}{m}$.",
        "Resistenza $R = \\rho L/S$; potenza locale $dP/d\\tau = \\vec{J}\\cdot\\vec{E} = \\sigma E^2$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 7,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "[Orale Fisica II] Circuiti RC e RL in transitorio (carica, scarica e bilancio energetico)",
      "topic": "correnti_circuiti",
      "question": "Risolvi l'equazione differenziale del circuito RC in carica e scarica (costante di tempo $\\tau = RC$) e mostra il bilancio energetico: quanta energia fornita dal generatore finisce nel condensatore e quanta viene dissipata su R?",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Carica: $q(t) = C\\mathcal{E}(1 - e^{-t/RC})$, $i(t) = (\\mathcal{E}/R)e^{-t/RC}$.",
        "Bilancio: $W_{gen} = C\\mathcal{E}^2$, energia immagazzinata $U_C = \\frac{1}{2}C\\mathcal{E}^2$, dissipata su $R$: esattamente metà ($\\frac{1}{2}C\\mathcal{E}^2$), indipendentemente da $R$!"
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 8,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "[Orale Fisica II] Forza di Lorentz, Effetto Hall e Seconda Legge di Laplace",
      "topic": "magnetostatica",
      "question": "Enuncia la forza di Lorentz $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$, spiega il moto di una carica in campo magnetico uniforme (ciclotrone/elica), ricava la tensione di Hall e la forza su un filo percorso da corrente ($d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B}$).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Il campo magnetico non compie lavoro ($\\vec{F}_m \\perp \\vec{v}$).",
        "Raggio di ciclotrone $R = mv/(qB)$, frequenza $\\omega = qB/m$.",
        "Effetto Hall determina il segno e la densità $n$ dei portatori: $V_H = \\frac{I B}{n q h}$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 9,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Orale Fisica II] Legge di Biot-Savart e Teorema di Ampère (filo, spira, solenoide, toroide)",
      "topic": "magnetostatica",
      "question": "Scrivi la prima legge di Laplace / Biot-Savart e il Teorema della Circuitazione di Ampère ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{conc}$, $\\nabla\\times\\vec{B} = \\mu_0\\vec{J}$). Calcola $\\vec{B}$ per filo infinito, solenoide ideale e spira circolare sull'asse.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Filo infinito: $B = \\mu_0 I/(2\\pi r)$; Solenoide ideale: $B = \\mu_0 n I$ all'interno, $0$ fuori.",
        "Spira sull'asse: $B(z) = \\frac{\\mu_0 I R^2}{2(R^2+z^2)^{3/2}}$; dipolo magnetico $\\vec{m} = I\\vec{S}$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 10,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Orale Fisica II] Materiali Diamagnetici, Paramagnetici e Ferromagnetici, Vettore H e Solenoide",
      "topic": "magnetostatica",
      "question": "Classifica materiali diamagnetici, paramagnetici e ferromagnetici (suscettività $\\chi_m$ e ciclo di isteresi). Perché si usa il solenoide per studiare la magnetizzazione $\\vec{M}$? Definisci $\\vec{H} = \\vec{B}/\\mu_0 - \\vec{M}$ e le correnti di magnetizzazione ($\\vec{J}_m = \\nabla\\times\\vec{M}$, $\\vec{J}_{ms} = \\vec{M}\\times\\hat{n}$).",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Diamagnetici: $\\chi_m < 0$ (debole, indipendente da $T$); Paramagnetici: $\\chi_m > 0$ (legge di Curie $\\chi_m \\propto 1/T$); Ferromagnetici: $\\chi_m \\gg 1$, isteresi, temperatura di Curie.",
        "Nel solenoide $H = nI$ dipende solo dalle correnti libere; in materiali LIH $\\vec{B} = \\mu_0\\mu_r\\vec{H}$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 11,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Orale Fisica II] Legge di Faraday-Neumann-Lenz, Autoinduzione, Mutua Induzione ed Energia Magnetica",
      "topic": "induzione_onde",
      "question": "Enuncia la legge di Faraday-Lenz ($\\mathcal{E}_i = -d\\Phi_B/dt$, $\\nabla\\times\\vec{E} = -\\partial\\vec{B}/\\partial t$), distingui tra campo elettromotore indotto e forza di Lorentz (sbarretta mobile), definisci induttanza $L$, mutua induttanza $M$ e densità di energia magnetica $u_m = B^2/(2\\mu_0)$.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Induttanza solenoide: $L = \\mu_0 n^2 V$.",
        "Energia in un induttore: $U_L = \\frac{1}{2}LI^2 = \\int \\frac{B^2}{2\\mu_0}\\,d\\tau$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 12,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Orale Fisica II] Corrente di Spostamento, Equazioni di Maxwell, Onde Elettromagnetiche e Vettore di Poynting",
      "topic": "induzione_onde",
      "question": "Mostra perché la legge di Ampère va corretta con la corrente di spostamento $\\varepsilon_0 \\partial\\vec{E}/\\partial t$ (condensatore in carica). Scrivi le 4 equazioni di Maxwell nel vuoto, ricava l'equazione delle onde ($c = 1/\\sqrt{\\varepsilon_0\\mu_0}$) e il teorema / vettore di Poynting $\\vec{S} = \\frac{1}{\\mu_0}\\vec{E}\\times\\vec{B}$.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Domande Orale Ufficiali",
      "explanation": [
        "Senza $\\vec{J}_s$, $\\nabla\\cdot(\\nabla\\times\\vec{B}) = 0$ contraddice l'equazione di continuità quando $\\partial\\rho/\\partial t \\ne 0$.",
        "Onde piane: $\\vec{E} \\perp \\vec{B} \\perp \\vec{k}$, $E = cB$, intensità media $I = \\langle S \\rangle = \\frac{E_0^2}{2\\mu_0 c}$."
      ],
      "wrongReasons": "Confronta la tua esposizione con i punti chiave della scaletta ufficiale.",
      "category": "teoria"
    },
    {
      "id": 13,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 giugno 2023] Es. 1",
      "topic": "elettrostatica",
      "question": "In una regione di spazio il potenziale elettrostatico `e dato dall’espressione:<br>V (x, y, z) =<br>\u0012<br>3x + y2<br>x −3xy<br>\u0013<br>+ 35<br>[V ]<br>Calcolare:<br>1. l’espressione del vettore campo elettrico in ogni punto dello spazio;<br>2. il modulo della forza agente su una carica puntiforme Q=200 µC posta nel punto A(1, 2, 1);<br>3. il lavoro svolto dalla forza elettrostatica generata dal campo elettrico quando la carica Q si sposta<br>da dal punto A al punto B(−1, 3, 2)<br>Le coordinate dei punti A e B sono fornite in metri.<br>Soluzioni: (1) ⃗E =<br>\u0012<br>−3 + y2<br>x2 + 3y<br>\u0013<br>ˆi +<br>\u00122y<br>x + 3x<br>\u0013<br>ˆj; (2) 1.4×10−3 N; (3) 8×10−4 J.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 giugno 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 14,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 giugno 2023] Es. 2",
      "topic": "induzione_onde",
      "question": "In una spira circolare di raggio 12 cm scorre una corrente i = 13 A come<br>indicato in figura. Al centro della spira c’`e una bobina di 50 spire di raggio<br>0.82 cm in cui scorre una corrente di 1.3 A. Il piano della bobina `e inclinato<br>di un angolo α rispetto al piano della spira.<br>Fissato un sistema di riferimento con l’origine nel centro delle due spire,<br>calcolare:<br>1. modulo e verso del vettore di induzione magnetica ( ⃗B) generato dalla<br>spira pi`u grande nell’origine;<br>2. il modulo del momento magnetico della bobina;<br>3. il momento che agisce sulla bobina interna nel caso in cui questa si trovi<br>ad un angolo α=30◦rispetto al piano della spira esterna;<br>4. l’inclinazione α per cui il momento sulla bobina sarebbe massimo e<br>quale sarebbe il suo valore in questo caso<br>Soluzioni: (1) 6.8×10−5 T ˆk; (2) 1.37×10−2 A·m2; (3) 4.7×10−7 N·m ˆj;<br>(4) 90◦, 9.3×10−7 N·m.<br>i<br>α<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 giugno 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 15,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 giugno 2023] Es. 3",
      "topic": "magnetostatica",
      "question": "Una bobina di filo conduttore, quadrata di lato L = 5 cm, costituita da 100 spire e<br>di resistenza totale 100 Ω, `e esposta ortogonalmente a un campo magnetico uniforme<br>di intensit`a 0.6 T. La bobina viene improvvisamente rimossa dal campo magnetico a<br>velocit`a costante, mantenendo l’ortogonalit`a al campo iniziale, fino a risultare del tutto<br>esterna al campo. All’istante iniziale il lato destro della bobina si trova al bordo del<br>campo; l’estrazione dura in tutto 0.1 s. Determinare:<br>1. la forza elettromotrice indotta nella bobina;<br>2. il valore e il verso della corrente indotta nella bobina;<br>3. l’energia dissipata nella bobina;<br>4. il valor medio della forza richiesta per compiere l’operazione;<br>Soluzioni: (1) 1.5 V; (2) 15 mA, verso orario; (3) 2.25×10−3 J; (4) 4.5×10−2 N.<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>L<br>B = 0.6 T<br>B = 0<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 giugno 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 16,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 luglio 2023] Es. 1",
      "topic": "induzione_onde",
      "question": "Due cariche puntiformi positive q sono fissate sull’asse y nei punti di ordinate y = ±a.<br>Rispondere ai seguenti quesiti:<br>1. calcolare il valore del potenziale elettrostatico nell’origine;<br>2. scrivere l’espressione del pontenziale sull’asse x e tracciarne il grafico;<br>3. scrivere l’espressione del campo elettrico sull’asse x;<br>4. una particella di carica q′ e massa m viene posta nell’origine in posizione di equilibrio (instabile). Se<br>questa viene poi spostata leggermente nella direzione positiva dell’asse x e lasciata libera di muoversi,<br>quale velocit`a raggiunge all’infinito?<br>Soluzioni: (1)<br>1<br>2πϵ0<br>q<br>a; (2)<br>1<br>2πϵ0<br>q<br>√<br>a2 + x2 ; (3)<br>q<br>2πϵ0<br>x<br>(a2 + x2)3/2 ;<br>r<br>qq′<br>aπϵ0m(4) .",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 luglio 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 17,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 luglio 2023] Es. 2",
      "topic": "induzione_onde",
      "question": "Una sfera di raggio r = 10 cm `e carica uniformemente e circondata da materiale<br>dielettrico omogeneo e isotropo per uno spessore di d = 10 cm. Il potenziale in<br>un punto qualsiasi della superficie esterna del dielettrico `e 50 V, mentre al centro<br>della sfera 125 V.<br>Determinare:<br>1. la densit`a di carica nella sfera;<br>2. il valore della costante dielettrica relativa del dielettrico.<br>Soluzioni: (1) 2.66×10−7C/m3;(2) 2.<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 luglio 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 18,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 luglio 2023] Es. 3",
      "topic": "induzione_onde",
      "question": "Nel piano si trovano un filo rettilineo infinito percorso da una corrente continua i con<br>verso indicato in figura ed un circuito formato da un filo conduttore chiuso a forma di<br>triangolo rettangolo, con cateti lunghi a e b (b &gt; a). Il triangolo `e posto in modo tale<br>che il cateto b sia parallelo al filo infinito e abbia distanza d da esso. Determinare le<br>espressioni:<br>1. del vettore campo magnetico generato dal filo inifinito nei punti appartenenti al<br>cateto b;<br>2. dello stesso campo ma nel punto del circuito triangolare pi`u lontano dal filo;<br>3. del flusso dello stesso campo attraverso la superficie delimitata dal circuito trian-<br>golare;<br>4. del coefficiente di mutua induzione fra il filo infinito e il circuito triangolare<br>Soluzioni: (1) µ0<br>2π<br>i<br>d, entrante; (2) µ0<br>2π<br>i<br>d + a, entrante; (3) µ0<br>2π<br>ib<br>a<br>\u0014<br>(d + a) ln(d + a<br>d<br>) −a<br>\u0015<br>; (4) µ0<br>2π<br>b<br>a<br>\u0014<br>(d + a) ln(d + a<br>d<br>) −a<br>\u0015<br>b<br>a<br>d<br>i<br>4.<br>Un condensatore piano ideale con armature quadrate, di capacit`a 4.43 nF, `e collegato, tramite una<br>resistenza da 100 MΩ, a un generatore di f.e.m. continua di 1000 V che inizia a caricarlo all’istante<br>t = 0 s. Dopo un secondo, determinare:<br>1. la corrente di spostamento tra le armature;<br>2. il flusso del campo elettrico atraverso un quadrato di lato met`a rispetto alle armature e con<br>centro sull’asse del condensatore;<br>3. la circuitazione di ⃗B lungo il perimetro di tale quadrato.<br>Soluzioni: (1) 1 µA; (2) 1.1×105 Wb; (3) 3.14×10−13 T·m.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 luglio 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 19,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 14 novembre 2023] Es. 1",
      "topic": "elettrostatica",
      "question": "Il campo elettrostatico in una certa regione dello spazio `e dato da<br>⃗E = (5x ⃗ux −4y ⃗uy + 3z ⃗uz) · 105 V/m<br>Calcolare:<br>(a) il flusso Φ( ⃗E) attraverso la superficie chiusa mostrata in figura di lati<br>a=10 cm, b=15 cm e c=20 cm;<br>(b) la carica q presente all’interno della superficie;<br>(c) la sua densit`a di carica ρ.<br>Soluzioni: (a) 1.2×103 V·m; (b) 1.06×10−8 C; (c) 3.5×10−6C/m3.<br>y<br>z<br>x<br>a<br>b<br>c",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 14 novembre 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 20,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 14 novembre 2023] Es. 2",
      "topic": "elettrostatica",
      "question": "Un elettrone (me = 9.11 × 10−31 kg) entra con velocit`a v0 = 107 m/s in una<br>regione di lunghezza L = 4 cm in cui agisce un campo elettrico E = 104 V/m<br>uniforme e perpendicolare a v0.<br>Calcolare:<br>(a) lo spostamendo d rispetto alla direzione iniziale dopo l’attraversamento<br>della regione;<br>(b) l’angolo α fra la traiettoria prima e dopo l’attraversamento della re-<br>gione;<br>(c) l’energia cinetica ∆E acquistata (in eV) nel percorso;<br>Soluzioni: (a) d = 1.4 cm; (b) α = 0.61 rad (35◦); (c) ∆E =140 eV.<br>E<br>d<br>v0<br>L<br>-e<br>α<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 14 novembre 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 21,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 14 novembre 2023] Es. 3",
      "topic": "magnetostatica",
      "question": "Una spira quadrata di lato a, posta nel primo quadrante del piano (x, y) con il vertice pi`u<br>vicino all’origine nella posizione (a, a) e con due lati paralleli agli assi ⃗x e ⃗y, `e percorsa<br>da una corrente I in senso antiorario.<br>`E presente un campo magnetico orizzontale e<br>non uniforme dato dall’espressione ⃗B = 10x ˆi T (con x espresso in m). Calcolare, in<br>funzione dei parametri I e a:<br>(a) il momento magnetico delle spira ⃗m;<br>(b) la forza totale che il campo magnetico esercita sulla spira (presa come corpo rigido);<br>(c) il momento delle forze agenti sulla spira rispetto ad un asse di rotazione parallelo<br>all’asse y e passante per il centro della spira.<br>Soluzioni: (a) ⃗m = Ia2ˆk Am2; (b) ⃗F = −10Ia2ˆk N; (c) ⃗M = 15Ia3ˆj Nm.<br>x<br>y<br>z<br>a<br>a<br>a<br>4.<br>Una bobina rettangolare, di lati a = 10 cm e b = 5 cm e composta da N = 100 spire di<br>resistenza complessiva R = 2 Ω, giace nel piano xy. Un campo magnetico variabile nel<br>tempo<br>⃗B = 5x2(t2 −0.25) ⃗uz T<br>agisce sulla bobina (x `e espresso in metri e t in secondi).<br>Calcolare:<br>(a) la f.e.m. indotta nella bobina in funzione del tempo t;<br>(b) la corrente che circola nella bobina in funzione del tempo t;<br>(c) la carica che circola nella bobina tra l’istante t = 0 s e t = 0.5 s.<br>Soluzioni: (a) -1.67×10−2t V; (b) -8.3×10−3t A; (c) 1.04 10−3 C (segno non impor-<br>tante).<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉x<br>y<br>b<br>a<br>B<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 14 novembre 2023 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 22,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 gennaio 2024] Es. 1",
      "topic": "elettrostatica",
      "question": "Calcolare il flusso Φ( ⃗E) del campo elettrostatico ⃗E = 2 · 104⃗ux attraverso un<br>quadrato di lato L = 10 cm in 4 diversi casi:<br>(a) il quadrato `e posto nel piano xy;<br>(b) il quadrato `e posto nel piano xz;<br>(c) il quadrato `e posto nel piano yz;<br>(d) la normale al quadrato forma un angolo α = 30◦con il campo ⃗E.<br>Soluzioni: (a) 0 V·m; (b) 0 V·m; (c) 200 V·m; (d) 173 V·m.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 gennaio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 23,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 gennaio 2024] Es. 2",
      "topic": "magnetostatica",
      "question": "Due fili conduttori indefiniti distanti fra loro 2d (d = 5 cm) giacciono nel piano<br>xy paralleli e simmetrici rispetto all’asse y. Sono percorsi da correnti i1 = 5 A e<br>i2 = 15 A di verso opposto come indicato in figura.<br>Si calcolino:<br>(a) il punto dell’asse x in cui il campo magnetico `e nullo;<br>(b) la circuitazione del campo magnetico lungo una circonferenza centrata<br>nell’origine, posta sul piano xz e di raggio d/2;<br>(c) la circuitazione del campo magnetico lungo una circonferenza centrata<br>nell’origine, posta sul piano xz e di raggio 2d.<br>Soluzioni: (a) -10 cm; (b) 0 ; (c) 1.26×10−5 T·m.<br>x<br>y<br>i1<br>i2<br> d<br> d<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 gennaio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 24,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 gennaio 2024] Es. 3",
      "topic": "induzione_onde",
      "question": "Un filo indefinito e una spira quadrata di lato L =1 mm sono posti come in figura.<br>All’istante iniziale (t = 0 s) nel filo circola una corrente i0 = 1 A e la distanza vale<br>d = 1 mm.<br>Calcolare:<br>(a) il modulo del campo B nel centro della spira all’istante inziale;<br>(b) la f.e.m. indotta sulla spira all’istante t = 1.57 s, se la distanza d rimane fissa e la<br>corrente varia con legge i(t) = i0 cos(ωt) con ω = 1 rad/s;<br>(c) la f.e.m. indotta al tempo t = 1 s, nel caso in cui la corrente rimanga i0 e la<br>distanza vari con legge d(t) = d + vt con v = 1 mm/s.<br>Soluzioni: (a) 1.33×10−4 T ; (b) 1.39×10−10 V; (c) 3.33×10−11 V.<br>i<br> L<br> d<br>4.<br>La carica sulle armature di un condensatore a facce piane e parallele cicrolari, poste in aria,<br>la cui superficie `e S = 100 cm2, cresce secondo la legge:<br>Q(t) = 2<br>\u0010<br>1 −e−t<br>10<br>\u0011<br>dove t `e epsresso in secondi.<br>Calcolare al tempo t = 10 s il valore del campo magnetico B nei punti appartenenti alla<br>superficie laterale di un cilindro di raggio R = 4 cm con le basi che appoggiano sulle armature<br>del condensatore.<br>Soluzione: 1.8×10−7 T.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 gennaio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 25,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 7 febbraio 2024] Es. 1",
      "topic": "elettrostatica",
      "question": "Prendendo a riferimento una certa retta nello spazio e indicando con r la distanza<br>dalla stessa, si ha, nel vuoto, una distribuzione spaziale di carica elettrica la cui<br>densit`a di volume `e descritta dalla relazione:<br>ρ(r) = ρ0 exp(−r2/b2)<br>Calcolare il valore del modulo campo elettrico E a una distanza r = b dalla retta<br>di riferimento, essendo b = 2 mm e ρ0 = 0.1 µC/m3<br>Soluzione: E = 7 V/m.<br>b",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 7 febbraio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 26,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 7 febbraio 2024] Es. 2",
      "topic": "magnetostatica",
      "question": "Gli elettroni di un fascio si muovono con velocit`a v0 = 2 × 106 m/s. Il fascio entra<br>nello spazio compreso tra due piani conduttori carichi, lunghi L = 10 cm e distanti<br>d = 1 cm, passando molto vicino al piano superiore e parallelamente allo stesso<br>come in figura.<br>(a) si calcolino il valore e il verso della differenza di potenziale ∆V che occorre<br>applicare fra i piani affinch´e all’uscita il fascio esca radente al bordo del piano<br>inferiore;<br>(b) si calcolino il valore e il verso del vettore campo magnetico ⃗B uniforme che<br>occorre applicare perch´e gli elettroni, nonostante la differenza di potenziale<br>del punto precedente, proseguano invece in linea retta all’interno della regione<br>non subendo alcuna deflessione.<br>Soluzioni: (a) ∆V = Vinf −Vsup = 0.46 V; (b) B = 2.3 × 10−5 T, uscente.<br>d<br>v0<br>L<br>-e<br>v<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 7 febbraio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 27,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 7 febbraio 2024] Es. 3",
      "topic": "induzione_onde",
      "question": "Con un filo conduttore di resistenza R `e realizzata una spira a forma di triangolo<br>equilatero di lato L. La spira, sollevata da un suo vertice, mantenendo la base<br>orizzontale, attraversa una regione di altezza 2L in cui si trova un campo magnetico<br>⃗B con linee di forza ortogonali alla superficie della spira (entranti rispetto al piano<br>della figura).<br>Se la sua velocit`a v si mantiene verticale e costante lungo il suo moto, calcolare:<br>Calcolare:<br>(a) l’espressione della corrente massima che circola nella spira in funzione delle<br>variabili date;<br>(b) il valore della corrente che circola nella spira un istante prima che il suo<br>vertice superiore fuoriesca dalla regione occupata da ⃗B<br>Soluzioni: (a) Imax = −BvL<br>R<br>[A]; (b) 0.<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>v<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>L<br>2L<br>4.<br>Una differenza di potenziale variabile nel tempo con legge<br>V (t) = V0 sin(ωt)<br>con V0 = 100 V e ω = 50 rad/s, `e applicata tra le armature di un condensatore a facce piane e<br>parallele, di forma circolare, di raggio R = 10 cm e distanti d = 2 mm (nel vuoto).<br>Calcolare il valore massimo del campo magnetico all’interno del condensatore a distanza r = 5 cm<br>dal suo asse di simmetria.<br>Soluzione: 7×10−13 T.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 7 febbraio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 28,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 27 marzo 2024] Es. 1",
      "topic": "induzione_onde",
      "question": "Nel dispositivo schematizzato in figura, una particella di carica q, massa m e ve-<br>locit`a v, passa attraverso il forellino A praticato su uno schermo, incidendovi nor-<br>malmente. Dalla parte in superiore dello stesso `e presente un campo di induzione<br>magnetica ⃗B uniforme e perpendicolare alla velocit`a v.<br>A che distanza L occorre praticare un foro F perch´e la particella raggiunga lo<br>schermo esattamente in quel punto e torni quindi dall’altra parte dello schermo<br>dove il campo magnetico `e nullo?<br>Soluzione: L = 2mv<br>qB .<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>L<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>A<br>F<br>B ≠ 0<br>B = 0<br>v",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 27 marzo 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 29,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 27 marzo 2024] Es. 2",
      "topic": "elettrostatica",
      "question": "Due distribuzioni piane e uniformi di carica, di grande estensione, con densit`a<br>superficiale σA = +3 · 10−6 C/m2 e σB = +2 · 10−6 C/m2 rispettivamente, sono<br>disposte parallelamente tra loro a distanza D = 2 cm. Tra i piani, parallelamente<br>a questi, `e sistemata una lastra di materiale dielettrico omogeneo e isotropo, di<br>costante dielettrica relativa ϵr = 4, il cu spessore `e δ = 1 cm.<br>Calcolare la d.d.p. tra i due piani carichi.<br>Soluzioni: 700 V.<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>σA <br>σB<br>δ <br>D <br>ε0 <br>εr <br>ε0 <br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 27 marzo 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 30,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 27 marzo 2024] Es. 3",
      "topic": "induzione_onde",
      "question": "Una distribuzione continua di carica occupa il volume di una regione di spazio<br>cilindrica (raggio di base R, altezza 4R) con centro nell’origine e asse coincidente<br>con l’asse z. All’interno del cilindro il campo elettrico generato dalla distribuzione<br>di carica `e il seguente:<br>⃗E = az2⃗uz<br>con a &gt; 0 costante.<br>Determinare:<br>(a) l’espressione della densit`a di carica internamente al cilindro;<br>(b) la carica totale contenuta nel cilindro stesso;<br>(c) la carica contenuta nella sua met`a superiore (z &gt; 0).<br>Soluzioni: (a) ρ = 2ϵ0az ; (b) 0 ; (c) 4πR4aϵ0.<br>y<br>z<br>x<br>O<br>R<br>4R<br>4.<br>Le due armature di un condensatore a facce piane e parallele hanno forma circolare,<br>area Σ = 0.1 m2 e sono collegate a un generatore di f.e.m. E = E0 sin (ωt) con<br>E0 = 200 V e ω = 100 rad/s. La corrente massima di conduzione nel circuito `e<br>i = 8.86 µA.<br>Calcolare:<br>(a) il valore massimo della corrente di spostamento imax;<br>(b) la distanza d tra le armature;<br>(c) il valore massimo del campo magnetico Bmax fra le armature in funzione della<br>distanza r dall’asse del condensatore.<br>Soluzione: (a) 8.86 µA ; (b) 2 mm ; (c) 5.56×10−11 r [T] .<br>ε<br>d<br>Σ<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 27 marzo 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 31,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 giugno 2024] Es. 1",
      "topic": "elettrostatica",
      "question": "Tre cariche puntiformi positive uguali sono disposte nel vuoto ai vertici di un triangolo<br>equilatero di lato d = 10 cm. Sia q = 1 µC il valore di ognuna delle cariche.<br>Calcolare:<br>(a) il modulo della forza elettrostatica F a cui `e sottoposta ciascuna di esse;<br>(b) l’energia cinetica K che una di esse, lasciata libera di muoversi, ha raggiunto quanto<br>`e arrivata molto lontana dalle altre due.<br>Soluzioni: (a) F =1.55 N ; (b) K =0.18 J.<br>q<br>q<br>q<br>d",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 giugno 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 32,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 giugno 2024] Es. 2",
      "topic": "elettrostatica",
      "question": "All’interno di un guscio cilindrico indefinito di raggio interno a e raggio esterno b `e distribuita<br>una carica elettrica con densit`a di volume ρ uniforme.<br>Calcolare l’andamento del campo<br>elettrico E(r) in funzione della distanza r dall’asse di simmetria della distribuzione trattando<br>i 3 possibili casi:<br>(a) 0 &lt; r &lt; a;<br>(b) a &lt; r &lt; b;<br>(c) r &gt; b.<br>Soluzioni: (a) E(r) = 0 ; (b) E(r) =<br>ρ<br>2ϵ0r(r2 −a2); (c) E(r) =<br>ρ<br>2ϵ0r(b2 −a2).<br>a<br>b<br>ρ<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 giugno 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 33,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 giugno 2024] Es. 3",
      "topic": "magnetostatica",
      "question": "Una spira conduttrice rettangolare, rigida, di vertici CDEF, lati di lunghezza CD = a =<br>20 cm e CF = b = 10 cm, resistenza R = 2 Ω, `e posta nel vuoto nel campo magnetico<br>generato da un filo rettilineo indefinito, posto nel piano della spira, parallelo al lato CD<br>e a distanza L = 15 cm da esso, percorso da una corrente costante i = 10 A. Ad un<br>certo istante, con legge temporale non nota, la spira viene fatta ruotare di 180◦intorno<br>alla direzione CD. Calcolare la carica totale Q che si sposta nel circuito rettangolare<br>per effetto della rotazione descritta.<br>Soluzione: Q = 0.32 µC.<br>i<br> L<br>b<br> L<br>a<br>D<br>E<br>F<br>C<br>4.<br>Un elettrone in un certo istante ha una velocit`a ⃗v = −vˆi con v = 5 · 107 m/s ed `e<br>sottoposto all’azione di un campo elettrico ⃗E = Exˆi + Eyˆj con Ex = Ey = 106 V/m e<br>di un campo magnetico ⃗B = Bxˆi + Bzˆk con Bx = −Bz = 0.04 T.<br>Calcolare:<br>(a) il valore istantaneo della forza ⃗F che agisce sull’elettrone;<br>(b) il valore istantaneo della potenza meccanica P impressa sullo stesso.<br>Soluzioni: (a) ⃗F = (−1.6 · 10−13ˆi + 1.6 · 10−13ˆj) N ; (b) P = 8 · 10−6 W.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 giugno 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 34,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 3 luglio 2024] Es. 1",
      "topic": "elettrostatica",
      "question": "Il campo elettrostatico in una certa regione dello spazio `e dato da<br>⃗E = (5xˆi −4yˆj + 3zˆk) · 105 V<br>Definita la superficie chiusa mostrata in figura (parallelepipedo rettangolo di di lati<br>a = 10 cm, b = 15 cm e c = 20 cm), calcolare:<br>(a) il flusso Φ( ⃗E) attraverso la superficie;<br>(b) la carica totale contenuta;<br>(c) la densit`a di carica all’interno della superficie*<br>* giustificare il metodo scelto per il calcolo.<br>Risultati: (a) 1.2×103 Vm ; (b) 1.06 × 10−8 C; (c) 3.5 × 10−6 C/m3<br>y<br>z<br>x<br>a<br>b<br>c",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 3 luglio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 35,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 3 luglio 2024] Es. 2",
      "topic": "magnetostatica",
      "question": "Un filo conduttore `e posto nel piano xy con gli estremi nei punti A(1, 0) e B(3, 0)<br>(coordinate espresse in m).<br>Il conduttore `e percorso da una corrente i = 1 mA da A verso B ed `e immerso in<br>un campo magnetico ⃗B = (0.3ˆi + 0.4ˆj) T.<br>Determinare la forza complessiva ⃗F che agisce sul filo.<br>Risultato: ⃗F = 8 · 104ˆk N.<br>x<br>y<br>A<br>(1,0)<br>B<br>(3,0)<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 3 luglio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 36,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 3 luglio 2024] Es. 3",
      "topic": "induzione_onde",
      "question": "Una sbarretta di rame, disposta perpendicolarmente rispetto ad un filo conduttore per-<br>corso da corrente i = 100 A, si muove parallelamente ad esso con velocit`a costante<br>v = 5 m/s.<br>Sapendo che gli estremi della sbarretta A e B si mantengono a distanza dal filo rispet-<br>tivamente a = 1 cm e b = 20 cm, determinare la differenza di potenziale ∆VAB indotta<br>nella sbarretta.<br>Risultato: ∆VAB ≡VB −VA = 3 · 10−4 V.<br>v<br>i<br>a<br>b<br>A<br>B<br>4.<br>Un condensatore ad armature piane e parallele circolari di raggio R = 5 cm e distanti d = 2 mm<br>viene caricato fornendo una carica in funzione lineare del tempo<br>Q(t) = 5 · 10−9t [C]<br>con t misurato in secondi.<br>Calcolare all’interno del condensatore:<br>(a) il valore del campo elettrico E(t);<br>(b) il valore del campo magnetico B(r), con r distanza dall’asse.<br>Risultati: (a) E(t) = 7 · 104 t V/m; (b) B(r) = 4 · 10−13 r T.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 3 luglio 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 37,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 3 settembre 2024] Es. 1",
      "topic": "elettrostatica",
      "question": "Un corpo puntiforme di massa m e carica q = 9.8×10−7 C `e sospeso da un punto fisso tramite<br>un filo inestensibile senza peso. In tutto lo spazio `e presente un campo elettrostatico uniforme<br>E = 1 N/C diretto orizzontalmente.<br>Determinare il valore della massa m se l’equilibrio fra forza peso e forza elettrostatica si<br>raggiunge quando il filo forma un angolo di 45◦con la verticale.<br>Risultato: m = 10−7 kg.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 3 settembre 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 38,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 3 settembre 2024] Es. 2",
      "topic": "elettrostatica",
      "question": "Due superfici sferiche concentriche di raggi r1 =1 cm e r2=2 cm sono immerse nel vuoto ed<br>entrambe cariche con la stessa densit`a superficiale di carica σ.<br>Determinare il valore di σ se al centro delle due superfici il potenziale elettrostatico vale<br>V = 10 V.<br>Risultato: 2.95 · 10−9 C/m2.",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 3 settembre 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 39,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 3 settembre 2024] Es. 3",
      "topic": "magnetostatica",
      "question": "Su una bobina circolare piana, costituita da N = 100 spire di raggio R = 10 cm, agisce<br>un campo magnetico B perpendicolare al piano della bobina il cui modulo `e descritto<br>da<br>B(t) = B0(1 −r<br>2R) sin ωt<br>con r distanza dal centro O della bobina, ω = 30 rad/s e B0 = 0.1 T.<br>Calcolare la f.e.m. massima Emax nella bobina.<br>Risultato: 6.3 V.<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br>N<br>O<br>R<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 3 settembre 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 40,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 13 novembre 2024] Es. 1",
      "topic": "elettrostatica",
      "question": "All’interno di una sfera di raggio R = 10 cm `e contenuta una carica q = 8 × 10−9 C,<br>distribuita con densit`a ρ(r) = br, con b costante e r distanza dal centro.<br>Calcolare:<br>(a) la costante b;<br>(b) il campo elettrostatico E(r);<br>(c) la d.d.p. fra il centro e la superficie della sfera.<br>Risultati: (a) 2.55×10−5 C/m4; (b) E(r) =7.2×105r2 (r ≤R); 72/r2 (r &gt; R); (c)<br>240 V<br>+<br>R<br>r<br>ρ(r)<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 13 novembre 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 41,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 13 novembre 2024] Es. 2",
      "topic": "elettrostatica",
      "question": "Due piani indefiniti di carica 3σ e −σ con σ = 1.77×10−8 C/m2 sono distanti h = 4 cm.<br>Un protone avente energia cinetica Ek = 100 eV viene lanciato da distanza h = 4 cm<br>dall’esterno verso i due piani incontrando prima quello carico positivamente.<br>Calcolare con quale energia E′<br>k il protone raggiunge il secondo piano (nell’ipotesi che<br>attraversi il primo da un forellino).<br>Risultato: 180 eV .<br>-<br>-<br>-<br>-<br>-<br>-<br>-<br>-<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>3σ <br>-σ <br>h <br>h <br>p",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 13 novembre 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 42,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 13 novembre 2024] Es. 3",
      "topic": "magnetostatica",
      "question": "Un protone (massa mp = 1.67×10−27 kg.) di energia cinetica Ek = 6 MeV entra in una<br>regione di spazio in cui esiste un campo magnetico B = 1 T orotgonale al piano della<br>traiettoria, formando con l’asse orizzontale y l’angolo θ = 30◦.<br>Calcolare:<br>(a) l’angolo θ′ della direzione di uscita con l’asse y;<br>(b) la distanza d lungo l’asse y fra il punto di ingresso e il punto di uscita dalla regione.<br>Risultati: θ′ = θ = 30◦; d = 0.35 m.<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>θ<br>θ’<br>y<br>d<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 13 novembre 2024 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 43,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 08 gennaio 2025] Es. 1",
      "topic": "elettrostatica",
      "question": "Una pallina di sughero di massa m = 2 g con carica q = 5 × 10−9 C `e sospesa ad un filo. In<br>presenza di un campo elettrostatico<br>⃗E = (5ˆi + 7ˆj) · 105 N/C<br>la pallina si trova in equilibrio quando il filo forma con la verticale un angolo θ.<br>Calcolare:<br>(a) l’angolo θ;<br>(b) la tensione T del filo<br>Risultati: (a) θ = 0.154 rad (8.8◦) ; (b) T = 1.63 × 10−2 N",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 08 gennaio 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 44,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 08 gennaio 2025] Es. 2",
      "topic": "elettrostatica",
      "question": "In una regione di spazio vuoto esiste un campo elettrico dato dall’espressione:<br>⃗E = (5 + 4x2) · 105ˆi V/m<br>con x espresso in metri.<br>Calcolare:<br>(a) la densit`a di carica in funzione della posizione ρ(x, y, z) in tutto lo spazio;<br>(b) il flusso del campo elettrico attraverso la superficie chiusa mostrata in figura di lati<br>a = 10 cm, b = 15 cm e c = 20 cm;<br>(c) la carica all’interno della superficie chiusa descritta nel punto precedente.<br>Risultati: (a) ρ = 7 × 10−6x C/m3(b) 240 V·m ; (c) 2.13 × 10−9 C.<br>x<br>y<br>z<br>a<br>b<br>c<br>E<br>E<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 08 gennaio 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 45,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 08 gennaio 2025] Es. 3",
      "topic": "magnetostatica",
      "question": "Un filo conduttore vincolato in posizione orizzontale `e percorso da una corrente<br>i = 10 A.<br>Un secondo filo conduttore, parallelo al primo, percorso dalla stessa corrente nello<br>stesso verso, `e posto inferiormente al primo libero di muoversi.<br>Determinare il valore della distanza d perch´e il filo inferiore sia in posizione di<br>equilibrio se la sua densit`a di massa per unit`a di lunghezza `e λM = 1 g/m (si<br>considerino fili di lunghezza infinita).<br>Risultato: d = 2 mm.<br>i<br>i<br>4.<br>Due guide conduttrici verticali parallele, distanti b = 20 cm, sono chiuse ad un estremo<br>da un resistore R = 4Ω. Lungo le guide pu`o scivolare senza attrito, sotto l’azione della<br>forza peso, una sbarretta di massa m = 10 g. Il dispositivo `e immerso in un campo<br>magnetico B = 1 T uniforme e costante, ortogonale al piano del circuito.<br>Calcolare:<br>(a) il valore della velocit`a limite v∞della sbarretta;<br>(b) il valore della corrente limite i∞;<br>(c) l’energia Wx dissipata nel circuito per ogni centrimetro di percorso dalla sbarretta<br>in queste condizioni<br>Risultati: (a) v∞= 9.8 m/s ; (b) i∞= 0.49 A ; (c) Wx = 9.8 × 10−4 J<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br> <br> <br> <br> <br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>ⓧ<br>v<br>R<br>b<br>B<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 08 gennaio 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 46,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 06 febbraio 2025] Es. 1",
      "topic": "correnti_circuiti",
      "question": "Un filo di rame (ρCu = 1.78 × 10−8 Ωm) e uno di ferro (ρF e = 10 × 10−8 Ωm),<br>di uguale lunghezza l = 10 m e sezione circolare di diametro d = 4 mm, sono<br>collegati in serie e i loro estremi connessi a un generatore da 1 V come in figura.<br>Trascurando la resistenza interna del generatore e quella del circuito per collegarlo<br>agli estremi dei fili, determinare per ciascuno di essi:<br>(a) la differenza di potenziale fra gli estremi;<br>(b) la densit`a di corrente elettrica;<br>(c) l’intensit`a del campo elettrico all’interno;<br>Risultati: (a) ∆Cu = 0.15 V, ∆F e = 0.85 V; (b) J = 8.47 × 105 A/m2; (c)<br>ECu = 1.5 × 10−2 V/m, EF e = 8.5 × 10−2 V/m<br>Cu<br>Fe<br>L<br>L<br>d<br>1 V",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 06 febbraio 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 47,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 06 febbraio 2025] Es. 2",
      "topic": "elettrostatica",
      "question": "Una nuvola di elettroni, omogenea, di sezione circolare e lunghezza molto<br>maggiore del raggio, si trova nel vuoto. A 5 cm dall’asse, all’interno della<br>nuvola, il campo elettrico generato vale E1 = 3 × 10−2 V/m, mentre al di<br>fuori a una distanza di 20 cm dall’asse questo vale E2 = E1/3.<br>Calcolare:<br>(a) la densit`a di elettroni presenti all’interno della nuvola;<br>(b) il raggio della nuvola;<br>(trattare il problema approssimando la distribuzione di elettroni come di<br>lunghezza infinita)<br>Risultati: (a) 6.4×107 m−3 ; (c) 5.8 cm.<br>E1 = 3×10-2 V/m<br>E2 = E1/3<br>5 cm<br>20 cm<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 06 febbraio 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 48,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 06 febbraio 2025] Es. 3",
      "topic": "induzione_onde",
      "question": "Un conduttore rettilineo di lunghezza L = 1 cm `e mobile attorno ad una delle<br>sue estremit`a su un piano. Il conduttore viene fatto ruotare con velocit`a angolare<br>ω = 10 rad/s costante ed `e immerso in un campo magnetico di modulo B = 10 T<br>uniforme e diretto perpendicolarmente al piano.<br>Determinare:<br>(a) la f.e.m. indotta tra le due estremit`a del conduttore;<br>(b) il verso del campo elettrico indotto al suo interno (assumendo che il verso del<br>campo B sia verso l’alto e la rotazione antioraria come in figura);<br>Risultati: (a) 5 mV; (b) dal centro verso l’estremit`a.<br>ω<br>L<br>B<br>4.<br>Durante il processo di carica di un condensatore ad armature circolari di raggio a =<br>2 cm si genera un campo magnetico B tra le sue armature a causa della corrente di<br>spostamento.<br>Calcolare il valore di B a distanza r = 0.5 cm dall’asse centrale del condensatore quando<br>la corrente di carica vale i = 8 mA.<br>Risultato: 20 nT<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 06 febbraio 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 49,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 22 aprile 2025] Es. 1",
      "topic": "elettrostatica",
      "question": "Una carica negativa q = −1.5×10−8 C di massa m = 10−5 kg `e posta inizialmente<br>nel punto P, sull’asse di una circonferenza di raggio a = 10 cm vincolata in<br>posizione fissa; P si trova a distanza a<br>√<br>3 dal centro C della circonferenza stessa.<br>La circonferenza `e caricata uniformemente, con carica positiva totale Q = 6 ×<br>10−8 C. La carica q viene lasciata libera di muoversi partendo dalla situazione di<br>quiete. Con che velocit`a vf passa dal centro della circonferenza?<br>Risultato: vf = 2.84 m/s<br>a<br>a√3<br>C<br>P",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 22 aprile 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 50,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 22 aprile 2025] Es. 2",
      "topic": "elettrostatica",
      "question": "Tra due superfici sferiche concentriche di raggi R1 = 10 cm e R2 = 20 cm `e<br>distribuita una carica con densit`a uniforme ρ = 26.58 × 10−8 C/m3. Determinare<br>l’espressione del campo elettrostatico ⃗E(r) in funzione della distanza r dal centro<br>del sistema nei 3 casi possibili:<br>(a) r &lt; R1;<br>(b) R1 &lt; r &lt; R2;<br>(c) r &gt; R2;<br>Risultati: (a) 0 ; (b) (r3 −10−3)/r2 104 V/m; (c) 70/r2 V/m ; (in tutti i casi ˆr).<br>+<br>R1<br>R2<br>r<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 22 aprile 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 51,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 22 aprile 2025] Es. 3",
      "topic": "magnetostatica",
      "question": "Una spira quadrata di lato a = 1 cm percorsa da una corrente i = 1 mA nel<br>verso indicato in figura, `e disposta nel piano xy di un sistema di assi cartesiani<br>ortogonali con centro nell’origine e lati paralleli agli assi.<br>Nello spazio `e presente un campo B non uniforme con componenti:<br><br><br><br><br><br>Bx = 0<br>By = (1 + y/a)B0<br>con B0 = 10−3 T<br>Bz = 0<br>Determinare:<br>(a) la forza complessiva ⃗F (modulo, direzione e verso) che agisce sulla spira,<br>considerando la spira come corpo rigido;<br>(b) il momento torcente (o momento meccanico) ⃗M risultante agente sulla spira<br>rispetto all’asse x;<br>Risultati: (a) ⃗F = −10−8ˆk N; (b) ⃗M = 10−10ˆi Nm.<br>x<br>y<br>a<br>4.<br>Un conduttore di forma semicircolare di raggio R = 20 cm, ruota attorno all’asse<br>PQ con velocit`a angolare ω costante compiendo 100 giri al secondo. Un campo<br>magnetico uniforme B = 1.3 T agisce perpendicolarmente al foglio nella met`a al<br>di sotto dell’asse come indicato in figura. Calcolare:<br>(a) il valore massimo Emax della f.e.m. indotta nel conduttore;<br>(b) la f.e.m. media Emedia in un giro completo.<br>Risultati: (a) 51.3 V; (b) 0 V.<br>R<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br> <br> <br> <br> <br> <br>☉<br>☉<br>☉<br>☉<br>☉<br>☉<br>B<br>P<br>Q<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 22 aprile 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 52,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 giugno 2025] Es. 1",
      "topic": "elettrostatica",
      "question": "Tra due superfici piane indefinite disposte parallelamente a distanza d `e distribuita<br>una carica con densit`a uniforme ρ.<br>Calcolare:<br>(a) l’espressione del campo elettrostatico ⃗E(x) dovuto alla carica distribuita in<br>funzione delle costanti ρ, d e con asse x ortogonale alle superifici e centro<br>sull’asse mediano fra le due;<br>(b) il lavoro W compiuto dalle forze del campo (utilizzare d = 2 cm e ρ =<br>10−8 C/m3) per trasportare una carica q = 1.5 × 10−8 C dal piano mediano<br>delle due superfici fino un punto P situato all’esterno della regione carica e<br>distante h = 3 cm dalla superficie pi`u vicina;<br>Risultati: (a) ⃗E(x) = ρ<br>ϵ0<br>x ˆi (x ≤d/2), ρd<br>2ϵ0<br>ˆi(x &gt; d/2); (b) W = −0.6 × 10−8 J.<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>+<br>q<br>d<br>h<br>P",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 giugno 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 53,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 giugno 2025] Es. 2",
      "topic": "induzione_onde",
      "question": "Un condensatore a facce piane e parallele viene caricato con un generatore di forza<br>elettromotrice V0 = 7 V. Raggiunta una configurazione di equilibrio, viene staccato<br>dal generatore.<br>Nel condensatore vengono inseriti due strati di dielettrico (costanti dielettriche rel-<br>ative ε1 = 4.5 e ε2 = 9) di superficie pari alla met`a della superficie delle armature<br>e di spessore pari alla met`a della distanza fra le armature stesse.<br>Calcolare la differenza di potenziale fra le armature quando viene raggiunta una<br>nuova configurazione di equilibrio.<br>Risultato: V = 2 V<br> ε2<br> ε1 <br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 giugno 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 54,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 10 giugno 2025] Es. 3",
      "topic": "magnetostatica",
      "question": "Una sbarretta orizzontale di lunghezza b = 20 cm, massa m = 60 g e resistenza<br>R = 0.04 Ωscivola senza attrito su due guide parallele, separate da distanza b<br>e inclinate di α = 30◦rispetto al piano orizzontale. Le due guide, di resistenza<br>trascurabile, sono collegate ad un generatore di f.e.m. V0.<br>Il sistema `e immerso in un campo magnetico B = 0.3 T ortogonale al piano e<br>diretto verso l’alto come indicato in figura.<br>Calcolare:<br>(a) il valore della f.e.m. affinch´e la barretta rimanga ferma;<br>(b) la velocit`a limite v∞con cui la sbarretta scende se il generatore viene sosti-<br>tuito da un corto circuito;<br>(c) la potenza dissipata nella sbarretta quando scende con velocit`a v∞.<br>Risultati: (a) V0 = 0.23 V; (b) v∞= 4.36 m/s; (c) 1.28 W<br>V0<br>B<br>v<br>α<br>b<br>4.<br>La componente z di un campo magnetico in un sistema di coordinate xyz vale<br>Bz = B0(1 + αz)<br>con B0 = 1 T e α = 10 m−1.<br>Determinare il valor medio della componente del campo magnetico perpendicolare<br>alla superficie laterale di un cilindro retto di raggio di base R = 1 cm e altezza<br>h = 10 cm posto in modo che il centro di una base sia nell’origine del sistema di<br>riferimento e l’asse orientato come z.<br>Risultato: -0.05 T.<br>y<br>z<br>x<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 10 giugno 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 55,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 30 giugno 2025] Es. 1",
      "topic": "elettrostatica",
      "question": "In una regione di spazio vuoto, fissato il sistema di coordinate cartesiane xyz in<br>figura, `e presente un campo elettrostatico la cui espressione `e data da:<br>⃗E = b√y ˆj N/C<br>con b = 8830 NC−1m−1/2 e y espresso in metri.<br>Calcolare:<br>(a) il flusso attraverso un cubo di lato a = 13 cm e posizionato a distaza dal<br>piano xz della stessa lunghezza a come illustrato in figura;<br>(b) la carica contenuta all’interno del cubo.<br>Risultati: (a) 22 NC−1m2; (b) 1.9 × 10−10 C.<br>y<br>z<br>x<br>a<br>a<br>a<br>a",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 30 giugno 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 56,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 30 giugno 2025] Es. 2",
      "topic": "magnetostatica",
      "question": "Nel sistema rappresentato in figura si hanno un filo rettilineo indefinito in cui scorre<br>una corrente i1 = 28.6 A e, a una distanza a = 1.1 cm, una spira rettangolare di<br>lati b = 9.2 cm ed L = 32.3 cm in cui scorre una corrente i2 = 21.8 A. I versi delle<br>correnti sono indicati dalle frecce.<br>Calcolare la forza totale (modulo, direzione e verso) agente sulla spira per il pas-<br>saggio di corrente. Specificare se filo e spira si attraggono o respingono.<br>Risultato: 3.27 × 10−3 N verso l’alto (spira e filo si attraggono).<br>i1<br>i2<br>a<br>b<br>L<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 30 giugno 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 57,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 30 giugno 2025] Es. 3",
      "topic": "induzione_onde",
      "question": "Una sbarretta metallica di lunghezza l = 20 cm e massa m = 50 g cade per gravit`a<br>mantenendosi orizzontale in una regione di spazio in cui esiste un campo magnetico<br>uniforme orizzontale e perpendicolare alla sbarretta di intensit`a B = 0.125 T.<br>Calcolare la d.d.p. ai capi della sbarretta dopo 1 m di caduta (considerare la sbarretta<br>inizialmente ferma e trascurare la resistenza dell’aria).<br>Risultato: 0.11 V.<br>4.<br>In un processo di carica di un condensatore a facce parallele circolari (diametro d =<br>2 cm), dopo un tempo trascorso corrispondente alla costante di tempo del circuito<br>τ = 0.1 s, si misura una corrente di caricamento di 25 nA. Calcolare:<br>(a) il valore del campo magnetico B indotto in quell’istante in un punto sul piano<br>mediano fra le armature e distante r = 10 cm dal loro asse;<br>(b) l’intensit`a del campo elettrico E fra le armature una volta terminato il processo di<br>carica.<br>Risultati: B = 5 × 10−14 T; E = 2.44 × 106 V/m.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 30 giugno 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 58,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 08 settembre 2025] Es. 1",
      "topic": "elettrostatica",
      "question": "All’interno di una sfera isolante cava di raggio interno a e raggio esterno b viene<br>depositata una carica Q con densit`a ρ = kr dove r rappresenta la coordinata<br>radiale in un sistema di riferimento centrato nella sfera e k `e una costante.<br>Determinare l’espressione del campo elettrostatico E(r), funzione anche delle<br>costanti a, b e k, nei vari casi:<br>(a) r &lt; a;<br>(b) a &lt; r &lt; b;<br>(c) r &gt; b;<br>Risultati: (a) E = 0; (b) E(r) = k<br>4ϵ0<br>(r4 −a4)<br>r2<br>; (c) E(r) = k<br>4ϵ0<br>(b4 −a4)<br>r2<br>a<br>b<br>r<br>+Q",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 08 settembre 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 59,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 08 settembre 2025] Es. 2",
      "topic": "induzione_onde",
      "question": "Un condensatore `e costituito da un sottile mantello cilindrico metallico molto lungo<br>di diametro D = 2 cm, lungo il cui asse `e teso un filo di diametro d = 2 mm. Se<br>tra il cilindro, caricato negativamente, e il filo, caricato positivamente, `e presente<br>una d.d.p. di 900 V, determinare il campo elettrico misurato:<br>(a) sulla superficie del filo;<br>(b) sulla superficie interna del cilindro;<br>Risultato: (a) 3.9×105 V/m ; (b) 3.9×104 V/m.<br>D<br>d<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 08 settembre 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 60,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 08 settembre 2025] Es. 3",
      "topic": "magnetostatica",
      "question": "Una particella α (m ≃6.68×10−27 kg, q = +2e) si muove in una zona dello spazio vuoto<br>in cui esistono un campo elettrico e un campo magnetico costanti dati dalle seguenti<br>espressioni:<br>⃗E = 100 V/m ˆj<br>⃗B = 0.25 T ˆi + 0.4 T ˆj + 0.5 T ˆk<br>Trascurando l’effetto della forza di gravit`a, determinare:<br>(a) l’accelerazione della particella ⃗a quando la sua velocit`a `e ⃗v = 100 m/s ˆi;<br>(b) l’angolo che l’accelerazione in quell’istante forma con l’asse y;<br>Risultati: (a) ⃗a = (2.4ˆj + 1.9ˆk) × 109 m/s2 ; (b) 38.4◦<br>4.<br>Una spira quadrata di lato L, realizzata con un filo metallico di resistitiv`a ρ e sezione<br>S, `e posta a una distanza d da un filo conduttore rettilineo e giacente nel piano della<br>spira.<br>Se nel filo rettilineo scorre la corrente I(t) = I0 cos ωt, determinare la corrente indotta<br>nella spira.<br>Risultato: Ii = −µ0I0Sω<br>8πρ<br>ln<br>\u0012<br>1 + L<br>d<br>\u0013<br>sin ωt.<br>I(t)<br>d<br>L<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 08 settembre 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 61,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 novembre 2025] Es. 1",
      "topic": "elettrostatica",
      "question": "Due piani indefiniti fra loro ortogonali sono carichi con densit`a superficiale di carica<br>uniforme uguale rispettivamente a σ (piano verticale) e −2σ (piano orizzontale) con<br>σ = 10−10 C/m2.<br>Un particella di massa m = 10−13 kg e carica q = 10−17 C viene lasciata libera (da ferma)<br>in prossimit`a del piano verticale a una distanza d = 10 cm dalla linea di intersezione fra<br>due piani (si veda il disegno).<br>Trascurando la forza di gravit`a, determinare:<br>(a) dopo quanto tempo la particella tocca il piano orizzontale;<br>(b) in quale punto lo fa;<br>(c) con quale velocit`a;<br>Risultati: (a) 13.3 s; (b) 5 cm; (c) 1.67 m/s.<br>-2σ<br>d<br>σ",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 novembre 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 62,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 novembre 2025] Es. 2",
      "topic": "elettrostatica",
      "question": "Tre conduttori C1, C2, C3 sferici, cavi, concentrici, molto sottili, hanno rispet-<br>tivamente raggi R1 = 5 cm, R2 = 10 cm e R3 = 20 cm. Una carica positiva<br>q1 = 0.5 × 10−8 C viene trasferita a C1, una carica negativa q2 = −4.5 × 10−8 C<br>a C2 e una carica positiva q3 = 6 × 10−8 C a C3.<br>Calcolare:<br>(a) il campo elettrostatico EP in un punto P distante d = 30 cm dalla superficie<br>di C3;<br>(b) la differenza di potenziale V3 −V1 fra i conduttori C3 e C1;<br>Se i due conduttori C1 e C2 vengono collegati da un filo conduttore, calcolare:<br>(c) la variazione di energia elettrostatica ∆Ue<br>Risultati: (a) 720 V/m ˆr; (b) ∆V13 = 1350 V; (c) ∆Ue = −1.1 × 10−6 J.<br>R3<br>R2<br>R1<br>C3<br>C2<br>C1<br>.P<br>d<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 novembre 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 63,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 12 novembre 2025] Es. 3",
      "topic": "magnetostatica",
      "question": "Un protone (q = 1.6 × 10−19 C, mp = 1.67 × 10−27 kg) che viaggia con velocit`a<br>300 km/s entra in una regione di profondit`a d = 10 cm in cui `e presente un campo<br>B perpendicolare alla velocit`a iniziale del protone.<br>Se il protone esce da questa regione con un angolo θ = 45◦rispetto alla direzione<br>iniziale, determinare il valore del campo B.<br>Risultato: B = 2.2 × 10−2 T.<br>B (uscente)<br> d <br>v<br>v<br>45<br>°<br>4.<br>Su una bobina cicolare piana, costituita da N = 100 spire di raggio R = 10 cm, agisce<br>un campo magnetico B perpendicolare al piano della spira e dato da:<br>B(t) = B0(1 −r<br>2R) sin ωt<br>con r distanza dal centro della spira, ω = 30 rad/s e B0 = 0.1 T.<br>Calcolare la f.e.m. massima nella bobina.<br>Risultato: 6.3 V.<br>Pagina 2 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 12 novembre 2025 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 64,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 9 gennaio 2026] Es. 1",
      "topic": "elettrostatica",
      "question": "Una pallina di sughero di massa m = 2 g con carica q = 5×10−9 C `e sospesa ad un<br>filo. Nello spazio `e presente un campo elettrostatico uniforme dato dall’espressione:<br>⃗E = (5ˆi + 7ˆj) × 105 N/C<br>La pallina si trova in equilibrio quando il filo forma con la verticale un angolo θ.<br>Calcolare:<br>(a) l’angolo θ;<br>(b) la tensione T del filo.<br>Risultati: (a) θ = 8.8◦; (b) T = 1.6 × 10−2 N.<br>θ<br>q<br>E<br>x<br>y",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 9 gennaio 2026 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    },
    {
      "id": 65,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Scritto Fisica II · 9 gennaio 2026] Es. 2",
      "topic": "elettrostatica",
      "question": "Una carica puntiforme q = 10−9 C `e posta a distanza d = 10 cm dal centro di una<br>sfera isolante piena uniformemente carica di raggio R = 1 cm.<br>Sapendo che il potenziale sulla superficie della sfera nel punto P pi`u vicino alla<br>carica puntiforme vale V = 10 V, calcolare:<br>(a) la densit`a di carica ρ nella sfera;<br>(b) la densit`a di carica superficiale σ (se la sfera fosse cava).<br>Risultati: (a) ρ = −2.4 × 10−5 C/m3; (b) σ = −8 × 10−8 C/m2.<br>d<br>q<br>R<br>P<br>Pagina 1 di 2",
      "options": [],
      "correctKey": "",
      "refs": "Fisica II · Appello 9 gennaio 2026 (Prof. Mascagna)",
      "explanation": [
        "Svolgi il problema su carta impostando sistema di riferimento, leggi fisiche applicabili (Gauss / Ampère / Faraday / Kirchhoff) e verifica dimensionale finale.",
        "Usa l'autovalutazione qui sotto per tracciare se l'esercizio è da ripassare."
      ],
      "wrongReasons": "Segna «Da rivedere» se hai avuto dubbi sull'impostazione fisica o sui passaggi analitici.",
      "category": "esercizi"
    }
  ]
};
