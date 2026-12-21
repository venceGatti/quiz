window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["complementi_tlc"] = {
  "course_id": "complementi_tlc",
  "course_title": "Complementi di Reti di TLC (Gringoli)",
  "course_badge": "CTLC",
  "version": 1,
  "topics": {
    "dv_rip": "01 · Distance Vector, DBF & RIP",
    "linkstate_ospf": "02 · Link State & OSPF Multi-Area",
    "bgp_gerarchico": "03 · BGP, Path Vector & Routing Gerarchico",
    "mpls": "04 · MPLS & Label Switched Path"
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP non è né Distance-Vector puro né Link-State, bensì un protocollo Path-Vector: ogni annuncio trasporta l'intera sequenza di Autonomous System attraversati (AS_PATH), permettendo l'applicazione di politiche di instradamento e il rilevamento immediato dei loop."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP utilizza TCP sulla porta nota 179. L'affidabilità di TCP evita la ritrasmissione periodica dell'intera tabella di routing globale (oltre $900\\,000$ prefissi): dopo lo scambio iniziale si inviano solo aggiornamenti incrementali (UPDATE) e messaggi di controllo (KEEPALIVE)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Un AS multi-homed (connesso a due o più ISP, ma che non fa da transito) può comunque operare senza BGP (ad esempio con rotte statiche / default route e NAT/provider-assigned IP) se non annuncia prefissi indipendenti. L'uso di BGP è strettamente necessario solo negli AS di tipo transit."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. All'interno dell'AS, BGP (tramite sessioni iBGP su connessioni TCP unicast) coopera con un normale protocollo IGP unicast (come OSPF o RIP) per raggiungere i NEXT_HOP interni; non richiede alcun protocollo multicast."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP opera secondo il paradigma IP classico di inoltro destination-based hop-by-hop: le decisioni si basano sul prefisso di destinazione e sugli attributi di percorso, non sull'AS sorgente, né impongono al pacchetto una lista di hop prefissata (source-routing)."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un Transit AS trasporta traffico tra AS terzi diversi da sé: deve quindi ricevere, filtrare, applicare politiche e ri-annunciare dinamicamente i prefissi di rete tra i propri vicini esterni tramite eBGP e propagarli internamente tramite iBGP."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Ogni router BGP che annuncia una rotta verso un altro AS prepende il proprio numero di AS all'attributo AS_PATH. Se un border router riceve un UPDATE contenente il proprio stesso ASN nell'AS_PATH, riconosce immediatamente il ciclo e scarta l'annuncio."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. L'aggregazione gerarchica (summarization di prefissi per aree OSPF o per Autonomous System in BGP) sostituisce centinaia di rotte specifiche con poche rotte aggregate, riducendo drasticamente memoria e traffico di controllo."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Nascondendo i dettagli topologici interni dietro una gerarchia (es.\\ obbligo in OSPF multi-area di attraversare l'Area 0 backbone anche quando esisterebbe una scorciatoia diretta tra due aree, oppure aggregazione di costi disomogenei), il percorso scelto può risultare più lungo dell'ottimo globale su rete piatta."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Il routing gerarchico è ampiamente usato anche intra-AS, come dimostrato da OSPF Multi-Area (suddivisione in Area 0 backbone e aree periferiche collegate dagli ABR)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. La riga di default (0.0.0.0/0) è un meccanismo generale del forwarding IP (Longest Prefix Match con lunghezza 0) utilizzabile in qualsiasi schema: routing statico, RIP, OSPF a singola area (piatto) o multi-area."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. MPLS opera a livello 2.5 (shim header da 32 bit inserito tra l'intestazione di livello 2 Ethernet/PPP e quella di livello 3 IP): non è un puro protocollo di livello Data-Link."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Lo stack delle etichette MPLS funziona in modalità LIFO: ogni Label Switch Router (LSR) guarda e processa sempre l'etichetta in cima allo stack (livello più alto, Top of Stack), mai quella più bassa (che ha il bit S = 1, Bottom of Stack)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. La ``M'' di Multi-Protocol indica proprio che MPLS è indipendente sia dal protocollo di livello 2 sottostante (funziona su Ethernet 802.3, PPP, Frame Relay, ATM, SONET/SDH) sia dal protocollo di livello 3 trasportato (IPv4, IPv6, ecc.)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Sebbene MPLS sia tipicamente impiegato all'interno del backbone di un singolo operatore/AS, esistono estensioni standard (Inter-AS MPLS) che consentono di estendere i Label Switched Path anche attraverso la frontiera tra Autonomous System diversi."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un LSP è un percorso unidirezionale attraverso uno o più collegamenti MPLS: il caso limite a singolo hop tra due LSR direttamente adiacenti (ingress ed egress) è perfettamente lecito."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Quando il pacchetto raggiunge il router di uscita (Egress LER) dell'LSP di livello 10, l'egress rimuove (pop) l'etichetta di livello 10 esaurita e prende la decisione di inoltro successiva leggendo l'etichetta ora esposta in cima allo stack, ossia quella del livello 9 sottostante."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Ogni nodo intermedio (Transit LSR) lungo l'LSP di livello 5 consulta la propria LFIB usando l'etichetta attualmente in cima allo stack (livello 5), esegue un'operazione di swap sostituendola con l'etichetta uscente per il prossimo hop e inoltra il pacchetto senza mai ispezionare i livelli sottostanti ($14$)."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un protocollo di routing (es. RIP, OSPF, BGP) specifica formalmente i formati dei messaggi, le regole di scambio, i timer e i criteri algoritmici utilizzati dai router per distribuire e sincronizzare le informazioni di raggiungibilità della rete."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Con oltre $950\\,000$ prefissi nella Default-Free Zone (DFZ), la crescita della dimensione delle tabelle di routing BGP (FIB/TCAM), la frequenza degli annunci di flapping e il consumo computazionale costituiscono il fattore critico di scalabilità globale."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Il routing gerarchico (divisione in Aree OSPF e Autonomous Systems BGP) ha l'esatto scopo di ridurre la complessità: nasconde i dettagli interni delle singole aree aggregando i prefissi (route summarization) e isolando le oscillazioni topologiche."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I router tra due Autonomous System sono detti ASBR (Autonomous System Boundary Router) o Border Gateway. I router di bordo area (ABR, Area Border Router) collegano invece aree interne distinte del medesimo AS all'interno di OSPF."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Il principio cardinale dell'astrazione gerarchica impone che il livello superiore (es. Backbone) conosca unicamente i prefissi aggregati (summary) e non la micro-topologia dei link interni dei livelli subordinati."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I protocolli interni a un AS appartengono alla classe IGP (Interior Gateway Protocol, come RIP, OSPF, IS-IS). La classe EGP (di cui BGP-4 è l'unico protocollo attuale) è impiegata esclusivamente tra AS differenti."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Un'organizzazione complessa può impiegare OSPF in una divisione e RIP o IS-IS in un'altra, redistribuendo le rotte nei punti di contatto (route redistribution)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Nelle reti gerarchiche e nei router periferici (stub), la presenza della rotta di default ($0.0.0.0/0$) consente di inoltrare il traffico verso le destinazioni non note con una tabella estremamente compatta."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Un border router RIP può iniettare la default route $0.0.0.0/0$ per consentire agli altri router del dominio di raggiungere l'esterno."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Gli aggiornamenti periodici RIP avvengono in modo asincrono e sfasato (spesso con l'aggiunta di jitter casuale per prevenire la sincronizzazione di fase e la saturazione simultanea del canale broadcast)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I loop transitori in RIP vengono risolti mediante la definizione dell'infinito a $16$ hop, l'algoritmo Split Horizon, il Poison Reverse e i timer di hold-down."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Lo Split Horizon vieta di rimandare una rotta indietro allo stesso router da cui è stata appresa, bloccando alla radice i loop a due nodi."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. I messaggi di HELLO (inviati ogni $10s$ di default) servono per la scoperta dei vicini, l'elezione di DR/BDR e la verifica di vitalità del collegamento (Dead Interval)."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Gli LSA non sono pacchetti autonomi: sono incapsulati dentro i messaggi OSPF di tipo Link State Update (LSU), i quali viaggiano direttamente su IP (protocollo numero $89$)."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Gli aggiornamenti OSPF su reti broadcast vengono inviati in multicast verso gli indirizzi dedicati $224.0.0.5$ (AllSPFRouters) e $224.0.0.6$ (AllDRouters) per ottimizzare la trasmissione."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Gli LSA Type 5 generati dagli ASBR vengono inondati in tutto l'AS tranne che nelle aree Stub e NSSA."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. BGP consente a ciascun AS di filtrare e instradare il traffico secondo accordi commerciali (Gao-Rexford) tramite attributi come LOCAL_PREF e AS_PATH."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Il decision process BGP privilegia gli attributi di policy amministrativa prima dei criteri tecnici di metrica IGP."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. BGP non è un puro Distance Vector, ma un Path Vector: trasmette la sequenza completa degli AS attraversati (AS_PATH) per eliminare i loop e superare i limiti di scalabilità dei Link State su scala globale."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Gli Autonomous System di tipo Stub connessi a un unico provider possono utilizzare una semplice rotta statica di default verso l'ISP senza attivare sessioni BGP."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. MPLS è stato concepito per offrire prestazioni superiori e deterministiche rispetto al lookup software IP classico, commutando pacchetti su etichette fisse a $20$ bit (label swapping) e abilitando Traffic Engineering e VPN di Livello 2/3."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Lo shim header MPLS viene incapsulato tra l'header Ethernet (EtherType $8847$) e l'header di Livello Rete."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. È prassi standard abilitare MPLS unicamente nella rete di core o di dorsale, mantenendo l'inoltro IPv4 nativo sui router di accesso."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. I router di transito interni (Core LSR) esaminano e scambiano unicamente l'etichetta MPLS esterna a 20 bit senza mai ispezionare l'header IPv4."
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
      "wrongReasons": "L'affermazione è <strong>FALSA</strong>. Accettare DV da host o router non fidati espone la rete ad attacchi di route hijacking / iniezione di rotte false (come dimostrato nel laboratorio GNS3 con il router malevolo R4). Sulle interfacce verso le LAN utente si configura passive-interface o autenticazione MD5."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. Sebbene a regime (quando tutti i LSDB sono sincronizzati) l'albero SPF di Dijkstra sia matematicamente aciclico, durante il transitorio di propagazione di un LSA a seguito di un guasto due router adiacenti possono temporaneamente avere visioni disallineate della topologia e creare micro-loop transitori."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. In OSPF Multi-Area il traffico tra due router di Backbone (o destinato al Backbone) non può attraversare un'area non-backbone, anche qualora il cammino attraverso l'area periferica avesse metrica nettamente inferiore (dimostrato sperimentalmente nel laboratorio GNS3 OSPF del Capitolo chap:laboratorio_gns3_ospf). Inoltre l'aggregazione CIDR sugli ABR nasconde i costi interni."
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
      "wrongReasons": "L'affermazione è <strong>VERA</strong>. BGP utilizza il paradigma Path-Vector (AS_PATH) e instrada in base a politiche commerciali (accordi customer/peer/provider, LOCAL_PREF) che prevalgono sistematicamente sulla lunghezza minima del percorso (routing sub-ottimo dal punto di vista puramente metrico)."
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
      "wrongReasons": "Confronta i passaggi svolti con la soluzione ufficiale sopra e segna la domanda per il ripasso se manca qualche passaggio chiave."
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
      "wrongReasons": "Confronta i passaggi svolti con la soluzione ufficiale sopra e segna la domanda per il ripasso se manca qualche passaggio chiave."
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
      "wrongReasons": "Confronta i passaggi svolti con la soluzione ufficiale sopra e segna la domanda per il ripasso se manca qualche passaggio chiave."
    }
  ]
};
