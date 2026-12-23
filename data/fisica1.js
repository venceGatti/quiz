window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["fisica1"] = {
  "course_id": "fisica1",
  "course_title": "Fisica Sperimentale I (Moodle Q1 + Q2)",
  "course_badge": "FIS1",
  "version": "2.0.0",
  "topics": {
    "cinematica": "1. Vettori e Cinematica",
    "dinamica": "2. Dinamica, Forze e Attrito",
    "lavoro_energia": "3. Lavoro, Energia e Quantità di Moto",
    "rotazioni_statica": "4. Corpo Rigido, Rotazioni e Statica",
    "fluidi_termodinamica": "5. Fluidi, Calore e Termodinamica"
  },
  "questions": [
    {
      "id": 1,
      "type": "mcq",
      "title": "Il lavoro compiuto da una forza costante che agisce lungo la direzio…",
      "topic": "lavoro_energia",
      "question": "<p>Il lavoro compiuto da una forza costante che agisce lungo la direzione dello spostamento è dato da</p>",
      "options": [
        {
          "origKey": "a",
          "text": "F·d"
        },
        {
          "origKey": "b",
          "text": "F+d"
        },
        {
          "origKey": "c",
          "text": "F/d"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> F·d.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 2,
      "type": "mcq",
      "title": "Quando due corpi sono alla stessa temperatura?",
      "topic": "fluidi_termodinamica",
      "question": "<p>Quando due corpi sono alla stessa temperatura?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Quando hanno la stessa energia\ninterna"
        },
        {
          "origKey": "b",
          "text": "Quando sono in equilibrio\ntermico e non c'è scambio netto\ndi calore tra di essi"
        },
        {
          "origKey": "c",
          "text": "Quando hanno la stessa massa e lo\nstesso calore specifico"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Prima Parte (Q1 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Quando sono in equilibrio\ntermico e non c'è scambio netto\ndi calore tra di essi.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 3,
      "type": "mcq",
      "title": "equilibrio termico e non c'è scambio netto di calore tra di essi Qua…",
      "topic": "fluidi_termodinamica",
      "question": "<p>equilibrio termico e non c'è scambio netto di calore tra di essi Qual è l'unità di misura della forza nel SI?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Newton"
        },
        {
          "origKey": "b",
          "text": "joule"
        },
        {
          "origKey": "c",
          "text": "kg"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Newton.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 4,
      "type": "mcq",
      "title": "Secondo la seconda legge della dinamica di Newton, una forza netta a…",
      "topic": "dinamica",
      "question": "<p>Secondo la seconda legge della dinamica di Newton, una forza netta agisce su un corpo quando</p>",
      "options": [
        {
          "origKey": "a",
          "text": "la sua velocità è costante."
        },
        {
          "origKey": "b",
          "text": "la sua massa cambia."
        },
        {
          "origKey": "c",
          "text": "la sua accelerazione è diversa da\nzero."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (Q1 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> la sua accelerazione è diversa da\nzero..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 5,
      "type": "mcq",
      "title": "diversa da zero. La pressione è definita come",
      "topic": "fluidi_termodinamica",
      "question": "<p>diversa da zero. La pressione è definita come</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Forza per unità di superficie"
        },
        {
          "origKey": "b",
          "text": "Massa per unità di superficie"
        },
        {
          "origKey": "c",
          "text": "Energia per unità di volume"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Forza per unità di superficie.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 6,
      "type": "mcq",
      "title": "Domanda 1 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrass…",
      "topic": "lavoro_energia",
      "question": "<p>Domanda 1 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 2 Risposta non data Punteggio max.: 1,00 Contrassegna domanda Domanda 3 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 4 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 5 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda In assenza di forze non conservative, in un sistema isolato l’energia meccanica totale di un sistema</p>",
      "options": [
        {
          "origKey": "a",
          "text": "si conserva."
        },
        {
          "origKey": "b",
          "text": "diminuisce progressivamente."
        },
        {
          "origKey": "c",
          "text": "aumenta costantemente."
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> si conserva..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 7,
      "type": "mcq",
      "title": "La legge di Boyle riguarda una trasformazione",
      "topic": "cinematica",
      "question": "<p>La legge di Boyle riguarda una trasformazione:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Isobara"
        },
        {
          "origKey": "b",
          "text": "Adiabatica"
        },
        {
          "origKey": "c",
          "text": "Isocora"
        },
        {
          "origKey": "d",
          "text": "Isoterma"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Isoterma.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 8,
      "type": "mcq",
      "title": "L’energia cinetica di un corpo è proporzionale a",
      "topic": "lavoro_energia",
      "question": "<p>L’energia cinetica di un corpo è proporzionale a</p>",
      "options": [
        {
          "origKey": "a",
          "text": "All’accelerazione"
        },
        {
          "origKey": "b",
          "text": "Solo alla massa"
        },
        {
          "origKey": "c",
          "text": "Al quadrato della velocità"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Al quadrato della velocità.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 9,
      "type": "mcq",
      "title": "velocità In una trasformazione ciclica, la variazione di energia int…",
      "topic": "lavoro_energia",
      "question": "<p>velocità In una trasformazione ciclica, la variazione di energia interna è</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Uguale al calore"
        },
        {
          "origKey": "b",
          "text": "Uguale al lavoro"
        },
        {
          "origKey": "c",
          "text": "Zero"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Zero.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 10,
      "type": "mcq",
      "title": "La quantità di moto di un corpo è definita come",
      "topic": "lavoro_energia",
      "question": "<p>La quantità di moto di un corpo è definita come</p>",
      "options": [
        {
          "origKey": "a",
          "text": "rapporto tra forza e massa."
        },
        {
          "origKey": "b",
          "text": "prodotto tra massa e velocità."
        },
        {
          "origKey": "c",
          "text": "somma tra energia cinetica e\npotenziale."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> prodotto tra massa e velocità..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 11,
      "type": "mcq",
      "title": "Stato Completato Iniziato venerdì, 30 gennaio 2026, 09:01 Terminato…",
      "topic": "cinematica",
      "question": "<p>Stato Completato Iniziato venerdì, 30 gennaio 2026, 09:01 Terminato venerdì, 30 gennaio 2026, 09:05 Tempo impiegato 4 min. 27 secondi Valutazione 3,67 su un massimo di 5,00 (73,33%) Domanda 1 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 2 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 3 Risposta errata Punteggio ottenuto -0,33 su 1,00 Rimuovi contrassegno Domanda 4 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 5 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Quale delle seguenti grandezze è uno scalare?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Tempo"
        },
        {
          "origKey": "b",
          "text": "Velocità"
        },
        {
          "origKey": "c",
          "text": "Accelerazione"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026_ Revisione tent)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Tempo.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 12,
      "type": "mcq",
      "title": "Quale delle seguenti grandezze è uno scalare?",
      "topic": "cinematica",
      "question": "<p>Quale delle seguenti grandezze è uno scalare?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Velocità"
        },
        {
          "origKey": "b",
          "text": "Accelerazione"
        },
        {
          "origKey": "c",
          "text": "Temperatura"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026_ Revisione tent)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Temperatura.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 13,
      "type": "mcq",
      "title": "Quale delle seguenti trasformazioni non comporta variazione di energ…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Quale delle seguenti trasformazioni non comporta variazione di energia interna per un gas perfetto?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Adiabatica"
        },
        {
          "origKey": "b",
          "text": "Isoterma"
        },
        {
          "origKey": "c",
          "text": "Isocora"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026_ Revisione tent)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Isoterma.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 14,
      "type": "mcq",
      "title": "Quale delle seguenti grandezze è una quantità vettoriale?",
      "topic": "cinematica",
      "question": "<p>Quale delle seguenti grandezze è una quantità vettoriale?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Temperatura"
        },
        {
          "origKey": "b",
          "text": "Energia"
        },
        {
          "origKey": "c",
          "text": "Massa"
        },
        {
          "origKey": "d",
          "text": "Forza"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Prima Parte (Q1 30 Gennaio 2026_ Revisione tent)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Forza.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 15,
      "type": "mcq",
      "title": "Domanda 1 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrass…",
      "topic": "lavoro_energia",
      "question": "<p>Domanda 1 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 2 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 3 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 4 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 5 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda In una collisione perfettamente elastica tra due oggetti isolati, quale delle seguenti grandezze si conserva?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Energia cinetica e quantità di\nmoto"
        },
        {
          "origKey": "b",
          "text": "Solo quantità di moto lineare"
        },
        {
          "origKey": "c",
          "text": "Solo energia cinetica"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 Intermedio 5 maggio (1))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Energia cinetica e quantità di\nmoto.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 16,
      "type": "mcq",
      "title": "quantità di moto Il lavoro compiuto da una forza costante che agisce…",
      "topic": "lavoro_energia",
      "question": "<p>quantità di moto Il lavoro compiuto da una forza costante che agisce lungo la direzione dello spostamento è dato da</p>",
      "options": [
        {
          "origKey": "a",
          "text": "F/d"
        },
        {
          "origKey": "b",
          "text": "F·d"
        },
        {
          "origKey": "c",
          "text": "F+d"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (Q1 Intermedio 5 maggio (1))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> F/d.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 17,
      "type": "mcq",
      "title": "Un oggetto si muove con accelerazione costante. La sua velocità camb…",
      "topic": "cinematica",
      "question": "<p>Un oggetto si muove con accelerazione costante. La sua velocità cambia</p>",
      "options": [
        {
          "origKey": "a",
          "text": "in modo imprevedibile."
        },
        {
          "origKey": "b",
          "text": "solo se la massa cambia."
        },
        {
          "origKey": "c",
          "text": "a intervalli regolari."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (Q1 Intermedio 5 maggio (1))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> a intervalli regolari..",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 18,
      "type": "mcq",
      "title": "In assenza di forze non conservative, in un sistema isolato l’energi…",
      "topic": "lavoro_energia",
      "question": "<p>In assenza di forze non conservative, in un sistema isolato l’energia meccanica totale di un sistema</p>",
      "options": [
        {
          "origKey": "a",
          "text": "diminuisce progressivamente."
        },
        {
          "origKey": "b",
          "text": "si conserva."
        },
        {
          "origKey": "c",
          "text": "aumenta costantemente."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Prima Parte (Q1 Intermedio 5 maggio (1))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> si conserva..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 19,
      "type": "mcq",
      "title": "Quale delle seguenti affermazioni descrive correttamente un moto uni…",
      "topic": "cinematica",
      "question": "<p>Quale delle seguenti affermazioni descrive correttamente un moto uniformemente accelerato?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "L’energia cinetica rimane costante"
        },
        {
          "origKey": "b",
          "text": "La posizione varia in modo lineare con il tempo"
        },
        {
          "origKey": "c",
          "text": "L’accelerazione è costante"
        },
        {
          "origKey": "d",
          "text": "La velocità è costante"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (elearning.unibs.it)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> L’accelerazione è costante.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 20,
      "type": "mcq",
      "title": "La quantità di moto è definita come",
      "topic": "lavoro_energia",
      "question": "<p>La quantità di moto è definita come</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Prodotto tra forza e tempo"
        },
        {
          "origKey": "b",
          "text": "Prodotto tra massa e accelerazione"
        },
        {
          "origKey": "c",
          "text": "Prodotto tra massa e velocità"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (elearning.unibs.it)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Prodotto tra massa e velocità.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 21,
      "type": "mcq",
      "title": "Qual è l’unità di misura della pressione nel Sistema Internazionale?",
      "topic": "fluidi_termodinamica",
      "question": "<p>Qual è l’unità di misura della pressione nel Sistema Internazionale?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Pascal"
        },
        {
          "origKey": "b",
          "text": "Joule"
        },
        {
          "origKey": "c",
          "text": "Newton"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (elearning.unibs.it)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Pascal.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 22,
      "type": "mcq",
      "title": "Un oggetto è in equilibrio statico quando",
      "topic": "rotazioni_statica",
      "question": "<p>Un oggetto è in equilibrio statico quando</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La somma delle forze e dei momenti è nulla"
        },
        {
          "origKey": "b",
          "text": "Non è soggetto a nessuna forza"
        },
        {
          "origKey": "c",
          "text": "Si muove a velocità costante"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (elearning.unibs.it)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La somma delle forze e dei momenti è nulla.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 23,
      "type": "mcq",
      "title": "In una trasformazione isoterma di un gas ideale",
      "topic": "fluidi_termodinamica",
      "question": "<p>In una trasformazione isoterma di un gas ideale</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La temperatura rimane costante"
        },
        {
          "origKey": "b",
          "text": "La pressione rimane costante"
        },
        {
          "origKey": "c",
          "text": "Il volume rimane costante"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (prima parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La temperatura rimane costante.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 24,
      "type": "mcq",
      "title": "Quale delle seguenti trasformazioni termodinamiche avviene a volume…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Quale delle seguenti trasformazioni termodinamiche avviene a volume costante?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Isobara"
        },
        {
          "origKey": "b",
          "text": "Isoterma"
        },
        {
          "origKey": "c",
          "text": "Adiabatica"
        },
        {
          "origKey": "d",
          "text": "Isocora"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Prima Parte (prima parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Isocora.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 25,
      "type": "mcq",
      "title": "Il lavoro fatto da una forza costante è dato da",
      "topic": "lavoro_energia",
      "question": "<p>Il lavoro fatto da una forza costante è dato da</p>",
      "options": [
        {
          "origKey": "a",
          "text": "F·s·sin(θ)"
        },
        {
          "origKey": "b",
          "text": "F·s·cos(θ)"
        },
        {
          "origKey": "c",
          "text": "F/s"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Prima Parte (prima parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> F·s·cos(θ).",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 26,
      "type": "mcq",
      "title": "La pressione è definita come",
      "topic": "fluidi_termodinamica",
      "question": "<p>La pressione è definita come</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Energia per unità di volume"
        },
        {
          "origKey": "b",
          "text": "Massa per unità di superficie"
        },
        {
          "origKey": "c",
          "text": "Forza per unità di superficie"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Prima Parte (revisione_filtro)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Forza per unità di superficie.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 27,
      "type": "mcq",
      "title": "Quale unità di misura è l’unità del lavoro nel Sistema Internazional…",
      "topic": "lavoro_energia",
      "question": "<p>Quale unità di misura è l’unità del lavoro nel Sistema Internazionale?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Joule"
        },
        {
          "origKey": "b",
          "text": "Newton"
        },
        {
          "origKey": "c",
          "text": "Pascal"
        },
        {
          "origKey": "d",
          "text": "Watt"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (revisione_filtro)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Joule.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 28,
      "type": "mcq",
      "title": "In un sistema chiuso e isolato, quale grandezza fisica si conserva?",
      "topic": "cinematica",
      "question": "<p>In un sistema chiuso e isolato, quale grandezza fisica si conserva?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Energia totale"
        },
        {
          "origKey": "b",
          "text": "Temperatura"
        },
        {
          "origKey": "c",
          "text": "Volume"
        },
        {
          "origKey": "d",
          "text": "Massa"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Prima Parte (revisione_filtro)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Energia totale.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 29,
      "type": "mcq",
      "title": "La legge dei gas perfetti è",
      "topic": "fluidi_termodinamica",
      "question": "<p>La legge dei gas perfetti è</p>",
      "options": [
        {
          "origKey": "a",
          "text": "PT=nV"
        },
        {
          "origKey": "b",
          "text": "PV=nRT"
        },
        {
          "origKey": "c",
          "text": "P=kTR"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Prima Parte (revisione_filtro)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> PV=nRT.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 30,
      "type": "mcq",
      "title": "Il calore specifico del liquido A, cA, è doppio rispetto al calore s…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Il calore specifico del liquido A, cA, è doppio rispetto al calore specifico del liquido B, cB. La stessa quantità di energia termica viene aggiunta ai due fluidi aventi massa uguale e temperatura iniziale uguale. Confrontare la variazione di temperatura di A, ΔTA, con quella di B, ΔTB.</p>",
      "options": [
        {
          "origKey": "a",
          "text": "ΔTB = ΔTB =0"
        },
        {
          "origKey": "b",
          "text": "ΔTA=-ΔTB"
        },
        {
          "origKey": "c",
          "text": "ΔTB= 2 ΔTA"
        },
        {
          "origKey": "d",
          "text": "ΔTA= ΔTB"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> ΔTB= 2 ΔTA.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 31,
      "type": "mcq",
      "title": "Una paracadutista si lancia fuori da un aeroplano. Prima di raggiung…",
      "topic": "dinamica",
      "question": "<p>Una paracadutista si lancia fuori da un aeroplano. Prima di raggiungere la velocità finale:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "la sua velocità diminuisce"
        },
        {
          "origKey": "b",
          "text": "la sua accelerazione diminuisce"
        },
        {
          "origKey": "c",
          "text": "il suo spostamento rimane costante"
        },
        {
          "origKey": "d",
          "text": "la sua accelerazione rimane costante"
        },
        {
          "origKey": "e",
          "text": "la sua accelerazione aumenta"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> la sua accelerazione diminuisce.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 32,
      "type": "mcq",
      "title": "Quale delle seguenti affermazioni è corretta riguardo all’inerzia?",
      "topic": "dinamica",
      "question": "<p>Quale delle seguenti affermazioni è corretta riguardo all’inerzia?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "È la forza necessaria a far muovere un corpo."
        },
        {
          "origKey": "b",
          "text": "È la capacità di un corpo di accelerare da solo."
        },
        {
          "origKey": "c",
          "text": "È la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> È la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 33,
      "type": "mcq",
      "title": "Un pendolo ha un peso di massa m che viene messo in movimento, perco…",
      "topic": "rotazioni_statica",
      "question": "<p>Un pendolo ha un peso di massa m che viene messo in movimento, percorrendo una traiettoria circolare su un piano orizzontale, come mostrato in figura. Il quadrato del momento angolare del peso attorno all’asse verticale passante per il punto P è:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "m2gl3sin2θ"
        },
        {
          "origKey": "b",
          "text": "m2gl3sin2θ / cosθ"
        },
        {
          "origKey": "c",
          "text": "m2gl3sin3θ / cosθ"
        },
        {
          "origKey": "d",
          "text": "m2gl3sinθ / cosθ"
        },
        {
          "origKey": "e",
          "text": "m2gl3sin4θ / cosθ"
        }
      ],
      "correctKey": "e",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> m2gl3sin4θ / cosθ.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 34,
      "type": "mcq",
      "title": "Una sfera solida, un guscio sferico, un cilindro solido ed un guscio…",
      "topic": "rotazioni_statica",
      "question": "<p>Una sfera solida, un guscio sferico, un cilindro solido ed un guscio cilindrico hanno uguale massa, m, e raggio R. Se sono rilasciati dalla loro posizione di riposo dalla stessa altezza rotolando senza fermarsi, quale raggiunge il fondo del piano inclinato per primo?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Guscio cilindrico"
        },
        {
          "origKey": "b",
          "text": "Sfera solida"
        },
        {
          "origKey": "c",
          "text": "Cilindro solido"
        },
        {
          "origKey": "d",
          "text": "Guscio sferico"
        },
        {
          "origKey": "e",
          "text": "Tutti allo stesso tempo"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Sfera solida.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 35,
      "type": "mcq",
      "title": "In un sistema isolato in cui agiscono solo forze conservative, quale…",
      "topic": "lavoro_energia",
      "question": "<p>In un sistema isolato in cui agiscono solo forze conservative, quale affermazione è vera?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "L'energia cinetica del sistema resta costante nel tempo."
        },
        {
          "origKey": "b",
          "text": "La somma di energia cinetica e potenziale del sistema resta costante nel tempo."
        },
        {
          "origKey": "c",
          "text": "L’energia potenziale diminuisce sempre."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La somma di energia cinetica e potenziale del sistema resta costante nel tempo..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 36,
      "type": "mcq",
      "title": "Un corpo è in equilibrio statico quando",
      "topic": "rotazioni_statica",
      "question": "<p>Un corpo è in equilibrio statico quando</p>",
      "options": [
        {
          "origKey": "a",
          "text": "È fermo e soggetto a una forza netta"
        },
        {
          "origKey": "b",
          "text": "La somma delle forze e dei momenti agenti su di esso è nulla"
        },
        {
          "origKey": "c",
          "text": "Si muove con velocità costante"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La somma delle forze e dei momenti agenti su di esso è nulla.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 37,
      "type": "mcq",
      "title": "A che pressione sarebbe sottoposto, in atmosfere, un subacqueo se po…",
      "topic": "fluidi_termodinamica",
      "question": "<p>A che pressione sarebbe sottoposto, in atmosfere, un subacqueo se potesse immergersi fino alla profondità di un km nell’acqua di mare? Una atmosfera è 1.01 × 105 N/m2. La densità dell’acqua di mare è 1.03 × 103 kg/m3.</p>",
      "options": [
        {
          "origKey": "a",
          "text": "9"
        },
        {
          "origKey": "b",
          "text": "90"
        },
        {
          "origKey": "c",
          "text": "130"
        },
        {
          "origKey": "d",
          "text": "102"
        },
        {
          "origKey": "e",
          "text": "111"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 102.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 38,
      "type": "mcq",
      "title": "Un uomo alza un oggetto di massa m a un’altezza y, dal pavimento a u…",
      "topic": "lavoro_energia",
      "question": "<p>Un uomo alza un oggetto di massa m a un’altezza y, dal pavimento a un tavolo. Il sistema sul quale svolge il lavoro è formato dall’oggetto e dalla Terra. Quanto lavoro è stato svolto sul sistema dalle forze esterne?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "- 1/2 mv2"
        },
        {
          "origKey": "b",
          "text": "mgy"
        },
        {
          "origKey": "c",
          "text": "–mgy"
        },
        {
          "origKey": "d",
          "text": "zero"
        },
        {
          "origKey": "e",
          "text": "1/2 mv2"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> mgy.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 39,
      "type": "mcq",
      "title": "Secondo la terza legge di Keplero, il quadrato del periodo orbitale…",
      "topic": "cinematica",
      "question": "<p>Secondo la terza legge di Keplero, il quadrato del periodo orbitale di un pianeta è proporzionale</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Alla massa del pianeta"
        },
        {
          "origKey": "b",
          "text": "Alla distanza media del pianeta dal\nSole"
        },
        {
          "origKey": "c",
          "text": "Al cubo del semiasse maggiore\ndella sua orbita"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Al cubo del semiasse maggiore\ndella sua orbita.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 40,
      "type": "mcq",
      "title": "maggiore della sua orbita Quale affermazione descrive correttamente…",
      "topic": "dinamica",
      "question": "<p>maggiore della sua orbita Quale affermazione descrive correttamente la forza di attrito statico?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Può assumere valori fino a un\nmassimo, dipendente dalla forza\nnormale e dal coefficiente\nd'attrito statico."
        },
        {
          "origKey": "b",
          "text": "È indipendente dalla superficie di\ncontatto."
        },
        {
          "origKey": "c",
          "text": "È sempre uguale all’attrito dinamico."
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Può assumere valori fino a un\nmassimo, dipendente dalla forza\nnormale e dal coefficiente\nd'attrito statico..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 41,
      "type": "mcq",
      "title": "fino a un massimo, dipendente dalla forza normale e dal coefficiente…",
      "topic": "fluidi_termodinamica",
      "question": "<p>fino a un massimo, dipendente dalla forza normale e dal coefficiente d'attrito statico. Secondo il principio di Archimede, la spinta su un corpo immerso in un fluido è pari a</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Il peso del volume di fluido\nspostato"
        },
        {
          "origKey": "b",
          "text": "Il peso totale del corpo"
        },
        {
          "origKey": "c",
          "text": "La massa del fluido spostato"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Il peso del volume di fluido\nspostato.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 42,
      "type": "mcq",
      "title": "fluido spostato Scegli un'alternativa: Due masse da 500 g, poste su…",
      "topic": "fluidi_termodinamica",
      "question": "<p>fluido spostato Scegli un'alternativa: Due masse da 500 g, poste su una superficie priva di attrito, sono attaccate alle estremità di una molla con costante elastica di 4000 N/m. La molla viene compressa di 6.00 cm e poi rilasciata di colpo. Il periodo di vibrazione del sistema in ms è?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "20.1 × 10"
        },
        {
          "origKey": "b",
          "text": "70.2"
        },
        {
          "origKey": "c",
          "text": "99.3"
        },
        {
          "origKey": "d",
          "text": "49.7"
        },
        {
          "origKey": "e",
          "text": "35.1\n3"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 49.7.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 43,
      "type": "mcq",
      "title": "Un gas perfetto inizialmente a 300 K compie una espansione isobara a…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Un gas perfetto inizialmente a 300 K compie una espansione isobara a 2.50 kPa. Se il volume aumenta da 1.00 m a 3.00 m e se il gas assorbe 12.5 kJ di energia sotto forma di calore, determinare a) la variazione della sua energia interna, espressa in kJ 7,5 kJ b) la sua temperatura finale, espressa in K 601,4 K 3 3 Il momento d’inerzia di un sistema dipende da</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Dalla velocità angolare del sistema"
        },
        {
          "origKey": "b",
          "text": "Come è distribuita la massa\nrispetto all’asse di rotazione"
        },
        {
          "origKey": "c",
          "text": "Solo dalla massa totale"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Come è distribuita la massa\nrispetto all’asse di rotazione.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 44,
      "type": "mcq",
      "title": "massa rispetto all’asse di rotazione Scegli un'alternativa: Qual è l…",
      "topic": "fluidi_termodinamica",
      "question": "<p>massa rispetto all’asse di rotazione Scegli un'alternativa: Qual è la temperatura in K di 1.0 kg di piombo, inizialmente a 300 K, dopo una caduta da 200 m? Il calore specifico del piombo è 128 J/kg °C.</p>",
      "options": [
        {
          "origKey": "a",
          "text": "275"
        },
        {
          "origKey": "b",
          "text": "315"
        },
        {
          "origKey": "c",
          "text": "311"
        },
        {
          "origKey": "d",
          "text": "279"
        },
        {
          "origKey": "e",
          "text": "307\nRisposta corretta."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 315.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 45,
      "type": "mcq",
      "title": "Due punti materiali di eguale massa m = 0.5 kg sono posti agli estre…",
      "topic": "rotazioni_statica",
      "question": "<p>Due punti materiali di eguale massa m = 0.5 kg sono posti agli estremi di una sottile asta rigida, di massa trascurabile e lunghezza 2R = 4 m, e ruotano in un piano orizzontale con velocità angolare costante ω = 10 rad/s rispetto al centro dell’asta. Il sistema è montato sopra una zattera a cuscino d’aria che si muove con velocità v = 0.8 m/s lungo un piano orizzontale. Calcolare: a) l’energia cinetica del sistema dei due punti, Ek = 2133,65 J; b) il momento angolare rispetto al centro di massa. L = 213,33 Nms. CM Scegli un'alternativa: Una massa di 1.5 kg ha un’accelerazione di (4.0i – 3.0j) m/s . Solo due forze agiscono sulla massa. Se una delle forze è (2.0i – 1.4j) N, qual è il modulo dell’altra forza?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "5.1 N"
        },
        {
          "origKey": "b",
          "text": "6.1 N"
        },
        {
          "origKey": "c",
          "text": "4.1 N"
        },
        {
          "origKey": "d",
          "text": "2.4 N"
        },
        {
          "origKey": "e",
          "text": "7.1 N\n2"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 5.1 N.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 46,
      "type": "mcq",
      "title": "Scegli un'alternativa: Durante un’espansione libera adiabatica",
      "topic": "fluidi_termodinamica",
      "question": "<p>Scegli un'alternativa: Durante un’espansione libera adiabatica:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "il volume resta costante"
        },
        {
          "origKey": "b",
          "text": "il processo è reversibile"
        },
        {
          "origKey": "c",
          "text": "la temperatura resta costante"
        },
        {
          "origKey": "d",
          "text": "nessun calore viene trasferito tra\nil sistema e quello che lo circonda"
        },
        {
          "origKey": "e",
          "text": "la pressione resta costante"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> nessun calore viene trasferito tra\nil sistema e quello che lo circonda.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 47,
      "type": "mcq",
      "title": "trasferito tra il sistema e quello che lo circonda Un blocco di mass…",
      "topic": "rotazioni_statica",
      "question": "<p>trasferito tra il sistema e quello che lo circonda Un blocco di massa m = 0.3 kg si trova alla sommità di una guida circolare di raggio R = 2.2 m. Nell’istante t = 0 il blocco ha la velocità v = 5.8 m/s e comincia a scendere lungo la guida, cui è vincolato. Nella prima metà la guida oppone al moto una forza tangenziale di attrito con modulo costante F = 3.1 N, nella seconda metà la guida è liscia. Calcolare la reazione della guida nell’istante in cui il blocco passa nella posizione individuata dall’angolo θ = 30°. - 5,14 N 0 R *JO Qual è la relazione corretta tra momento angolare e momento della forza?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Sono perpendicolari tra loro"
        },
        {
          "origKey": "b",
          "text": "Il momento della forza è la\nderivata temporale del momento\nangolare"
        },
        {
          "origKey": "c",
          "text": "Sono sempre proporzionali"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Il momento della forza è la\nderivata temporale del momento\nangolare.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 48,
      "type": "mcq",
      "title": "la derivata temporale del momento angolare Un punto A si muove con v…",
      "topic": "rotazioni_statica",
      "question": "<p>la derivata temporale del momento angolare Un punto A si muove con velocità v = 10 m/s lungo il verso negativo dell’asse x, un secondo punto B si muove con velocità v = 15 m/s lungo il verso positivo dell’asse y. Al tempo t = 0 il punto A ha ascissa x = 20 m, mentre B ha ordinata y = -15 m. Determinare: a) in quale istante t i due punti hanno la minima distanza in s 0,7 s; b) il valore h di tale distanza espresso in m: 8,49 m; A B A0 B0 0 m La prima legge di Keplero afferma che</p>",
      "options": [
        {
          "origKey": "a",
          "text": "I pianeti descrivono orbite\nellittiche con il Sole in uno dei\nfuochi"
        },
        {
          "origKey": "b",
          "text": "La forza centripeta è costante lungo\nl'orbita"
        },
        {
          "origKey": "c",
          "text": "I pianeti descrivono orbite circolari\ncon il Sole al centro"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> I pianeti descrivono orbite\nellittiche con il Sole in uno dei\nfuochi.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 49,
      "type": "mcq",
      "title": "Risposta errata Punteggio ottenuto -0,33 su 1,00 Contrassegna domand…",
      "topic": "cinematica",
      "question": "<p>Risposta errata Punteggio ottenuto -0,33 su 1,00 Contrassegna domanda Domanda 2 Risposta errata Punteggio ottenuto -0,25 su 1,00 Contrassegna domanda Domanda 3 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 4 Risposta errata Punteggio ottenuto 0,00 su 3,00 Contrassegna domanda Domanda 5 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 6 Risposta errata Punteggio ottenuto 0,00 su 3,00 Contrassegna domanda Domanda 7 Risposta errata Punteggio ottenuto -0,25 su 1,00 Contrassegna domanda Domanda 8 Risposta non data Punteggio max.: 3,00 Contrassegna domanda Domanda 9 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 10 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 11 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 12 Risposta corretta Punteggio ottenuto 1,00 su 1,00 Contrassegna domanda Domanda 13 Risposta errata Punteggio ottenuto 0,00 su 3,00 Contrassegna domanda Un giroscopio mantiene la direzione del suo asse nello spazio perché</p>",
      "options": [
        {
          "origKey": "a",
          "text": "È soggetto a una forza centripeta"
        },
        {
          "origKey": "b",
          "text": "Il momento angolare si conserva in\nassenza di momenti esterni"
        },
        {
          "origKey": "c",
          "text": "Ruota sempre a velocità costante"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Il momento angolare si conserva in\nassenza di momenti esterni.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 50,
      "type": "mcq",
      "title": "conserva in assenza di momenti esterni Un corpo può muoversi su un c…",
      "topic": "rotazioni_statica",
      "question": "<p>conserva in assenza di momenti esterni Un corpo può muoversi su un cerchio a velocità costante se:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "l'accelerazione del corpo ha direzione\ne modulo costanti"
        },
        {
          "origKey": "b",
          "text": "tutte le altre affermazioni sono\ncorrette"
        },
        {
          "origKey": "c",
          "text": "le forze nette radiali si\nequivalgono con quelle\ntangenziali"
        },
        {
          "origKey": "d",
          "text": "le forze interne ed esterne hanno la\nstessa grandezza"
        },
        {
          "origKey": "e",
          "text": "viene esercitata una forza interna\nradiale non bilanciata"
        }
      ],
      "correctKey": "e",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> viene esercitata una forza interna\nradiale non bilanciata.",
        "<strong>Richiamo teorico (Corpo Rigido &amp; Statica):</strong> un corpo rigido è in equilibrio statico quando sono contemporaneamente nulle la somma delle forze (ΣF = 0) e la somma dei momenti rispetto a un polo (ΣM = 0). Sul piano inclinato a parità di massa e raggio, rotola più velocemente il corpo con momento d'inerzia I = c·mR² più piccolo (sfera solida c=2/5 < cilindro solido c=1/2 < guscio sferico c=2/3 < guscio cilindrico c=1)."
      ],
      "wrongReasons": "Trappola d'esame: dimenticare la condizione sui momenti ΣM = 0 nell'equilibrio statico, oppure trascurare l'energia cinetica rotazionale ½Iω² nel rotolamento senza strisciamento.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 51,
      "type": "mcq",
      "title": "forza interna radiale non bilanciata 1) L’energia trasferita come ri…",
      "topic": "fluidi_termodinamica",
      "question": "<p>forza interna radiale non bilanciata 1) L’energia trasferita come risultato della differenza di temperatura tra due corpi è chiamata:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "calore"
        },
        {
          "origKey": "b",
          "text": "capacità termica specifica"
        },
        {
          "origKey": "c",
          "text": "calore latente"
        },
        {
          "origKey": "d",
          "text": "lavoro"
        },
        {
          "origKey": "e",
          "text": "energia interna"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> calore.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 52,
      "type": "mcq",
      "title": "Secondo la terza legge di Newton, le forze di azione e reazione",
      "topic": "dinamica",
      "question": "<p>Secondo la terza legge di Newton, le forze di azione e reazione</p>",
      "options": [
        {
          "origKey": "a",
          "text": "agiscono sempre sullo stesso corpo."
        },
        {
          "origKey": "b",
          "text": "si annullano a vicenda."
        },
        {
          "origKey": "c",
          "text": "sono uguali in modulo, opposte\nin direzione e applicate a corpi\ndiversi."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> sono uguali in modulo, opposte\nin direzione e applicate a corpi\ndiversi..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 53,
      "type": "mcq",
      "title": "Due oggetti si muovono in circonferenze parallele intorno ad un asse…",
      "topic": "cinematica",
      "question": "<p>Due oggetti si muovono in circonferenze parallele intorno ad un asse di rotazione O con velocità tangenziali uguali. r1 = r ; r2 = 2r. m1 = 2m ; m2 = m. Due forze di uguale modulo sono applicate con verso opposto alle velocità in modo da fermare il moto degli oggetti. Quale affermazione è corretta?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "m2 si fermerà prima, perché il\nmomento su di esso è maggiore"
        },
        {
          "origKey": "b",
          "text": "gli oggetti si fermeranno\ncontemporaneamente, perché hanno\naccelerazione angolare uguale"
        },
        {
          "origKey": "c",
          "text": "m2 si fermerà prima, perché ha\nmassa minore"
        },
        {
          "origKey": "d",
          "text": "m1 si fermerà prima, perché ha raggio\nminore"
        },
        {
          "origKey": "e",
          "text": "m1 si fermerà prima, perché ha\nmomento d’inerzia minore"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> m2 si fermerà prima, perché il\nmomento su di esso è maggiore.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 54,
      "type": "mcq",
      "title": "-1 2 Il momento di un sistema può cambiare",
      "topic": "cinematica",
      "question": "<p>-1 2 Il momento di un sistema può cambiare:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "se sul sistema agiscono due forze\nbilanciate"
        },
        {
          "origKey": "b",
          "text": "se sul sistema agisce una forza\nsbilanciata"
        },
        {
          "origKey": "c",
          "text": "se è isolato"
        },
        {
          "origKey": "d",
          "text": "se all’interno del sistema avviene una\ncollisione elastica"
        },
        {
          "origKey": "e",
          "text": "se all’interno del sistema avviene una\ncollisione inelastica"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> se sul sistema agisce una forza\nsbilanciata.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 55,
      "type": "mcq",
      "title": "una forza sbilanciata Quando un oggetto scivola lungo una superficie…",
      "topic": "dinamica",
      "question": "<p>una forza sbilanciata Quando un oggetto scivola lungo una superficie curva senza attrito, cosa si conserva?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Solo l’energia cinetica."
        },
        {
          "origKey": "b",
          "text": "Solo l’energia potenziale."
        },
        {
          "origKey": "c",
          "text": "L’energia meccanica totale."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> L’energia meccanica totale..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 56,
      "type": "mcq",
      "title": "totale. Il principio zero della termodinamica permette di",
      "topic": "fluidi_termodinamica",
      "question": "<p>totale. Il principio zero della termodinamica permette di</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Determinare la quantità di calore\ntrasferito"
        },
        {
          "origKey": "b",
          "text": "Calcolare il lavoro compiuto da un gas"
        },
        {
          "origKey": "c",
          "text": "Definire in modo coerente la\ntemperatura"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Definire in modo coerente la\ntemperatura.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 57,
      "type": "mcq",
      "title": "coerente la temperatura Isaac Newton fu in grado di stimare un valor…",
      "topic": "fluidi_termodinamica",
      "question": "<p>coerente la temperatura Isaac Newton fu in grado di stimare un valore di G, la costante di gravitazione universale, a partire dai seguenti dati: il raggio della Terra è circa 6400 km, la densità media delle rocce è di circa 5.5 g/cm3 e g = 9.8 m/s2 vicino alla superficie della Terra. Quale valore di G ottenne Newton?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "3.2 × 10-11 Nm2/kg2"
        },
        {
          "origKey": "b",
          "text": "6.7 × 10-11 Nm2/kg2"
        },
        {
          "origKey": "c",
          "text": "3.2 × 10-12 Nm2/kg2"
        },
        {
          "origKey": "d",
          "text": "6.7 × 10-9 Nm2/kg2"
        },
        {
          "origKey": "e",
          "text": "6.7 × 10-12 Nm2/kg2"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 30 Gennaio 2026 Revisione_)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 6.7 × 10-11 Nm2/kg2.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 58,
      "type": "mcq",
      "title": "Scegli un'alternativa: Si assuma che l’unica forza tra l’elettrone e…",
      "topic": "dinamica",
      "question": "<p>Scegli un'alternativa: Si assuma che l’unica forza tra l’elettrone ed il protone, nel modello di Bohr dell’atomo di idrogeno, sia la forza gravitazionale, con l’elettrone che compie un moto di rivoluzione intorno al protone ad un raggio di 5.00 × 10 m. Calcolare questa forza in N. (m = 9.11 × 10 kg, m = 1.67 × 10 kg, G = 6.67 × 10 N·m /kg )</p>",
      "options": [
        {
          "origKey": "a",
          "text": "1.91 × 10"
        },
        {
          "origKey": "b",
          "text": "2.01 × 10"
        },
        {
          "origKey": "c",
          "text": "4.06 × 10"
        },
        {
          "origKey": "d",
          "text": "4.12 × 10"
        },
        {
          "origKey": "e",
          "text": "1.13 × 10\n-11\ne\n-31\np\n-27\n-11\n2\n2\n-47\n-47\n-47\n-47\n-47"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 4.06 × 10.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 59,
      "type": "mcq",
      "title": "= 4186 J/kg⋅°C c = 448 J/kg⋅°C H2O Fe Il primo principio della termo…",
      "topic": "fluidi_termodinamica",
      "question": "<p>= 4186 J/kg⋅°C c = 448 J/kg⋅°C H2O Fe Il primo principio della termodinamica è un’espressione del principio di</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Indeterminazione di Heisenberg"
        },
        {
          "origKey": "b",
          "text": "Aumento dell’entropia"
        },
        {
          "origKey": "c",
          "text": "Conservazione dell’energia"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Conservazione dell’energia.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 60,
      "type": "mcq",
      "title": "Scegli un'alternativa: Il valore di g sulla Terra è pari a 6 volte i…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Scegli un'alternativa: Il valore di g sulla Terra è pari a 6 volte il valore di g sulla Luna. Il raggio della Terra è 4 volte il raggio della Luna. Qual è il rapporto tra la densità di massa della Terra e quella della Luna?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "6:1"
        },
        {
          "origKey": "b",
          "text": "1:1"
        },
        {
          "origKey": "c",
          "text": "3:2"
        },
        {
          "origKey": "d",
          "text": "3:1"
        },
        {
          "origKey": "e",
          "text": "2:1"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 3:2.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 61,
      "type": "mcq",
      "title": "La pressione esercitata da un fluido in equilibrio cresce con",
      "topic": "fluidi_termodinamica",
      "question": "<p>La pressione esercitata da un fluido in equilibrio cresce con</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La profondità"
        },
        {
          "origKey": "b",
          "text": "La massa del fluido"
        },
        {
          "origKey": "c",
          "text": "Il volume del recipiente"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La profondità.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 62,
      "type": "mcq",
      "title": "G= 6.674 · 10 Nm /kg 5 p -11 2 2 Quale dei seguenti è in equilibrio…",
      "topic": "cinematica",
      "question": "<p>G= 6.674 · 10 Nm /kg 5 p -11 2 2 Quale dei seguenti è in equilibrio instabile?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Una trottola"
        },
        {
          "origKey": "b",
          "text": "Una palla su un avallamento"
        },
        {
          "origKey": "c",
          "text": "Un cilindro fermo sulla sua base"
        },
        {
          "origKey": "d",
          "text": "Una piramide ferma sulla sua base"
        },
        {
          "origKey": "e",
          "text": "Una biglia sul pavimento"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Una trottola.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 63,
      "type": "mcq",
      "title": "Secondo la legge di gravitazione universale di Newton, la forza grav…",
      "topic": "dinamica",
      "question": "<p>Secondo la legge di gravitazione universale di Newton, la forza gravitazionale tra due masse è</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Direttamente proporzionale al prodotto delle masse e inversamente proporzionale al quadrato della distanza tra esse"
        },
        {
          "origKey": "b",
          "text": "Inversamente proporzionale al prodotto delle masse e direttamente proporzionale alla distanza"
        },
        {
          "origKey": "c",
          "text": "Costante indipendentemente dalla distanza"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Direttamente proporzionale al prodotto delle masse e inversamente proporzionale al quadrato della distanza tra esse.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 64,
      "type": "mcq",
      "title": "esse Un uomo alza un oggetto di massa m a un’altezza y, dal paviment…",
      "topic": "lavoro_energia",
      "question": "<p>esse Un uomo alza un oggetto di massa m a un’altezza y, dal pavimento a un tavolo. Il sistema sul quale svolge il lavoro è formato dall’oggetto e dalla Terra. Quanto lavoro è stato svolto sul sistema dalle forze esterne?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "zero"
        },
        {
          "origKey": "b",
          "text": "–mgy"
        },
        {
          "origKey": "c",
          "text": "1/2 mv2"
        },
        {
          "origKey": "d",
          "text": "- 1/2 mv2"
        },
        {
          "origKey": "e",
          "text": "mgy"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> –mgy.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 65,
      "type": "mcq",
      "title": "L’energia trasferita come risultato della differenza di temperatura…",
      "topic": "fluidi_termodinamica",
      "question": "<p>L’energia trasferita come risultato della differenza di temperatura tra due corpi è chiamata:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "energia interna"
        },
        {
          "origKey": "b",
          "text": "calore"
        },
        {
          "origKey": "c",
          "text": "capacità termica specifica"
        },
        {
          "origKey": "d",
          "text": "calore latente"
        },
        {
          "origKey": "e",
          "text": "lavoro"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> calore.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 66,
      "type": "mcq",
      "title": "Domanda 1 Risposta non data Punteggio max.: 4,00 Contrassegna domand…",
      "topic": "lavoro_energia",
      "question": "<p>Domanda 1 Risposta non data Punteggio max.: 4,00 Contrassegna domanda Domanda 2 Risposta non data Punteggio max.: 4,00 Contrassegna domanda Domanda 3 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 4 Risposta non data Punteggio max.: 4,00 Contrassegna domanda Domanda 5 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 6 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 7 Risposta corretta Punteggio ottenuto 1,25 su 1,25 Contrassegna domanda Domanda 8 Risposta errata Punteggio ottenuto -0,33 su 1,00 Contrassegna domanda Domanda 9 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 10 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 11 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 12 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 13 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Domanda 14 Risposta corretta Punteggio ottenuto 0,75 su 0,75 Contrassegna domanda Determinare in quali condizioni l’altezza massima raggiunta dalla traiettoria parabolica di un punto con accelerazione g è eguale alla gittata. Esprimere l’angolo rispetto all’orizzontale in gradi (usare almeno due cifre dopo il separatore decimale) ° Un punto materiale di massa m viene lanciato dalla posizione A con velocità iniziale v = 4.2 m/s lungo un piano inclinato con angolo θ = 30°; h vale 0.4 m, il coefficiente di attrito dinamico è μ = 0.2. Calcolare a) quanto tempo impiega il punto per arrivare nella posizione B, esprimere il valore in secondi (inserire almeno due cifre dopo il separatore decimale) s b) quanto dovrebbe valere μ per far sì che il punto arrivasse in B con velocità nulla (inserire almeno due cifre dopo il separatore decimale) 0 Il teorema dell’energia cinetica afferma che il lavoro totale compiuto su un corpo è uguale</p>",
      "options": [
        {
          "origKey": "a",
          "text": "alla sua energia potenziale finale."
        },
        {
          "origKey": "b",
          "text": "alla variazione della sua energia\ncinetica."
        },
        {
          "origKey": "c",
          "text": "al prodotto tra massa e velocità."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> alla variazione della sua energia\ncinetica..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 67,
      "type": "mcq",
      "title": "sua energia cinetica. Due corpi di massa m = 7 kg e m = 9 kg sono in…",
      "topic": "lavoro_energia",
      "question": "<p>sua energia cinetica. Due corpi di massa m = 7 kg e m = 9 kg sono in quiete nell’origine di un asse x orizzontale liscio. All’istante t = 0 viene applicata la forza costante F, come in figura, e la forza applicata ad m risulta F = 15.8 N. Calcolare a) il valore di F, espresso in Newton N Nell’istante t = 3 s cessa l’azione della forza F. Calcolare b) quanto lavoro ha compiuto la forza F, esprimere il valore in Joule J 1 2 2 2 In un urto completamente elastico tra due particelle isolate, cosa si conserva in ogni sistema di riferimento inerziale?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La quantità di moto scalare."
        },
        {
          "origKey": "b",
          "text": "Sia l’energia cinetica totale che\nla quantità di moto vettoriale."
        },
        {
          "origKey": "c",
          "text": "Solo l’energia potenziale."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Sia l’energia cinetica totale che\nla quantità di moto vettoriale..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 68,
      "type": "mcq",
      "title": "totale che la quantità di moto vettoriale. In un urto perfettamente…",
      "topic": "lavoro_energia",
      "question": "<p>totale che la quantità di moto vettoriale. In un urto perfettamente anelastico tra due corpi, quale grandezza si conserva?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Energia cinetica totale"
        },
        {
          "origKey": "b",
          "text": "Quantità di moto totale"
        },
        {
          "origKey": "c",
          "text": "Energia meccanica totale"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Quantità di moto totale.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 69,
      "type": "mcq",
      "title": "totale Scegli un'alternativa: Un pendolo semplice è al massimo del s…",
      "topic": "cinematica",
      "question": "<p>totale Scegli un'alternativa: Un pendolo semplice è al massimo del suo arco come mostrato nella figura sottostante. La grandezza della sua accelerazione e della sua velocità sono:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "|a| = 9.8 m/s , ν = massimo"
        },
        {
          "origKey": "b",
          "text": "|a| = 0, ν = massimo"
        },
        {
          "origKey": "c",
          "text": "|a| = 0, ν = 0"
        },
        {
          "origKey": "d",
          "text": "|a| = 9.8 m/s , ν = 9.8 m/s"
        },
        {
          "origKey": "e",
          "text": "|a| = 9.8 m/s , ν = 0 \n2\n2\n2"
        }
      ],
      "correctKey": "e",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> |a| = 9.8 m/s , ν = 0 \n2\n2\n2.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 70,
      "type": "mcq",
      "title": "Scegli un'alternativa: Una donna inizia a camminare diringendosi 50…",
      "topic": "cinematica",
      "question": "<p>Scegli un'alternativa: Una donna inizia a camminare diringendosi 50 m verso ovest, poi 15 m verso est. Di quanto si è spostata?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "50 m O"
        },
        {
          "origKey": "b",
          "text": "35 m O"
        },
        {
          "origKey": "c",
          "text": "65 m O"
        },
        {
          "origKey": "d",
          "text": "75 m E"
        },
        {
          "origKey": "e",
          "text": "15 m O"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 35 m O.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 71,
      "type": "mcq",
      "title": "Quando in un sistema isolato è presente una forza non conservativa…",
      "topic": "lavoro_energia",
      "question": "<p>Quando in un sistema isolato è presente una forza non conservativa, come varia l’energia meccanica?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Resta invariata, come nelle forze\nconservative."
        },
        {
          "origKey": "b",
          "text": "Può diminuire, trasformandosi\nin energia interna."
        },
        {
          "origKey": "c",
          "text": "Si trasforma unicamente in energia\npotenziale."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Può diminuire, trasformandosi\nin energia interna..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 72,
      "type": "mcq",
      "title": "trasformandosi in energia interna. Un corpo in movimento su un piano…",
      "topic": "lavoro_energia",
      "question": "<p>trasformandosi in energia interna. Un corpo in movimento su un piano inclinato senza attrito ha un’accelerazione costante. Qual è la causa di tale accelerazione?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La forza centrifuga generata dal\nmoto."
        },
        {
          "origKey": "b",
          "text": "La componente della forza peso\nlungo il piano."
        },
        {
          "origKey": "c",
          "text": "La normale esercitata dal piano."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La componente della forza peso\nlungo il piano..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 73,
      "type": "mcq",
      "title": "forza peso lungo il piano. In un moto rettilineo uniformemente accel…",
      "topic": "dinamica",
      "question": "<p>forza peso lungo il piano. In un moto rettilineo uniformemente accelerato, quale affermazione è sempre vera?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "L’accelerazione è sempre variabile."
        },
        {
          "origKey": "b",
          "text": "Lo spostamento è proporzionale alla\nvelocità finale."
        },
        {
          "origKey": "c",
          "text": "La velocità media è uguale alla\nsemisomma tra velocità iniziale\ne finale."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La velocità media è uguale alla\nsemisomma tra velocità iniziale\ne finale..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 74,
      "type": "mcq",
      "title": "uguale alla semisomma tra velocità iniziale e finale. Se due pattina…",
      "topic": "cinematica",
      "question": "<p>uguale alla semisomma tra velocità iniziale e finale. Se due pattinatori sul ghiaccio si spingono l’un l’altro, cosa succede?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Nessuno dei due cambia la propria\nquantità di moto."
        },
        {
          "origKey": "b",
          "text": "Le loro quantità di moto\ncambiano, ma la quantità di\nmoto totale si conserva."
        },
        {
          "origKey": "c",
          "text": "Entrambi aumentano la propria\nquantità di moto totale."
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Le loro quantità di moto\ncambiano, ma la quantità di\nmoto totale si conserva..",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 75,
      "type": "mcq",
      "title": "moto cambiano, ma la quantità di moto totale si conserva. Un blocco…",
      "topic": "lavoro_energia",
      "question": "<p>moto cambiano, ma la quantità di moto totale si conserva. Un blocco è spinto lungo una superficie ruvida con forza costante. Cosa implica la presenza di attrito dinamico?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Il blocco si muove con accelerazione\ncostante proporzionale alla forza di\nattrito."
        },
        {
          "origKey": "b",
          "text": "L’energia cinetica del blocco\naumenta indefinitamente."
        },
        {
          "origKey": "c",
          "text": "Una parte del lavoro compiuto\nsi trasforma in energia interna\ndel sistema."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Una parte del lavoro compiuto\nsi trasforma in energia interna\ndel sistema..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 76,
      "type": "mcq",
      "title": "compiuto si trasforma in energia interna del sistema. Quale delle se…",
      "topic": "lavoro_energia",
      "question": "<p>compiuto si trasforma in energia interna del sistema. Quale delle seguenti affermazioni è corretta riguardo all’inerzia?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "È la tendenza di un corpo a\nmantenere il proprio stato di\nquiete o moto rettilineo\nuniforme."
        },
        {
          "origKey": "b",
          "text": "È la forza necessaria a far muovere\nun corpo."
        },
        {
          "origKey": "c",
          "text": "È la capacità di un corpo di\naccelerare da solo."
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2 Intermedio 5 maggio (2))",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> È la tendenza di un corpo a\nmantenere il proprio stato di\nquiete o moto rettilineo\nuniforme..",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 77,
      "type": "mcq",
      "title": "Per un astronauta che lavora al di fuori della navicella spaziale la…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Per un astronauta che lavora al di fuori della navicella spaziale la maggiore perdita di calore sopravviene per:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "convezione"
        },
        {
          "origKey": "b",
          "text": "conduzione e radiazione"
        },
        {
          "origKey": "c",
          "text": "conduzione"
        },
        {
          "origKey": "d",
          "text": "conduzione e convezione"
        },
        {
          "origKey": "e",
          "text": "radiazione"
        }
      ],
      "correctKey": "e",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> radiazione.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 78,
      "type": "mcq",
      "title": "Un piano inclinato con un angolo θ = 20.0° ha una molla con costante…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Un piano inclinato con un angolo θ = 20.0° ha una molla con costante elastica k = 500 N/m fissata all’estremità inferiore in modo che la molla sia parallela alla superficie come mostrato in figura. Un blocco di massa m = 2.50 kg è posto sul piano ad una distanza d = 0.300 m dalla molla. Da questa posizione, il blocco si muove verso la molla con velocità v = 0.750 m/s. Quando il blocco si ferma, di quanto si è compressa la molla, esprimere il valore in m? 0,085 m Un punto si muove lungo una circonferenza di raggio R = 0.15 m; a partire dall’istante t = 0, in cui la velocità è nulla, si osserva che l’accelerazione centripeta ha l’espressione α = 0.38 t m/s . Calcolare a) il valore dell’accelerazione tangenziale a , espressa in metri al secondo quadrato 0,06 m/s N 2 2 T 2 Secondo la terza legge di Keplero, il quadrato del periodo orbitale di un pianeta è proporzionale</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Alla distanza media del pianeta dal Sole"
        },
        {
          "origKey": "b",
          "text": "Alla massa del pianeta"
        },
        {
          "origKey": "c",
          "text": "Al cubo del semiasse maggiore della sua orbita"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Al cubo del semiasse maggiore della sua orbita.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 79,
      "type": "mcq",
      "title": "Un razzo si muove nello spazio esterno mantenendo un’accelerazione c…",
      "topic": "dinamica",
      "question": "<p>Un razzo si muove nello spazio esterno mantenendo un’accelerazione costante (di modulo 20 m/s2), mentre espelle carburante alla velocità di 15 km/s rispetto al razzo. Se la massa iniziale del razzo è 3000 kg, quale sarà il valore della spinta dopo che sono stati consumati 800 kg di carburante?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "36 kN"
        },
        {
          "origKey": "b",
          "text": "44 kN"
        },
        {
          "origKey": "c",
          "text": "56 kN"
        },
        {
          "origKey": "d",
          "text": "48 kN"
        },
        {
          "origKey": "e",
          "text": "52 kN"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 44 kN.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 80,
      "type": "mcq",
      "title": "Un corpo di massa m = 0.7 kg è appeso tramite un filo a una piattafo…",
      "topic": "lavoro_energia",
      "question": "<p>Un corpo di massa m = 0.7 kg è appeso tramite un filo a una piattaforma che sale con accelerazione a = 2 m/s2. Calcolare: a) la tensione del filo espressa in N: 8,267 N b) se il filo si rompe quando la tensione supera il valore di 10 N, la massima accelerazione tollerata espressa in m/s 4,475 m/s 2 2 Due masse da 500 g, poste su una superficie priva di attrito, sono attaccate alle estremità di una molla con costante elastica di 4000 N/m. La molla viene compressa di 6.00 cm e poi rilasciata di colpo. Il periodo di vibrazione del sistema in ms è?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "70.2"
        },
        {
          "origKey": "b",
          "text": "99.3"
        },
        {
          "origKey": "c",
          "text": "35.1"
        },
        {
          "origKey": "d",
          "text": "49.7"
        },
        {
          "origKey": "e",
          "text": "20.1 × 103"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 49.7.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 81,
      "type": "mcq",
      "title": "Il lavoro compiuto da una forza su una molla ideale è",
      "topic": "lavoro_energia",
      "question": "<p>Il lavoro compiuto da una forza su una molla ideale è</p>",
      "options": [
        {
          "origKey": "a",
          "text": "½·k·x²"
        },
        {
          "origKey": "b",
          "text": "m·g·x"
        },
        {
          "origKey": "c",
          "text": "k·x"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> ½·k·x².",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 82,
      "type": "mcq",
      "title": "Affinché una forza applicata ad un singolo corpo di prova sia conser…",
      "topic": "lavoro_energia",
      "question": "<p>Affinché una forza applicata ad un singolo corpo di prova sia conservativa:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "deve essere parallela allo spostamento in ogni direzione"
        },
        {
          "origKey": "b",
          "text": "deve avere la stessa direzione in tutti i punti dello spazio"
        },
        {
          "origKey": "c",
          "text": "deve compiere lavoro uguale in uguali spostamenti"
        },
        {
          "origKey": "d",
          "text": "non deve compiere alcun lavoro lungo un cammino chiuso"
        },
        {
          "origKey": "e",
          "text": "deve avere lo stesso valore in tutti i punti dello spazio"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> non deve compiere alcun lavoro lungo un cammino chiuso.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 83,
      "type": "mcq",
      "title": "Quando due corpi di masse differenti si urtano, gli impulsi che eser…",
      "topic": "cinematica",
      "question": "<p>Quando due corpi di masse differenti si urtano, gli impulsi che esercitano l’uno sull’altro sono:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "uguali e contrari, solo quando i corpi hanno accelerazioni uguali e opposte"
        },
        {
          "origKey": "b",
          "text": "uguali per tutti gli urti"
        },
        {
          "origKey": "c",
          "text": "uguali e contrari solo per gli urti elastici"
        },
        {
          "origKey": "d",
          "text": "uguali e contrari solo per gli urti anelastici"
        },
        {
          "origKey": "e",
          "text": "uguali e contrari in tutti gli urti"
        }
      ],
      "correctKey": "e",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> uguali e contrari in tutti gli urti.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 84,
      "type": "mcq",
      "title": "Nel moto oscillatorio armonico, l’energia meccanica totale del siste…",
      "topic": "lavoro_energia",
      "question": "<p>Nel moto oscillatorio armonico, l’energia meccanica totale del sistema</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Rimane costante se non ci sono forze dissipative"
        },
        {
          "origKey": "b",
          "text": "Aumenta a ogni oscillazione"
        },
        {
          "origKey": "c",
          "text": "Diminuisce gradualmente anche in assenza di attrito"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Rimane costante se non ci sono forze dissipative.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 85,
      "type": "mcq",
      "title": "La prima legge di Keplero afferma che",
      "topic": "cinematica",
      "question": "<p>La prima legge di Keplero afferma che</p>",
      "options": [
        {
          "origKey": "a",
          "text": "I pianeti descrivono orbite circolari con il Sole al centro"
        },
        {
          "origKey": "b",
          "text": "I pianeti descrivono orbite ellittiche con il Sole in uno dei fuochi"
        },
        {
          "origKey": "c",
          "text": "La forza centripeta è costante lungo l'orbita"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> I pianeti descrivono orbite ellittiche con il Sole in uno dei fuochi.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 86,
      "type": "mcq",
      "title": "La figura mostra una trave uniforme orizzontale (Lunghezza = 10 m, m…",
      "topic": "dinamica",
      "question": "<p>La figura mostra una trave uniforme orizzontale (Lunghezza = 10 m, massa = 25 kg) imperniata al muro, con l’altra estremità supportata da un cavo disposto a 50° rispetto all’orizzontale. Se una persona (di massa = 60 kg) si trova a 3 m dal perno, qual è la tensione del cavo?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "0.42 kN"
        },
        {
          "origKey": "b",
          "text": "0.83 kN"
        },
        {
          "origKey": "c",
          "text": "0.39 kN"
        },
        {
          "origKey": "d",
          "text": "3.0 kN"
        },
        {
          "origKey": "e",
          "text": "0.30 kN"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 0.39 kN.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 87,
      "type": "mcq",
      "title": "Quale tra le seguenti grandezze influenza il valore della forza grav…",
      "topic": "dinamica",
      "question": "<p>Quale tra le seguenti grandezze influenza il valore della forza gravitazionale tra due corpi?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La velocità relativa dei corpi"
        },
        {
          "origKey": "b",
          "text": "Il volume dei corpi"
        },
        {
          "origKey": "c",
          "text": "La distanza tra i corpi"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La distanza tra i corpi.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 88,
      "type": "mcq",
      "title": "Un blocco di 4.0 kg si trova su una superficie con μs= 0.55 e μk= 0…",
      "topic": "dinamica",
      "question": "<p>Un blocco di 4.0 kg si trova su una superficie con μs= 0.55 e μk= 0.25. Il blocco è attaccato a una corda che tira su tramite una puleggia priva di attrito e massa, un blocco di 2.0 kg. Qual è l’accelerazione, espressa in m/s2, del blocco di 2.0 kg quando viene rilasciato?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "0"
        },
        {
          "origKey": "b",
          "text": "-3.3"
        },
        {
          "origKey": "c",
          "text": "1.6"
        },
        {
          "origKey": "d",
          "text": "9.8"
        },
        {
          "origKey": "e",
          "text": "3.3"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 0.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 89,
      "type": "mcq",
      "title": "Che cosa accade alla quantità di moto di un corpo se la sua velocità…",
      "topic": "lavoro_energia",
      "question": "<p>Che cosa accade alla quantità di moto di un corpo se la sua velocità si raddoppia?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "È divisa per quattro"
        },
        {
          "origKey": "b",
          "text": "Rimane la stessa"
        },
        {
          "origKey": "c",
          "text": "È dimezzata"
        },
        {
          "origKey": "d",
          "text": "È raddoppiata"
        },
        {
          "origKey": "e",
          "text": "È aumentata di quattro volte"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> È raddoppiata.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 90,
      "type": "mcq",
      "title": "L’azoto liquido bolle a pressione atmosferica alla temperatura T = -…",
      "topic": "fluidi_termodinamica",
      "question": "<p>L’azoto liquido bolle a pressione atmosferica alla temperatura T = -196 °C; il calore latente è 2 · 10 J/kg. Un corpo di massa m = 5 · 10 kg, calore specifico 4 · 10 J/kgK (costante), temperatura T = 24 °C, viene immerso in un grande recipiente contenente azoto liquido bollente. Calcolare quanto azoto evapora (esprimere il valore in kg). kg 0 5 -1 2 Come mostrato nella figura, una sacca di cemento del peso di 325 N è appesa in equilibrio a tre cavi. Due cavi formano un angolo θ = 60.0° e θ = 40.0° rispetto all’orizzontale. Assumendo che il sistema sia in equilibrio, si determino le tensioni (espresse in Newton) dei cavi. a) tensione T 252,805 N b) tensione T 165,1 N c) tensione T 325 N 1 2 1 2 3 Per un astronauta che lavora al di fuori della navicella spaziale la maggiore perdita di calore sopravviene per:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "radiazione"
        },
        {
          "origKey": "b",
          "text": "conduzione e radiazione"
        },
        {
          "origKey": "c",
          "text": "conduzione e convezione"
        },
        {
          "origKey": "d",
          "text": "convezione"
        },
        {
          "origKey": "e",
          "text": "conduzione"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> radiazione.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 91,
      "type": "mcq",
      "title": "Quando un oggetto scivola lungo una superficie curva senza attrito…",
      "topic": "dinamica",
      "question": "<p>Quando un oggetto scivola lungo una superficie curva senza attrito, cosa si conserva?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Solo l’energia cinetica."
        },
        {
          "origKey": "b",
          "text": "Solo l’energia potenziale."
        },
        {
          "origKey": "c",
          "text": "L’energia meccanica totale."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> L’energia meccanica totale..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 92,
      "type": "mcq",
      "title": "Due masse eguali, collegate da un filo, sono disposte come in figura…",
      "topic": "dinamica",
      "question": "<p>Due masse eguali, collegate da un filo, sono disposte come in figura. L’angolo θ vale 30°, l’altezza h vale 1 m, il coefficiente di attrito massa-piano è μ = 0.4. Al tempo t = 0 il sistema viene lasciato libero di muoversi e si osserva che la massa sospesa scende. Calcolare la distanza totale d (espressa in metri) percorsa in salita dalla massa che si trova sul piano inclinato. 0,406 m Quando U(x) ha un valore minimo relativo, si può dire che un oggetto in quella posizione è:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "in equilibrio Newtoniano"
        },
        {
          "origKey": "b",
          "text": "in equilibrio neutro"
        },
        {
          "origKey": "c",
          "text": "in equilibrio stabile"
        },
        {
          "origKey": "d",
          "text": "in equilibrio instabile"
        },
        {
          "origKey": "e",
          "text": "in equilibrio di Einstein"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> in equilibrio stabile.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 93,
      "type": "mcq",
      "title": "Un cane di 5 kg è inizialmente fermo su una zattera galleggiante, di…",
      "topic": "dinamica",
      "question": "<p>Un cane di 5 kg è inizialmente fermo su una zattera galleggiante, di massa pari a 20 kg, e si trova a 6 m dalla riva. Successivamente il cane cammina per 3 m sulla zattera verso la riva e poi si ferma. a) trascurando l’attrito tra acqua e zattera, calcolare quanto dista il cane dalla riva alla fine dello spostamento (in metri). 7,2 m Un corpo in caduta raggiunge la velocità limite. Cosa si può dedurre in quel momento?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "L’energia meccanica del corpo si conserva."
        },
        {
          "origKey": "b",
          "text": "La velocità continuerà ad aumentare ma più lentamente."
        },
        {
          "origKey": "c",
          "text": "La forza di resistenza dell’aria bilancia esattamente il peso del corpo."
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La forza di resistenza dell’aria bilancia esattamente il peso del corpo..",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 94,
      "type": "mcq",
      "title": "Due kg di acqua a 100 °C vengono convertiti in vapore a 1 atm. Trova…",
      "topic": "lavoro_energia",
      "question": "<p>Due kg di acqua a 100 °C vengono convertiti in vapore a 1 atm. Trovare la variazione di energia interna in J (1 atm = 1.015 × 10^5 Pa; Lν = 2.26 × 10^6 J/kg; 1 cal = 4.186 J)</p>",
      "options": [
        {
          "origKey": "a",
          "text": "2.1 × 10^6"
        },
        {
          "origKey": "b",
          "text": "4.2 × 10^6"
        },
        {
          "origKey": "c",
          "text": "4.5 × 10^6"
        },
        {
          "origKey": "d",
          "text": "2.1 × 10^4"
        },
        {
          "origKey": "e",
          "text": "3.4 × 10^5"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 4.2 × 10^6.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 95,
      "type": "mcq",
      "title": "In un recipiente isolato si aggiungono 250 g di ghiaccio a 0 °C a 60…",
      "topic": "fluidi_termodinamica",
      "question": "<p>In un recipiente isolato si aggiungono 250 g di ghiaccio a 0 °C a 600 g d’acqua a 18.0 °C. (Calore latente di fusione 3.33 · 10^5 J/kg, calore specifico 4186 J/kg⋅°C) a) Qual è la temperatura finale del sistema in °C? 10,691 °C b) Quanto ghiaccio rimane dopo che il sistema ha raggiunto l’equilibrio? (esprimere la massa in grammi) 0 g Un’auto accelera lungo una discesa ed impiega, partendo da ferma, 6.00 s per raggiungere la velocità di 30.0 m/s. Durante la fase di accelerazione, un giocattolo di m = 0.100 kg pende, appeso con una cordicella, dal soffitto dell’auto. L’accelerazione è tale che la cordicella mantiene una direzione perpendicolare al soffitto. Si determinino a) l’angolo θ espresso in gradi 30,642 ° b) la tensione della cordicella, espressa in Newton 0,499 N Un corpo di massa m = 0.7 kg è appeso tramite un filo ad una piattaforma che sale con accelerazione a = 2 m/s . Calcolare a) la tensione del filo, espressa in Newton 8,267 N b) se il filo si rompe quando la tensione supera il valore di 10 N, la massima accelerazione tollerata, espressa in metri al secondo quadrato 4,475 m/s 2 2 Isaac Newton fu in grado di stimare un valore di G, la costante di gravitazione universale, a partire dai seguenti dati: il raggio della Terra è circa 6400 km, la densità media delle rocce è di circa 5.5 g/cm3 e g = 9.8 m/s2 vicino alla superficie della Terra. Quale valore di G ottenne Newton?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "6.7 × 10-9 Nm2/kg2"
        },
        {
          "origKey": "b",
          "text": "3.2 × 10-11 Nm2/kg2"
        },
        {
          "origKey": "c",
          "text": "6.7 × 10-12 Nm2/kg2"
        },
        {
          "origKey": "d",
          "text": "6.7 × 10-11 Nm2/kg2"
        },
        {
          "origKey": "e",
          "text": "3.2 × 10-12 Nm2/kg2"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 6.7 × 10-11 Nm2/kg2.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 96,
      "type": "mcq",
      "title": "Un cane di 5 kg è inizialmente fermo su una zattera galleggiante, di…",
      "topic": "dinamica",
      "question": "<p>Un cane di 5 kg è inizialmente fermo su una zattera galleggiante, di massa pari a 20 kg, e si trova a 6 m dalla riva. Successivamente il cane cammina per 3 m sulla zattera verso la riva e poi si ferma. a) trascurando l’attrito tra acqua e zattera, calcolare quanto dista il cane dalla riva alla fine dello spostamento (in metri). 9,6 m Secondo la terza legge di Keplero, il quadrato del periodo orbitale di un pianeta è proporzionale</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Alla massa del pianeta"
        },
        {
          "origKey": "b",
          "text": "Al cubo del semiasse maggiore della sua orbita"
        },
        {
          "origKey": "c",
          "text": "Alla distanza media del pianeta dal Sole"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> Al cubo del semiasse maggiore della sua orbita.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 97,
      "type": "mcq",
      "title": "Il vettore somma di tre forze co-planari",
      "topic": "cinematica",
      "question": "<p>Il vettore somma di tre forze co-planari:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "deve essere zero"
        },
        {
          "origKey": "b",
          "text": "può assumere qualsiasi direzione nel piano"
        },
        {
          "origKey": "c",
          "text": "deve essere perpendicolare ad almeno una delle tre"
        },
        {
          "origKey": "d",
          "text": "deve essere perpendicolare al piano"
        },
        {
          "origKey": "e",
          "text": "deve essere parallela ad almeno una delle tre"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> può assumere qualsiasi direzione nel piano.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 98,
      "type": "mcq",
      "title": "Due ragazzi in una canoa si lanciano a vicenda una pallina da baseba…",
      "topic": "cinematica",
      "question": "<p>Due ragazzi in una canoa si lanciano a vicenda una pallina da baseball avanti e indietro. Che effetto avrà questo sulla canoa?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La canoa si muoverà ogni volta nella direzione del ragazzo che lancia la pallina con più forza"
        },
        {
          "origKey": "b",
          "text": "Nessuno, perché la pallina rimane nella canoa"
        },
        {
          "origKey": "c",
          "text": "La canoa oscillerà avanti e indietro muovendosi in direzione opposta alla pallina"
        },
        {
          "origKey": "d",
          "text": "La canoa oscillerà nella direzione della pallina, perché la canoa e la pallina esercitano forze in direzioni\nopposte sulla persona che sta lanciando la pallina"
        },
        {
          "origKey": "e",
          "text": "La canoa si muoverà ogni volta nella direzione del ragazzo che lancia la pallina con meno forza"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La canoa oscillerà avanti e indietro muovendosi in direzione opposta alla pallina.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 99,
      "type": "mcq",
      "title": "Un corpo può muoversi su un cerchio a velocità costante se",
      "topic": "cinematica",
      "question": "<p>Un corpo può muoversi su un cerchio a velocità costante se:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "le forze nette radiali si equivalgono con quelle tangenziali"
        },
        {
          "origKey": "b",
          "text": "le forze interne ed esterne hanno la stessa grandezza"
        },
        {
          "origKey": "c",
          "text": "l'accelerazione del corpo ha direzione e modulo costanti"
        },
        {
          "origKey": "d",
          "text": "viene esercitata una forza interna radiale non bilanciata"
        },
        {
          "origKey": "e",
          "text": "tutte le altre affermazioni sono corrette"
        }
      ],
      "correctKey": "d",
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> viene esercitata una forza interna radiale non bilanciata.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 100,
      "type": "mcq",
      "title": "Un ferro di cavallo di 1.50 kg, inizialmente a 600 °C, è lasciato ca…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Un ferro di cavallo di 1.50 kg, inizialmente a 600 °C, è lasciato cadere in un secchio contenente 20.0 kg di acqua a 25.0 °C. Qual è la temperatura finale del sistema acqua-ferro di cavallo? (espressa in °C). Si trascurino la capacità termica del contenitore e la quantità di acqua evaporata. 29,6 °C c = 4186 J/kg⋅°C c = 448 J/kg⋅°C H2O Fe Il lavoro totale svolto da una forza può essere trovato da un grafico forza/distanza. Questo può essere fatto:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "trovando la pendenza della distanza"
        },
        {
          "origKey": "b",
          "text": "trovando l’area sotto la curva"
        },
        {
          "origKey": "c",
          "text": "trovando la pendenza della forza"
        },
        {
          "origKey": "d",
          "text": "calcolando la derivata alle due estremità"
        },
        {
          "origKey": "e",
          "text": "trovando la lunghezza della curva"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> trovando l’area sotto la curva.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 101,
      "type": "mcq",
      "title": "Durante un’espansione libera adiabatica",
      "topic": "fluidi_termodinamica",
      "question": "<p>Durante un’espansione libera adiabatica:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "la pressione resta costante"
        },
        {
          "origKey": "b",
          "text": "la temperatura resta costante"
        },
        {
          "origKey": "c",
          "text": "il volume resta costante"
        },
        {
          "origKey": "d",
          "text": "il processo è reversibile"
        },
        {
          "origKey": "e",
          "text": "nessun calore viene trasferito tra il sistema e quello che lo circonda"
        }
      ],
      "correctKey": "e",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> nessun calore viene trasferito tra il sistema e quello che lo circonda.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 102,
      "type": "mcq",
      "title": "Due masse da 500 g, poste su una superficie priva di attrito, sono a…",
      "topic": "lavoro_energia",
      "question": "<p>Due masse da 500 g, poste su una superficie priva di attrito, sono attaccate alle estremità di una molla con costante elastica di 4000 N/m. La molla viene compressa di 6.00 cm e poi rilasciata di colpo. Il periodo di vibrazione del sistema in ms è?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "20.1 × 103"
        },
        {
          "origKey": "b",
          "text": "35.1"
        },
        {
          "origKey": "c",
          "text": "49.7"
        },
        {
          "origKey": "d",
          "text": "70.2"
        },
        {
          "origKey": "e",
          "text": "99.3"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> 49.7.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 103,
      "type": "mcq",
      "title": "Quale delle seguenti affermazioni è corretta?",
      "topic": "cinematica",
      "question": "<p>Quale delle seguenti affermazioni è corretta?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La quantità di energia termica scambiata tra due corpi a contatto è inversamente proporzionale alla differenza delle loro temperature"
        },
        {
          "origKey": "b",
          "text": "La quantità di energia termica scambiata tra due corpi a contatto è direttamente proporzionale alla differenza tra le loro temperature"
        },
        {
          "origKey": "c",
          "text": "La temperatura di un corpo è direttamente proporzionale al lavoro svolto dallo stesso"
        },
        {
          "origKey": "d",
          "text": "Differenti quantità di energia termica vengono trasferiti da due corpi a contatto, se vengono usate differenti scale di temperatura per\nmisurare la differenza di temperatura tra i corpi"
        },
        {
          "origKey": "e",
          "text": "E’ sufficiente sapere la quantità di energia termica di un oggetto per calcolarne la temperatura"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La quantità di energia termica scambiata tra due corpi a contatto è direttamente proporzionale alla differenza tra le loro temperature.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 104,
      "type": "mcq",
      "title": "temperature Un sistema costituito da due palline di massa m = 60 g e…",
      "topic": "lavoro_energia",
      "question": "<p>temperature Un sistema costituito da due palline di massa m = 60 g e m = 240 g unite da un filo di lunghezza L = 0,8 m e di massa trascurabile. Il sistema viene lanciato in aria e compie un moto rototraslatorio nel piano verticale (x,y) mantenendo il filo costantemente teso. Sapendo che a un certo istante si osservano le velocità espresse in m/s, v = 13i + 6j e v = -4i, determinare in tale istante a) la velocità del centro di massa: componente lungo i (espressa in m/s) 0,6 m/s b) la velocità del centro di massa: componente lungo j (espressa in m/s) 0,3 m/s c) l’accelerazione del centro di massa: componente lungo i (espressa in m/s ) 0 m/s d) l’accelerazione del centro di massa: componente lungo j (espressa in m/s ) -9,81 m/s e) il modulo della velocità angolare di rotazione attorno al centro di massa (espresso in rad/s) 22,5 rad/s 1 2 1 2 2 2 2 2 Commento: valori giusti sul foglio riportati in modo non corretto Un astronauta che lavora fuori nello spazio perde energia termica dal suo corpo principalmente per:</p>",
      "options": [
        {
          "origKey": "a",
          "text": "conduzione, convezione e radiazione"
        },
        {
          "origKey": "b",
          "text": "convezione e radiazione"
        },
        {
          "origKey": "c",
          "text": "radiazione"
        },
        {
          "origKey": "d",
          "text": "convezione"
        }
      ],
      "correctKey": "c",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> radiazione.",
        "<strong>Richiamo teorico (Energia &amp; Quantità di Moto):</strong> l'energia cinetica è K = ½mv² (proporzionale al quadrato della velocità), la quantità di moto è p = m·v. In un sistema isolato soggetto a sole forze conservative si conserva l'energia meccanica totale E = K + U = cost. Negli urti isolati si conserva sempre la quantità di moto totale."
      ],
      "wrongReasons": "Errore classico: confondere la conservazione dell'energia meccanica (K+U) con la costanza della sola energia cinetica K, oppure confondere la quantità di moto p = mv con l'impulso J = F·Δt.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 105,
      "type": "mcq",
      "title": "Un sistema è formato da un pendolo e dalla Terra (di questo sistema…",
      "topic": "cinematica",
      "question": "<p>Un sistema è formato da un pendolo e dalla Terra (di questo sistema fa anche parte il palazzo al quale è legato il pendolo). Il pendolo oscilla avanti e indietro. Ignorare la resistenza dell’aria e qualsiasi influenza da parte del Sole, Luna, etc. Quale delle seguenti affermazioni descrive correttamente il sistema?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "L’energia meccanica, il momento lineare e quello angolare del sistema sono tutti conservati"
        },
        {
          "origKey": "b",
          "text": "Il momento lineare del sistema è conservato"
        },
        {
          "origKey": "c",
          "text": "L’energia meccanica del sistema è conservata"
        },
        {
          "origKey": "d",
          "text": "Il momento angolare del sistema è conservato"
        },
        {
          "origKey": "e",
          "text": "L’energia cinetica del sistema è conservata"
        }
      ],
      "correctKey": "a",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> L’energia meccanica, il momento lineare e quello angolare del sistema sono tutti conservati.",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 106,
      "type": "mcq",
      "title": "Due corpi di masse m = 0.48 kg e m = 0.76 kg, collegati da un filo…",
      "topic": "dinamica",
      "question": "<p>Due corpi di masse m = 0.48 kg e m = 0.76 kg, collegati da un filo, scendono lungo un piano inclinato (α= 16°). Tra m e il piano non c’è attrito mentre tra m e il piano c’è attrito. Calcolare che valore deve avere il coefficiente di attrito μ affinché il moto sia uniforme. 0,47 1 2 1 2 La prima legge di Keplero afferma che</p>",
      "options": [
        {
          "origKey": "a",
          "text": "I pianeti descrivono orbite circolari con il Sole al centro"
        },
        {
          "origKey": "b",
          "text": "I pianeti descrivono orbite ellittiche con il Sole in uno dei fuochi"
        },
        {
          "origKey": "c",
          "text": "La forza centripeta è costante lungo l'orbita"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> I pianeti descrivono orbite ellittiche con il Sole in uno dei fuochi.",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 107,
      "type": "mcq",
      "title": "Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si t…",
      "topic": "fluidi_termodinamica",
      "question": "<p>Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si trova nell’origine del sistema di riferimento con una velocità iniziale v = 3 u m/s. L’accelerazione è costante, a = 3 u m/s . Calcolare al tempo t = 2 s a) la coordinata in x della particella, espressa in metri 6 m b) la coordinata in y della particella, espressa in metri 6 m c) la componente della velocità lungo la x, espressa in metri al secondo 6 m/s d) la componente della velocità lungo la y, espressa in metri al secondo 3 m/s e) il suo modulo, espresso in metri al secondo 6,71 m/s Determinare inoltre f) il valore della costante a nell’espressione della sua traiettoria y^2=ax nel piano 0 0 y x 2 In un sistema soggetto a forze conservative, il momento angolare totale si conserva se</p>",
      "options": [
        {
          "origKey": "a",
          "text": "La massa totale del sistema è costante"
        },
        {
          "origKey": "b",
          "text": "La somma dei momenti esterni è nulla"
        },
        {
          "origKey": "c",
          "text": "La velocità angolare è uniforme"
        }
      ],
      "correctKey": "b",
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risposta esatta (Moodle ufficiale):</strong> La somma dei momenti esterni è nulla.",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 108,
      "type": "numeric",
      "title": "[Numerico] Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si t",
      "topic": "cinematica",
      "question": "<p>Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si trova nell’origine del sistema di riferimento con una velocità iniziale v = 3 u m/s. L’accelerazione è costante, a = 3 u m/s . Calcolare al tempo t = 2 s — Quesito a): la coordinata in x della particella, espressa in metri</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 6.0,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>6.0 m</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m",
      "image": "data/img/fisica1/q2_12_febbraio_2026_rev_img1.png"
    },
    {
      "id": 109,
      "type": "numeric",
      "title": "[Numerico] Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si t",
      "topic": "cinematica",
      "question": "<p>Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si trova nell’origine del sistema di riferimento con una velocità iniziale v = 3 u m/s. L’accelerazione è costante, a = 3 u m/s . Calcolare al tempo t = 2 s — Quesito b): la coordinata in y della particella, espressa in metri</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 6.0,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>6.0 m</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m",
      "image": "data/img/fisica1/q2_12_febbraio_2026_rev_img1.png"
    },
    {
      "id": 110,
      "type": "numeric",
      "title": "[Numerico] Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si t",
      "topic": "cinematica",
      "question": "<p>Un punto si muove su un piano orizzontale (x,y). Al tempo t = 0 si trova nell’origine del sistema di riferimento con una velocità iniziale v = 3 u m/s. L’accelerazione è costante, a = 3 u m/s . Calcolare al tempo t = 2 s — Quesito c): la componente della velocità lungo la x, espressa in metri al secondo</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 6.0,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2 12 febbraio 2026 rev)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>6.0 m/s</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m/s",
      "image": "data/img/fisica1/q2_12_febbraio_2026_rev_img1.png"
    },
    {
      "id": 111,
      "type": "numeric",
      "title": "[Numerico] Un gas perfetto inizialmente a 300 K compie una espansione isobara a",
      "topic": "fluidi_termodinamica",
      "question": "<p>Un gas perfetto inizialmente a 300 K compie una espansione isobara a 2.50 kPa. Se il volume aumenta da 1.00 m a 3.00 m e se il gas assorbe 12.5 kJ di energia sotto forma di calore, determinare — Quesito a): la variazione della sua energia interna,</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 7.5,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2 25 Luglio 2025 Revisione tentat)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>7.5 kJ</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "kJ"
    },
    {
      "id": 112,
      "type": "numeric",
      "title": "[Numerico] Un proiettile di piombo, avente velocità v = 200 m/s, penetra in un",
      "topic": "fluidi_termodinamica",
      "question": "<p>Un proiettile di piombo, avente velocità v = 200 m/s, penetra in un blocco di legno fisso e si ferma; la temperatura iniziale del proiettile è di 20°C. Se si ammette che tutta l’energia persa dal proiettile provochi un aumento ΔT della temperatura del proiettile, calcolare — Quesito a): quanto vale ΔT in °C</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 153.85,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2 9 aprile 2026 rev)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>153.85 °C</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "°C",
      "image": "data/img/fisica1/q2_9_aprile_2026_rev_img1.png"
    },
    {
      "id": 113,
      "type": "numeric",
      "title": "[Numerico] Un corpo di massa m = 0.7 kg è appeso tramite un filo a una piattafo",
      "topic": "dinamica",
      "question": "<p>Un corpo di massa m = 0.7 kg è appeso tramite un filo a una piattaforma che sale con accelerazione a = 2 m/s2. Calcolare: — Quesito a): la tensione del filo espressa in N:</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 8.267,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>8.267 N</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "N"
    },
    {
      "id": 114,
      "type": "numeric",
      "title": "[Numerico] Un corpo di massa m = 0.7 kg è appeso tramite un filo a una piattafo",
      "topic": "dinamica",
      "question": "<p>Un corpo di massa m = 0.7 kg è appeso tramite un filo a una piattaforma che sale con accelerazione a = 2 m/s2. Calcolare: — Quesito b): se il filo si rompe quando la tensione supera il valore di 10 N, la massima accelerazione tollerata espressa in m/s</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 4.475,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (Q2_30_Gennaio_2026)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>4.475 m/s</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m/s"
    },
    {
      "id": 115,
      "type": "numeric",
      "title": "[Numerico] L’azoto liquido bolle a pressione atmosferica alla temperatura T = -",
      "topic": "fluidi_termodinamica",
      "question": "<p>L’azoto liquido bolle a pressione atmosferica alla temperatura T = -196 °C; il calore latente è 2 · 10 J/kg. Un corpo di massa m = 5 · 10 kg, calore specifico 4 · 10 J/kgK (costante), temperatura T = 24 °C, viene immerso in un grande recipiente contenente azoto liquido bollente. Calcolare quanto azoto evapora (esprimere il valore in kg). kg 0 5 -1 2 Come mostrato nella figura, una sacca di cemento del peso di 325 N è appesa in equilibrio a tre cavi. Due cavi formano un angolo θ = 60.0° e θ = 40.0° rispetto all’orizzontale. Assumendo che il sistema sia in equilibrio, si determino le tensioni (espresse in Newton) dei cavi. — Quesito a): tensione T</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 252.805,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>252.805 N</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "N",
      "image": "data/img/fisica1/parte_2_img1.png"
    },
    {
      "id": 116,
      "type": "numeric",
      "title": "[Numerico] L’azoto liquido bolle a pressione atmosferica alla temperatura T = -",
      "topic": "fluidi_termodinamica",
      "question": "<p>L’azoto liquido bolle a pressione atmosferica alla temperatura T = -196 °C; il calore latente è 2 · 10 J/kg. Un corpo di massa m = 5 · 10 kg, calore specifico 4 · 10 J/kgK (costante), temperatura T = 24 °C, viene immerso in un grande recipiente contenente azoto liquido bollente. Calcolare quanto azoto evapora (esprimere il valore in kg). kg 0 5 -1 2 Come mostrato nella figura, una sacca di cemento del peso di 325 N è appesa in equilibrio a tre cavi. Due cavi formano un angolo θ = 60.0° e θ = 40.0° rispetto all’orizzontale. Assumendo che il sistema sia in equilibrio, si determino le tensioni (espresse in Newton) dei cavi. — Quesito b): tensione T</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 165.1,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>165.1 N</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "N",
      "image": "data/img/fisica1/parte_2_img1.png"
    },
    {
      "id": 117,
      "type": "numeric",
      "title": "[Numerico] L’azoto liquido bolle a pressione atmosferica alla temperatura T = -",
      "topic": "fluidi_termodinamica",
      "question": "<p>L’azoto liquido bolle a pressione atmosferica alla temperatura T = -196 °C; il calore latente è 2 · 10 J/kg. Un corpo di massa m = 5 · 10 kg, calore specifico 4 · 10 J/kgK (costante), temperatura T = 24 °C, viene immerso in un grande recipiente contenente azoto liquido bollente. Calcolare quanto azoto evapora (esprimere il valore in kg). kg 0 5 -1 2 Come mostrato nella figura, una sacca di cemento del peso di 325 N è appesa in equilibrio a tre cavi. Due cavi formano un angolo θ = 60.0° e θ = 40.0° rispetto all’orizzontale. Assumendo che il sistema sia in equilibrio, si determino le tensioni (espresse in Newton) dei cavi. — Quesito c): tensione T</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 325.0,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (parte 2)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>325.0 N</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Fluidi &amp; Termodinamica):</strong> la pressione nel SI si misura in Pascal (1 Pa = 1 N/m², 1 atm ≈ 1.013×10⁵ Pa); per la legge di Stevino p = p₀ + ρgh. Per il calore scambiato Q = m·c·ΔT: a parità di Q e massa m, la variazione di temperatura ΔT è inversamente proporzionale al calore specifico c."
      ],
      "wrongReasons": "Errore frequente: invertire la proporzionalità tra c e ΔT (calore specifico doppio → ΔT dimezzato!), oppure dimenticare la pressione atmosferica p₀ = 1 atm nella pressione assoluta in profondità.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "N",
      "image": "data/img/fisica1/parte_2_img1.png"
    },
    {
      "id": 118,
      "type": "numeric",
      "title": "[Numerico] una cordicella, dal soffitto dell’auto. L’accelerazione è tale che l",
      "topic": "cinematica",
      "question": "<p>una cordicella, dal soffitto dell’auto. L’accelerazione è tale che la cordicella mantiene una direzione perpendicolare al soffitto. Si determinino — Quesito a): l’angolo θ espresso in gradi</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 30.642,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>30.642 °</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Cinematica):</strong> nel moto rettilineo uniformemente accelerato l'accelerazione è costante (a = cost.), la velocità varia linearmente v(t) = v₀ + a·t e la posizione varia quadraticamente x(t) = x₀ + v₀·t + ½a·t². Nel moto nel piano si applica il principio di indipendenza dei moti lungo x e y."
      ],
      "wrongReasons": "Attenzione a non confondere velocità costante (moto rettilineo uniforme, a = 0) con accelerazione costante, e a controllare sempre le unità SI (m, s, m/s, m/s²).",
      "difficulty": "difficile",
      "custom": false,
      "unit": "°"
    },
    {
      "id": 119,
      "type": "numeric",
      "title": "[Numerico] una cordicella, dal soffitto dell’auto. L’accelerazione è tale che l",
      "topic": "dinamica",
      "question": "<p>una cordicella, dal soffitto dell’auto. L’accelerazione è tale che la cordicella mantiene una direzione perpendicolare al soffitto. Si determinino — Quesito a): la tensione del filo, espressa in Newton</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 8.267,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>8.267 N</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "N"
    },
    {
      "id": 120,
      "type": "numeric",
      "title": "[Numerico] una cordicella, dal soffitto dell’auto. L’accelerazione è tale che l",
      "topic": "dinamica",
      "question": "<p>una cordicella, dal soffitto dell’auto. L’accelerazione è tale che la cordicella mantiene una direzione perpendicolare al soffitto. Si determinino — Quesito b): se il filo si rompe quando la tensione supera il valore di 10 N, la massima accelerazione tollerata, espressa in metri al secondo quadrato</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 4.475,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (revisione_esercizi)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>4.475 m/s</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m/s"
    },
    {
      "id": 121,
      "type": "numeric",
      "title": "[Numerico] Un sistema costituito da due palline di massa m = 60 g e m = 240 g u",
      "topic": "dinamica",
      "question": "<p>Un sistema costituito da due palline di massa m = 60 g e m = 240 g unite da un filo di lunghezza L = 0,8 m e di massa trascurabile. Il sistema viene lanciato in aria e compie un moto rototraslatorio nel piano verticale (x,y) mantenendo il filo costantemente teso. Sapendo che a un certo istante si osservano le velocità espresse in m/s, v = 13i + 6j e v = -4i, determinare in tale istante — Quesito c): l’accelerazione del centro di massa: componente lungo i (espressa in m/s )</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 0.0,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>0.0 m/s</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m/s",
      "image": "data/img/fisica1/seconda_parte_gennaio_img1.png"
    },
    {
      "id": 122,
      "type": "numeric",
      "title": "[Numerico] Un sistema costituito da due palline di massa m = 60 g e m = 240 g u",
      "topic": "dinamica",
      "question": "<p>Un sistema costituito da due palline di massa m = 60 g e m = 240 g unite da un filo di lunghezza L = 0,8 m e di massa trascurabile. Il sistema viene lanciato in aria e compie un moto rototraslatorio nel piano verticale (x,y) mantenendo il filo costantemente teso. Sapendo che a un certo istante si osservano le velocità espresse in m/s, v = 13i + 6j e v = -4i, determinare in tale istante — Quesito d): l’accelerazione del centro di massa: componente lungo j (espressa in m/s )</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": -9.81,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>-9.81 m/s</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "m/s",
      "image": "data/img/fisica1/seconda_parte_gennaio_img1.png"
    },
    {
      "id": 123,
      "type": "numeric",
      "title": "[Numerico] Un sistema costituito da due palline di massa m = 60 g e m = 240 g u",
      "topic": "dinamica",
      "question": "<p>Un sistema costituito da due palline di massa m = 60 g e m = 240 g unite da un filo di lunghezza L = 0,8 m e di massa trascurabile. Il sistema viene lanciato in aria e compie un moto rototraslatorio nel piano verticale (x,y) mantenendo il filo costantemente teso. Sapendo che a un certo istante si osservano le velocità espresse in m/s, v = 13i + 6j e v = -4i, determinare in tale istante — Quesito e): il modulo della velocità angolare di rotazione attorno al centro di massa (espresso in rad/s)</p>",
      "options": [],
      "correctKey": "",
      "numericAnswer": 22.5,
      "tolerance": 0.02,
      "refs": "Moodle Seconda Parte (seconda parte gennaio)",
      "explanation": [
        "<strong>Risultato numerico ufficiale Moodle:</strong> <code>22.5 rad/s</code> (tolleranza ±2%, accetta virgola o punto e notazione scientifica).",
        "<strong>Richiamo teorico (Dinamica):</strong> per la 2ª legge di Newton ΣF = m·a. L'inerzia è la tendenza di un corpo a mantenere il proprio stato di quiete o moto rettilineo uniforme (1ª legge). In presenza di resistenza dell'aria o attrito viscoso, all'aumentare della velocità la forza resistente cresce e l'accelerazione netta diminuisce fino a 0 (velocità limite)."
      ],
      "wrongReasons": "Trappola frequente: scambiare forza netta con velocità (una velocità costante implica forza netta nulla, non forza costante!) oppure dimenticare il segno della forza di attrito o della reazione vincolare.",
      "difficulty": "difficile",
      "custom": false,
      "unit": "rad/s",
      "image": "data/img/fisica1/seconda_parte_gennaio_img1.png"
    }
  ]
};
