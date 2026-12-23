window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["analisi2"] = {
  "course_id": "analisi2",
  "course_title": "Analisi Matematica II (Colombo 2019–2026)",
  "course_badge": "AN2",
  "version": "2.1.0",
  "topics": {
    "topologia_metrici": "1. Spazi Metrici, Topologia e Successioni",
    "limiti_continuita": "2. Limiti e Continuità in più Variabili",
    "calcolo_differenziale": "3. Derivate Parziali e Differenziabilità",
    "ottimizzazione": "4. Massimi, Minimi e Ottimizzazione",
    "integrali_doppi": "5. Integrali Multipli e Cambi di Variabile",
    "equazioni_differenziali": "6. Equazioni Differenziali e Cauchy"
  },
  "questions": [
    {
      "id": 1,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 6 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 6 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor6_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 6 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 6 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 2,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2025/26 Scritto 6 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 6 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor6_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 6 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 6 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 3,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 6 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 6 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor6_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 6 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 6 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 4,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2025/26 Scritto 6 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 6 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor6_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 6 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 6 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 5,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2025/26 Scritto 6 · Q1)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 6 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor6_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 6 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 6 · Q1</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 6,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2025/26 Scritto 5 · Q6)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 5 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor5_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2025/26 Scritto 5 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 5 · Q6</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 7,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2025/26 Scritto 5 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 5 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor5_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 5 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 5 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 8,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2025/26 Scritto 5 · Q4)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 5 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor5_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 5 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 5 · Q4</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 9,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 5 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 5 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor5_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 5 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 5 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 10,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 5 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 5 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor5_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2025/26 Scritto 5 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 5 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 11,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2025/26 Scritto 5 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 5 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor5_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 5 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 5 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 12,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 4 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 4 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor4_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 4 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 4 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 13,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 4 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 4 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor4_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 4 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 4 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 14,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2025/26 Scritto 4 · Q4)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 4 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor4_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2025/26 Scritto 4 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 4 · Q4</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 15,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2025/26 Scritto 4 · Q3)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 4 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor4_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 4 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 4 · Q3</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 16,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2025/26 Scritto 4 · Q2)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 4 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor4_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2025/26 Scritto 4 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 4 · Q2</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 17,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 4 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 4 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor4_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 4 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 4 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 18,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2025/26 Scritto 3 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 3 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor3_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 3 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 3 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 19,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2025/26 Scritto 3 · Q5)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 3 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor3_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 3 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 3 · Q5</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 20,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2025/26 Scritto 3 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 3 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor3_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 3 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 3 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 21,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 3 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 3 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor3_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 3 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 3 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 22,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 3 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 3 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor3_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 3 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 3 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 23,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 3 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 3 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor3_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 3 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 3 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 24,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 2 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 2 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor2_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2025/26 Scritto 2 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 2 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 25,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 2 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 2 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor2_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 2 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 2 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 26,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2025/26 Scritto 2 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 2 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor2_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 2 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 2 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 27,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2025/26 Scritto 2 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 2 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor2_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 2 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 2 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 28,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2025/26 Scritto 2 · Q2)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 2 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor2_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 2 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 2 · Q2</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 29,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 2 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 2 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor2_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2025/26 Scritto 2 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 2 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 30,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2025/26 Scritto 1 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 1 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor1_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 1 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 1 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 31,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2025/26 Scritto 1 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 1 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor1_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 1 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 1 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 32,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 1 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 1 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor1_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 1 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 1 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 33,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2025/26 Scritto 1 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 1 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor1_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2025/26 Scritto 1 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 1 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 34,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2025/26 Scritto 1 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 1 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor1_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 1 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 1 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 35,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2025/26 Scritto 1 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2025/26 Scritto 1 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2526_a2infor1_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2025/26 Scritto 1 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2025/26 Scritto 1 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 36,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2024/25 Scritto 6 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 6 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor6_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 6 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 6 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 37,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2024/25 Scritto 6 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 6 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor6_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 6 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 6 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 38,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2024/25 Scritto 6 · Q4)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 6 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor6_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 6 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 6 · Q4</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 39,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 6 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 6 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor6_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 6 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 6 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 40,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 6 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 6 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor6_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 6 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 6 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 41,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2024/25 Scritto 6 · Q1)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 6 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor6_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 6 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 6 · Q1</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 42,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 5 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 5 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor5_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 5 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 5 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 43,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 5 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 5 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor5_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 5 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 5 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 44,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2024/25 Scritto 5 · Q4)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 5 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor5_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 5 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 5 · Q4</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 45,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2024/25 Scritto 5 · Q3)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 5 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor5_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 5 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 5 · Q3</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 46,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 5 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 5 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor5_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 5 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 5 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 47,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 5 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 5 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor5_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 5 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 5 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 48,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 4 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 4 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor4_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 4 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 4 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 49,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 4 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 4 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor4_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 4 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 4 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 50,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 4 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 4 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor4_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 4 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 4 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 51,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2024/25 Scritto 4 · Q3)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 4 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor4_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 4 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 4 · Q3</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 52,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2024/25 Scritto 4 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 4 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor4_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 4 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 4 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 53,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2024/25 Scritto 4 · Q1)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 4 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor4_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 4 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 4 · Q1</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 54,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2024/25 Scritto 3 · Q6)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 3 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor3_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 3 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 3 · Q6</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 55,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 3 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 3 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor3_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 3 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 3 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 56,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 3 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 3 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor3_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 3 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 3 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 57,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 3 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 3 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor3_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 3 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 3 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 58,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2024/25 Scritto 3 · Q2)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 3 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor3_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 3 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 3 · Q2</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 59,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2024/25 Scritto 3 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 3 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor3_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2024/25 Scritto 3 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 3 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 60,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 2 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 2 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor2_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 2 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 2 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 61,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 2 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 2 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor2_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 2 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 2 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 62,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 2 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 2 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor2_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2024/25 Scritto 2 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 2 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 63,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2024/25 Scritto 2 · Q3)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 2 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor2_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 2 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 2 · Q3</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 64,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2024/25 Scritto 2 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 2 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor2_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 2 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 2 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 65,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2024/25 Scritto 2 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 2 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor2_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 2 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 2 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 66,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2024/25 Scritto 1 · Q6)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 1 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor1_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 1 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 1 · Q6</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 67,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 1 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 1 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor1_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 1 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 1 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 68,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2024/25 Scritto 1 · Q4)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 1 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor1_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 1 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 1 · Q4</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 69,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2024/25 Scritto 1 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 1 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor1_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2024/25 Scritto 1 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 1 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 70,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2024/25 Scritto 1 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 1 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor1_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2024/25 Scritto 1 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 1 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 71,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2024/25 Scritto 1 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2024/25 Scritto 1 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2425_a2infor1_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2024/25 Scritto 1 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2024/25 Scritto 1 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 72,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 6 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 6 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel6_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2023/24 Scritto 6 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 6 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 73,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2023/24 Scritto 6 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 6 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel6_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 6 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 6 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 74,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2023/24 Scritto 6 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 6 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel6_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 6 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 6 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 75,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2023/24 Scritto 6 · Q3)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 6 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel6_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 6 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 6 · Q3</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 76,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2023/24 Scritto 6 · Q2)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 6 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel6_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2023/24 Scritto 6 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 6 · Q2</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 77,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 6 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 6 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel6_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 6 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 6 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 78,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2023/24 Scritto 5 · Q6)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 5 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel5_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 5 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 5 · Q6</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 79,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2023/24 Scritto 5 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 5 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel5_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 5 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 5 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 80,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2023/24 Scritto 5 · Q4)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 5 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel5_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 5 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 5 · Q4</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 81,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 5 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 5 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel5_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 5 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 5 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 82,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 5 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 5 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel5_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 5 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 5 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 83,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 5 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 5 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel5_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 5 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 5 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 84,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2023/24 Scritto 4 · Q6)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 4 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel4_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 4 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 4 · Q6</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 85,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2023/24 Scritto 4 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 4 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel4_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 4 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 4 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 86,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 4 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 4 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel4_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2023/24 Scritto 4 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 4 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 87,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 4 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 4 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel4_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 4 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 4 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 88,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 4 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 4 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel4_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 4 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 4 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 89,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 4 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 4 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2eltel4_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2023/24 Scritto 4 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 4 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 90,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2023/24 Scritto 3 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 3 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor3_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2023/24 Scritto 3 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 3 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 91,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2023/24 Scritto 3 · Q5)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 3 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor3_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 3 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 3 · Q5</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 92,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2023/24 Scritto 3 · Q4)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 3 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor3_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 3 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 3 · Q4</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 93,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 3 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 3 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor3_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 3 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 3 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 94,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 3 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 3 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor3_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 3 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 3 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 95,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 3 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 3 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor3_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 3 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 3 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 96,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2023/24 Scritto 2 · Q6)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 2 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor2_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 2 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 2 · Q6</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 97,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2023/24 Scritto 2 · Q5)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 2 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor2_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 2 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 2 · Q5</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 98,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 2 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 2 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor2_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 2 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 2 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 99,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 2 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 2 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor2_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 2 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 2 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 100,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 2 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 2 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor2_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 2 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 2 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 101,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2023/24 Scritto 2 · Q1)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 2 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor2_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 2 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 2 · Q1</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 102,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2023/24 Scritto 1 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 1 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor1_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 1 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 1 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 103,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2023/24 Scritto 1 · Q5)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 1 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor1_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 1 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 1 · Q5</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 104,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 1 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 1 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor1_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 1 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 1 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 105,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2023/24 Scritto 1 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 1 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor1_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2023/24 Scritto 1 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 1 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 106,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2023/24 Scritto 1 · Q2)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 1 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor1_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2023/24 Scritto 1 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 1 · Q2</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 107,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2023/24 Scritto 1 · Q1)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2023/24 Scritto 1 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2324_a2infor1_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2023/24 Scritto 1 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2023/24 Scritto 1 · Q1</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 108,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2022/23 Scritto 6 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 6 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor6_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 6 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 6 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 109,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 6 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 6 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor6_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 6 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 6 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 110,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 6 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 6 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor6_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 6 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 6 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 111,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2022/23 Scritto 6 · Q3)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 6 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor6_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2022/23 Scritto 6 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 6 · Q3</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 112,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 6 · Q2)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 6 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor6_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 6 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 6 · Q2</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 113,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 6 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 6 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor6_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2022/23 Scritto 6 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 6 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 114,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2022/23 Scritto 5 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 5 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor5_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 5 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 5 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 115,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2022/23 Scritto 5 · Q5)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 5 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor5_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 5 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 5 · Q5</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 116,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 5 · Q4)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 5 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor5_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 5 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 5 · Q4</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 117,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 5 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 5 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor5_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 5 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 5 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 118,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 5 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 5 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor5_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 5 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 5 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 119,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2022/23 Scritto 5 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 5 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor5_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 5 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 5 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 120,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2022/23 Scritto 4 · Q6)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 4 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor4_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2022/23 Scritto 4 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 4 · Q6</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 121,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2022/23 Scritto 4 · Q5)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 4 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor4_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 4 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 4 · Q5</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 122,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2022/23 Scritto 4 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 4 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor4_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 4 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 4 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 123,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 4 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 4 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor4_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 4 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 4 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 124,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 4 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 4 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor4_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 4 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 4 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 125,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 4 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 4 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor4_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 4 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 4 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 126,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2022/23 Scritto 3 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 3 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor3_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 3 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 3 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 127,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 3 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 3 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor3_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 3 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 3 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 128,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 3 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 3 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor3_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 3 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 3 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 129,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 3 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 3 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor3_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 3 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 3 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 130,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2022/23 Scritto 3 · Q2)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 3 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor3_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 3 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 3 · Q2</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 131,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2022/23 Scritto 3 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 3 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor3_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 3 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 3 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 132,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 2 · Q6)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 2 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor2_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2022/23 Scritto 2 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 2 · Q6</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 133,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 2 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 2 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor2_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 2 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 2 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 134,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 2 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 2 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor2_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 2 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 2 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 135,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2022/23 Scritto 2 · Q3)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 2 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor2_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2022/23 Scritto 2 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 2 · Q3</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 136,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2022/23 Scritto 2 · Q2)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 2 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor2_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 2 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 2 · Q2</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 137,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 2 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 2 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor2_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 2 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 2 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 138,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2022/23 Scritto 1 · Q6)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 1 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor1_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 1 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 1 · Q6</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 139,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2022/23 Scritto 1 · Q5)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 1 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor1_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2022/23 Scritto 1 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 1 · Q5</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 140,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 1 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 1 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor1_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 1 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 1 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 141,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 1 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 1 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor1_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2022/23 Scritto 1 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 1 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 142,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 1 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 1 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor1_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2022/23 Scritto 1 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 1 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 143,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2022/23 Scritto 1 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2022/23 Scritto 1 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2223_a2infor1_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2022/23 Scritto 1 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2022/23 Scritto 1 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 144,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 7 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 7 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor7_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 7 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 7 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 145,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2021/22 Scritto 7 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 7 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor7_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 7 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 7 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 146,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 7 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 7 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor7_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 7 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 7 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 147,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 7 · Q3)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 7 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor7_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 7 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 7 · Q3</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 148,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2021/22 Scritto 7 · Q2)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 7 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor7_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2021/22 Scritto 7 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 7 · Q2</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 149,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 7 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 7 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor7_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2021/22 Scritto 7 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 7 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 150,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2021/22 Scritto 5 · Q6)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 5 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor5_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 5 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 5 · Q6</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 151,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2021/22 Scritto 5 · Q5)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 5 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor5_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2021/22 Scritto 5 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 5 · Q5</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 152,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2021/22 Scritto 5 · Q4)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 5 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor5_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 5 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 5 · Q4</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 153,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 5 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 5 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor5_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2021/22 Scritto 5 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 5 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 154,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 5 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 5 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor5_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 5 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 5 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 155,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 5 · Q1)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 5 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor5_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 5 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 5 · Q1</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 156,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2021/22 Scritto 4 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 4 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor4_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 4 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 4 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 157,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 4 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 4 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor4_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2021/22 Scritto 4 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 4 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 158,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 4 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 4 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor4_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 4 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 4 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 159,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2021/22 Scritto 4 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 4 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor4_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2021/22 Scritto 4 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 4 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 160,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2021/22 Scritto 4 · Q2)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 4 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor4_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2021/22 Scritto 4 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 4 · Q2</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 161,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 4 · Q1)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 4 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor4_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 4 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 4 · Q1</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 162,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2021/22 Scritto 3 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 3 · Q6 | A.A. 2025/26 Scritto 6 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor3_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 3 · Q6 | A.A. 2025/26 Scritto 6 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 3 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 163,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2021/22 Scritto 3 · Q5)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 3 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor3_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 3 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 3 · Q5</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 164,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 3 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 3 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor3_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 3 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 3 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 165,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 3 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 3 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor3_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2021/22 Scritto 3 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 3 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 166,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 3 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 3 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor3_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2021/22 Scritto 3 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 3 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 167,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2021/22 Scritto 3 · Q1)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 3 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor3_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2021/22 Scritto 3 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 3 · Q1</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 168,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2021/22 Scritto 1 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 1 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor1_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 1 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 1 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 169,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2021/22 Scritto 1 · Q5)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 1 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor1_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 1 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 1 · Q5</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 170,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 1 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 1 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor1_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 1 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 1 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 171,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 1 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 1 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor1_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2021/22 Scritto 1 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 1 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 172,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2021/22 Scritto 1 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 1 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor1_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2021/22 Scritto 1 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 1 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 173,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2021/22 Scritto 1 · Q1)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2021/22 Scritto 1 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2122_a2infor1_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2021/22 Scritto 1 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2021/22 Scritto 1 · Q1</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 174,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2020/21 Scritto 9 · Q6)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 9 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor9_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2020/21 Scritto 9 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 9 · Q6</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 175,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2020/21 Scritto 9 · Q5)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 9 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor9_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 9 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 9 · Q5</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 176,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2020/21 Scritto 9 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 9 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor9_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2020/21 Scritto 9 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 9 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 177,
      "type": "mcq",
      "title": "Limiti e Continuità in più Variabili (A.A. 2020/21 Scritto 9 · Q3)",
      "topic": "limiti_continuita",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 9 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor9_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 9 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 9 · Q3</em>).",
        "<strong>Metodo ottimale (Limiti &amp; Continuità in ℝ²):</strong> testa restrizioni su rette y=mx e parabole y=kx² per escludere l'esistenza; per dimostrarla usa coordinate polari (x=ρ cos θ, y=ρ sin θ) cercando una maggiorazione uniforme in θ → 0 per ρ → 0."
      ],
      "wrongReasons": "Trappola d'esame: l'uguaglianza del limite lungo tutte le rette y=mx NON garantisce l'esistenza del limite in ℝ² (può fallire lungo parabole o curve ad hoc).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 178,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 9 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 9 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor9_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 9 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 9 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 179,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 9 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 9 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor9_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 9 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 9 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 180,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2020/21 Scritto 8 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 8 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor8_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2020/21 Scritto 8 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 8 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 181,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 8 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 8 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor8_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 8 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 8 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 182,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 8 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 8 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor8_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2020/21 Scritto 8 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 8 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 183,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2020/21 Scritto 8 · Q3)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 8 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor8_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2020/21 Scritto 8 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 8 · Q3</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 184,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2020/21 Scritto 8 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 8 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor8_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2020/21 Scritto 8 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 8 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 185,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 8 · Q1)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 8 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor8_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2020/21 Scritto 8 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 8 · Q1</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 186,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2020/21 Scritto 0 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 0 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor0_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2020/21 Scritto 0 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 0 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 187,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 0 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 0 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor0_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2020/21 Scritto 0 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 0 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 188,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2020/21 Scritto 0 · Q4)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 0 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor0_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2020/21 Scritto 0 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 0 · Q4</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 189,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2020/21 Scritto 0 · Q3)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 0 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor0_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 0 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 0 · Q3</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 190,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2020/21 Scritto 0 · Q2)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 0 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor0_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2020/21 Scritto 0 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 0 · Q2</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 191,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2020/21 Scritto 0 · Q1)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2020/21 Scritto 0 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa2021_a2infor0_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2020/21 Scritto 0 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2020/21 Scritto 0 · Q1</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 192,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2019/20 Scritto 2 · Q6)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 2 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor2_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2019/20 Scritto 2 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 2 · Q6</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 193,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2019/20 Scritto 2 · Q5)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 2 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor2_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2019/20 Scritto 2 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 2 · Q5</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 194,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2019/20 Scritto 2 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 2 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor2_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2019/20 Scritto 2 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 2 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 195,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2019/20 Scritto 2 · Q3)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 2 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor2_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "d",
      "refs": "A.A. 2019/20 Scritto 2 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>D</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 2 · Q3</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 196,
      "type": "mcq",
      "title": "Equazioni Differenziali e Cauchy (A.A. 2019/20 Scritto 2 · Q2)",
      "topic": "equazioni_differenziali",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 2 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor2_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2019/20 Scritto 2 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 2 · Q2</em>).",
        "<strong>Metodo ottimale (ODE &amp; Cauchy):</strong> controlla subito i vincoli a priori sul dominio (denominatori ≠ 0, log > 0) per fissare l'intervallo massimale connesso I ∋ x₀. Per studi qualitativi usa Peano (C⁰) → Cauchy Locale (C¹) → Cauchy Globale (sublinearità |f(t,x)| ≤ a(t)+b(t)|x|), soluzioni costanti (barriere) e Taylor per derivazione diretta."
      ],
      "wrongReasons": "Trappola d'esame: l'intervallo massimale è sempre un singolo intervallo connesso (mai unione di intervalli), e termini quadratici/esponenziali (y², eʸ) violano la sublinearità di Cauchy Globale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 197,
      "type": "mcq",
      "title": "Massimi, Minimi e Ottimizzazione (A.A. 2019/20 Scritto 2 · Q1)",
      "topic": "ottimizzazione",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 2 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor2_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "a",
      "refs": "A.A. 2019/20 Scritto 2 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>A</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 2 · Q1</em>).",
        "<strong>Metodo ottimale (Estremi Liberi e Vincolati):</strong> per estremi liberi risolvi ∇f = 0 e classifica con l'Hessiana H (det H > 0, f_xx > 0 → min; det H > 0, f_xx < 0 → max; det H < 0 → sella). Su un compatto C applica Weierstrass e studia sia interno sia frontiera ∂C."
      ],
      "wrongReasons": "Trappola d'esame: verifica sempre il comportamento all'infinito (es. fattori e²ˣ per x→±∞) prima di affermare l'esistenza di massimo o minimo assoluto su tutto ℝ².",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 198,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2019/20 Scritto 1 · Q6)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 1 · Q6)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor1_q6.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2019/20 Scritto 1 · Q6",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 1 · Q6</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 199,
      "type": "mcq",
      "title": "Integrali Multipli e Cambi di Variabile (A.A. 2019/20 Scritto 1 · Q5)",
      "topic": "integrali_doppi",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 1 · Q5)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor1_q5.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2019/20 Scritto 1 · Q5",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 1 · Q5</em>).",
        "<strong>Metodo ottimale (Integrali Doppi):</strong> disegna D e controlla subito le simmetrie (x→−x, y→−y): ogni termine dispari su dominio simmetrico ha integrale 0! Poi integra come dominio normale o in coordinate polari/ellittiche (|det J| = ρ oppure abρ)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare lo Jacobiano ρ (o abρ), sbagliare gli estremi angolari θ, oppure fare calcoli lunghi su integrandi dispari che si annullano per simmetria.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 200,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2019/20 Scritto 1 · Q4)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 1 · Q4)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor1_q4.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2019/20 Scritto 1 · Q4",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 1 · Q4</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 201,
      "type": "mcq",
      "title": "Spazi Metrici, Topologia e Successioni (A.A. 2019/20 Scritto 1 · Q3)",
      "topic": "topologia_metrici",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 1 · Q3)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor1_q3.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2019/20 Scritto 1 · Q3",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 1 · Q3</em>).",
        "<strong>Metodo ottimale (Spazi Metrici &amp; Topologia):</strong> verifica compattezza (chiuso + limitato in ℝⁿ per Heine-Borel) e connessione per archi. Per successioni in C⁰([a,b]), calcola prima il limite puntuale f: se f è discontinua la convergenza uniforme d∞ fallisce subito; per d₂ valuta l'integrale di (fₙ−f)²."
      ],
      "wrongReasons": "Trappola d'esame: una successione può convergere in d₂ (norma integrale) ma NON in d∞ (sup). Verifica sempre entrambi i punti (1) e (2) prima di scegliere o scartare 'Nessuna delle altre affermazioni è esatta'.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 202,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2019/20 Scritto 1 · Q2)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 1 · Q2)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor1_q2.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "c",
      "refs": "A.A. 2019/20 Scritto 1 · Q2",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>C</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 1 · Q2</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 203,
      "type": "mcq",
      "title": "Derivate Parziali e Differenziabilità (A.A. 2019/20 Scritto 1 · Q1)",
      "topic": "calcolo_differenziale",
      "question": "<p><strong>Tema d'Esame Ufficiale (A.A. 2019/20 Scritto 1 · Q1)</strong> — Analizza la traccia LaTeX originale nell'immagine e scegli l'unica risposta esatta (<code>A, B, C, D</code>).</p>",
      "image": "data/img/analisi2/aa1920_a2infor1_q1.png",
      "options": [
        {
          "origKey": "a",
          "text": "Opzione A (vedi traccia originale)"
        },
        {
          "origKey": "b",
          "text": "Opzione B (vedi traccia originale)"
        },
        {
          "origKey": "c",
          "text": "Opzione C (vedi traccia originale)"
        },
        {
          "origKey": "d",
          "text": "Opzione D (vedi traccia originale)"
        }
      ],
      "keepOptionOrder": true,
      "correctKey": "b",
      "refs": "A.A. 2019/20 Scritto 1 · Q1",
      "explanation": [
        "<strong>Chiave ufficiale del Prof. Colombo (Compito A):</strong> la risposta esatta è <strong>B</strong> (verificata dalla pagina soluzioni ufficiale di <em>A.A. 2019/20 Scritto 1 · Q1</em>).",
        "<strong>Metodo ottimale (Derivabilità &amp; Differenziabilità):</strong> 1) calcola le derivate parziali nell'origine via rapporto incrementale; 2) controlla la continuità in (0,0) (condizione necessaria alla differenziabilità); 3) verifica lim (f(x,y)−f(0,0)−∇f·(x,y))/√(x²+y²) = 0 in polari."
      ],
      "wrongReasons": "Trappola ricorrente di Colombo: esistenza delle derivate parziali (o direzionali) NON implica continuità né differenziabilità. Attenzione agli esponenti critici del parametro α (es. α < 0 vs α < −1/2).",
      "difficulty": "medio",
      "custom": false
    }
  ]
};
