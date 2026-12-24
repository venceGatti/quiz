window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["complementi_tlc"] = {
  "course_id": "complementi_tlc",
  "course_title": "Complementi di Reti TLC (V/F · Routing · GNS3)",
  "course_badge": "CTLC",
  "version": "2.0.0",
  "topics": {
    "dv_rip": "01 · Distance Vector, DBF & RIP",
    "linkstate_ospf": "02 · Link State & OSPF Multi-Area",
    "bgp_gerarchico": "03 · BGP, Path Vector & Routing Gerarchico",
    "mpls": "04 · MPLS & Label Switched Path",
    "gns3_lab": "05 · Laboratorio GNS3, FRR & Troubleshooting"
  },
  "questions": [
    {
      "id": 1,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] Utilizza un algoritmo di routing di tipo link-state per…",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> Utilizza un algoritmo di routing di tipo link-state per calcolare le tabelle di routing.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "BGP non è né Distance-Vector puro né Link-State, bensì un protocollo Path-Vector: ogni annuncio trasporta l'intera sequenza di Autonomous System attraversati (AS_PATH), permettendo l'applicazione di politiche di instradamento e il rilevamento immediato dei loop."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP non è né Distance-Vector puro né Link-State, bensì un protocollo Path-Vector: ogni annuncio trasporta l'intera sequenza di Autonomous System attraversati (AS_PATH), permettendo l'applicazione di politiche di instradamento e il rilevamento immediato dei loop.",
      "category": "teoria"
    },
    {
      "id": 2,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] Utilizza UDP come protocollo di trasporto per i propri …",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> Utilizza UDP come protocollo di trasporto per i propri messaggi protocollari.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "BGP utilizza TCP sulla porta nota 179. L'affidabilità di TCP evita la ritrasmissione periodica dell'intera tabella di routing globale (oltre $900\\,000$ prefissi): dopo lo scambio iniziale si inviano solo aggiornamenti incrementali (UPDATE) e messaggi di controllo (KEEPALIVE)."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP utilizza TCP sulla porta nota 179. L'affidabilità di TCP evita la ritrasmissione periodica dell'intera tabella di routing globale (oltre $900\\,000$ prefissi): dopo lo scambio iniziale si inviano solo aggiornamenti incrementali (UPDATE) e messaggi di controllo (KEEPALIVE).",
      "category": "teoria"
    },
    {
      "id": 3,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] Deve necessariamente essere utilizzato negli Autonomous…",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> Deve necessariamente essere utilizzato negli Autonomous System di tipo multi-homed.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Un AS multi-homed (connesso a due o più ISP, ma che non fa da transito) può comunque operare senza BGP (ad esempio con rotte statiche / default route e NAT/provider-assigned IP) se non annuncia prefissi indipendenti. L'uso di BGP è strettamente necessario solo negli AS di tipo transit."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Un AS multi-homed (connesso a due o più ISP, ma che non fa da transito) può comunque operare senza BGP (ad esempio con rotte statiche / default route e NAT/provider-assigned IP) se non annuncia prefissi indipendenti. L'uso di BGP è strettamente necessario solo negli AS di tipo transit.",
      "category": "teoria"
    },
    {
      "id": 4,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] Richiede la cooperazione di un protocollo di routing mu…",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> Richiede la cooperazione di un protocollo di routing multicast per poter svolgere le proprie funzioni all'interno dell'Autonomous System.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "All'interno dell'AS, BGP (tramite sessioni iBGP su connessioni TCP unicast) coopera con un normale protocollo IGP unicast (come OSPF o RIP) per raggiungere i NEXT_HOP interni; non richiede alcun protocollo multicast."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. All'interno dell'AS, BGP (tramite sessioni iBGP su connessioni TCP unicast) coopera con un normale protocollo IGP unicast (come OSPF o RIP) per raggiungere i NEXT_HOP interni; non richiede alcun protocollo multicast.",
      "category": "teoria"
    },
    {
      "id": 5,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] Garantisce la possibilità di impostare politiche di rou…",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> Garantisce la possibilità di impostare politiche di routing che permettano ai pacchetti inter-AS che provengono da un dato AS di essere inoltrati in modalità source-routing.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "BGP opera secondo il paradigma IP classico di inoltro destination-based hop-by-hop: le decisioni si basano sul prefisso di destinazione e sugli attributi di percorso, non sull'AS sorgente, né impongono al pacchetto una lista di hop prefissata (source-routing)."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP opera secondo il paradigma IP classico di inoltro destination-based hop-by-hop: le decisioni si basano sul prefisso di destinazione e sugli attributi di percorso, non sull'AS sorgente, né impongono al pacchetto una lista di hop prefissata (source-routing).",
      "category": "teoria"
    },
    {
      "id": 6,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] È necessario in Autonomous System di tipo transit.…",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> È necessario in Autonomous System di tipo transit.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Un Transit AS trasporta traffico tra AS terzi diversi da sé: deve quindi ricevere, filtrare, applicare politiche e ri-annunciare dinamicamente i prefissi di rete tra i propri vicini esterni tramite eBGP e propagarli internamente tramite iBGP."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un Transit AS trasporta traffico tra AS terzi diversi da sé: deve quindi ricevere, filtrare, applicare politiche e ri-annunciare dinamicamente i prefissi di rete tra i propri vicini esterni tramite eBGP e propagarli internamente tramite iBGP.",
      "category": "teoria"
    },
    {
      "id": 7,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · BGP] Garantisce sempre l'assenza di routing-loop a livello d…",
      "topic": "bgp_gerarchico",
      "question": "<strong>BGP:</strong> Garantisce sempre l'assenza di routing-loop a livello di routing inter-AS.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Ogni router BGP che annuncia una rotta verso un altro AS prepende il proprio numero di AS all'attributo AS_PATH. Se un border router riceve un UPDATE contenente il proprio stesso ASN nell'AS_PATH, riconosce immediatamente il ciclo e scarta l'annuncio."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Ogni router BGP che annuncia una rotta verso un altro AS prepende il proprio numero di AS all'attributo AS_PATH. Se un border router riceve un UPDATE contenente il proprio stesso ASN nell'AS_PATH, riconosce immediatamente il ciclo e scarta l'annuncio.",
      "category": "teoria"
    },
    {
      "id": 8,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · Routing Gerarchico] Permette la riduzione della dimensione delle tabelle di…",
      "topic": "bgp_gerarchico",
      "question": "<strong>Routing Gerarchico:</strong> Permette la riduzione della dimensione delle tabelle di routing.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "L'aggregazione gerarchica (summarization di prefissi per aree OSPF o per Autonomous System in BGP) sostituisce centinaia di rotte specifiche con poche rotte aggregate, riducendo drasticamente memoria e traffico di controllo."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. L'aggregazione gerarchica (summarization di prefissi per aree OSPF o per Autonomous System in BGP) sostituisce centinaia di rotte specifiche con poche rotte aggregate, riducendo drasticamente memoria e traffico di controllo.",
      "category": "teoria"
    },
    {
      "id": 9,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · Routing Gerarchico] In alcune situazioni può portare all'uso di percorsi su…",
      "topic": "bgp_gerarchico",
      "question": "<strong>Routing Gerarchico:</strong> In alcune situazioni può portare all'uso di percorsi sub-ottimi.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Nascondendo i dettagli topologici interni dietro una gerarchia (es.\\ obbligo in OSPF multi-area di attraversare l'Area 0 backbone anche quando esisterebbe una scorciatoia diretta tra due aree, oppure aggregazione di costi disomogenei), il percorso scelto può risultare più lungo dell'ottimo globale su rete piatta."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Nascondendo i dettagli topologici interni dietro una gerarchia (es.\\ obbligo in OSPF multi-area di attraversare l'Area 0 backbone anche quando esisterebbe una scorciatoia diretta tra due aree, oppure aggregazione di costi disomogenei), il percorso scelto può risultare più lungo dell'ottimo globale su rete piatta.",
      "category": "teoria"
    },
    {
      "id": 10,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · Routing Gerarchico] Può essere utilizzato solo per il traffico inter-AS.…",
      "topic": "bgp_gerarchico",
      "question": "<strong>Routing Gerarchico:</strong> Può essere utilizzato solo per il traffico inter-AS.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Il routing gerarchico è ampiamente usato anche intra-AS, come dimostrato da OSPF Multi-Area (suddivisione in Area 0 backbone e aree periferiche collegate dagli ABR)."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Il routing gerarchico è ampiamente usato anche intra-AS, come dimostrato da OSPF Multi-Area (suddivisione in Area 0 backbone e aree periferiche collegate dagli ABR).",
      "category": "teoria"
    },
    {
      "id": 11,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · Routing Gerarchico] È l'unico meccanismo di routing che permetta l'uso dell…",
      "topic": "bgp_gerarchico",
      "question": "<strong>Routing Gerarchico:</strong> È l'unico meccanismo di routing che permetta l'uso delle righe di default nelle tabelle di routing.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "La riga di default (0.0.0.0/0) è un meccanismo generale del forwarding IP (Longest Prefix Match con lunghezza 0) utilizzabile in qualsiasi schema: routing statico, RIP, OSPF a singola area (piatto) o multi-area."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. La riga di default (0.0.0.0/0) è un meccanismo generale del forwarding IP (Longest Prefix Match con lunghezza 0) utilizzabile in qualsiasi schema: routing statico, RIP, OSPF a singola area (piatto) o multi-area.",
      "category": "teoria"
    },
    {
      "id": 12,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] È una tecnologia che opera al livello 2 dello stack ISO…",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> È una tecnologia che opera al livello 2 dello stack ISO/OSI.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "MPLS opera a livello 2.5 (shim header da 32 bit inserito tra l'intestazione di livello 2 Ethernet/PPP e quella di livello 3 IP): non è un puro protocollo di livello Data-Link."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. MPLS opera a livello 2.5 (shim header da 32 bit inserito tra l'intestazione di livello 2 Ethernet/PPP e quella di livello 3 IP): non è un puro protocollo di livello Data-Link.",
      "category": "teoria"
    },
    {
      "id": 13,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] Definisce il concetto di Label Switch Tunnel, all'inter…",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> Definisce il concetto di Label Switch Tunnel, all'interno del quale ciascun Label Switch Router processa i pacchetti in base all'etichetta del livello più basso dello stack.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Lo stack delle etichette MPLS funziona in modalità LIFO: ogni Label Switch Router (LSR) guarda e processa sempre l'etichetta in cima allo stack (livello più alto, Top of Stack), mai quella più bassa (che ha il bit S = 1, Bottom of Stack)."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Lo stack delle etichette MPLS funziona in modalità LIFO: ogni Label Switch Router (LSR) guarda e processa sempre l'etichetta in cima allo stack (livello più alto, Top of Stack), mai quella più bassa (che ha il bit S = 1, Bottom of Stack).",
      "category": "teoria"
    },
    {
      "id": 14,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] Necessita dell'uso di 802.3 per poter implementare i La…",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> Necessita dell'uso di 802.3 per poter implementare i Label Switch Path.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "La ``M'' di Multi-Protocol indica proprio che MPLS è indipendente sia dal protocollo di livello 2 sottostante (funziona su Ethernet 802.3, PPP, Frame Relay, ATM, SONET/SDH) sia dal protocollo di livello 3 trasportato (IPv4, IPv6, ecc.)."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. La ``M'' di Multi-Protocol indica proprio che MPLS è indipendente sia dal protocollo di livello 2 sottostante (funziona su Ethernet 802.3, PPP, Frame Relay, ATM, SONET/SDH) sia dal protocollo di livello 3 trasportato (IPv4, IPv6, ecc.).",
      "category": "teoria"
    },
    {
      "id": 15,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] Non può essere utilizzato sulla frontiera tra due Auton…",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> Non può essere utilizzato sulla frontiera tra due Autonomous System diversi.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Sebbene MPLS sia tipicamente impiegato all'interno del backbone di un singolo operatore/AS, esistono estensioni standard (Inter-AS MPLS) che consentono di estendere i Label Switched Path anche attraverso la frontiera tra Autonomous System diversi."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Sebbene MPLS sia tipicamente impiegato all'interno del backbone di un singolo operatore/AS, esistono estensioni standard (Inter-AS MPLS) che consentono di estendere i Label Switched Path anche attraverso la frontiera tra Autonomous System diversi.",
      "category": "teoria"
    },
    {
      "id": 16,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] Può essere definito un Label Switch Path (LSP) tra due …",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> Può essere definito un Label Switch Path (LSP) tra due nodi direttamente connessi.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Un LSP è un percorso unidirezionale attraverso uno o più collegamenti MPLS: il caso limite a singolo hop tra due LSR direttamente adiacenti (ingress ed egress) è perfettamente lecito."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un LSP è un percorso unidirezionale attraverso uno o più collegamenti MPLS: il caso limite a singolo hop tra due LSR direttamente adiacenti (ingress ed egress) è perfettamente lecito.",
      "category": "teoria"
    },
    {
      "id": 17,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] In un LSP di livello 10 il router egress prende la deci…",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> In un LSP di livello 10 il router egress prende la decisione d'inoltro dei pacchetti basandosi sull'etichetta di livello 9.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Quando il pacchetto raggiunge il router di uscita (Egress LER) dell'LSP di livello 10, l'egress rimuove (pop) l'etichetta di livello 10 esaurita e prende la decisione di inoltro successiva leggendo l'etichetta ora esposta in cima allo stack, ossia quella del livello 9 sottostante."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Quando il pacchetto raggiunge il router di uscita (Egress LER) dell'LSP di livello 10, l'egress rimuove (pop) l'etichetta di livello 10 esaurita e prende la decisione di inoltro successiva leggendo l'etichetta ora esposta in cima allo stack, ossia quella del livello 9 sottostante.",
      "category": "teoria"
    },
    {
      "id": 18,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4c · MPLS] In un LSP di livello 5 i nodi intermedi (non ingress e …",
      "topic": "mpls",
      "question": "<strong>MPLS:</strong> In un LSP di livello 5 i nodi intermedi (non ingress e non egress) prendono la decisione d'inoltro basandosi sull'etichetta di livello 5.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Esercitazione 3 (Foglio 4c — Prof. Gringoli)",
      "explanation": [
        "Ogni nodo intermedio (Transit LSR) lungo l'LSP di livello 5 consulta la propria LFIB usando l'etichetta attualmente in cima allo stack (livello 5), esegue un'operazione di swap sostituendola con l'etichetta uscente per il prossimo hop e inoltra il pacchetto senza mai ispezionare i livelli sottostanti ($14$)."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Ogni nodo intermedio (Transit LSR) lungo l'LSP di livello 5 consulta la propria LFIB usando l'etichetta attualmente in cima allo stack (livello 5), esegue un'operazione di swap sostituendola con l'etichetta uscente per il prossimo hop e inoltra il pacchetto senza mai ispezionare i livelli sottostanti ($14$).",
      "category": "teoria"
    },
    {
      "id": 19,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Un protocollo di routing definisce i messaggi usati per tras…",
      "topic": "bgp_gerarchico",
      "question": "Un protocollo di routing definisce i messaggi usati per trasmettere le tabelle di routing.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Un protocollo di routing (es. RIP, OSPF, BGP) specifica formalmente i formati dei messaggi, le regole di scambio, i timer e i criteri algoritmici utilizzati dai router per distribuire e sincronizzare le informazioni di raggiungibilità della rete."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un protocollo di routing (es. RIP, OSPF, BGP) specifica formalmente i formati dei messaggi, le regole di scambio, i timer e i criteri algoritmici utilizzati dai router per distribuire e sincronizzare le informazioni di raggiungibilità della rete.",
      "category": "teoria"
    },
    {
      "id": 20,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Uno dei principali problemi dell'internet routing riguarda l…",
      "topic": "bgp_gerarchico",
      "question": "Uno dei principali problemi dell'internet routing riguarda la scalabilità di memoria e risorse di rete.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Con oltre $950\\,000$ prefissi nella Default-Free Zone (DFZ), la crescita della dimensione delle tabelle di routing BGP (FIB/TCAM), la frequenza degli annunci di flapping e il consumo computazionale costituiscono il fattore critico di scalabilità globale."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Con oltre $950\\,000$ prefissi nella Default-Free Zone (DFZ), la crescita della dimensione delle tabelle di routing BGP (FIB/TCAM), la frequenza degli annunci di flapping e il consumo computazionale costituiscono il fattore critico di scalabilità globale.",
      "category": "teoria"
    },
    {
      "id": 21,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] L'adozione di un protocollo di routing gerarchico aumenta i …",
      "topic": "bgp_gerarchico",
      "question": "L'adozione di un protocollo di routing gerarchico aumenta i problemi di scalabilità.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Il routing gerarchico (divisione in Aree OSPF e Autonomous Systems BGP) ha l'esatto scopo di ridurre la complessità: nasconde i dettagli interni delle singole aree aggregando i prefissi (route summarization) e isolando le oscillazioni topologiche."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Il routing gerarchico (divisione in Aree OSPF e Autonomous Systems BGP) ha l'esatto scopo di ridurre la complessità: nasconde i dettagli interni delle singole aree aggregando i prefissi (route summarization) e isolando le oscillazioni topologiche.",
      "category": "teoria"
    },
    {
      "id": 22,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] I router che realizzano la connessione tra due Autonomous Sy…",
      "topic": "bgp_gerarchico",
      "question": "I router che realizzano la connessione tra due Autonomous System sono detti router di bordo area.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "I router tra due Autonomous System sono detti ASBR (Autonomous System Boundary Router) o Border Gateway. I router di bordo area (ABR, Area Border Router) collegano invece aree interne distinte del medesimo AS all'interno di OSPF."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I router tra due Autonomous System sono detti ASBR (Autonomous System Boundary Router) o Border Gateway. I router di bordo area (ABR, Area Border Router) collegano invece aree interne distinte del medesimo AS all'interno di OSPF.",
      "category": "teoria"
    },
    {
      "id": 23,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Nel routing gerarchico il livello superiore deve conoscere i…",
      "topic": "dv_rip",
      "question": "Nel routing gerarchico il livello superiore deve conoscere i dettagli di quello inferiore.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Il principio cardinale dell'astrazione gerarchica impone che il livello superiore (es. Backbone) conosca unicamente i prefissi aggregati (summary) e non la micro-topologia dei link interni dei livelli subordinati."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Il principio cardinale dell'astrazione gerarchica impone che il livello superiore (es. Backbone) conosca unicamente i prefissi aggregati (summary) e non la micro-topologia dei link interni dei livelli subordinati.",
      "category": "teoria"
    },
    {
      "id": 24,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] La classe di protocolli utilizzati all'interno di un AS è de…",
      "topic": "bgp_gerarchico",
      "question": "La classe di protocolli utilizzati all'interno di un AS è detta Exterior Gateway Protocol (EGP).",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "I protocolli interni a un AS appartengono alla classe IGP (Interior Gateway Protocol, come RIP, OSPF, IS-IS). La classe EGP (di cui BGP-4 è l'unico protocollo attuale) è impiegata esclusivamente tra AS differenti."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I protocolli interni a un AS appartengono alla classe IGP (Interior Gateway Protocol, come RIP, OSPF, IS-IS). La classe EGP (di cui BGP-4 è l'unico protocollo attuale) è impiegata esclusivamente tra AS differenti.",
      "category": "teoria"
    },
    {
      "id": 25,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Un AS può utilizzare differenti IGP in diverse parti della r…",
      "topic": "linkstate_ospf",
      "question": "Un AS può utilizzare differenti IGP in diverse parti della rete.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Un'organizzazione complessa può impiegare OSPF in una divisione e RIP o IS-IS in un'altra, redistribuendo le rotte nei punti di contatto (route redistribution)."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un'organizzazione complessa può impiegare OSPF in una divisione e RIP o IS-IS in un'altra, redistribuendo le rotte nei punti di contatto (route redistribution).",
      "category": "teoria"
    },
    {
      "id": 26,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Ogni router deve avere la conoscenza completa di tutte le po…",
      "topic": "dv_rip",
      "question": "Ogni router deve avere la conoscenza completa di tutte le possibili destinazioni.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Nelle reti gerarchiche e nei router periferici (stub), la presenza della rotta di default ($0.0.0.0/0$) consente di inoltrare il traffico verso le destinazioni non note con una tabella estremamente compatta."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Nelle reti gerarchiche e nei router periferici (stub), la presenza della rotta di default ($0.0.0.0/0$) consente di inoltrare il traffico verso le destinazioni non note con una tabella estremamente compatta.",
      "category": "teoria"
    },
    {
      "id": 27,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] In RIP nessun router può propagare una rotta statica di tipo…",
      "topic": "dv_rip",
      "question": "In RIP nessun router può propagare una rotta statica di tipo 0/0.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Un border router RIP può iniettare la default route $0.0.0.0/0$ per consentire agli altri router del dominio di raggiungere l'esterno."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Un border router RIP può iniettare la default route $0.0.0.0/0$ per consentire agli altri router del dominio di raggiungere l'esterno.",
      "category": "teoria"
    },
    {
      "id": 28,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] In una rete reale i Distance Vector (DV) di RIP vengono gene…",
      "topic": "dv_rip",
      "question": "In una rete reale i Distance Vector (DV) di RIP vengono generati dai vari router in modo sincrono.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Gli aggiornamenti periodici RIP avvengono in modo asincrono e sfasato (spesso con l'aggiunta di jitter casuale per prevenire la sincronizzazione di fase e la saturazione simultanea del canale broadcast)."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Gli aggiornamenti periodici RIP avvengono in modo asincrono e sfasato (spesso con l'aggiunta di jitter casuale per prevenire la sincronizzazione di fase e la saturazione simultanea del canale broadcast).",
      "category": "teoria"
    },
    {
      "id": 29,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] RIP può presentare problemi di routing-loop transitori prati…",
      "topic": "dv_rip",
      "question": "RIP può presentare problemi di routing-loop transitori praticamente non risolvibili.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "I loop transitori in RIP vengono risolti mediante la definizione dell'infinito a $16$ hop, l'algoritmo Split Horizon, il Poison Reverse e i timer di hold-down."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I loop transitori in RIP vengono risolti mediante la definizione dell'infinito a $16$ hop, l'algoritmo Split Horizon, il Poison Reverse e i timer di hold-down.",
      "category": "teoria"
    },
    {
      "id": 30,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] La tecnica di ottimizzazione Split-Horizon aiuta a ridurre i…",
      "topic": "dv_rip",
      "question": "La tecnica di ottimizzazione Split-Horizon aiuta a ridurre il problema del Counting To Infinity in RIP.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Lo Split Horizon vieta di rimandare una rotta indietro allo stesso router da cui è stata appresa, bloccando alla radice i loop a due nodi."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Lo Split Horizon vieta di rimandare una rotta indietro allo stesso router da cui è stata appresa, bloccando alla radice i loop a due nodi.",
      "category": "teoria"
    },
    {
      "id": 31,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Un router OSPF invia periodicamente messaggi di HELLO.…",
      "topic": "linkstate_ospf",
      "question": "Un router OSPF invia periodicamente messaggi di HELLO.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "I messaggi di HELLO (inviati ogni $10s$ di default) servono per la scoperta dei vicini, l'elezione di DR/BDR e la verifica di vitalità del collegamento (Dead Interval)."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. I messaggi di HELLO (inviati ogni $10s$ di default) servono per la scoperta dei vicini, l'elezione di DR/BDR e la verifica di vitalità del collegamento (Dead Interval).",
      "category": "teoria"
    },
    {
      "id": 32,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] I messaggi Link-State-Advertisement (LSA) usano il protocoll…",
      "topic": "linkstate_ospf",
      "question": "I messaggi Link-State-Advertisement (LSA) usano il protocollo OSPF come trasporto.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Gli LSA non sono pacchetti autonomi: sono incapsulati dentro i messaggi OSPF di tipo Link State Update (LSU), i quali viaggiano direttamente su IP (protocollo numero $89$)."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Gli LSA non sono pacchetti autonomi: sono incapsulati dentro i messaggi OSPF di tipo Link State Update (LSU), i quali viaggiano direttamente su IP (protocollo numero $89$).",
      "category": "teoria"
    },
    {
      "id": 33,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] È buona norma in OSPF inviare gli LSA con indirizzi di desti…",
      "topic": "linkstate_ospf",
      "question": "È buona norma in OSPF inviare gli LSA con indirizzi di destinazione unicast.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Gli aggiornamenti OSPF su reti broadcast vengono inviati in multicast verso gli indirizzi dedicati $224.0.0.5$ (AllSPFRouters) e $224.0.0.6$ (AllDRouters) per ottimizzare la trasmissione."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Gli aggiornamenti OSPF su reti broadcast vengono inviati in multicast verso gli indirizzi dedicati $224.0.0.5$ (AllSPFRouters) e $224.0.0.6$ (AllDRouters) per ottimizzare la trasmissione.",
      "category": "teoria"
    },
    {
      "id": 34,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] I messaggi LSA di tipo AS-External vengono propagati da OSPF…",
      "topic": "linkstate_ospf",
      "question": "I messaggi LSA di tipo AS-External vengono propagati da OSPF in flooding all'interno di tutte le aree non-stub.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Gli LSA Type 5 generati dagli ASBR vengono inondati in tutto l'AS tranne che nelle aree Stub e NSSA."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Gli LSA Type 5 generati dagli ASBR vengono inondati in tutto l'AS tranne che nelle aree Stub e NSSA.",
      "category": "teoria"
    },
    {
      "id": 35,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Border Gateway Protocol (BGP) permette il policy routing tra…",
      "topic": "bgp_gerarchico",
      "question": "Border Gateway Protocol (BGP) permette il policy routing tra tutti gli AS che compongono Internet.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "BGP consente a ciascun AS di filtrare e instradare il traffico secondo accordi commerciali (Gao-Rexford) tramite attributi come LOCAL_PREF e AS_PATH."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. BGP consente a ciascun AS di filtrare e instradare il traffico secondo accordi commerciali (Gao-Rexford) tramite attributi come LOCAL_PREF e AS_PATH.",
      "category": "teoria"
    },
    {
      "id": 36,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Con BGP la scelta del next-hop viene presa in base a un insi…",
      "topic": "bgp_gerarchico",
      "question": "Con BGP la scelta del next-hop viene presa in base a un insieme di politiche (costo, ragioni tecniche, etc.).",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Il decision process BGP privilegia gli attributi di policy amministrativa prima dei criteri tecnici di metrica IGP."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Il decision process BGP privilegia gli attributi di policy amministrativa prima dei criteri tecnici di metrica IGP.",
      "category": "teoria"
    },
    {
      "id": 37,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] BGP risolve i problemi fondamentali degli algoritmi Link Sta…",
      "topic": "bgp_gerarchico",
      "question": "BGP risolve i problemi fondamentali degli algoritmi Link State con il concetto di Distance Vector.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "BGP non è un puro Distance Vector, ma un Path Vector: trasmette la sequenza completa degli AS attraversati (AS_PATH) per eliminare i loop e superare i limiti di scalabilità dei Link State su scala globale."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP non è un puro Distance Vector, ma un Path Vector: trasmette la sequenza completa degli AS attraversati (AS_PATH) per eliminare i loop e superare i limiti di scalabilità dei Link State su scala globale.",
      "category": "teoria"
    },
    {
      "id": 38,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] È obbligatorio implementare BGP su ogni AS.…",
      "topic": "bgp_gerarchico",
      "question": "È obbligatorio implementare BGP su ogni AS.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Gli Autonomous System di tipo Stub connessi a un unico provider possono utilizzare una semplice rotta statica di default verso l'ISP senza attivare sessioni BGP."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Gli Autonomous System di tipo Stub connessi a un unico provider possono utilizzare una semplice rotta statica di default verso l'ISP senza attivare sessioni BGP.",
      "category": "teoria"
    },
    {
      "id": 39,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Multi Protocol Label Switching (MPLS) permette performance i…",
      "topic": "mpls",
      "question": "Multi Protocol Label Switching (MPLS) permette performance identiche ai meccanismi tradizionali IPv4.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "MPLS è stato concepito per offrire prestazioni superiori e deterministiche rispetto al lookup software IP classico, commutando pacchetti su etichette fisse a $20$ bit (label swapping) e abilitando Traffic Engineering e VPN di Livello 2/3."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. MPLS è stato concepito per offrire prestazioni superiori e deterministiche rispetto al lookup software IP classico, commutando pacchetti su etichette fisse a $20$ bit (label swapping) e abilitando Traffic Engineering e VPN di Livello 2/3.",
      "category": "teoria"
    },
    {
      "id": 40,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] MPLS può usare Ethernet come protocollo di livello data-link…",
      "topic": "mpls",
      "question": "MPLS può usare Ethernet come protocollo di livello data-link.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "Lo shim header MPLS viene incapsulato tra l'header Ethernet (EtherType $8847$) e l'header di Livello Rete."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Lo shim header MPLS viene incapsulato tra l'header Ethernet (EtherType $8847$) e l'header di Livello Rete.",
      "category": "teoria"
    },
    {
      "id": 41,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Un AS può usare MPLS su parti della propria rete.…",
      "topic": "mpls",
      "question": "Un AS può usare MPLS su parti della propria rete.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "È prassi standard abilitare MPLS unicamente nella rete di core o di dorsale, mantenendo l'inoltro IPv4 nativo sui router di accesso."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. È prassi standard abilitare MPLS unicamente nella rete di core o di dorsale, mantenendo l'inoltro IPv4 nativo sui router di accesso.",
      "category": "teoria"
    },
    {
      "id": 42,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Tutti i Label Switching Router (LSR) in un Label Switching P…",
      "topic": "mpls",
      "question": "Tutti i Label Switching Router (LSR) in un Label Switching Path controllano l'header IPv4.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Batteria Ufficiale V/F",
      "explanation": [
        "I router di transito interni (Core LSR) esaminano e scambiano unicamente l'etichetta MPLS esterna a 20 bit senza mai ispezionare l'header IPv4."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I router di transito interni (Core LSR) esaminano e scambiano unicamente l'etichetta MPLS esterna a 20 bit senza mai ispezionare l'header IPv4.",
      "category": "teoria"
    },
    {
      "id": 43,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] In RIP è bene configurare i router affinché accettino Distan…",
      "topic": "dv_rip",
      "question": "In RIP è bene configurare i router affinché accettino Distance Vector (DV) anche dai nodi utente.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "f",
      "refs": "Complementi TLC · Tema d'Esame 31/2/3999",
      "explanation": [
        "Accettare DV da host o router non fidati espone la rete ad attacchi di route hijacking / iniezione di rotte false (come dimostrato nel laboratorio GNS3 con il router malevolo R4). Sulle interfacce verso le LAN utente si configura passive-interface o autenticazione MD5."
      ],
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Accettare DV da host o router non fidati espone la rete ad attacchi di route hijacking / iniezione di rotte false (come dimostrato nel laboratorio GNS3 con il router malevolo R4). Sulle interfacce verso le LAN utente si configura passive-interface o autenticazione MD5.",
      "category": "teoria"
    },
    {
      "id": 44,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] In OSPF sono possibili fenomeni di routing loop transitori.…",
      "topic": "linkstate_ospf",
      "question": "In OSPF sono possibili fenomeni di routing loop transitori.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Tema d'Esame 31/2/3999",
      "explanation": [
        "Sebbene a regime (quando tutti i LSDB sono sincronizzati) l'albero SPF di Dijkstra sia matematicamente aciclico, durante il transitorio di propagazione di un LSA a seguito di un guasto due router adiacenti possono temporaneamente avere visioni disallineate della topologia e creare micro-loop transitori."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Sebbene a regime (quando tutti i LSDB sono sincronizzati) l'albero SPF di Dijkstra sia matematicamente aciclico, durante il transitorio di propagazione di un LSA a seguito di un guasto due router adiacenti possono temporaneamente avere visioni disallineate della topologia e creare micro-loop transitori.",
      "category": "teoria"
    },
    {
      "id": 45,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] In OSPF sono possibili casi di routing sub-ottimo.…",
      "topic": "linkstate_ospf",
      "question": "In OSPF sono possibili casi di routing sub-ottimo.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Tema d'Esame 31/2/3999",
      "explanation": [
        "In OSPF Multi-Area il traffico tra due router di Backbone (o destinato al Backbone) non può attraversare un'area non-backbone, anche qualora il cammino attraverso l'area periferica avesse metrica nettamente inferiore (dimostrato sperimentalmente nel laboratorio GNS3 OSPF del Capitolo chap:laboratorio_gns3_ospf). Inoltre l'aggregazione CIDR sugli ABR nasconde i costi interni."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. In OSPF Multi-Area il traffico tra due router di Backbone (o destinato al Backbone) non può attraversare un'area non-backbone, anche qualora il cammino attraverso l'area periferica avesse metrica nettamente inferiore (dimostrato sperimentalmente nel laboratorio GNS3 OSPF del Capitolo chap:laboratorio_gns3_ospf). Inoltre l'aggregazione CIDR sugli ABR nasconde i costi interni.",
      "category": "teoria"
    },
    {
      "id": 46,
      "type": "true_false",
      "custom": false,
      "difficulty": "medio",
      "title": "[V/F Esame] Il protocollo BGP può determinare casi di routing sub-ottimo…",
      "topic": "bgp_gerarchico",
      "question": "Il protocollo BGP può determinare casi di routing sub-ottimo ed è basato su Path-Vector.",
      "options": [
        {
          "origKey": "v",
          "text": "Vero"
        },
        {
          "origKey": "f",
          "text": "Falso"
        }
      ],
      "correctKey": "v",
      "refs": "Complementi TLC · Tema d'Esame 31/2/3999",
      "explanation": [
        "BGP utilizza il paradigma Path-Vector (AS_PATH) e instrada in base a politiche commerciali (accordi customer/peer/provider, LOCAL_PREF) che prevalgono sistematicamente sulla lunghezza minima del percorso (routing sub-ottimo dal punto di vista puramente metrico)."
      ],
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. BGP utilizza il paradigma Path-Vector (AS_PATH) e instrada in base a politiche commerciali (accordi customer/peer/provider, LOCAL_PREF) che prevalgono sistematicamente sulla lunghezza minima del percorso (routing sub-ottimo dal punto di vista puramente metrico).",
      "category": "teoria"
    },
    {
      "id": 47,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Tema Esame 30/2/3999] OSPF Multi-Area: Ruoli Router, LSA e Tabelle di Routing",
      "topic": "linkstate_ospf",
      "question": "Data una topologia OSPF suddivisa in Area 0 (Backbone) e aree periferiche con collegamenti verso AS esterni:<br>1) Identificare i ruoli di ciascun router (Internal, Backbone, ABR, ASBR).<br>2) Scrivere gli LSA generati (Tipo 1 Router-LSA, Tipo 2 Network-LSA, Tipo 3 Summary-LSA, Tipo 5 AS-External-LSA) dai router di bordo.<br>3) Costruire la tabella di routing di un router interno verificando la regola ferrea intra-area vs backbone.",
      "options": [],
      "correctKey": "",
      "refs": "Complementi TLC · Tema d'Esame 39990230",
      "explanation": [
        "<strong>Passo 1 (Ruoli):</strong> Ogni router con almeno un'interfaccia in Area 0 è Backbone Router; se ha interfacce in Area 0 e in un'altra area è ABR; se inietta rotte da un altro AS (es. via BGP/statica) è ASBR.",
        "<strong>Passo 2 (LSA):</strong> Tipo 1 descrive i link del router nella propria area; Tipo 2 è generato dal DR sulle reti broadcast multi-access; Tipo 3 è generato dagli ABR verso le altre aree (sommario dei prefissi + costo minimo); Tipo 5 è inondato dall'ASBR in tutto l'AS.",
        "<strong>Passo 3 (Regola d'oro):</strong> Il traffico tra due aree diverse DEVE attraversare il Backbone (Area 0); le rotte intra-area (O) prevalgono sempre sulle inter-area (O IA) e sulle esterne (O E1/E2)."
      ],
      "wrongReasons": "Confronta i passaggi svolti con la soluzione ufficiale sopra e segna la domanda per il ripasso se manca qualche passaggio chiave.",
      "category": "esercizi"
    },
    {
      "id": 48,
      "type": "open",
      "custom": false,
      "difficulty": "medio",
      "title": "[Foglio 4a] Distance-Vector DBF: Guasto di un Link, Split-Horizon e Poison-Reverse",
      "topic": "dv_rip",
      "question": "Su una rete con protocollo Distance-Vector (Bellman-Ford distribuito), un collegamento di costo finito va improvvisamente in guasto (costo $\\infty$):<br>1) Mostrare l'evoluzione delle tabelle con DBF puro (fenomeno del Count-to-Infinity).<br>2) Confrontare il comportamento attivando Split-Horizon e Split-Horizon con Poison-Reverse.<br>3) Spiegare perché Split-Horizon non elimina i loop di lunghezza $\\ge 3$.",
      "options": [],
      "correctKey": "",
      "refs": "Complementi TLC · Foglio 4a (DV/DBF-RIP)",
      "explanation": [
        "<strong>DBF puro:</strong> I due nodi adiacenti al link guasto si scambiano reciprocamente stime crescenti (+1 a ogni iterazione) generando Count-to-Infinity fino al limite RIP (16 = infinito).",
        "<strong>Split-Horizon / Poison-Reverse:</strong> Un router non annuncia una rotta sull'interfaccia da cui l'ha appresa (oppure la annuncia con metrica $\\infty$ in Poison-Reverse), eliminando istantaneamente i loop a 2 nodi.",
        "<strong>Limite strutturale:</strong> Con cicli di 3 o più router (es. triangolo A–B–C), B può apprendere un percorso verso la destinazione attraverso C che a sua volta passava da A, causando comunque convergenza lenta."
      ],
      "wrongReasons": "Confronta i passaggi svolti con la soluzione ufficiale sopra e segna la domanda per il ripasso se manca qualche passaggio chiave.",
      "category": "esercizi"
    },
    {
      "id": 49,
      "type": "open",
      "custom": false,
      "difficulty": "difficile",
      "title": "[Tema Esame 31/2/3999] AS-111 Multi-Homed: Supernetting CIDR, OSPF e Politiche BGP",
      "topic": "bgp_gerarchico",
      "question": "Un Autonomous System (AS-111) è connesso a due provider esterni (AS-222 e AS-333) tramite due border router distinti:<br>1) Aggregare i prefissi interni contigui tramite supernetting CIDR.<br>2) Indicare quali attributi BGP usare per preferire l'uscita verso AS-222 rispetto ad AS-333 (traffico in uscita) e per influenzare l'ingresso su due link paralleli verso lo stesso provider (traffico in ingresso).<br>3) Applicare la catena di tie-breaking del Best Path BGP.",
      "options": [],
      "correctKey": "",
      "refs": "Complementi TLC · Tema d'Esame 39990231",
      "explanation": [
        "<strong>Traffico in uscita:</strong> Si configura <code>LOCAL_PREF</code> più alto sul border router verso AS-222 (propagato via iBGP a tutto AS-111).",
        "<strong>Traffico in ingresso (stesso AS vicino):</strong> Si annuncia <code>MED</code> più basso sul collegamento preferito (o <code>AS_PATH prepending</code> sul link secondario se verso AS diversi).",
        "<strong>Tie-breaking BGP:</strong> 1) Max LOCAL_PREF → 2) Min lunghezza AS_PATH → 3) Origin (IGP &lt; EGP &lt; Incomplete) → 4) Min MED (stesso AS vicino) → 5) eBGP su iBGP → 6) Min costo IGP verso NEXT_HOP (hot-potato) → 7) Min Router ID."
      ],
      "wrongReasons": "Confronta i passaggi svolti con la soluzione ufficiale sopra e segna la domanda per il ripasso se manca qualche passaggio chiave.",
      "category": "esercizi"
    },
    {
      "id": 50,
      "type": "open",
      "category": "esercizi",
      "title": "[Foglio 4a · DBF] Convergenza Sincrona, Count-to-Infinity e Split-Horizon",
      "topic": "dv_rip",
      "question": "<p>Data una rete lineare <code>A —1— B —1— C</code> che esegue l'algoritmo Distributed Bellman-Ford (DBF / RIP, metrica infinito = 16). All'istante <code>t = 0</code> la rete è convergente verso la destinazione <code>C</code>, poi il link <code>B—C</code> si guasta (costo → ∞).</p><p>1) Mostra passo-passo l'evoluzione delle tabelle di <code>A</code> e <code>B</code> <strong>senza</strong> Split-Horizon (Count-to-Infinity).<br>2) Mostra come cambia la convergenza abilitando <strong>Split-Horizon con Poison Reverse</strong>.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4a · Esercitazione DBF/RIP",
      "explanation": [
        "<strong>1) Senza Split-Horizon:</strong> a t=0, d_B(C)=1 (via C) e d_A(C)=2 (via B). Al guasto di B—C, B riceve da A l'annuncio d_A(C)=2 e aggiorna d_B(C)=1+2=3 (via A), creando un <strong>routing loop</strong> A↔B. Ad ogni round la distanza cresce di +2 fino a raggiungere 16 (infinito RIP) in 7–8 iterazioni.",
        "<strong>2) Con Split-Horizon + Poison Reverse:</strong> A annuncia verso B d_A(C) = ∞ (16) perché il suo next-hop per C è proprio B. Quando B—C cade, B non accetta la rotta da A, imposta subito d_B(C) = ∞ e lo propaga ad A al passo successivo → convergenza pulita in 2 passi."
      ],
      "wrongReasons": "Attenzione: Split-Horizon con Poison Reverse elimina i loop a 2 nodi, ma NON garantisce la convergenza istantanea su cicli di 3 o più router (es. triangolo A—B—C con guasto verso D)!",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 51,
      "type": "open",
      "category": "esercizi",
      "title": "[Foglio 4b · Es. 1] Algoritmo di Dijkstra (SPF) e Tabella di Forwarding",
      "topic": "linkstate_ospf",
      "question": "<p>Dato un grafo pesato di 6 router (<code>A..F</code>) con costi di link simmetrici/asimmetrici, esegui l'<strong>algoritmo di Dijkstra</strong> a partire dal nodo sorgente <code>A</code> costruendo la tabella iterazione per iterazione (insieme confermato <code>N'</code>, vettore distanze <code>D(v)</code> e predecessore <code>p(v)</code>) e ricava la tabella di forwarding <code>(Destinazione, Next-Hop, Costo)</code> di <code>A</code>.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4b · Link State Es. 1",
      "explanation": [
        "<strong>Protocollo Dijkstra:</strong> 1) inizializza N'={A}, D(A)=0, D(v)=c(A,v) per i vicini diretti e ∞ per gli altri; 2) a ogni passo estrai il nodo w ∉ N' con D(w) minimo e aggiungilo a N'; 3) rilassa tutti i vicini v ∉ N' di w: se D(w)+c(w,v) &lt; D(v), aggiorna D(v) e p(v)=w.",
        "<strong>Tabella di forwarding:</strong> per ogni destinazione v, risali i predecessori p(v) → ... → A fino al primo hop uscente da A: quel router è il Next-Hop per v. In caso di parità di costo, OSPF supporta ECMP (Equal-Cost Multi-Path)."
      ],
      "wrongReasons": "Errore tipico: aggiornare i nodi già inseriti in N' oppure confondere il predecessore immediato p(v) con il Next-Hop visto dalla sorgente A!",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 52,
      "type": "open",
      "category": "esercizi",
      "title": "[Foglio 4b · Es. 2] OSPF Multi-Area: LSA Type 1, 2, 3, 4, 5 e Scope di Flooding",
      "topic": "linkstate_ospf",
      "question": "<p>In una rete OSPF Multi-Area con Area 0 (Backbone), Area 1 (normale) e Area 2 (Stub), connessa a un AS esterno via BGP tramite un router <code>ASBR</code> in Area 1:</p><p>1) Elenca quali tipi di LSA (Type 1, 2, 3, 4, 5) circolano in <strong>Area 1</strong>, in <strong>Area 0</strong> e in <strong>Area 2 (Stub)</strong>.<br>2) Spiega il ruolo esatto del <strong>Type 4 (ASBR-Summary)</strong> e perché è generato dall'ABR, non dall'ASBR.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4b · OSPF Multi-Area & LSA",
      "explanation": [
        "<strong>Scope degli LSA:</strong> Type 1 (Router) e Type 2 (Network, generato dal DR) restano confinati nella singola Area. Type 3 (Summary) sono generati dagli ABR per annunciare prefissi inter-area. Type 5 (AS-External) sono generati dall'ASBR e inondano tutto l'AS <strong>tranne le Stub Area</strong> (dove l'ABR inietta solo una default route Type 3 <code>0.0.0.0/0</code>).",
        "<strong>Ruolo Type 4:</strong> gli LSA Type 5 hanno flooding AS-wide ma indicano il Router-ID dell'ASBR senza dirne il percorso nelle altre aree; l'ABR dell'Area 1 genera quindi un <strong>LSA Type 4</strong> verso Area 0 per comunicare a tutti gli altri router come raggiungere l'ASBR."
      ],
      "wrongReasons": "Trappola d'esame: credere che l'ASBR generi l'LSA Type 4 (falso! Lo genera l'ABR di frontiera dell'area contenente l'ASBR) o che i Type 5 entrino nelle Stub Area.",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 53,
      "type": "open",
      "category": "esercizi",
      "title": "[Foglio 4b · Es. 3] OSPF: Calcolo Costo Interfacce, DR/BDR e Reti Broadcast vs P2P",
      "topic": "linkstate_ospf",
      "question": "<p>In una rete OSPF con <code>Reference Bandwidth = 100 Mbps</code>, sono presenti link Ethernet 10 Mbps, FastEthernet 100 Mbps e GigabitEthernet 1 Gbps, oltre a una LAN condivisa con 4 router (Router-ID: 1.1.1.1, 2.2.2.2, 3.3.3.3, 4.4.4.4, tutti con priorità di default 1).</p><p>1) Calcola il costo OSPF di ciascun link e spiega il problema con il <code>Reference Bandwidth</code> di default.<br>2) Chi viene eletto DR e BDR nella LAN condivisa e quante adiacenze <code>FULL</code> si formano?</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4b · OSPF Metriche e DR/BDR",
      "explanation": [
        "<strong>Costo OSPF:</strong> <code>cost = max(1, floor(RefBW / BW))</code>. Con RefBW=100 Mbps: 10 Mbps → costo 10; 100 Mbps → costo 1; 1 Gbps → costo 1! Problema: FastEthernet e Gigabit risultano indistinguibili → va alzato <code>auto-cost reference-bandwidth 10000</code>.",
        "<strong>DR/BDR e adiacenze:</strong> a parità di priorità (1), vince il Router-ID più alto → <strong>DR = 4.4.4.4</strong>, <strong>BDR = 3.3.3.3</strong>. I DROTHER (1.1.1.1 e 2.2.2.2) formano adiacenza <code>FULL</code> solo con DR e BDR (restano in <code>2-WAY</code> tra loro): totale = 5 adiacenze FULL su 6 coppie (su N router: 2N−3 invece di N(N−1)/2)."
      ],
      "wrongReasons": "Errore classico: pensare che lo stato 2-WAY tra due DROTHER sia un malfunzionamento (in realtà è lo stato normale e atteso su reti broadcast!).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 54,
      "type": "open",
      "category": "esercizi",
      "title": "[Foglio 4b · Es. 4] OSPF: Regola del Backbone (Area 0) e Virtual Link",
      "topic": "linkstate_ospf",
      "question": "<p>Una topologia OSPF collega <code>Area 2 — ABR2 — Area 1 — ABR1 — Area 0</code> (Area 2 non è direttamente connessa ad Area 0). Spiega cosa accade alla propagazione dei prefissi di Area 2 verso Area 0, perché OSPF impone la topologia hub-and-spoke su Area 0 (prevenzione loop inter-area) e come rimediare logicamente tramite <strong>Virtual Link</strong>.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4b · Es. 4 OSPF Backbone",
      "explanation": [
        "<strong>Loop Prevention inter-area:</strong> tra aree OSPF si comporta come un Distance-Vector (scambia LSA Type 3 senza topologia interna); per evitare loop, impone che tutto il traffico inter-area attraversi <strong>Area 0</strong> (un ABR accetta Type 3 solo da Area 0). Pertanto ABR2, non avendo interfacce in Area 0, non può iniettare rotte inter-area tra Area 1 e Area 2.",
        "<strong>Soluzione Virtual Link:</strong> si configura un tunnel logico di Area 0 attraverso Area 1 (area di transito, non può essere Stub!) tra i Router-ID di ABR1 e ABR2: ABR2 diventa così un ABR connesso logicamente ad Area 0."
      ],
      "wrongReasons": "Attenzione: un Virtual Link NON può attraversare una Stub Area!",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 55,
      "type": "open",
      "category": "esercizi",
      "title": "[BGP] Decision Process: Local-Preference, AS-Path, MED e Hot-Potato Routing",
      "topic": "bgp_gerarchico",
      "question": "<p>Un router di bordo in <code>AS 100</code> riceve due annunci per il prefisso <code>198.51.100.0/24</code> da due diversi eBGP peer (uno via AS 200 con <code>LOCAL_PREF = 150, AS_PATH = [200, 400, 500]</code>; l'altro via AS 300 con <code>LOCAL_PREF = 100, AS_PATH = [300, 500]</code>).</p><p>1) Quale percorso viene selezionato e perché?<br>2) A parità di <code>LOCAL_PREF</code> e lunghezza <code>AS_PATH</code>, in che ordine intervengono <strong>MED</strong> e <strong>costo IGP (Hot-Potato)</strong>?</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4c & Tema Esame 39990231 · BGP",
      "explanation": [
        "<strong>1) Selezione:</strong> vince il percorso via <strong>AS 200</strong> nonostante l'AS_PATH più lungo (3 vs 2), perché <code>LOCAL_PREF</code> (150 &gt; 100) ha priorità assoluta rispetto alla lunghezza di AS_PATH nella BGP Best-Path Selection.",
        "<strong>2) Ordine BGP Best-Path:</strong> (1) LOCAL_PREF più alto → (2) AS_PATH più corto → (3) ORIGIN minore (IGP &lt; EGP &lt; INCOMPLETE) → (4) <strong>MED più basso</strong> (solo tra annunci provenienti dallo stesso AS vicino!) → (5) eBGP preferito a iBGP → (6) <strong>costo IGP minimo verso il NEXT_HOP (Hot-Potato Routing)</strong> → (7) Router-ID BGP più basso."
      ],
      "wrongReasons": "Errore frequentissimo: confrontare il MED tra due AS vicini diversi (di default il MED è confrontabile solo tra link multipli verso lo STESSO AS vicino!).",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 56,
      "type": "open",
      "category": "esercizi",
      "title": "[BGP] Relazioni Customer-Provider-Peer e Regola Gao-Rexford (Valley-Free)",
      "topic": "bgp_gerarchico",
      "question": "<p>Considera un AS <code>X</code> che ha un <strong>Provider P</strong>, un <strong>Peer Q</strong> e un <strong>Customer C</strong>. Compila la matrice di esportazione BGP (chi riceve le rotte apprese da P, Q e C) secondo il modello economico <strong>Gao-Rexford (Valley-Free)</strong> e spiega perché <code>X</code> non deve mai fornire transito gratuito tra P e Q.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Lezioni BGP · Politiche Commerciali",
      "explanation": [
        "<strong>Regola di esportazione Gao-Rexford:</strong><br>• Rotte apprese dal <strong>Customer C</strong> → esportate a <strong>tutti</strong> (P, Q, altri Customer), perché C paga X per essere raggiungibile.<br>• Rotte apprese dal <strong>Provider P</strong> o dal <strong>Peer Q</strong> → esportate <strong>SOLO ai Customer</strong> (mai ad altri Provider o Peer!).",
        "<strong>Significato Valley-Free:</strong> un percorso valido può salire (customer→provider), fare al più un passo orizzontale (peer→peer) e poi solo scendere (provider→customer). Annunciare rotte di P a Q farebbe pagare a X traffico di transito tra due soggetti che non pagano X."
      ],
      "wrongReasons": "Confondere le regole di import (LOCAL_PREF: Customer > Peer > Provider) con quelle di export (chi può ricevere gli annunci).",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 57,
      "type": "open",
      "category": "esercizi",
      "title": "[BGP] iBGP Split-Horizon, Full-Mesh, Route Reflector e Next-Hop-Self",
      "topic": "bgp_gerarchico",
      "question": "<p>Perché in un Autonomous System che usa <strong>iBGP</strong> i router non ri-annunciano ai peer iBGP le rotte apprese da altri peer iBGP? Quali sono i due meccanismi per scalare oltre il full-mesh <code>N(N−1)/2</code> e a cosa serve l'attributo <code>next-hop-self</code> sul router di bordo?</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4c · iBGP Architettura",
      "explanation": [
        "<strong>iBGP Split-Horizon:</strong> poiché iBGP non modifica l'<code>AS_PATH</code> (siamo dentro lo stesso AS), il meccanismo anti-loop basato su AS_PATH non funziona internamente; quindi un router iBGP non propaga mai rotte apprese da iBGP ad altri peer iBGP → richiede un <strong>full-mesh</strong> logico.",
        "<strong>Scalabilità e Next-Hop-Self:</strong> per evitare N(N−1)/2 sessioni si usano <strong>Route Reflector (RR)</strong> o <strong>BGP Confederations</strong>. Inoltre, quando un border router propaga una rotta eBGP dentro iBGP, di default mantiene come <code>NEXT_HOP</code> l'IP esterno del peer eBGP (spesso sconosciuto all'IGP interno): impostando <code>next-hop-self</code> lo sostituisce col proprio IP interno raggiungibile via OSPF."
      ],
      "wrongReasons": "Senza next-hop-self (o senza annunciare la subnet di interconnessione esterna in OSPF), i router interni marcano la rotta BGP come 'inaccessible' e non la installano in FIB!",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 58,
      "type": "open",
      "category": "esercizi",
      "title": "[MPLS] Costruzione LFIB (Push, Swap, Pop), Penultimate Hop Popping (PHP) e Label Stack",
      "topic": "mpls",
      "question": "<p>Un pacchetto IP attraversa un dominio MPLS lungo il Label Switched Path <code>LER_in (R1) → LSR (R2) → LSR (R3) → LER_out (R4)</code>.</p><p>1) Descrivi l'operazione sulla label (<code>PUSH</code>, <code>SWAP</code>, <code>POP</code>) eseguita da ciascuno dei 4 router.<br>2) Spiega il vantaggio del <strong>Penultimate Hop Popping (PHP)</strong> su <code>R3</code> (label speciale <code>Implicit Null = 3</code>) e dove si colloca l'header MPLS da 32 bit nello stack protocollare.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Foglio 4c · MPLS Architettura",
      "explanation": [
        "<strong>Operazioni LSP:</strong> R1 (Ingress LER) classifica il pacchetto nella FEC ed esegue <strong>PUSH</strong> della label (32 bit: 20 bit Label, 3 bit TC/EXP, 1 bit S Bottom-of-Stack, 8 bit TTL) tra header L2 e L3 ('Layer 2.5'). R2 esegue <strong>SWAP</strong> guardando solo la LFIB. Con PHP, R3 (penultimo hop) riceve da R4 la label <code>3 (Implicit Null)</code> ed esegue <strong>POP</strong>, consegnando a R4 il pacchetto IP puro.",
        "<strong>Vantaggio PHP:</strong> evita al router di uscita R4 un doppio lookup (prima nella LFIB per fare POP e poi nella FIB IP per l'inoltro finale), dimezzando il carico sul data plane di R4."
      ],
      "wrongReasons": "Attenzione: MPLS usa label con significato SOLO LOCALE al singolo link (non globale!), distribuite tipicamente da LDP o RSVP-TE.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 59,
      "type": "open",
      "category": "esercizi",
      "title": "[Tema Esame] Confronto Completo RIP vs OSPF vs BGP (Trasporto, Metrica, Convergenza)",
      "topic": "bgp_gerarchico",
      "question": "<p>Compila una tabella comparativa rigorosa tra <strong>RIPv2</strong>, <strong>OSPFv2</strong> e <strong>BGP-4</strong> specificando per ciascuno: (a) classe di algoritmo, (b) protocollo di trasporto e porta/IP-proto, (c) indirizzo multicast/unicast, (d) metrica, (e) meccanismo anti-loop e (f) ambito (IGP vs EGP).</p>",
      "options": [],
      "correctKey": "",
      "refs": "Sintesi Esame Complementi TLC",
      "explanation": [
        "<strong>RIPv2 (IGP):</strong> Distance Vector (DBF), <strong>UDP porta 520</strong>, multicast <code>224.0.0.9</code>, metrica = hop count (max 15, 16=∞), anti-loop = Split-Horizon / Poison-Reverse / Hold-down.",
        "<strong>OSPFv2 (IGP):</strong> Link State (Dijkstra SPF), incapsulato direttamente in <strong>IP protocollo 89</strong> (né TCP né UDP!), multicast <code>224.0.0.5</code> (AllSPFRouters) e <code>224.0.0.6</code> (AllDRouters), metrica = costo banda, anti-loop = LSDB sincronizzato + gerarchia Area 0.",
        "<strong>BGP-4 (EGP):</strong> Path Vector (policy-based), <strong>TCP porta 179</strong>, sempre <strong>unicast</strong> tra peer configurati, metrica = attributi di politica (LOCAL_PREF, AS_PATH, MED), anti-loop = rilevamento del proprio AS nell'AS_PATH (eBGP) e Split-Horizon (iBGP)."
      ],
      "wrongReasons": "Errore da 0 punti all'esame: scrivere che OSPF usa TCP/UDP (usa IP proto 89!) oppure che BGP usa UDP o multicast (usa TCP 179 unicast!).",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 60,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · FRR] Accesso alla shell interattiva di routing FRRouting",
      "topic": "gns3_lab",
      "question": "<p>In un container/router FRRouting (FRR) su GNS3, qual è il comando da lanciare dalla bash Linux per entrare nella CLI unificata di configurazione dei demoni di routing (RIP, OSPF, BGP)?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "vtysh"
        },
        {
          "origKey": "b",
          "text": "ifconfig --route"
        },
        {
          "origKey": "c",
          "text": "systemctl router"
        },
        {
          "origKey": "d",
          "text": "zebra-cli"
        }
      ],
      "correctKey": "a",
      "refs": "Handout GNS3 · Cap. 9 Prontuario FRR",
      "explanation": [
        "<strong>Comando esatto:</strong> <code>vtysh</code> apre la shell interattiva di FRRouting (stile Cisco IOS) collegata a tutti i demoni attivi (<code>zebra</code>, <code>ripd</code>, <code>ospfd</code>, <code>bgpd</code>).",
        "Per salvare la configurazione su disco prima di chiudere GNS3 si usa <code>write memory</code> (o <code>wr</code>) dentro <code>vtysh</code>."
      ],
      "wrongReasons": "<code>ifconfig</code> gestisce solo interfacce di rete legacy, non i demoni di routing FRR; <code>zebra-cli</code> e <code>systemctl router</code> non esistono.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 61,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · Linux] Verifica della tabella di routing del kernel (FIB)",
      "topic": "gns3_lab",
      "question": "<p>Quale comando Linux (iproute2) mostra la tabella di forwarding IPv4 effettivamente installata nel kernel del router o dell'host su GNS3?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "ip link set up"
        },
        {
          "origKey": "b",
          "text": "ip route show (o ip r)"
        },
        {
          "origKey": "c",
          "text": "arp -s"
        },
        {
          "origKey": "d",
          "text": "ping -c 4"
        }
      ],
      "correctKey": "b",
      "refs": "Handout GNS3 · Comandi Base Linux",
      "explanation": [
        "<strong>Comando esatto:</strong> <code>ip route show</code> (abbreviabile in <code>ip r</code>) visualizza tutte le rotte installate nella FIB del kernel (connesse, statiche, RIP, OSPF, BGP). In <code>vtysh</code> l'equivalente è <code>show ip route</code>."
      ],
      "wrongReasons": "<code>ip link set up</code> attiva un'interfaccia L2, <code>arp -s</code> aggiunge una voce ARP statica, <code>ping</code> testa solo la raggiungibilità ICMP.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 62,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · FRR] Salvataggio persistente della configurazione in vtysh",
      "topic": "gns3_lab",
      "question": "<p>Dopo aver configurato OSPF o BGP in <code>vtysh</code> su GNS3, quale comando rende persistente la configurazione nel file <code>/etc/frr/frr.conf</code> così da non perderla al riavvio del nodo?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "commit-kernel"
        },
        {
          "origKey": "b",
          "text": "exit --save"
        },
        {
          "origKey": "c",
          "text": "write memory (oppure copy running-config startup-config)"
        },
        {
          "origKey": "d",
          "text": "ip route flush"
        }
      ],
      "correctKey": "c",
      "refs": "Handout GNS3 · Gestione Configurazioni FRR",
      "explanation": [
        "<strong>Comando esatto:</strong> <code>write memory</code> (abbreviato <code>wr</code>) salva la running-config su <code>/etc/frr/frr.conf</code>. È fondamentale eseguirlo prima di esportare/consegnare il progetto GNS3!"
      ],
      "wrongReasons": "<code>ip route flush</code> cancella la tabella di routing! <code>exit --save</code> e <code>commit-kernel</code> non sono comandi validi in FRR.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 63,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · OSPF] Comando per verificare lo stato delle adiacenze (FULL / 2-WAY)",
      "topic": "gns3_lab",
      "question": "<p>In <code>vtysh</code>, quale comando permette di verificare se le adiacenze OSPF hanno raggiunto lo stato <code>FULL</code> e chi è stato eletto <code>DR</code>/<code>BDR</code>?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "show interface counters"
        },
        {
          "origKey": "b",
          "text": "show ip bgp summary"
        },
        {
          "origKey": "c",
          "text": "show ip rip status"
        },
        {
          "origKey": "d",
          "text": "show ip ospf neighbor"
        }
      ],
      "correctKey": "d",
      "refs": "GNS3 Lab OSPF · 08b Troubleshooting",
      "explanation": [
        "<strong>Comando esatto:</strong> <code>show ip ospf neighbor</code> mostra Neighbor ID, Priorità, Stato (es. <code>Full/DR</code>, <code>Full/BDR</code>, <code>2-Way/DROther</code>), Dead Time, Address e Interface."
      ],
      "wrongReasons": "<code>show ip bgp summary</code> riguarda BGP, <code>show ip rip status</code> riguarda RIP.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 64,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · OSPF Troubleshooting] Adiacenza bloccata in stato INIT",
      "topic": "gns3_lab",
      "question": "<p>Durante il debug su GNS3 con <code>show ip ospf neighbor</code>, un vicino OSPF rimane bloccato nello stato <code>INIT</code> (o non compare affatto). Qual è la causa più tipica?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Mismatch di Hello/Dead timer, Area ID diverso, maschera di subnet diversa o filtro che blocca il ritorno degli Hello (comunicazione unidirezionale)"
        },
        {
          "origKey": "b",
          "text": "Il router è un DROther su una rete broadcast"
        },
        {
          "origKey": "c",
          "text": "Manca il comando next-hop-self in BGP"
        },
        {
          "origKey": "d",
          "text": "Il TTL del pacchetto IP è maggiore di 1"
        }
      ],
      "correctKey": "a",
      "refs": "GNS3 Lab OSPF · 08b Wireshark Troubleshooting",
      "explanation": [
        "<strong>Diagnosi OSPF:</strong> lo stato <code>INIT</code> significa che il router ha ricevuto un Hello dal vicino ma non vede ancora il proprio Router-ID nella lista dei vicini dell'Hello ricevuto (comunicazione unidirezionale o parametri Hello/Dead/Area/Subnet/Auth non coincidenti)."
      ],
      "wrongReasons": "Un DROther con un altro DROther si ferma in <code>2-WAY</code> (non in INIT!), che è perfettamente normale.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 65,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · OSPF Troubleshooting] Adiacenza bloccata in stato EXSTART / EXCHANGE",
      "topic": "gns3_lab",
      "question": "<p>In una simulazione GNS3 con Wireshark, due router OSPF scambiano correttamente gli Hello (superano <code>2-WAY</code>), ma restano bloccati in <code>EXSTART</code> continuando a ritrasmettere pacchetti <code>DBD (Database Description)</code>. Qual è la causa classica?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Area ID diverso tra i due router"
        },
        {
          "origKey": "b",
          "text": "MTU mismatch sulle due interfacce collegate (o Router-ID duplicato)"
        },
        {
          "origKey": "c",
          "text": "Password RIPv2 errata"
        },
        {
          "origKey": "d",
          "text": "Mancanza di una default route statica"
        }
      ],
      "correctKey": "b",
      "refs": "GNS3 Lab OSPF · 08b Wireshark Troubleshooting",
      "explanation": [
        "<strong>Diagnosi EXSTART:</strong> durante la fase di negoziazione Master/Slave dei pacchetti DBD, OSPF controlla la MTU dichiarata nel pacchetto DBD: se le MTU delle due interfacce differiscono (e non è impostato <code>ip ospf mtu-ignore</code>), l'adiacenza non avanza mai a <code>FULL</code>."
      ],
      "wrongReasons": "Un Area ID diverso impedisce già il passaggio in 2-WAY nella fase Hello, molto prima di EXSTART!",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 66,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · RIPv2] Effetto del comando passive-interface in router rip",
      "topic": "gns3_lab",
      "question": "<p>In FRR sotto <code>router rip</code>, a cosa serve configurare <code>passive-interface eth0</code> sull'interfaccia rivolta verso una LAN di soli host finali?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Impedisce alla subnet di eth0 di essere annunciata al resto della rete"
        },
        {
          "origKey": "b",
          "text": "Spegne elettricamente l'interfaccia eth0 (equivalente a shutdown)"
        },
        {
          "origKey": "c",
          "text": "Annuncia comunque la subnet di eth0 agli altri router RIP, ma sopprime l'invio di pacchetti RIP Update (multicast 224.0.0.9) verso gli host della LAN"
        },
        {
          "origKey": "d",
          "text": "Attiva la modalità RIPv1 broadcast"
        }
      ],
      "correctKey": "c",
      "refs": "GNS3 Lab RIPv2 · 07b Sicurezza e Best Practice",
      "explanation": [
        "<strong>Best practice di sicurezza:</strong> <code>passive-interface</code> evita di inviare aggiornamenti di routing inutili verso LAN prive di altri router (riducendo traffico e superficie d'attacco contro route injection), continuando però a pubblicizzare quella rete verso gli altri router."
      ],
      "wrongReasons": "Non spegne l'interfaccia e NON nasconde la subnet dagli annunci verso gli altri router.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 67,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · BGP] Comando di diagnostica per lo stato delle sessioni BGP",
      "topic": "gns3_lab",
      "question": "<p>In <code>vtysh</code>, quale comando mostra in modo sintetico tutti i vicini BGP configurati, il loro AS, i messaggi scambiati e lo stato della sessione (es. <code>Active</code>, <code>Idle</code> oppure il numero di prefissi ricevuti se <code>Established</code>)?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "show running-config rip"
        },
        {
          "origKey": "b",
          "text": "show ip ospf database"
        },
        {
          "origKey": "c",
          "text": "ip neigh show"
        },
        {
          "origKey": "d",
          "text": "show ip bgp summary (o show bgp summary)"
        }
      ],
      "correctKey": "d",
      "refs": "Handout GNS3 · Cap. 9 Comandi BGP",
      "explanation": [
        "<strong>Comando esatto:</strong> <code>show ip bgp summary</code> mostra la colonna <code>State/PfxRcd</code>: se compare un numero (es. <code>0</code>, <code>3</code>), la sessione TCP 179 è in stato <strong>Established</strong>; se compare <code>Active</code> o <code>Idle</code>, la sessione non si è ancora instaurata."
      ],
      "wrongReasons": "<code>ip neigh show</code> mostra solo la tabella ARP/NDP di livello 2.",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 68,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · BGP] Significato di 'no bgp ebgp-requires-policy' in FRRouting 8+",
      "topic": "gns3_lab",
      "question": "<p>Nelle versioni recenti di FRRouting (RFC 8212), perché una sessione eBGP in stato <code>Established</code> su GNS3 potrebbe ricevere <code>0</code> prefissi e non annunciarne alcuno se non si configurano route-map esplicite?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Per RFC 8212 FRR richiede una policy esplicita in ingresso/uscita su eBGP: occorre applicare route-map in/out oppure disabilitare il vincolo con 'no bgp ebgp-requires-policy'"
        },
        {
          "origKey": "b",
          "text": "Perché BGP non supporta prefissi IPv4"
        },
        {
          "origKey": "c",
          "text": "Perché occorre prima attivare RIPv2 sulla stessa interfaccia"
        },
        {
          "origKey": "d",
          "text": "Perché manca il comando passive-interface"
        }
      ],
      "correctKey": "a",
      "refs": "Handout GNS3 · Cap. 9 Trappola FRR RFC 8212",
      "explanation": [
        "<strong>Trappola classica GNS3/FRR:</strong> per sicurezza (RFC 8212), FRR blocca di default annunci e ricezione su sessioni eBGP prive di policy. All'esame o definisci <code>route-map ALLOW_ALL permit 10</code> (applicata <code>in</code> e <code>out</code> al neighbor) oppure usi <code>no bgp ebgp-requires-policy</code>."
      ],
      "wrongReasons": "La sessione TCP 179 sale comunque in Established, quindi senza conoscere RFC 8212 si rischia di perdere minuti preziosi cercando errori di IP!",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 69,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · Wireshark] Filtro di visualizzazione per isolare solo i pacchetti OSPF",
      "topic": "gns3_lab",
      "question": "<p>Avviando una cattura Wireshark su un link di GNS3, quale filtro di visualizzazione isola esclusivamente i pacchetti OSPF (Hello, DBD, LSR, LSU, LSAck)?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "udp.port == 89"
        },
        {
          "origKey": "b",
          "text": "ospf (oppure ip.proto == 89)"
        },
        {
          "origKey": "c",
          "text": "tcp.port == 89"
        },
        {
          "origKey": "d",
          "text": "icmp"
        }
      ],
      "correctKey": "b",
      "refs": "GNS3 Lab OSPF · 08b Wireshark",
      "explanation": [
        "<strong>Filtro Wireshark:</strong> OSPF viaggia direttamente sopra IP con protocol number <strong>89</strong> (senza header TCP né UDP). Quindi <code>ospf</code> o <code>ip.proto == 89</code> cattura tutti i 5 tipi di pacchetti OSPF."
      ],
      "wrongReasons": "<code>udp.port == 89</code> e <code>tcp.port == 89</code> non catturano nulla perché OSPF non usa né TCP né UDP!",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 70,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · Linux Routing] Abilitazione dell'IP Forwarding su un nodo Linux",
      "topic": "gns3_lab",
      "question": "<p>Se un nodo Linux in GNS3 ha tutte le rotte corrette in <code>ip route</code> ma non inoltra i pacchetti tra due sue interfacce (<code>eth0</code> ↔ <code>eth1</code>), quale parametro kernel va verificato/abilitato?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "ip link set lo down"
        },
        {
          "origKey": "b",
          "text": "sysctl -w net.ipv4.icmp_echo_ignore_all=1"
        },
        {
          "origKey": "c",
          "text": "sysctl -w net.ipv4.ip_forward=1"
        },
        {
          "origKey": "d",
          "text": "ping -I eth0"
        }
      ],
      "correctKey": "c",
      "refs": "Handout GNS3 · Checklist Kernel Linux",
      "explanation": [
        "<strong>IP Forwarding:</strong> un host Linux ha di default <code>net.ipv4.ip_forward=0</code> (scarta i pacchetti non destinati a sé). Perché funga da router occorre <code>net.ipv4.ip_forward=1</code>."
      ],
      "wrongReasons": "<code>icmp_echo_ignore_all=1</code> blocca le risposte ai ping, peggiorando il debug!",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 71,
      "type": "mcq",
      "category": "gns3",
      "title": "[GNS3 · BGP] Annuncio di un prefisso in BGP tramite comando 'network'",
      "topic": "gns3_lab",
      "question": "<p>In FRR sotto <code>router bgp 100</code>, affinché il comando <code>network 192.168.10.0/24</code> generi effettivamente un annuncio BGP verso i peer, quale condizione deve essere soddisfatta?</p>",
      "options": [
        {
          "origKey": "a",
          "text": "Il prefisso deve essere /32 su loopback"
        },
        {
          "origKey": "b",
          "text": "Basta che esista una rotta di default 0.0.0.0/0"
        },
        {
          "origKey": "c",
          "text": "Non serve che il prefisso sia presente nella RIB"
        },
        {
          "origKey": "d",
          "text": "Il prefisso esatto 192.168.10.0/24 (stessa maschera /24) deve essere già presente nella tabella di routing (RIB) del router (connesso, statico o via IGP)"
        }
      ],
      "correctKey": "d",
      "refs": "Handout GNS3 · Cap. 9 Configurazione BGP",
      "explanation": [
        "<strong>Regola BGP network:</strong> a differenza di OSPF/RIP (dove <code>network</code> seleziona interfacce), in BGP <code>network P/m</code> controlla che l'<strong>esatto prefisso P/m</strong> esista nella RIB; per annunciare un supernet aggregato si usa una rotta statica <code>ip route P/m Null0</code> (blackhole) oppure <code>aggregate-address</code>."
      ],
      "wrongReasons": "Una default route 0.0.0.0/0 NON soddisfa l'exact-match richiesto da <code>network 192.168.10.0/24</code>.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 72,
      "type": "open",
      "category": "gns3",
      "title": "[GNS3 Lab · Configurazione] Configurazione completa OSPF Multi-Area su un ABR in FRR",
      "topic": "gns3_lab",
      "question": "<p>Scrivi la sequenza completa di comandi <code>vtysh</code> per configurare un router ABR <code>R2</code> con Router-ID <code>2.2.2.2</code>, interfaccia <code>eth0</code> (<code>10.0.0.2/30</code>) in <strong>Area 0</strong> con costo OSPF forzato a <code>50</code>, e interfaccia <code>eth1</code> (<code>192.168.20.1/24</code>) in <strong>Area 1</strong> come <code>passive-interface</code>, abilitando poi il salvataggio della configurazione.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Handout GNS3 · Cap. 9 Template OSPF",
      "explanation": [
        "<strong>Configurazione FRR (vtysh):</strong><br><code>configure terminal</code><br><code>interface eth0</code> → <code>ip address 10.0.0.2/30</code> → <code>ip ospf cost 50</code> → <code>exit</code><br><code>interface eth1</code> → <code>ip address 192.168.20.1/24</code> → <code>exit</code><br><code>router ospf</code><br><code>  ospf router-id 2.2.2.2</code><br><code>  network 10.0.0.0/30 area 0</code><br><code>  network 192.168.20.0/24 area 1</code><br><code>  passive-interface eth1</code><br><code>end</code> → <code>write memory</code>",
        "<strong>Comandi di verifica:</strong> <code>show ip ospf neighbor</code>, <code>show ip ospf database</code>, <code>show ip route ospf</code>."
      ],
      "wrongReasons": "Dimenticare <code>write memory</code> o sbagliare la wildcard/prefisso in <code>network</code> impedisce all'interfaccia di partecipare ad OSPF.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 73,
      "type": "open",
      "category": "gns3",
      "title": "[GNS3 Lab · Configurazione] Configurazione eBGP + iBGP con Next-Hop-Self e Local-Preference",
      "topic": "gns3_lab",
      "question": "<p>Scrivi i comandi <code>vtysh</code> per un border router <code>R1</code> in <code>AS 111</code> (Router-ID <code>1.1.1.1</code>) che:</p><p>1) instaura una sessione <strong>eBGP</strong> con <code>203.0.113.2</code> (<code>AS 200</code>) impostando <code>LOCAL_PREF = 200</code> su tutte le rotte ricevute tramite una <code>route-map</code>;<br>2) instaura una sessione <strong>iBGP</strong> con il router interno <code>10.111.0.2</code> (<code>AS 111</code>) con <code>next-hop-self</code>;<br>3) annuncia il prefisso aggregato <code>172.16.0.0/22</code>.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Handout GNS3 · Cap. 9 Template BGP & Policy",
      "explanation": [
        "<strong>Configurazione FRR (vtysh):</strong><br><code>ip route 172.16.0.0/22 Null0</code><br><code>route-map PREF_AS200 permit 10</code> → <code>set local-preference 200</code> → <code>exit</code><br><code>route-map ALLOW_OUT permit 10</code> → <code>exit</code><br><code>router bgp 111</code><br><code>  bgp router-id 1.1.1.1</code><br><code>  neighbor 203.0.113.2 remote-as 200</code><br><code>  neighbor 10.111.0.2 remote-as 111</code><br><code>  address-family ipv4 unicast</code><br><code>    network 172.16.0.0/22</code><br><code>    neighbor 203.0.113.2 route-map PREF_AS200 in</code><br><code>    neighbor 203.0.113.2 route-map ALLOW_OUT out</code><br><code>    neighbor 10.111.0.2 next-hop-self</code><br><code>  exit-address-family</code> → <code>end</code> → <code>write memory</code>"
      ],
      "wrongReasons": "In FRR 8+, senza <code>route-map ... out</code> (o <code>no bgp ebgp-requires-policy</code>), il prefisso 172.16.0.0/22 non verrebbe esportato verso AS 200!",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 74,
      "type": "open",
      "category": "gns3",
      "title": "[GNS3 Lab · Configurazione] Configurazione RIPv2 con Autenticazione e Distribuzione Default Route",
      "topic": "gns3_lab",
      "question": "<p>Scrivi i comandi <code>vtysh</code> per configurare <strong>RIPv2</strong> su un router gateway <code>R1</code> con reti <code>10.0.1.0/24</code> e <code>10.0.2.0/24</code>, disabilitando RIPv1, impostando <code>eth0</code> come passiva e iniettando una default route verso il resto del dominio RIP.</p>",
      "options": [],
      "correctKey": "",
      "refs": "GNS3 Lab RIPv2 · 07b Configurazione",
      "explanation": [
        "<strong>Configurazione FRR (vtysh):</strong><br><code>router rip</code><br><code>  version 2</code><br><code>  network 10.0.1.0/24</code><br><code>  network 10.0.2.0/24</code><br><code>  passive-interface eth0</code><br><code>  default-information originate</code><br><code>end</code> → <code>write memory</code>",
        "<strong>Verifica:</strong> <code>show ip rip</code>, <code>show ip rip status</code> e <code>show ip route rip</code> sui router vicini per confermare la ricezione di <code>0.0.0.0/0</code> con metrica 1."
      ],
      "wrongReasons": "Senza <code>version 2</code> alcuni router accettano RIPv1 classful (senza subnet mask!), rompendo VLSM/CIDR.",
      "difficulty": "medio",
      "custom": false
    },
    {
      "id": 75,
      "type": "open",
      "category": "gns3",
      "title": "[GNS3 Lab · Troubleshooting] Checklist Sistematica quando un Ping End-to-End Fallisce",
      "topic": "gns3_lab",
      "question": "<p>In una topologia GNS3 multi-router, <code>PC1</code> non riesce a pingare <code>PC2</code>. Elenca la <strong>checklist ordinata bottom-up</strong> (dalla L2 fino a BGP/OSPF) di 5 comandi da eseguire per individuare rapidamente la causa del guasto.</p>",
      "options": [],
      "correctKey": "",
      "refs": "Handout GNS3 · Cap. 9 Metodologia Debug",
      "explanation": [
        "<strong>Checklist Bottom-Up GNS3:</strong><br>1) <strong>Interfacce &amp; IP:</strong> <code>ip -br addr</code> (verifica stato <code>UP</code>, IP e maschera corretti su PC1, router e PC2).<br>2) <strong>Forwarding kernel:</strong> <code>sysctl net.ipv4.ip_forward</code> (deve valere <code>1</code> su tutti i router).<br>3) <strong>Default gateway host:</strong> <code>ip route</code> su PC1 e PC2 (spesso manca la rotta di ritorno su PC2!).<br>4) <strong>Adiacenze &amp; RIB:</strong> <code>show ip ospf neighbor</code> / <code>show ip bgp summary</code> + <code>show ip route</code> su ogni router lungo il cammino.<br>5) <strong>Tracciamento hop-by-hop:</strong> <code>traceroute &lt;IP_PC2&gt;</code> e cattura Wireshark sul link dove i pacchetti si fermano."
      ],
      "wrongReasons": "Errore frequentissimo: verificare solo il percorso di andata (PC1 → PC2) dimenticando che il ping richiede anche una rotta valida di ritorno (PC2 → PC1)!",
      "difficulty": "facile",
      "custom": false
    },
    {
      "id": 76,
      "type": "open",
      "category": "gns3",
      "title": "[GNS3 Lab · BGP Policy] AS-Path Prepending per Influenzare il Traffico in Ingresso",
      "topic": "gns3_lab",
      "question": "<p>L'AS <code>111</code> ha due link eBGP verso Internet: un link primario veloce (<code>R1 → AS 200</code>) e un link di backup lento (<code>R2 → AS 300</code>). Come si configura su <code>R2</code> il meccanismo di <strong>AS-Path Prepending</strong> in FRR affinché il traffico <em>in ingresso</em> verso <code>172.16.0.0/22</code> preferisca il link primario <code>R1</code>?</p>",
      "options": [],
      "correctKey": "",
      "refs": "Handout GNS3 · Cap. 9 Traffic Engineering BGP",
      "explanation": [
        "<strong>Configurazione su R2 (vtysh):</strong><br><code>route-map BACKUP_OUT permit 10</code><br><code>  set as-path prepend 111 111 111</code><br><code>exit</code><br><code>router bgp 111</code> → <code>address-family ipv4 unicast</code> → <code>neighbor &lt;IP_AS300&gt; route-map BACKUP_OUT out</code>.",
        "<strong>Perché funziona:</strong> allungando artificialmente l'<code>AS_PATH</code> (ripetendo il proprio AS <code>111</code>) sugli annunci in uscita da R2, gli AS remoti vedranno un percorso più corto passando da R1 (a meno che non abbiano imposto una <code>LOCAL_PREF</code> diversa)."
      ],
      "wrongReasons": "Ricorda: <code>LOCAL_PREF</code> controlla il traffico in USCITA dal nostro AS; per influenzare il traffico in INGRESSO si usano <code>AS-Path Prepending</code> o <code>MED</code> (verso lo stesso AS vicino)!",
      "difficulty": "difficile",
      "custom": false
    },
    {
      "id": 77,
      "type": "open",
      "category": "gns3",
      "title": "[GNS3 Lab · OSPF] Modifica Priorità DR/BDR e Verifica Ricalcolo con Wireshark",
      "topic": "gns3_lab",
      "question": "<p>Su una LAN condivisa OSPF in GNS3 vuoi impedire al router <code>R3</code> di diventare mai DR o BDR, e forzare <code>R1</code> come DR. Quali comandi si usano sulle interfacce in <code>vtysh</code> e perché la modifica non ha effetto immediato finché il vecchio DR è vivo?</p>",
      "options": [],
      "correctKey": "",
      "refs": "GNS3 Lab OSPF · 08b Elezione DR/BDR",
      "explanation": [
        "<strong>Comandi FRR:</strong> sull'interfaccia di <code>R3</code> si imposta <code>ip ospf priority 0</code> (priorità 0 = escluso dall'elezione DR/BDR); su <code>R1</code> si imposta una priorità alta, es. <code>ip ospf priority 200</code>.",
        "<strong>Non-preemptività di OSPF:</strong> l'elezione DR/BDR <strong>non è preemptive</strong> per evitare instabilità di rete. Perché R1 diventi subito DR bisogna eseguire <code>clear ip ospf process</code> (o riavviare le interfacce) sul vecchio DR e BDR."
      ],
      "wrongReasons": "Pensare che alzare la priorità di R1 lo promuova istantaneamente a DR senza resettare il processo OSPF sul vecchio DR.",
      "difficulty": "medio",
      "custom": false
    }
  ]
};
