window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["telecomunicazioni"] = {
  "course_id": "telecomunicazioni",
  "course_title": "Reti di Telecomunicazioni",
  "course_badge": "TLC",
  "version": "2.0.0",
  "topics": {
    "fondamenti": "01 · Fondamenti, Topologie e Architetture",
    "rete": "02 · Livello Rete (IPv4, Subnetting, ICMP, DHCP, NAT, IPv6)",
    "collegamento": "03 · Livello Collegamento e Fisico (MAC, ALOHA, CSMA, ARP, Ethernet, Wi-Fi)",
    "trasporto": "04 · Livello Trasporto (UDP, Trasporto Affidabile, TCP)",
    "applicazione": "05 · Livello Applicazione (DNS, HTTP, Mail, SIP/WebRTC)"
  },
  "questions": [
    {
      "id": 1,
      "title": "Proxy ARP e Switch Ethernet",
      "topic": "collegamento",
      "question": "Alcuni switch Ethernet implementano la funzione di proxy ARP, ovvero sono in grado di rispondere a una richiesta ARP (Address Resolution Protocol) al posto dell'host target. Come imparano le associazioni tra indirizzo MAC ed indirizzo IP?",
      "options": [
        {
          "origKey": "a",
          "text": "Osservando il traffico in transito e inviando dei comandi di \"ping\" per verificare lo stato delle interfacce degli host."
        },
        {
          "origKey": "b",
          "text": "Osservando il traffico in transito e memorizzando l'associazione presente nelle trame in una tabella di cache."
        },
        {
          "origKey": "c",
          "text": "Interrogando il server DHCP (Dynamic Host Configuration Protocol) periodicamente per tenere aggiornata la tabella di cache in base alle assegnazioni del DHCP."
        },
        {
          "origKey": "d",
          "text": "Interrogando periodicamente tutte le interfacce degli host a lui collegati per tenere aggiornata la tabella di cache indipendentemente dal server DHCP."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 826, RFC 1027, IEEE 802.1D",
      "explanation": [
        "<strong>IP vs MAC:</strong> L'indirizzo IP (Livello 3 - Rete) è un indirizzo <em>logico</em> globale che serve a instradare i pacchetti attraverso Internet fino alla sottorete di destinazione. L'indirizzo MAC (Livello 2 - Data Link) è invece un indirizzo <em>fisico/hardware</em> inciso sulla scheda di rete dal produttore, valido solo <em>localmente</em>.",
        "<strong>Protocollo ARP:</strong> Quando un host vuole inviare un datagramma IP a un nodo nella stessa sottorete, conosce il suo IP ma non il suo MAC. Usa quindi ARP (<em>broadcast and select</em>): invia una richiesta in <strong>broadcast</strong> chiedendo \"Chi ha questo IP?\" e il proprietario risponde in <strong>unicast</strong> con il proprio MAC.",
        "<strong>Proxy ARP / ARP Caching:</strong> Per evitare traffico broadcast eccessivo (<em>broadcast storm</em>), gli switch osservano silenziosamente le trame in transito, salvano in una <strong>tabella di cache</strong> le coppie IP–MAC che vedono passare e rispondono direttamente alle richieste ARP al posto del destinatario."
      ],
      "wrongReasons": "Lo switch è un apparato passivo di Livello 2 che impara osservando il traffico; non invia <code>ping</code> ({{opt:a}}) né interroga periodicamente DHCP ({{opt:c}}) o gli host ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 2,
      "title": "Il meccanismo di riscontro (ACK) nel ricevitore TCP",
      "topic": "trasporto",
      "question": "Alla ricezione di un segmento corretto e in sequenza, un ricevitore TCP:",
      "options": [
        {
          "origKey": "a",
          "text": "Invia un ACK cumulativo che contiene la lista di tutti i segmenti ricevuti fino a quel momento."
        },
        {
          "origKey": "b",
          "text": "Invia un ACK selettivo del segmento stesso indicando il segmento successivo che si aspetta di ricevere, ovvero il segmento successivo al segmento ricevuto."
        },
        {
          "origKey": "c",
          "text": "Invia un ACK cumulativo di tutto quanto ricevuto fino a quell'istante indicando l'ultimo byte del segmento ricevuto."
        },
        {
          "origKey": "d",
          "text": "Invia un ACK cumulativo di tutto quanto ricevuto fino a quell'istante indicando il byte successivo che si aspetta di ricevere, ovvero il byte successivo all'ultimo byte del segmento ricevuto."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293",
      "explanation": [
        "<strong>TCP (Livello 4 - Trasporto)</strong> offre un servizio affidabile e ordinato. Non numera i segmenti, ma numera i singoli <strong>byte</strong> del flusso dati (nel campo <code>Sequence Number</code> indica il primo byte del segmento).",
        "<strong>ACK cumulativo:</strong> Quando il ricevitore riceve un segmento corretto e in sequenza, invia un messaggio di conferma (<strong>ACK</strong>) che riscontra tutti i byte ricevuti in ordine fino a quel momento. Nel campo <code>Acknowledgment Number</code> dell'header scrive <strong>il numero del prossimo byte che si aspetta di ricevere</strong> (quindi l'ultimo byte ricevuto + 1)."
      ],
      "wrongReasons": "Non invia una lista di segmenti ({{opt:a}}), non usa ACK selettivi basati sul numero di segmento ({{opt:b}}) e non indica l'ultimo byte ricevuto ma quello successivo ({{opt:c}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 3,
      "title": "Formula della capacità massima di un canale (Teorema di Shannon)",
      "topic": "fondamenti",
      "question": "Claude Shannon, padre della teoria dell'informazione ha proposto un modello di canale di trasmissione noto come AWGN (Additive White Gaussian Noise). Chiamati B la banda del canale in Hz, S l'energia associata ai bit trasmessi e N l'energia del rumore additivo, qual è la capacità massima C in bit/s, in base alla teoria di Shannon, di questo canale trasmissivo?",
      "options": [
        {
          "origKey": "a",
          "text": "C = B log<sub>2</sub>(N/S + 1)"
        },
        {
          "origKey": "b",
          "text": "C = B log<sub>2</sub>(S/N + 1)"
        },
        {
          "origKey": "c",
          "text": "C = B [log<sub>2</sub>(S/N)] + 1"
        },
        {
          "origKey": "d",
          "text": "C = S log<sub>2</sub>(B/N + 1)"
        }
      ],
      "correctKey": "b",
      "refs": "Teorema di Shannon-Hartley",
      "explanation": [
        "Quando si trasmette un segnale <em>s(t)</em> su un canale fisico, il ricevitore riceve una versione attenuata più del rumore: <em>r(t) = αs(t) + n(t)</em>.",
        "Nel modello <strong>AWGN</strong> (<em>Additive White Gaussian Noise</em>), in cui gli errori dipendono solo dal rumore termico, Claude Shannon ha dimostrato che la velocità massima teorica di trasmissione senza errori (<strong>Capacità C</strong>, in bit/s) è:<br><code>C = B · log<sub>2</sub>(S/N + 1)</code><br>dove <em>B</em> è la banda in Hz, <em>S</em> è l'energia associata a un bit trasmesso e <em>N</em> è l'energia del rumore termico."
      ],
      "wrongReasons": "Le formule ({{opt:a}}), ({{opt:c}}) e ({{opt:d}}) invertono i termini o spostano erroneamente il <code>+1</code> fuori dal logaritmo.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 4,
      "title": "Protocollo di trasporto affidabile Stop and Wait",
      "topic": "trasporto",
      "question": "Cosa caratterizza un protocollo di trasporto affidabile di tipo Stop and Wait?",
      "options": [
        {
          "origKey": "a",
          "text": "Una finestra di trasmissione e ricezione pari a 1 PDU."
        },
        {
          "origKey": "b",
          "text": "Una finestra di congestione pari a 1 PDU."
        },
        {
          "origKey": "c",
          "text": "Tempo di trasmissione di 1 PDU pari a 1 RTT."
        },
        {
          "origKey": "d",
          "text": "Una finestra di ricezione pari a 1 PDU, quella di trasmissione può essere maggiore."
        }
      ],
      "correctKey": "a",
      "refs": "Teoria ARQ",
      "explanation": [
        "Una <strong>PDU</strong> (<em>Protocol Data Unit</em>) è l'unità dati scambiata da un protocollo a un dato livello.",
        "Nei protocolli affidabili con ritrasmissione automatica (<strong>ARQ</strong>), lo <strong>Stop and Wait</strong> è il meccanismo più semplice: il trasmettitore invia <strong>1 sola PDU</strong>, ne salva una copia, avvia un timer e si ferma (<em>Stop</em>) in attesa (<em>Wait</em>) dell'ACK dal ricevitore. Solo dopo aver ricevuto l'ACK può inviare la PDU successiva. Ciò equivale a un protocollo a finestra in cui sia la finestra di trasmissione (<em>W<sub>T</sub></em>) sia quella di ricezione (<em>W<sub>R</sub></em>) valgono <strong>1 PDU</strong>."
      ],
      "wrongReasons": "La finestra di congestione è specifica di TCP ({{opt:b}}); il tempo di trasmissione di 1 PDU è molto minore di 1 RTT ({{opt:c}}); la finestra di trasmissione non può essere maggiore di 1 ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 5,
      "title": "Significato della finestra di ricezione (W_R)",
      "topic": "trasporto",
      "question": "Cosa rappresenta la finestra di ricezione in un protocollo a finestra del livello trasporto?",
      "options": [
        {
          "origKey": "a",
          "text": "La quantità di dati che il ricevitore può accettare dal livello applicativo per rispondere alle richieste del trasmettitore."
        },
        {
          "origKey": "b",
          "text": "La quantità di dati che il ricevitore può memorizzare senza consegnare dati al livello applicativo."
        },
        {
          "origKey": "c",
          "text": "La quantità di dati che il ricevitore memorizza prima di iniziare a trasferirli al livello applicativo."
        },
        {
          "origKey": "d",
          "text": "La quantità di memoria che il protocollo dedica all'informazione che potrebbe essere ritrasmessa, in modo da poter mandare un messaggio di \"dati duplicati\" se il trasmettitore li ritrasmette."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9293",
      "explanation": [
        "Quando i dati arrivano al livello Trasporto del destinatario, vengono parcheggiati in un buffer in memoria RAM in attesa che l'applicazione li legga. La <strong>finestra di ricezione (W<sub>R</sub>)</strong> rappresenta lo spazio disponibile in questo buffer per memorizzare dati in arrivo (inclusi eventuali segmenti arrivati fuori sequenza, da riordinare prima della consegna all'applicazione).",
        "Comunicando questo valore al trasmettitore, si realizza il <strong>controllo di flusso</strong>, evitando che un trasmettitore veloce mandi in overflow la memoria di un ricevitore lento."
      ],
      "wrongReasons": "Non riguarda i dati prelevati dal livello applicativo ({{opt:a}}), non è una soglia minima prima di iniziare a trasferire ({{opt:c}}) e la copia per eventuali ritrasmissioni sta sul trasmettitore, non sul ricevitore ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 6,
      "title": "Numero minimo di canali bidirezionali per connettere N nodi",
      "topic": "fondamenti",
      "question": "Data una rete di N nodi, qual è il numero minimo di canali bidirezionali per costruire una topologia che connette tutti i nodi e qual è questa topologia?",
      "options": [
        {
          "origKey": "a",
          "text": "N − 1, topologia: albero."
        },
        {
          "origKey": "b",
          "text": "1, topologia: bus passivo."
        },
        {
          "origKey": "c",
          "text": "N, topologia: stella."
        },
        {
          "origKey": "d",
          "text": "N, topologia: anello."
        }
      ],
      "correctKey": "a",
      "refs": "Teoria dei grafi / Appunti del corso",
      "explanation": [
        "Una rete con <em>N</em> nodi (vertici) e <em>C</em> canali bidirezionali (archi) si rappresenta come un grafo <em>G = (V, A)</em>.",
        "La topologia ad <strong>albero</strong> (grafo connesso e aciclico) collega tutti gli <em>N</em> nodi usando esattamente <strong>C = N − 1</strong> canali: è il numero minimo assoluto per garantire che esista almeno un percorso tra ogni coppia di nodi. Il suo svantaggio è che la rottura di un solo canale isola una parte della rete."
      ],
      "wrongReasons": "Il bus passivo ({{opt:b}}) ha <em>C = 1</em> singolo canale broadcast condiviso, non una topologia punto-punto tra <em>N</em> nodi commutati; stella e anello bidirezionale ({{opt:c}}, {{opt:d}}) richiedono <em>C = N</em> canali.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 7,
      "title": "Calcolo di SRTT e RTTVAR in TCP",
      "topic": "trasporto",
      "question": "Date le seguenti variabili: RTT = valore del campione di Round Trip Time appena misurato, SRTT = stima del valore medio del Round Trip Time, RTTVAR = stima della varianza del Round Trip Time; il protocollo TCP calcola SRTT e RTTVAR nel seguente modo:",
      "options": [
        {
          "origKey": "a",
          "text": "SRTT = 0.9 × SRTT + 0.1 × RTT; RTTVAR = 0.7 × RTTVAR + 0.3 × |SRTT − RTT|"
        },
        {
          "origKey": "b",
          "text": "SRTT = SRTT + (1/8) × RTT; RTTVAR = (3/4) × RTTVAR + (1/4) × |RTTVAR − RTT|"
        },
        {
          "origKey": "c",
          "text": "SRTT = (7/8) × SRTT + (1/8) × RTT; RTTVAR = (3/4) × RTTVAR + (1/4) × (SRTT − RTT)"
        },
        {
          "origKey": "d",
          "text": "SRTT = (7/8) × SRTT + (1/8) × RTT; RTTVAR = (3/4) × RTTVAR + (1/4) × |SRTT − RTT|"
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 6298, Sez. 2.3",
      "explanation": [
        "L'<strong>RTT</strong> (<em>Round Trip Time</em>) è il tempo di andata e ritorno di un segmento e del relativo ACK. TCP mantiene due stime aggiornate tramite medie mobili esponenziali pesate (con pesi standard α = 1/8 e β = 1/4):",
        "<strong>1. SRTT (Smoothed RTT):</strong> pesa per 7/8 il valore storico e per 1/8 l'ultimo campione misurato:<br><code>SRTT = (7/8)·SRTT + (1/8)·RTT</code>",
        "<strong>2. RTTVAR (RTT Variation):</strong> pesa per 3/4 la varianza precedente e per 1/4 lo scarto assoluto <code>|SRTT − RTT|</code>:<br><code>RTTVAR = (3/4)·RTTVAR + (1/4)·|SRTT − RTT|</code>"
      ],
      "wrongReasons": "La ({{opt:a}}) usa coefficienti errati (0.9/0.1 e 0.7/0.3); la ({{opt:b}}) omette 7/8 e usa RTTVAR al posto di SRTT nello scarto; la ({{opt:c}}) omette il valore assoluto (rendendo possibile una varianza negativa).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 8,
      "title": "Caratteristiche del protocollo DHCP",
      "topic": "rete",
      "question": "DHCP (Dynamic Host Configuration Protocol) è un protocollo:",
      "options": [
        {
          "origKey": "a",
          "text": "Connectionless (su UDP) con 4-way handshake: Discover, Offer, Request, Confirm."
        },
        {
          "origKey": "b",
          "text": "Connectionless (su UDP) con 3-way handshake: Discover, Request, Offer."
        },
        {
          "origKey": "c",
          "text": "Connection-oriented (su TCP) con 4-way handshake: Discover, Offer, Request, Confirm."
        },
        {
          "origKey": "d",
          "text": "Connection-oriented (su TCP) con 3-way handshake: Discover, Request, Offer."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 2131",
      "explanation": [
        "<strong>DHCP</strong> configura automaticamente un host appena collegato a una sottorete. Poiché l'host non ha ancora un IP e non conosce l'IP del server DHCP, deve inviare messaggi in broadcast (<code>255.255.255.255</code>). TCP non supporta il broadcast, quindi DHCP si appoggia a <strong>UDP</strong> (connectionless, porte <code>67</code> server / <code>68</code> client).",
        "La procedura avviene in <strong>4 fasi (4-way handshake)</strong>: 1) <strong>Discover</strong> (<code>DHCPDISCOVER</code>), 2) <strong>Offer</strong> (<code>DHCPOFFER</code>), 3) <strong>Request</strong> (<code>DHCPREQUEST</code>), 4) <strong>Confirm</strong> (<code>DHCPACK</code>, indicato come Confirm negli appunti del corso)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 9,
      "title": "Parametri configurati dal DHCP",
      "topic": "rete",
      "question": "DHCP (Dynamic Host Configuration Protocol) serve a configurare in modo automatico un host quando questo si collega ad una rete locale. Quale dei seguenti parametri NON viene configurato dal DHCP?",
      "options": [
        {
          "origKey": "a",
          "text": "Indirizzo IP del server DNS locale."
        },
        {
          "origKey": "b",
          "text": "Subnet Mask dell'host richiedente."
        },
        {
          "origKey": "c",
          "text": "Indirizzo MAC dell'host richiedente."
        },
        {
          "origKey": "d",
          "text": "Indirizzo IP dell'host richiedente."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 2131",
      "explanation": [
        "DHCP fornisce all'host i parametri <strong>logici</strong> di rete: <strong>indirizzo IP</strong>, <strong>Subnet Mask</strong>, <strong>Default Gateway</strong> (router della sottorete) e indirizzo IP del <strong>server DNS locale</strong>.",
        "L'<strong>indirizzo MAC</strong> invece è un indirizzo hardware/fisico inciso in fabbrica sulla scheda di rete dal produttore (IEEE 802): non viene assegnato dal DHCP, ma è il client stesso a inserirlo nel campo <code>chaddr</code> del messaggio DHCP durante la richiesta."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 10,
      "title": "Probabilità di collisione in un BSS 802.11 con CW_min = 32",
      "topic": "collegamento",
      "question": "Due stazioni di un BSS 802.11 rilevano il canale occupato e attendono quindi la fine del dialogo sul canale per iniziare una procedura di accesso. Nell'ipotesi che siano le uniche due stazioni coinvolte nella procedura e che CW<sub>min</sub> = 32 per entrambe, qual è la probabilità di collisione?",
      "options": [
        {
          "origKey": "a",
          "text": "2/32"
        },
        {
          "origKey": "b",
          "text": "1/2"
        },
        {
          "origKey": "c",
          "text": "1/32"
        },
        {
          "origKey": "d",
          "text": "(1/32) × (1 − 1/32)"
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.11",
      "explanation": [
        "Nel Wi-Fi (IEEE 802.11), quando due stazioni sentono il canale occupato, attendono la fine del dialogo in corso più un tempo <strong>DIFS</strong>. Poi ciascuna estrae un numero intero casuale tra 0 e <em>CW<sub>min</sub> − 1</em> (con <em>CW<sub>min</sub> = 32</em>, cioè 32 possibili valori equiprobabili) ed esegue un conto alla rovescia slot per slot.",
        "Due stazioni collidono se e solo se arrivano a 0 nello stesso slot, cioè se estraggono <strong>lo stesso identico numero</strong>. Qualunque numero estragga la prima stazione, la probabilità che la seconda estragga esattamente quello stesso numero su 32 scelte equiprobabili è: <code>P(collisione) = 1/32</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 11,
      "title": "Indirizzo IPv4 unicast valido e instradabile in Internet",
      "topic": "rete",
      "question": "Gli indirizzi IP sono numeri interi di 32 bit, normalmente indicati nella notazione \"dotted decimal\", cioè con quattro numeri interi separati da un punto: X.Y.Z.W, con associata una \"network mask\" con la stessa notazione; ad esempio <code>128.10.0.18; 255.255.255.0</code>. Indicare quale dei seguenti indirizzi è un indirizzo unicast valido instradabile in Internet:",
      "options": [
        {
          "origKey": "a",
          "text": "<code>20.144.11.132; 255.255.255.128</code>"
        },
        {
          "origKey": "b",
          "text": "<code>10.144.11.132; 255.255.255.128</code>"
        },
        {
          "origKey": "c",
          "text": "<code>130.192.1.0; 255.255.255.0</code>"
        },
        {
          "origKey": "d",
          "text": "<code>224.144.11.132; 255.255.255.0</code>"
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 791, RFC 1918, RFC 4632",
      "explanation": [
        "Un indirizzo IPv4 è diviso in <strong>NetID</strong> (identifica la sottorete) e <strong>HostID</strong> (identifica la singola interfaccia). La Subnet Mask ha tutti bit a 1 in corrispondenza del NetID e tutti bit a 0 in corrispondenza dell'HostID.",
        "Nel caso ({{opt:a}}), <code>255.255.255.128</code> equivale a <code>/25</code> (infatti <code>128<sub>10</sub> = 10000000<sub>2</sub></code>), quindi i primi 25 bit sono NetID e gli ultimi 7 bit sono HostID. L'ultimo ottetto è <code>132<sub>10</sub> = 10000100<sub>2</sub></code>: i 7 bit di HostID valgono <code>0000100<sub>2</sub> = 4</code>. Non essendo né tutti 0 (indirizzo di rete <code>.128</code>) né tutti 1 (broadcast <code>.255</code>), ed essendo <code>20.x.x.x</code> un blocco pubblico, è un <strong>indirizzo unicast pubblico valido</strong>."
      ],
      "wrongReasons": "({{opt:b}}): <code>10.x.x.x</code> fa parte del blocco di <strong>indirizzi privati</strong> (<code>10.0.0.0/8</code>, RFC 1918), non instradabili sulla Internet pubblica senza NAT. ({{opt:c}}): Con mask <code>/24</code>, <code>130.192.1.0</code> ha tutti i bit dell'HostID a 0 ed è l'<strong>indirizzo di rete</strong>. ({{opt:d}}): <code>224.x.x.x</code> rientra nel blocco <code>224.0.0.0/4</code>, riservato agli indirizzi <strong>multicast</strong>.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 12,
      "title": "Codici a ridondanza ciclica (CRC)",
      "topic": "collegamento",
      "question": "I codici a ridondanza ciclica (CRC) impiegati ad esempio come Checksum per Ethernet:",
      "options": [
        {
          "origKey": "a",
          "text": "Sono un caso particolare dei bit di parità, si ottengono ponendo i dati in una matrice e calcolando la parità sia per riga che per colonna."
        },
        {
          "origKey": "b",
          "text": "Sono codici che consentono la rilevazione di un buon numero di errori, purché non si presentino in burst, ad esempio, di più di 4 bit errati consecutivi per CRC a 32 bit."
        },
        {
          "origKey": "c",
          "text": "Sono i bit ottenuti come resto di un'operazione di divisione in binario, ogni codice CRC è caratterizzato dalla divisione per uno specifico polinomio generatore."
        },
        {
          "origKey": "d",
          "text": "Sono quei bit tali per cui la loro moltiplicazione in binario per il polinomio generatore ritorna i dati originali; ogni codice CRC è caratterizzato dalla moltiplicazione per uno specifico polinomio generatore."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.3",
      "explanation": [
        "A Livello 2 (es. Ethernet) si aggiungono bit ridondanti (checksum / CRC) per rilevare eventuali errori introdotti dal canale.",
        "Nel <strong>CRC</strong>, la sequenza di bit della trama viene vista come un polinomio <em>M(x)</em>, moltiplicata per <em>x<sup>k</sup></em> (dove <em>k</em> è il numero di bit di controllo, es. <em>k = 32</em> in Ethernet) e divisa in aritmetica binaria (campo di Galois <em>GF(2)</em>) per un <strong>polinomio generatore</strong> <em>G(x)</em> noto:<br><code>M(x) · x<sup>k</sup> = Q(x) · G(x) + R(x)</code><br>Il <strong>resto R(x)</strong> viene inserito nel campo FCS/CRC della trama. Il ricevitore ripete la divisione e, se ottiene resto diverso da zero, scarta la trama."
      ],
      "wrongReasons": "La parità a matrice ({{opt:a}}) è un metodo diverso e più debole; il CRC-32 rileva burst fino a 32 bit consecutivi (non solo 4, {{opt:b}}); si ottiene tramite <em>divisione</em> (resto), non moltiplicazione ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 13,
      "title": "Cosa sono i Cookies",
      "topic": "applicazione",
      "question": "I \"Cookies\" sono un modo per mantenere uno \"stato\" relativo ad un utente nei servizi Web. In cosa consistono?",
      "options": [
        {
          "origKey": "a",
          "text": "Codici identificativi generati dal servizio Web a ogni accesso e inviati ai browser che li memorizzano localmente. Il servizio Web associa questi codici a una base dati temporanea che contiene informazioni relative alla sessione di navigazione e viene cancellata alla fine della sessione stessa."
        },
        {
          "origKey": "b",
          "text": "Piccoli file identificativi generati dal servizio Web e inviati ai browser, che li memorizzano localmente e li usano nelle sessioni successive per migliorare l'esperienza di navigazione sul sito da parte dell'utente. Questi file contengono informazioni relative alla struttura del servizio Web e alle preferenze dell'utente, consentendo al browser di effettuare alcune operazioni in autonomia. Una volta generati dal servizio Web questi file non vengono più trasmessi al browser e, se cancellati, devono essere rigenerati."
        },
        {
          "origKey": "c",
          "text": "Piccoli file identificativi generati dal servizio Web e inviati ai browser, che li memorizzano localmente e li inviano al servizio Web ad ogni eventuale richiesta futura. Questi file sono associati a una base dati mantenuta dal gestore dei servizi Web e memorizzano informazioni relative all'utente (preferenze, azioni incomplete, ...)."
        },
        {
          "origKey": "d",
          "text": "Piccoli file identificativi generati dal servizio Web e inviati ai browser, che li memorizzano localmente e li inviano al servizio Web ad ogni eventuale richiesta futura. Questi file sono associati a una base dati mantenuta dall'operatore della rete e memorizzano informazioni relative all'utente (preferenze, azioni incomplete, ...) e al servizio Web associato, per velocizzare navigazioni future."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 6265",
      "explanation": [
        "Il protocollo <strong>HTTP</strong> è <em>stateless</em> (senza stato): il server non ricorda le richieste precedenti di un utente.",
        "Per mantenere uno \"stato\" applicativo (carrello, login, preferenze), il server Web genera un piccolo file/stringa identificativa (<strong>cookie</strong>) e lo invia al browser nella risposta HTTP (<code>Set-Cookie</code>). Il browser lo salva localmente e lo allega automaticamente a tutte le richieste successive verso quel sito (<code>Cookie</code>), permettendo al server di collegare l'utente ai suoi dati memorizzati nella base dati del gestore del servizio."
      ],
      "wrongReasons": "Possono essere persistenti con data di scadenza oltre la singola sessione ({{opt:a}}), vengono ritrasmessi al server ad ogni visita futura ({{opt:b}}) e la base dati appartiene al <em>gestore del servizio Web</em>, non all'operatore di rete/ISP ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 14,
      "title": "Caratteristiche sintattiche dei protocolli applicativi HTTP e SMTP",
      "topic": "applicazione",
      "question": "I più diffusi protocolli di livello applicativo di Internet come HTTP, SMTP e simili hanno le seguenti caratteristiche:",
      "options": [
        {
          "origKey": "a",
          "text": "Sono basati su campi numerici binari (come gli indirizzi IP) di dimensione fissa identificati da un \"tag\" e separati gli uni dagli altri dalla coppia di caratteri CR LF."
        },
        {
          "origKey": "b",
          "text": "Sono basati su campi testuali di dimensione variabile identificati da un \"tag\" e separati gli uni dagli altri dalla coppia di caratteri CR LF."
        },
        {
          "origKey": "c",
          "text": "Sono basati su campi testuali di dimensione fissa identificati da un \"tag\" e separati gli uni dagli altri dalla coppia di caratteri CR LF."
        },
        {
          "origKey": "d",
          "text": "Sono basati su campi numerici di dimensione fissa il cui significato dipende dalla loro posizione rispetto all'inizio dell'header del messaggio."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9112, RFC 5321",
      "explanation": [
        "I protocolli applicativi classici come <strong>HTTP</strong> (1.0/1.1) e <strong>SMTP</strong> usano messaggi leggibili in formato <strong>testuale (ASCII) a lunghezza variabile</strong>. Ogni riga di intestazione ha la struttura <code>Tag: Valore</code> ed è terminata dalla coppia di caratteri di controllo <strong>CR LF</strong> (<em>Carriage Return + Line Feed</em>), mentre una riga vuota (<code>CRLF</code>) separa l'intestazione dal corpo (<em>payload</em>)."
      ],
      "wrongReasons": "Non sono binari a dimensione fissa come gli header IP ({{opt:a}}, {{opt:d}}) e i campi testuali non hanno dimensione fissa ({{opt:c}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 15,
      "title": "Condizioni di quasi-idealità per CSMA/CD",
      "topic": "collegamento",
      "question": "I protocolli di accesso Carrier Sense Multiple Access with Collision Detection (CSMA/CD) hanno un comportamento quasi ideale (efficienza unitaria) nelle seguenti condizioni:",
      "options": [
        {
          "origKey": "a",
          "text": "Reti di dimensioni (spaziali) limitate, con velocità di trasmissione relativamente lenta e dimensione delle trame grandi."
        },
        {
          "origKey": "b",
          "text": "Reti di dimensioni (spaziali) medio grandi, con velocità di trasmissione relativamente lenta e dimensione delle trame molto piccole, non più di 64 byte."
        },
        {
          "origKey": "c",
          "text": "Reti con un rapporto T<sub>tx</sub>/T<sub>p</sub> circa uguale a 1, dove T<sub>tx</sub> indica il tempo medio di trasmissione di una trama e T<sub>p</sub> il tempo di propagazione del segnale elettromagnetico da un estremo all'altro della rete."
        },
        {
          "origKey": "d",
          "text": "Reti con un rapporto T<sub>tx</sub>/T<sub>p</sub> maggiore di 1, dove T<sub>tx</sub> indica il tempo medio di trasmissione di una trama e T<sub>p</sub> il tempo di propagazione del segnale elettromagnetico da un estremo all'altro della rete, purché tuttavia T<sub>tx</sub> non sia troppo grande perché indicherebbe una rete troppo lenta."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3",
      "explanation": [
        "L'efficienza di <strong>CSMA/CD</strong> è approssimativamente <code>1 − a</code> (o <code>1/(1 + 5a)</code>), dove <code>a = T<sub>p</sub> / T<sub>tx</sub></code> rappresenta il rapporto tra il tempo di propagazione <em>T<sub>p</sub></em> e il tempo di trasmissione della trama <em>T<sub>tx</sub></em>.",
        "Per avere efficienza quasi unitaria (<em>a → 0</em>), occorre che <em>T<sub>p</sub></em> sia molto piccolo (<strong>rete spazialmente piccola</strong>) e che <em>T<sub>tx</sub></em> sia molto grande (<strong>trame lunghe e velocità di trasmissione relativamente bassa</strong>). Con velocità altissime (1 Gbit/s e oltre), <em>T<sub>tx</sub></em> è crollato rendendo CSMA/CD inefficiente e portando all'Ethernet commutato full-duplex."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 16,
      "title": "Requisiti delle applicazioni e scelta del protocollo di trasporto",
      "topic": "trasporto",
      "question": "I servizi e le applicazioni su Internet hanno diversi requisiti di comunicazione. Quale di queste affermazioni è vera?",
      "options": [
        {
          "origKey": "a",
          "text": "Per funzionare bene in Internet le applicazioni devono adattare il proprio rate di trasmissione alle condizioni della rete, eventualmente riducendo la finestra di trasmissione per mantenere basso il ritardo end-to-end."
        },
        {
          "origKey": "b",
          "text": "Le applicazioni hanno requisiti molto variabili in termini di correttezza dei dati, ritardo end-to-end, temporizzazione e molto altro, e scelgono uno o più protocolli di livello trasporto (TCP, UDP e altri ancora) in modo da soddisfare le proprie esigenze."
        },
        {
          "origKey": "c",
          "text": "Per funzionare bene in Internet le applicazioni devono adattare i propri requisiti o al protocollo TCP, se hanno bisogno di affidabilità, oppure al protocollo UDP se non possono aprire una connessione."
        },
        {
          "origKey": "d",
          "text": "Le applicazioni hanno requisiti molto variabili in termini ritardo end-to-end, temporizzazione e molto altro, ma richiedono tutte la correttezza dei dati, per cui se non possono usare TCP a livello trasporto devono implementare il recupero dei dati persi sopra UDP."
        }
      ],
      "correctKey": "b",
      "refs": "Architettura TCP/IP",
      "explanation": [
        "Sopra il livello IP (che offre un solo servizio <em>best effort</em>) esistono diversi protocolli di trasporto (principalmente <strong>TCP</strong> e <strong>UDP</strong>). Applicazioni diverse hanno esigenze opposte: il trasferimento file o il Web non tollerano perdite di dati (e usano TCP), mentre lo streaming audio/video in tempo reale tollera qualche perdita ma non i ritardi dovuti alle ritrasmissioni (e preferisce UDP)."
      ],
      "wrongReasons": "Il controllo di congestione/finestra lo fa TCP, non le applicazioni ({{opt:a}}); la scelta dipende dai requisiti di affidabilità/ritardo dell'applicazione ({{opt:c}}); molte applicazioni real-time su UDP <em>non</em> recuperano i pacchetti persi ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 17,
      "title": "Funzionamento del comando ping",
      "topic": "rete",
      "question": "Il comando \"ping\" (o equivalenti applicativi sia testuali che grafici):",
      "options": [
        {
          "origKey": "a",
          "text": "È un comando basato sull'uso di messaggi ICMP (Internet Control Message Protocol), che consentono di stabilire se i diversi servizi esposti attraverso una interfaccia IP sono raggiungibili dai client."
        },
        {
          "origKey": "b",
          "text": "È un comando basato sull'uso di messaggi ICMP (Internet Control Message Protocol), che consentono di stabilire se una interfaccia IP è raggiungibile e verificare il percorso usato per raggiungerla."
        },
        {
          "origKey": "c",
          "text": "È un comando basato sull'uso di due messaggi ICMP (Internet Control Message Protocol), <code>echo_request</code> e <code>echo_reply</code>, che consentono di stabilire se un server è raggiungibile e calcolare il Round Trip Time (RTT) che verrà sperimentato dalle connessioni verso questo server."
        },
        {
          "origKey": "d",
          "text": "È un comando basato sull'uso di due messaggi ICMP (Internet Control Message Protocol), <code>echo_request</code> e <code>echo_reply</code>, che consentono di stabilire se una interfaccia IP è raggiungibile e calcolare il Round Trip Time a livello IP."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 792",
      "explanation": [
        "<strong>ICMP</strong> è un protocollo di segnalazione del Livello 3 (Rete) incapsulato direttamente nei datagrammi IP (<code>Protocol = 1</code>, senza usare TCP o UDP).",
        "Il comando <code>ping</code> invia un messaggio ICMP <strong>Echo Request</strong> (<code>Type = 8</code>) verso un indirizzo IP; se l'interfaccia destinataria è attiva e raggiungibile, risponde con un <strong>Echo Reply</strong> (<code>Type = 0</code>). Misurando il tempo trascorso tra invio e risposta, si ottiene l'RTT <strong>a livello IP</strong>."
      ],
      "wrongReasons": "Il <code>ping</code> verifica la raggiungibilità dell'<em>interfaccia IP</em> (Livello 3), non dei singoli servizi applicativi/porte ({{opt:a}}), né scopre il percorso router per router (compito di <code>traceroute</code>, {{opt:b}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 18,
      "title": "Cos'è il DNS e cosa sono i server autoritativi",
      "topic": "applicazione",
      "question": "Il DNS (Domain Name System):",
      "options": [
        {
          "origKey": "a",
          "text": "È una base dati distribuita che supporta la risoluzione dei nomi di dominio in indirizzi IP e altre funzioni correlate. I server in grado di tradurre sempre un FQDN (Fully Qualified Domain Name) sono chiamati server di competenza o autoritativi."
        },
        {
          "origKey": "b",
          "text": "È una funzione implementata dai router, in particolare dai default gateway, che consente al router di tradurre il nome di dominio nel corrispondente indirizzo IP e quindi di instradare correttamente l'informazione."
        },
        {
          "origKey": "c",
          "text": "È una base dati distribuita organizzata in modo gerarchico su tre livelli: Top Level Domain, Server Autoritativi o di Competenza, Server DNS locale. Supporta la risoluzione dei nomi di dominio in indirizzi IP e altre funzioni correlate."
        },
        {
          "origKey": "d",
          "text": "È una base dati distribuita, organizzata a partire da 13 server (server radice) che gestiscono i diversi TLD (Top Level Domain), che supporta la risoluzione dei nomi di dominio in indirizzi IP e altre funzioni correlate. I server TLD inoltrano le richieste ai server DNS locali che possiedono le informazioni sui nomi completi chiamati FQDN (Fully Qualified Domain Name)."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1034, RFC 1035",
      "explanation": [
        "Il <strong>DNS</strong> è un gigantesco database distribuito organizzato ad albero che traduce i nomi mnemonici (come <code>web.unibs.it</code>, detto <strong>FQDN</strong>, <em>Fully Qualified Domain Name</em>) nei corrispondenti indirizzi IP.",
        "Alla base di questa gerarchia ci sono i <strong>server di competenza (o autoritativi)</strong>, che appartengono alle singole organizzazioni/domini e detengono i record ufficiali e definitivi per tradurre gli FQDN di loro competenza."
      ],
      "wrongReasons": "Il DNS non è una funzione dei router ({{opt:b}}); la gerarchia ad albero parte dai <strong>Server Radice (Root)</strong>, poi TLD, poi Autoritativi, mentre il DNS locale è esterno all'albero ({{opt:c}}, {{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 19,
      "title": "Il modello Client / Server su Internet",
      "topic": "applicazione",
      "question": "Il modello di servizio di telecomunicazione client / server, tipico di Internet, prevede:",
      "options": [
        {
          "origKey": "a",
          "text": "Che il server (fornitore del servizio) sia un processo sempre attivo e sempre in ascolto di possibili richieste provenienti dai client su una specifica porta dell'opportuno livello di trasporto."
        },
        {
          "origKey": "b",
          "text": "Che il server (fornitore del servizio) sia collocato in un opportuno data-center sempre attivo e a disposizione, con una elevata garanzia di servizio."
        },
        {
          "origKey": "c",
          "text": "Che il server (fornitore del servizio) sia un sistema disponibile sul web e in grado di collegarsi ai client quando questi ne fanno richiesta, ovunque essi siano."
        },
        {
          "origKey": "d",
          "text": "Che il server (fornitore del servizio) sia un processo sempre attivo e sempre in ascolto su un indirizzo IP predefinito e conosciuto dai client."
        }
      ],
      "correctKey": "a",
      "refs": "Architettura delle applicazioni di rete",
      "explanation": [
        "Nel paradigma <strong>Client/Server</strong>, il <strong>client</strong> è il programma che prende l'iniziativa avviando la comunicazione, mentre il <strong>server</strong> è un processo sempre attivo che resta in ascolto su una <strong>porta</strong> ben nota del livello trasporto (es. porta <code>80</code> per il Web) per ricevere e soddisfare le richieste."
      ],
      "wrongReasons": "Un server non deve necessariamente trovarsi in un data-center ({{opt:b}}), non è lui a collegarsi ai client su richiesta ({{opt:c}}) e l'identificazione del processo avviene tramite la <em>porta di trasporto</em> associata all'IP ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 20,
      "title": "Numero di livelli in un'architettura protocollare",
      "topic": "fondamenti",
      "question": "Il numero di livelli in una architettura protocollare:",
      "options": [
        {
          "origKey": "a",
          "text": "Dipende dalle scelte architetturali di chi ha progettato l'architettura."
        },
        {
          "origKey": "b",
          "text": "È fisso e pari a 5 come definito da Internet."
        },
        {
          "origKey": "c",
          "text": "Varia tra 3 e 7 a seconda che si usi o meno una rete a commutazione di pacchetto."
        },
        {
          "origKey": "d",
          "text": "È fisso e pari a 7 come definito dal modello ISO/OSI."
        }
      ],
      "correctKey": "a",
      "refs": "Architetture protocollari",
      "explanation": [
        "Un'architettura protocollare è una suddivisione logica in moduli indipendenti (livelli/strati) che cooperano per offrire servizi di comunicazione. Non esiste un numero universalmente imposto dalla fisica: chi progetta l'architettura decide come suddividere le funzioni (ad esempio il modello teorico ISO/OSI ha <strong>7 livelli</strong>, mentre lo stack TCP/IP ne ha <strong>5</strong> o <strong>4</strong> a seconda di come si raggruppano gli strati bassi)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 21,
      "title": "Funzionamento del protocollo ARP",
      "topic": "collegamento",
      "question": "Il protocollo ARP (Address Resolution Protocol) serve a tradurre gli indirizzi IP in indirizzi MAC (o \"Ethernet\"). Quale delle seguenti affermazioni è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "È un protocollo broadcast and select, in cui l'host che vuole risolvere un indirizzo IP manda la richiesta in broadcast e l'host che riconosce il proprio indirizzo IP risponde nuovamente in broadcast."
        },
        {
          "origKey": "b",
          "text": "È un protocollo broadcast and select, in cui l'host che vuole risolvere un indirizzo IP manda la richiesta in broadcast e l'host che riconosce il proprio indirizzo IP risponde in unicast indicando il proprio indirizzo MAC."
        },
        {
          "origKey": "c",
          "text": "È un protocollo per reti locali, in cui l'host che vuole risolvere un indirizzo IP manda la richiesta al router di default che risponde con la mappatura corretta."
        },
        {
          "origKey": "d",
          "text": "È un protocollo di Internet che serve a tradurre un indirizzo IP, che è logico, in un indirizzo MAC per poter consegnare il datagramma al destinatario finale del datagramma."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 826",
      "explanation": [
        "Per incapsulare un datagramma IP in una trama Ethernet (Livello 2) serve l'indirizzo MAC del nodo successivo. L'host sorgente invia una trama <strong>ARP Request in broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>) a tutti i nodi della sottorete locale (\"Chi ha l'IP X?\"); tutti la ricevono, ma solo chi possiede quell'IP risponde con una <strong>ARP Reply in unicast</strong> contenente il proprio MAC."
      ],
      "wrongReasons": "La risposta è unicast, non broadcast ({{opt:a}}); non si chiede al router di default ({{opt:c}}); ARP risolve il MAC del <em>next-hop</em> locale, non necessariamente del destinatario finale su Internet ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 22,
      "title": "Caratteristiche del protocollo FTP",
      "topic": "applicazione",
      "question": "Il protocollo FTP (File Transfer Protocol):",
      "options": [
        {
          "origKey": "a",
          "text": "È un protocollo di livello applicativo dedicato al trasferimento dei file, a livello trasporto usa UDP per trasmettere i comandi dal client al server e TCP per trasferire i file, in modo da velocizzare i comandi, ma trasferire i file in modo affidabile."
        },
        {
          "origKey": "b",
          "text": "È uno dei primi protocolli di livello applicativo definiti nella pila protocollare TCP/IP, usa TCP come protocollo di livello trasporto e consente di inviare file dal server al client e viceversa."
        },
        {
          "origKey": "c",
          "text": "È un protocollo di livello trasporto alternativo a TCP definito recentemente per ottimizzare il trasporto di grossi file con HTTP/2."
        },
        {
          "origKey": "d",
          "text": "È uno dei primi protocolli di livello applicativo definiti nella pila protocollare TCP/IP, usa TCP come protocollo di livello trasporto, ma consente di trasferire file solamente dal server al client (download), per cui se un host A desidera trasferire un file verso un host B deve necessariamente installare un server FTP."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 959",
      "explanation": [
        "<strong>FTP</strong> (<em>File Transfer Protocol</em>) è un protocollo applicativo storico progettato per trasferire file in modo affidabile tra client e server (sia in download dal server al client sia in upload dal client al server). Poiché il trasferimento file non tollera perdite di byte, si appoggia interamente a <strong>TCP</strong>."
      ],
      "wrongReasons": "Non usa UDP per i comandi ({{opt:a}}), non è un protocollo di trasporto moderno ({{opt:c}}) e consente il trasferimento in <em>entrambe</em> le direzioni ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 23,
      "title": "Connessioni TCP persistenti in HTTP/1.0 e 1.1",
      "topic": "applicazione",
      "question": "Il protocollo HTTP, nelle sue versioni 1.0 e 1.1, può usare al livello trasporto connessioni TCP persistenti. Questo significa che:",
      "options": [
        {
          "origKey": "a",
          "text": "Viene aperta una connessione TCP fra il client e il server per ogni oggetto che il client deve scaricare."
        },
        {
          "origKey": "b",
          "text": "Sulla stessa connessione TCP tra il client e il server vengono trasmessi in sequenza uno o più oggetti che vanno a comporre la pagina Web; il client richiede la trasmissione di ciascun oggetto nella sequenza che ritiene più opportuna, anche in pipelining."
        },
        {
          "origKey": "c",
          "text": "Viene aperta una connessione TCP fra il client e il server per scaricare il primo oggetto della pagina Web. Il protocollo HTTP poi valuta se utilizzare la stessa connessione TCP per scaricare eventuali altri oggetti o se utilizzare una connessione TCP per oggetto da scaricare ai fini di ottimizzare l'utilizzo della banda disponibile in base all'RTT misurato per il primo oggetto."
        },
        {
          "origKey": "d",
          "text": "Viene aperta una prima connessione TCP, scaricando il primo oggetto della pagina Web. Se questo trasferimento ha successo, viene tenuta aperta questa connessione TCP inviando la richiesta di un nuovo oggetto, ma viene aperta una seconda connessione TCP per trasferire un altro oggetto in parallelo, se entrambi questi trasferimenti hanno successo viene aperta una terza connessione, e così via, fino a quando la pagina web è composta per intero."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9112",
      "explanation": [
        "Una pagina Web è composta da un file HTML base più molti oggetti (immagini, fogli di stile, ecc.). Con le connessioni <strong>non persistenti</strong> si apre e chiude una connessione TCP per ogni singolo oggetto (pagando ogni volta handshake e Slow Start).",
        "Con le connessioni <strong>persistenti</strong> (default in HTTP/1.1), dopo aver inviato il primo oggetto il server lascia aperta la connessione TCP, permettendo al client di richiedere e scaricare in sequenza tutti gli altri oggetti sullo stesso canale (eventualmente inviando più richieste di seguito senza aspettare ogni singola risposta, tecnica detta <strong>pipelining</strong>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 24,
      "title": "Il protocollo SMTP",
      "topic": "applicazione",
      "question": "Il protocollo SMTP (Simple Mail Transfer Protocol):",
      "options": [
        {
          "origKey": "a",
          "text": "È il protocollo usato per inviare messaggi di posta elettronica."
        },
        {
          "origKey": "b",
          "text": "È il protocollo usato dai server di posta elettronica, mentre i client usano POP3 oppure IMAP."
        },
        {
          "origKey": "c",
          "text": "È un protocollo obsoleto di invio della posta elettronica, sostituito da MMTP (Mime Mail Transfer Protocol) che consente l'invio di messaggi con formato arbitrario."
        },
        {
          "origKey": "d",
          "text": "È un protocollo per l'invio via posta elettronica di semplici messaggi testuali tipo chat, mentre per inviare messaggi complessi bisogna usare IMAP."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 5321",
      "explanation": [
        "Nel sistema di posta elettronica di Internet, <strong>SMTP</strong> (<em>Simple Mail Transfer Protocol</em>) è il protocollo standard utilizzato sia dal client di posta (User Agent) per inviare l'email al proprio server di posta, sia dai server di posta per inoltrare i messaggi tra loro fino al server del destinatario. Per leggere/scaricare la posta dal server si usano invece <strong>POP3</strong> (RFC 1939) o <strong>IMAP</strong> (RFC 9051)."
      ],
      "wrongReasons": "Anche i client usano SMTP per inviare ({{opt:b}}); MMTP non esiste, gli allegati usano le estensioni MIME sopra SMTP ({{opt:c}}); SMTP trasporta qualsiasi email, inclusi allegati multimediali tramite MIME ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 25,
      "title": "Andamento a regime della finestra di congestione TCP (con 3 ACK duplicati)",
      "topic": "trasporto",
      "question": "Il protocollo TCP effettua controllo di congestione modificando le dimensioni della finestra di trasmissione. Supponendo che una connessione TCP sia \"a regime\", quindi non nelle fasi iniziali della trasmissione, e che la perdita di segmenti sia un evento sporadico tale da non innescare dei timeout (scadenza RTO), quale andamento della dimensione della finestra di trasmissione in funzione del tempo è quello corretto?",
      "options": [
        {
          "origKey": "a",
          "text": "A \"dente di sega\" con una crescita esponenziale nel tempo durante le fasi di funzionamento senza perdite per trasmettere più velocemente, e con il dimezzamento della finestra quando vengono ricevuti 3 ACK duplicati (perdita di un segmento)."
        },
        {
          "origKey": "b",
          "text": "A \"dente di sega\" con una crescita lineare nel tempo durante le fasi di funzionamento senza perdite, e con il dimezzamento della finestra quando vengono ricevuti 3 ACK duplicati (perdita di un segmento)."
        },
        {
          "origKey": "c",
          "text": "A \"impulsi\" con una crescita esponenziale nel tempo durante le fasi di funzionamento senza perdite, e quando vengono ricevuti 3 ACK duplicati (perdita di un segmento) si ritrasmette il segmento perso e si ricomincia a trasmettere con finestra pari a 1 MSS (Maximum Segment Size)."
        },
        {
          "origKey": "d",
          "text": "A \"impulsi\" con una crescita esponenziale nel tempo durante le fasi di funzionamento senza perdite, e quando vengono ricevuti 3 ACK duplicati (perdita di un segmento) si ritrasmette il segmento perso, il trasmettitore si ferma per un RTT per lasciare che la rete si decongestioni e poi ricomincia a trasmettere con finestra pari alla finestra che aveva nel momento in cui ha ricevuto i 3 ACK duplicati, mantenendo in questo modo il throughput elevato."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 5681",
      "explanation": [
        "Quando TCP opera \"a regime\" (nella fase di <strong>Congestion Avoidance</strong>), aumenta prudenzialmente la propria finestra di congestione (<em>CWND</em>) in modo <strong>lineare</strong> (di circa <code>1 MSS</code> per ogni RTT).",
        "Se avviene una perdita lieve segnalata dalla ricezione di <strong>3 ACK duplicati</strong> (meccanismo di <strong>Fast Retransmit / Fast Recovery</strong>), TCP non crolla a 1 MSS come farebbe allo scadere di un timeout, ma <strong>dimezza la finestra</strong> (<code>SSTHR = CWND/2</code>) e riprende a crescere linearmente. Ripetendo questo ciclo (<strong>AIMD</strong>, <em>Additive Increase Multiplicative Decrease</em>) si ottiene il classico grafico a <strong>\"dente di sega\"</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 26,
      "title": "Come TCP combina controllo di congestione e controllo di flusso",
      "topic": "trasporto",
      "question": "Il protocollo TCP effettua controllo di congestione e di flusso agendo sulle dimensioni della finestra di trasmissione. In che modo?",
      "options": [
        {
          "origKey": "a",
          "text": "Evolve la propria finestra di congestione CWND secondo la ricezione degli ACK, e ricava la finestra di ricezione RWND annunciata negli ACK. Pone la finestra di trasmissione pari a min(CWND, RWND)."
        },
        {
          "origKey": "b",
          "text": "Evolve la propria finestra di ricezione RWND secondo la ricezione degli ACK, e ricava la finestra di congestione CWND annunciata negli ACK. Pone la finestra di trasmissione pari a max(CWND, RWND)."
        },
        {
          "origKey": "c",
          "text": "Evolve la propria finestra di ricezione RWND secondo la ricezione degli ACK, e ricava la finestra di congestione CWND annunciata negli ACK. Pone la finestra di trasmissione pari a min(CWND, RWND)."
        },
        {
          "origKey": "d",
          "text": "Evolve la propria finestra di congestione CWND secondo la ricezione degli ACK, e ricava la finestra di ricezione RWND annunciata negli ACK. Pone la finestra di trasmissione pari a max(CWND, RWND)."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9293, RFC 5681",
      "explanation": [
        "Il trasmettitore TCP deve rispettare due limiti contemporaneamente:<br>1) <strong>Non saturare la rete</strong> → calcola localmente la <em>Congestion Window</em> (<code>CWND</code>) in base agli ACK e alle perdite.<br>2) <strong>Non saturare la memoria del destinatario</strong> → legge la <em>Receiver Window</em> (<code>RWND</code>) scritta dal ricevitore dentro gli ACK.",
        "Per garantire entrambe le condizioni, la finestra effettiva di trasmissione viene impostata al <strong>valore minimo</strong> tra le due: <code>TXWND = min(CWND, RWND)</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 27,
      "title": "Controllo di flusso in TCP",
      "topic": "trasporto",
      "question": "Il protocollo TCP effettua controllo di flusso:",
      "options": [
        {
          "origKey": "a",
          "text": "Evitando che la velocità di trasmissione superi la capacità disponibile in rete."
        },
        {
          "origKey": "b",
          "text": "In modo cooperativo tra trasmettitore e ricevitore, garantendo che la finestra di trasmissione non superi mai la finestra di ricezione annunciata dal ricevitore negli ACK."
        },
        {
          "origKey": "c",
          "text": "Al ricevitore, mandando ACK che inibiscono la trasmissione di nuovi segmenti."
        },
        {
          "origKey": "d",
          "text": "Attraverso opportuni meccanismi di segnalazione tra il livello rete (IP) e il livello trasporto (TCP stesso)."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9293",
      "explanation": [
        "Il <strong>controllo di flusso</strong> è un meccanismo <em>end-to-end</em> tra trasmettitore e ricevitore volto a evitare che un mittente veloce riempia eccessivamente il buffer di ricezione del destinatario. Il ricevitore collabora scrivendo in ogni ACK lo spazio ancora libero nel proprio buffer (<em>RWND</em>), e il trasmettitore si impegna a non avere in transito più byte di quelli indicati da <em>RWND</em>."
      ],
      "wrongReasons": "Evitare di saturare la rete è il controllo di <em>congestione</em> ({{opt:a}}); il ricevitore non manda ACK per inibire, ma aggiorna il valore di <em>RWND</em> ({{opt:c}}); IP non segnala nulla a TCP ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 28,
      "title": "Architettura interna di un router",
      "topic": "rete",
      "question": "In generale l'architettura di un router prevede la presenza di:",
      "options": [
        {
          "origKey": "a",
          "text": "Schede di Ingresso e Uscita (Input/Output Port) che realizzano il forwarding; un \"routing engine\" che calcola la rotta per la destinazione quando si riceve un datagramma con un indirizzo IP mai visto prima."
        },
        {
          "origKey": "b",
          "text": "Schede di Ingresso e Uscita (Input/Output Port) che realizzano il forwarding; un \"routing engine\" che inoltra i pacchetti che non sa instradare verso il default gateway."
        },
        {
          "origKey": "c",
          "text": "Schede di Ingresso e Uscita (Input/Output Port) che si occupano di decapsulare e incapsulare i datagrammi IP nelle trame di livello 2; un \"forwarding engine\" che in base agli indirizzi IP di sorgente e destinazione decide la porta di uscita del datagramma e il suo eventuale Next-Hop."
        },
        {
          "origKey": "d",
          "text": "Schede di Ingresso e Uscita (Input/Output Port) che si occupano di decapsulare e incapsulare i datagrammi IP nelle trame di livello 2; una \"switching fabric\" che in base all'indirizzo IP di destinazione decide la porta di uscita del datagramma e il suo eventuale Next-Hop."
        }
      ],
      "correctKey": "c",
      "refs": "Architettura dei router",
      "explanation": [
        "Un router interconnette sottoreti diverse (spesso con tecnologie di Livello 2 differenti). Quando una trama entra da una porta di ingresso, viene <strong>decapsulata</strong> (rimuovendo l'header L2) per estrarre il datagramma IP. Il <strong>forwarding engine</strong> consulta la tabella di instradamento (tipicamente in base all'indirizzo IP di destinazione, o anche sorgente nel policy/source routing) per decidere su quale porta di uscita e verso quale <strong>Next-Hop</strong> inoltrare il pacchetto, che viene poi re-incapsulato nella nuova trama L2 della porta di uscita."
      ],
      "wrongReasons": "Il <em>routing engine</em> calcola le tabelle in background tramite i protocolli di routing, non al volo per ogni pacchetto ignoto ({{opt:a}}, {{opt:b}}); la <em>switching fabric</em> ({{opt:d}}) è solo la matrice fisica che sposta il pacchetto dall'ingresso all'uscita, non prende la decisione di instradamento.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 29,
      "title": "Condizione sullo spazio di numerazione nei protocolli a finestra",
      "topic": "trasporto",
      "question": "In un protocollo a finestra le PDU devono essere numerate per poterle riconoscere e ritrasmettere in caso di perdita o errori. Dette N, W<sub>T</sub> e W<sub>R</sub> le dimensioni dello spazio di numerazione e delle finestre di trasmissione e ricezione rispettivamente, quale delle seguenti condizioni è necessaria per il corretto funzionamento del protocollo?",
      "options": [
        {
          "origKey": "a",
          "text": "N > W<sub>T</sub>"
        },
        {
          "origKey": "b",
          "text": "N ≥ (W<sub>T</sub> + W<sub>R</sub>)"
        },
        {
          "origKey": "c",
          "text": "N > W<sub>R</sub>"
        },
        {
          "origKey": "d",
          "text": "N ≤ (W<sub>T</sub> + W<sub>R</sub>)"
        }
      ],
      "correctKey": "b",
      "refs": "Teoria ARQ / Tanenbaum",
      "explanation": [
        "Nei protocolli a finestra scorrevole (<em>Sliding Window</em> con ripetizione selettiva), i numeri di sequenza delle PDU sono ciclici (vanno da <code>0</code> a <code>N − 1</code>, per un totale di <em>N</em> numeri).",
        "Se tutti gli ACK di una finestra vengono persi e il trasmettitore ritrasmette, il ricevitore (che ha già fatto scorrere avanti la propria finestra <em>W<sub>R</sub></em>) non deve confondere le vecchie PDU ritrasmesse con nuove PDU del ciclo successivo. Affinché le finestre <em>W<sub>T</sub></em> e <em>W<sub>R</sub></em> non si sovrappongano mai nello spazio dei numeri di sequenza, deve valere: <code>N ≥ W<sub>T</sub> + W<sub>R</sub></code> (ad esempio, per Stop &amp; Wait <em>W<sub>T</sub> = 1, W<sub>R</sub> = 1 ⇒ N ≥ 2</em>, protocollo a bit alternato)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 30,
      "title": "Efficienza di un protocollo di trasporto a finestra",
      "topic": "trasporto",
      "question": "In un protocollo di trasporto affidabile con una finestra di trasmissione di N PDU, detta L la lunghezza in bit della PDU, C la capacità della rete in bit/s e RTT il Round Trip Time in secondi, l'efficienza del protocollo è:",
      "options": [
        {
          "origKey": "a",
          "text": "(N × L / C) / RTT se N × L / C < RTT, altrimenti 1."
        },
        {
          "origKey": "b",
          "text": "(N × L / C) / RTT se L / C < RTT, altrimenti 1."
        },
        {
          "origKey": "c",
          "text": "(N × L / C) / [RTT + (L / C)] se N × L / C < RTT, altrimenti 1."
        },
        {
          "origKey": "d",
          "text": "N × L / C se N × L / C < RTT, altrimenti L / C."
        }
      ],
      "correctKey": "a",
      "refs": "Analisi prestazionale dei protocolli a finestra",
      "explanation": [
        "Il tempo necessario a trasmettere fisicamente una singola PDU lunga <em>L</em> bit su un canale di capacità <em>C</em> bit/s è <code>T<sub>tx</sub> = L/C</code>. Con una finestra di <em>N</em> PDU, il trasmettitore può inviare dati ininterrottamente per un tempo pari a <code>N · (L/C)</code> prima di doversi fermare in attesa del primo ACK, che impiega un tempo <em>RTT</em> per tornare indietro.",
        "L'efficienza η (frazione di tempo in cui il canale è effettivamente utilizzato) è quindi:<br><code>η = (N · L / C) / RTT</code><br>Se <code>N · (L/C) ≥ RTT</code>, il primo ACK arriva prima che il trasmettitore abbia finito di svuotare la finestra: il trasmettitore non si ferma mai e l'efficienza raggiunge il massimo possibile, pari a <strong>1 (100%)</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 31,
      "title": "Record DNS di tipo A",
      "topic": "applicazione",
      "question": "In un Record di tipo A del DNS (Domain Name System):",
      "options": [
        {
          "origKey": "a",
          "text": "Il campo name è il nome dell'host e il campo value è il suo indirizzo IP."
        },
        {
          "origKey": "b",
          "text": "Il campo name è il nome alias dell'host e il campo value è il nome autentico o 'canonico'."
        },
        {
          "origKey": "c",
          "text": "Il campo name è il nome dell'host e il campo value è il tempo per cui il suo indirizzo IP non cambierà di sicuro."
        },
        {
          "origKey": "d",
          "text": "Il campo name è il nome del server DNS di competenza e il campo value è il nome dell'host target."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1035",
      "explanation": [
        "I record del database DNS hanno la struttura <code>(name, value, type, ttl)</code>. Il <strong>Record di tipo A</strong> (<em>Address</em>) fornisce la traduzione diretta fondamentale: associa al nome canonico di un host (<code>name</code>, es. <code>web.unibs.it</code>) il suo indirizzo IPv4 (<code>value</code>)."
      ],
      "wrongReasons": "La ({{opt:b}}) descrive il record <code>CNAME</code>, la ({{opt:c}}) è inventata e la ({{opt:d}}) descrive il record <code>NS</code>.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 32,
      "title": "Cos'è il Dominio di Broadcast in Ethernet",
      "topic": "collegamento",
      "question": "In una rete Ethernet, quale porzione di rete rappresenta il Dominio di Broadcast?",
      "options": [
        {
          "origKey": "a",
          "text": "Quella a cui sono fisicamente collegati (tramite cavo o altro link fisico, oppure hub di livello 1) dei dispositivi di comunicazione in modo da avere una comunicazione diretta da tutti a tutti con l'invio di una singola trama."
        },
        {
          "origKey": "b",
          "text": "Quella in cui può essere inviata una trama senza usare l'ausilio di uno switch."
        },
        {
          "origKey": "c",
          "text": "Quella in cui può essere inviata una trama di livello 2 in broadcast con la garanzia che venga ricevuta da tutte le stazioni, salvo errori di trasmissione o perdita della trama in un dispositivo attivo (switch, hub, bridge, ecc)."
        },
        {
          "origKey": "d",
          "text": "Quella in cui possono venire risolte eventuali collisioni."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.1D / IEEE 802.3",
      "explanation": [
        "Il <strong>Dominio di Broadcast</strong> è l'intera porzione di rete locale raggiunta da una trama L2 avente come destinazione l'indirizzo broadcast (<code>FF:FF:FF:FF:FF:FF</code>). Gli <strong>switch</strong> (e gli hub) inoltrano le trame broadcast su tutte le loro porte, quindi tutti i dispositivi collegati a uno switch (o a più switch in cascata) appartengono allo stesso dominio di broadcast. Solo un <strong>router</strong> (Livello 3) blocca il broadcast di Livello 2."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 33,
      "title": "Ruoli nell'architettura Client / Server",
      "topic": "applicazione",
      "question": "L'architettura di servizio dominante in Internet è l'architettura Client/Server. In questa architettura:",
      "options": [
        {
          "origKey": "a",
          "text": "Il processo Client richiede al DNS di iniziare la comunicazione; il processo Server deve essere registrato nel sistema DNS."
        },
        {
          "origKey": "b",
          "text": "Il processo Client può iniziare la comunicazione solamente se il processo Server ha garantito l'accesso alla risorsa (URL) richiesta."
        },
        {
          "origKey": "c",
          "text": "Il processo Client inizia la comunicazione; il processo Server deve risiedere in un Data Center."
        },
        {
          "origKey": "d",
          "text": "Il processo Client inizia la comunicazione; il processo Server deve sempre essere in ascolto e risponde alla richiesta."
        }
      ],
      "correctKey": "d",
      "refs": "Architettura delle applicazioni di rete",
      "explanation": [
        "Per definizione architetturale, in una comunicazione tra due processi su Internet, il <strong>Client</strong> è il programma che avvia attivamente il contatto inviando la prima richiesta, mentre il <strong>Server</strong> è il programma sempre attivo e raggiungibile che attende le richieste e risponde fornendo il servizio."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 34,
      "title": "Durata della cache ARP",
      "topic": "collegamento",
      "question": "L'informazione memorizzata nella cache ARP (o tabella ARP -- Address Resolution Protocol) viene mantenuta approssimativamente:",
      "options": [
        {
          "origKey": "a",
          "text": "30 minuti."
        },
        {
          "origKey": "b",
          "text": "30 millisecondi."
        },
        {
          "origKey": "c",
          "text": "10 minuti."
        },
        {
          "origKey": "d",
          "text": "30 secondi."
        }
      ],
      "correctKey": "d",
      "refs": "Appunti del corso p. 35 / RFC 826",
      "explanation": [
        "Per evitare di inviare una richiesta ARP broadcast per ogni singolo pacchetto IP, gli host (e gli switch con Proxy ARP) salvano le associazioni IP–MAC risolte in una tabella temporanea (<strong>ARP cache</strong>). Poiché gli indirizzi IP possono essere riassegnati dinamicamente (es. via DHCP) o le schede di rete possono cambiare, queste voci scadono dopo un tempo breve, indicato negli appunti del corso in circa <strong>30 secondi</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 35,
      "title": "Chiusura gentile (gentle closure) della connessione TCP",
      "topic": "trasporto",
      "question": "La chiusura delle connessioni TCP con il flag di FIN (gentle closure):",
      "options": [
        {
          "origKey": "a",
          "text": "Avviene in modo coordinato sulle due half connections solo quando tutta l'informazione è stata trasferita in entrambe le direzioni."
        },
        {
          "origKey": "b",
          "text": "Avviene su iniziativa del server quando ha finito il trasferimento dell'informazione di interesse."
        },
        {
          "origKey": "c",
          "text": "Avviene su iniziativa del client quando ha finito il trasferimento dell'informazione di interesse."
        },
        {
          "origKey": "d",
          "text": "Avviene in modo indipendente sulle due half connections e non impedisce l'invio degli eventuali ACK residui, ad esempio in caso di perdita di pacchetti."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293",
      "explanation": [
        "Una connessione TCP è <strong>bidirezionale</strong> (composta da due flussi indipendenti: da A verso B e da B verso A). Quando A ha finito di inviare dati, manda un segmento con il flag <code>FIN = 1</code>, che B conferma con un <code>ACK</code>. Da quel momento la direzione <em>A → B</em> è chiusa, ma B può ancora continuare a trasmettere dati ad A (e A può continuare a mandare ACK per riscontrarli) finché anche B non invierà il proprio <code>FIN</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 36,
      "title": "Quando avviene la consegna diretta di un datagramma IP",
      "topic": "rete",
      "question": "La consegna diretta di un datagramma IP avviene quando:",
      "options": [
        {
          "origKey": "a",
          "text": "Sorgente e destinazione sono collegati allo stesso switch."
        },
        {
          "origKey": "b",
          "text": "Sorgente e destinazione si trovano nella stessa Subnet."
        },
        {
          "origKey": "c",
          "text": "Sorgente e destinazione conoscono i rispettivi indirizzi IP."
        },
        {
          "origKey": "d",
          "text": "Sorgente e destinazione si trovano nella stessa LAN."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 791, RFC 950",
      "explanation": [
        "Prima di spedire un datagramma IP, l'host sorgente applica la propria Subnet Mask (AND logico bit a bit) sia al proprio IP sia all'IP di destinazione. Se il <strong>NetID</strong> risultante è identico, significa che sorgente e destinazione appartengono alla <strong>stessa sottorete (Subnet)</strong>: avviene quindi la <strong>consegna diretta</strong> (l'host risolve il MAC del destinatario via ARP e gli invia direttamente la trama L2, senza passare per alcun router)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 37,
      "title": "La tecnica del Character Stuffing (Livello 2)",
      "topic": "collegamento",
      "question": "La funzione di framing a livello 2 serve a delimitare le trame preparandole per la trasmissione a livello fisico. Come funziona la tecnica \"character stuffing\"?",
      "options": [
        {
          "origKey": "a",
          "text": "Inserisce all'inizio e alla fine di una trama un carattere speciale, ad esempio DLE (Data Link Escape), e se per caso nel payload della trama si trova lo stesso carattere allora viene duplicato dal trasmettitore, ed il ricevitore se identifica una coppia DLE-DLE cancella la seconda prima di consegnare i dati al livello superiore."
        },
        {
          "origKey": "b",
          "text": "La trama inizia con una sequenza di sincronizzazione seguita da un carattere speciale noto come FrameInit, la trama finisce con un silenzio quando non ci sono più dati da trasmettere."
        },
        {
          "origKey": "c",
          "text": "Inserisce all'inizio e alla fine di una trama un carattere speciale, ad esempio DLE (Data Link Escape), e se per caso nel payload della trama si trova lo stesso carattere la trama viene conclusa e se ne inizia un'altra per non avere ambiguità."
        },
        {
          "origKey": "d",
          "text": "Inserisce all'inizio e alla fine di una trama due caratteri speciali che ha preventivamente concordato in una fase di handshake con il ricevitore."
        }
      ],
      "correctKey": "a",
      "refs": "Framing a Livello Data Link",
      "explanation": [
        "Il livello fisico trasmette un flusso continuo e indifferenziato di bit. Il Livello 2 deve delimitare dove inizia e dove finisce ogni trama (<strong>framing</strong>). Con il <strong>Character Stuffing</strong> si usano caratteri speciali di controllo (es. <code>DLE</code>) per marcare inizio e fine trama; per evitare che un byte uguale a <code>DLE</code> presente casualmente nei dati utente venga scambiato per la fine della trama, il trasmettitore lo raddoppia (<code>DLE-DLE</code>) e il ricevitore rimuove il duplicato."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 38,
      "title": "Struttura dell'intestazione delle richieste HTTP",
      "topic": "applicazione",
      "question": "La struttura dell'intestazione (header) delle richieste HTTP è (&lt;SP&gt; rappresenta uno spazio):",
      "options": [
        {
          "origKey": "a",
          "text": "È formata da campi testuali della forma: <code>&lt;tag&gt;:&lt;SP&gt;&lt;valore&gt;CRLF</code> tranne che per la prima riga che ha la forma fissa: <code>&lt;metodo&gt;&lt;SP&gt;&lt;URL&gt;&lt;SP&gt;&lt;versione&gt;CRLF</code>"
        },
        {
          "origKey": "b",
          "text": "Non ha una struttura fissa, dipende dal costrutto HTML che si vuole trasferire."
        },
        {
          "origKey": "c",
          "text": "È formata da campi binari di dimensione fissa per velocizzare l'elaborazione."
        },
        {
          "origKey": "d",
          "text": "È formata da campi testuali descrittivi con un formato compatibile con XML, così è facile da parsificare."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9112",
      "explanation": [
        "Un messaggio di richiesta HTTP (inviato dal browser al server) inizia sempre con la <em>request-line</em> (es. <code>GET /index.html HTTP/1.1\\r\\n</code>), seguita da un numero variabile di righe di intestazione (<em>header fields</em>) nella forma <code>Nome-Campo: Valore\\r\\n</code> e chiusa da una riga vuota (<code>CRLF</code>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 39,
      "title": "Le tre funzioni fondamentali di una rete di telecomunicazioni",
      "topic": "fondamenti",
      "question": "Le tre funzioni fondamentali di una rete di telecomunicazione sono:",
      "options": [
        {
          "origKey": "a",
          "text": "Instradamento, Comunicazione, Inoltro."
        },
        {
          "origKey": "b",
          "text": "Trasmissione, Codifica, Commutazione."
        },
        {
          "origKey": "c",
          "text": "Segnalazione, Apertura di un canale, Trasferimento dell'informazione."
        },
        {
          "origKey": "d",
          "text": "Trasmissione, Commutazione, Segnalazione."
        }
      ],
      "correctKey": "d",
      "refs": "ITU-T / Appunti del corso p. 4",
      "explanation": [
        "All'interno di una rete TLC operano tre funzioni fondamentali:<br>1. <strong>Trasmissione:</strong> trasferimento fisico dei segnali che portano informazione da un punto all'altro.<br>2. <strong>Commutazione:</strong> interconnessione di canali e spostamento delle unità dati da un ingresso a un'uscita dei nodi (router/switch).<br>3. <strong>Segnalazione:</strong> scambio di informazioni di controllo per gestire la rete (apertura/chiusura connessioni, controllo errori, TTL, ecc.)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 40,
      "title": "Tempo minimo di trasferimento di un singolo oggetto in HTTP",
      "topic": "applicazione",
      "question": "Nel caso in cui una sessione HTTP trasferisca un singolo oggetto, chiamati RTT il Round Trip Time tra client e server e T<sub>x</sub> il tempo necessario a trasmettere l'oggetto, il tempo minimo di trasferimento è:",
      "options": [
        {
          "origKey": "a",
          "text": "(3RTT + T<sub>x</sub>). Un RTT serve per aprire la connessione TCP, un RTT serve a inviare la richiesta dell'oggetto (che supponiamo molto piccola e quindi con un tempo di trasmissione trascurabile) e a ricevere la risposta positiva (200 OK) dal server seguito immediatamente dalla trasmissione dell'oggetto, che dura T<sub>x</sub>, il terzo RTT serve per l'acknowledgment di ricezione dell'oggetto."
        },
        {
          "origKey": "b",
          "text": "(2RTT + T<sub>x</sub>). Un RTT serve per aprire la connessione TCP, un RTT serve a inviare la richiesta dell'oggetto (che supponiamo molto piccola e quindi con un tempo di trasmissione trascurabile) e a ricevere la risposta positiva (200 OK) dal server seguita immediatamente dalla trasmissione dell'oggetto, che dura T<sub>x</sub>."
        },
        {
          "origKey": "c",
          "text": "(RTT + N(RTT + T<sub>x</sub>/N)). Un RTT serve per aprire la connessione TCP, gli altri N RTT servono a trasmettere gli N segmenti in cui TCP divide l'oggetto per rispettare la MTU a livello IP e ricevere il relativo ACK, mentre ovviamente ciascun segmento impiega T<sub>x</sub>/N per la trasmissione."
        },
        {
          "origKey": "d",
          "text": "(RTT + T<sub>x</sub>). Un RTT serve per aprire la connessione TCP e inviare la richiesta dell'oggetto (che supponiamo molto piccola e quindi con un tempo di trasmissione trascurabile), segue la risposta positiva (200 OK) del server seguita immediatamente dalla trasmissione dell'oggetto, che dura T<sub>x</sub>."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9112, RFC 9293",
      "explanation": [
        "Per scaricare un oggetto via HTTP servono almeno <code>2 · RTT</code> più il tempo di trasmissione dell'oggetto (<code>T<sub>x</sub></code>):",
        "<strong>1. Primo RTT:</strong> handshake TCP (<code>SYN → SYN-ACK</code>) per aprire la connessione logica.",
        "<strong>2. Secondo RTT + T<sub>x</sub>:</strong> il client invia l'<code>ACK</code> insieme alla richiesta <code>HTTP GET</code> (impiega <code>0.5 · RTT</code> ad arrivare), e il server inizia subito a trasmettere la risposta + l'oggetto (il primo bit impiega <code>0.5 · RTT</code> a tornare, e l'intero file richiede <code>T<sub>x</sub></code> per essere trasmesso). Totale = <code>2 · RTT + T<sub>x</sub></code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 41,
      "title": "Gerarchia dei server autoritativi nel DNS",
      "topic": "applicazione",
      "question": "Nel DNS (Domain Name System):",
      "options": [
        {
          "origKey": "a",
          "text": "Ogni dominio deve avere almeno un authoritative server, che deve avere l'indirizzo dell'authoritative server di tutti i domini a cui esso è subordinato."
        },
        {
          "origKey": "b",
          "text": "Ogni dominio deve avere almeno un authoritative server, che deve avere l'indirizzo degli authoritative server dei domini subordinati, se presenti."
        },
        {
          "origKey": "c",
          "text": "Non è necessario che ogni dominio debba avere un authoritative server, purché il server DNS locale abbia l'indirizzo dei server authoritative dei domini subordinati, se presenti."
        },
        {
          "origKey": "d",
          "text": "Non è necessario che ogni dominio debba avere un authoritative server, purché il server DNS locale abbia l'indirizzo del server authoritative del TLD a cui il dominio è subordinato."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 1034",
      "explanation": [
        "L'albero DNS funziona per delega dall'alto verso il basso (da destra verso sinistra nel nome a dominio, es. <code>.it → unibs.it → ing.unibs.it</code>). Ogni livello conosce solo il livello immediatamente subordinato: i server Radice conoscono i server TLD (<code>.it</code>), i server TLD conoscono gli authoritative server dei domini registrati (<code>unibs.it</code>), e questi ultimi conoscono eventuali sottodomini subordinati tramite record <code>NS</code> e <em>glue records</em>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 42,
      "title": "Definizione di BSS (Basic Service Set) in 802.11 (Wi-Fi)",
      "topic": "collegamento",
      "question": "Nel protocollo 802.11 si definisce BSS (Basic Service Set):",
      "options": [
        {
          "origKey": "a",
          "text": "Un insieme di stazioni che usano lo stesso canale e le stesse risorse fisiche e logiche per comunicare tra loro, ma solo se non c'è un Access Point (AP) per l'accesso a Internet, altrimenti si chiama ESS (Extended Service Set)."
        },
        {
          "origKey": "b",
          "text": "L'insieme di tutte le stazioni collegate a un Access Point (AP)."
        },
        {
          "origKey": "c",
          "text": "Un insieme di stazioni che usano lo stesso canale e le stesse risorse fisiche e logiche per comunicare tra loro; un BSS si dice infrastrutturato se esiste una stazione speciale detta Access Point (AP) che interconnette il BSS verso altre reti di tipo LAN oppure direttamente a un router per l'accesso a Internet."
        },
        {
          "origKey": "d",
          "text": "L'area fisica coperta dal segnale di un Access Point (AP)."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.11",
      "explanation": [
        "Nel Wi-Fi (IEEE 802.11), la cella elementare di rete si chiama <strong>BSS (Basic Service Set)</strong>: è il gruppo di stazioni (STA) che condividono lo stesso canale radio. Può essere isolato (IBSS o rete ad-hoc, senza Access Point) oppure <strong>infrastrutturato</strong> quando è presente un <strong>Access Point (AP)</strong> che fa da ponte verso una rete cablata (Distribution System) o verso Internet. Più BSS collegati formano un <strong>ESS (Extended Service Set)</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 43,
      "title": "Protocolli usati nella posta elettronica via Web (webmail)",
      "topic": "applicazione",
      "question": "Nel sistema di posta elettronica di Internet, quando si usa un \"web-service\", e non un client di posta locale, quali protocolli vengono usati?",
      "options": [
        {
          "origKey": "a",
          "text": "SMTP tra server sia per inviare che per ricevere messaggi, e anche dal browser per accedere alla casella di posta."
        },
        {
          "origKey": "b",
          "text": "Gli utenti configurano il proprio server di posta dal sito web per decidere il protocollo tra SMTP, IMAP e POP da usare tra server sia per inviare che per ricevere messaggi."
        },
        {
          "origKey": "c",
          "text": "SMTP tra server sia per inviare che per ricevere messaggi; gli utenti visualizzano e gestiscono la posta direttamente sul server con un browser usando quindi HTTP."
        },
        {
          "origKey": "d",
          "text": "SMTP tra server sia per inviare che per ricevere messaggi; POP oppure IMAP dal browser per creare la copia locale della casella di posta sul dispositivo dell'utente."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 5321, RFC 9110",
      "explanation": [
        "Quando usi un servizio Web (come Gmail o la webmail universitaria da browser), non hai un client di posta locale che scarica le email tramite POP3 o IMAP: il tuo browser dialoga direttamente con il server Web del provider usando <strong>HTTP/HTTPS</strong>, mentre lo scambio delle email tra i vari server di posta su Internet continua ad avvenire tramite <strong>SMTP</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 44,
      "title": "Protocolli usati nella posta elettronica con client locale (User Agent)",
      "topic": "applicazione",
      "question": "Nel sistema di posta elettronica di Internet, quando si usa un client di posta locale e non un \"web-service\", vengono usati due diversi protocolli: SMTP, e POP oppure IMAP. Qual è la configurazione corretta del sistema?",
      "options": [
        {
          "origKey": "a",
          "text": "SMTP per inviare messaggi; POP oppure IMAP per riceverli."
        },
        {
          "origKey": "b",
          "text": "SMTP tra server sia per inviare che per ricevere messaggi, e dagli User Agent per inviare i messaggi; POP oppure IMAP dagli User Agent per ricevere i messaggi."
        },
        {
          "origKey": "c",
          "text": "SMTP tra server sia per inviare che per ricevere messaggi; POP oppure IMAP dagli User Agent per ricevere e inviare i messaggi."
        },
        {
          "origKey": "d",
          "text": "SMTP tra server sia per inviare che per ricevere messaggi, e dagli User Agent per inviare i messaggi se usano POP per riceverli; se uno User Agent usa IMAP lo usa sia per ricevere che per inviare i messaggi."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 5321, RFC 1939, RFC 9051",
      "explanation": [
        "Con un programma client installato sul PC o sullo smartphone (es. Thunderbird, Outlook), l'invio dell'email dal client al proprio server di posta e il trasferimento tra server avvengono tramite <strong>SMTP</strong> (<em>push</em>). Per scaricare e leggere le email ricevute dalla propria casella sul server, il client usa invece <strong>POP3</strong> oppure <strong>IMAP</strong> (<em>pull</em>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 45,
      "title": "Limiti del NAT verso le connessioni entranti e il P2P",
      "topic": "rete",
      "question": "Nell'ambito dell'utilizzo di un NAT (Network Address Translator):",
      "options": [
        {
          "origKey": "a",
          "text": "Le funzioni di NAT sono spesso accoppiate alle funzioni di inoltro tipiche di un router ed a ulteriori funzioni di gestione del traffico a livello applicativo (ad esempio, firewall)."
        },
        {
          "origKey": "b",
          "text": "Il NAT è più efficiente di un router per l'inoltro, grazie al fatto che salva informazioni di stato relative alle connessioni che lo attraversano."
        },
        {
          "origKey": "c",
          "text": "In generale il NAT non crea problemi alle applicazioni P2P (peer-to-peer) perché per tali applicazioni il NAT è trasparente di default."
        },
        {
          "origKey": "d",
          "text": "Con NAT si possono instaurare connessioni da un indirizzo della rete privata verso la rete pubblica, ma senza ulteriori meccanismi (ad es. STUN o TURN) un client con indirizzo IP pubblico NON può instaurare una connessione verso server con indirizzi privati."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 3022, RFC 5389",
      "explanation": [
        "Il <strong>NAT</strong> (<em>Network Address Translation</em>) crea dinamicamente una voce nella propria tabella di traduzione <em>solo</em> quando un host interno (con IP privato) invia un pacchetto verso l'esterno. Se un host esterno su Internet prova a contattare per primo un dispositivo dietro NAT, il NAT non ha alcuna mappatura in tabella e non sa a quale IP privato inoltrare il pacchetto (problema tipico delle applicazioni <strong>P2P</strong>, risolvibile solo con server di appoggio esterni come <strong>STUN</strong> o <strong>TURN</strong>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 46,
      "title": "Definizione di Authoritative Server (Server di competenza) nel DNS",
      "topic": "applicazione",
      "question": "Nella gerarchia della base dati del DNS (Domain Name System) si chiama server di competenza (authoritative server):",
      "options": [
        {
          "origKey": "a",
          "text": "Il server che ha la responsabilità amministrativa di uno specifico dominio, ad esempio mycompany.com, e quindi è la fonte primaria delle informazioni nel DNS relative a quel dominio."
        },
        {
          "origKey": "b",
          "text": "Il server che viene configurato dal DHCP per consentire agli host la risoluzione dei nomi a dominio, e quindi ha la competenza per risolvere gli indirizzi di tutto Internet per gli host di uno specifico dominio, ad esempio mycompany.com."
        },
        {
          "origKey": "c",
          "text": "Tutti i server TLD (Top Level Domain), perché hanno la competenza e l'autorità di re-dirigere le richieste verso i server locali che consentono la traduzione finale degli FQDN (Fully Qualified Domain Name)."
        },
        {
          "origKey": "d",
          "text": "I server, o gruppo di server, radice che ha la competenza per una delle 13 aree in cui sono suddivisi i nomi di Internet."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1034",
      "explanation": [
        "Mentre i server DNS locali operano solo come <em>cache</em> temporanee, il <strong>server di competenza (authoritative)</strong> è il server ufficiale gestito dall'organizzazione proprietaria del dominio, in cui sono memorizzati i record originali (di tipo <code>A</code>, <code>MX</code>, <code>NS</code>, <code>CNAME</code>) per tutti gli host appartenenti a quel dominio."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 47,
      "title": "Caratteristica di IPv4 eliminata in IPv6",
      "topic": "rete",
      "question": "Quale caratteristica di IPv4 non viene di fatto implementata in IPv6?",
      "options": [
        {
          "origKey": "a",
          "text": "La frammentazione, che in IPv6 viene demandata alla Path MTU Discovery."
        },
        {
          "origKey": "b",
          "text": "L'indirizzamento unicast, sostituito in IPv6 dall'indirizzamento anycast (ricezione da almeno una interfaccia del nodo destinazione)."
        },
        {
          "origKey": "c",
          "text": "Gli strumenti di sicurezza (IPSec per IPv4), che in IPv6 vengono demandati ai livelli superiori (ad esempio TLS)."
        },
        {
          "origKey": "d",
          "text": "Le opzioni aggiuntive negli header, in IPv6 l'header è di lunghezza fissa e non estendibile."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 8200, RFC 8201",
      "explanation": [
        "In IPv4 i router intermedi potevano spezzare (frammentare) un datagramma troppo grande per la MTU del collegamento successivo, creando problemi di prestazioni e riassemblaggio. In <strong>IPv6</strong> la frammentazione lungo il percorso da parte dei router è <strong>categoricamente proibita</strong>: se un pacchetto è troppo grande, il router lo scarta e invia al mittente un messaggio ICMPv6 <em>Packet Too Big</em> (meccanismo di <strong>Path MTU Discovery</strong>, RFC 8201), affinché sia la sorgente a inviare pacchetti più piccoli."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 48,
      "title": "Funzionamento dettagliato dei Cookies",
      "topic": "applicazione",
      "question": "Quale delle seguenti affermazioni sui Cookies è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Tutti i Cookies devono essere espressamente eliminati dal browser, altrimenti restano validi per sempre (almeno finché il sito web e il browser del client esistono)."
        },
        {
          "origKey": "b",
          "text": "I Cookies non possono consentire di mantenere aperta una sessione utente tra diverse visite (evitando il reinserimento della password, per esempio), perché non sono stati pensati per applicazioni di sicurezza come il login remoto."
        },
        {
          "origKey": "c",
          "text": "I Cookies identificano lo stato di una transazione tra un browser ed un sito web, sono settati dal server sul client nella prima risposta HTTP, e vengono inviati dal client verso il server ogniqualvolta il browser visita lo stesso sito web."
        },
        {
          "origKey": "d",
          "text": "I Cookies identificano lo stato di una transazione tra un browser ed un sito web, sono settati dal server sul client durante l'handshake e riscontrati dal client nella prima richiesta HTTP, e vengono inviati dal server verso il client ogniqualvolta il browser visita lo stesso sito web."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 6265",
      "explanation": [
        "Alla prima visita di un sito, il server invia nell'intestazione della risposta HTTP una riga <code>Set-Cookie: ID</code>. Il browser salva questo codice sul dispositivo dell'utente e, a ogni visita successiva allo stesso dominio, lo reinvia al server nell'intestazione della richiesta HTTP (<code>Cookie: ID</code>), consentendo al sito di riconoscere l'utente."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 49,
      "title": "Significato operativo della Capacità di un canale (Shannon)",
      "topic": "fondamenti",
      "question": "Quale di queste affermazioni è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Il rate R di una trasmissione deve essere maggiore della capacità C del canale per garantire (in teoria) che esista un meccanismo per il recupero dei bit in ricezione senza errori."
        },
        {
          "origKey": "b",
          "text": "La capacità C di un canale individua il massimo rate R per il quale è garantito (in teoria) che esista un meccanismo per la decodifica dell'informazione in ricezione senza errori."
        },
        {
          "origKey": "c",
          "text": "Il rate R di una trasmissione è pari alla capacità C del canale quando la banda B del canale trasmissivo è utilizzata interamente."
        },
        {
          "origKey": "d",
          "text": "La capacità C di un canale individua il massimo rate R per il quale è teoricamente possibile occupare una banda B del canale trasmissivo pari a R."
        }
      ],
      "correctKey": "b",
      "refs": "Teorema di Shannon-Hartley",
      "explanation": [
        "Il teorema di Shannon-Hartley stabilisce una soglia netta: finché il tasso di trasmissione (rate <em>R</em>, in bit/s) è <strong>minore o uguale alla capacità C</strong>, esiste teoricamente un codice correttore d'errore che permette di trasmettere dati con probabilità d'errore arbitrariamente piccola (senza errori). Se <em>R &gt; C</em>, nessun sistema di codifica potrà mai evitare gli errori."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 50,
      "title": "Funzione della ARP cache",
      "topic": "collegamento",
      "question": "Qual è la funzione della ARP cache?",
      "options": [
        {
          "origKey": "a",
          "text": "Serve a tener traccia (temporanea) delle corrispondenze note tra indirizzo MAC e indirizzo IP, in questo modo evita di mandare una trama ad un indirizzo IP errato o inesistente."
        },
        {
          "origKey": "b",
          "text": "Serve a velocizzare il processo di binding tra indirizzo MAC e indirizzo IP, perché il processo di costruzione della cache non necessita del processo di ARP request/response."
        },
        {
          "origKey": "c",
          "text": "Serve a tener traccia (temporanea) delle corrispondenze note tra indirizzo MAC e indirizzo IP, evitando di ripetere la risoluzione per un pacchetto IP il cui corrispondente indirizzo MAC è già in cache."
        },
        {
          "origKey": "d",
          "text": "Serve a velocizzare il processo di binding tra indirizzo MAC e indirizzo IP, perché il server che contiene l'ARP cache comunica preventivamente le corrispondenze tra indirizzo MAC e indirizzo IP a lui note."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 826",
      "explanation": [
        "Senza cache, per inviare un file composto da migliaia di pacchetti IP allo stesso destinatario, l'host dovrebbe inviare migliaia di richieste ARP broadcast. Salvando temporaneamente (per circa 30 secondi) l'associazione IP–MAC nella <strong>ARP cache</strong>, l'host risolve l'indirizzo solo per il primo pacchetto e riutilizza subito il MAC per tutti i successivi."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 51,
      "title": "Funzione del numero di porta (16 bit) a livello trasporto",
      "topic": "trasporto",
      "question": "Qual è la funzione della porta, rappresentata da un numero di 16 bit?",
      "options": [
        {
          "origKey": "a",
          "text": "Identifica il processo di livello applicativo che ha invocato l'entità di trasporto. Un processo può essere associato a più porte."
        },
        {
          "origKey": "b",
          "text": "Identifica l'entità di trasporto invocata da un processo di livello applicativo. Ogni porta è associata ad un particolare protocollo di livello applicativo."
        },
        {
          "origKey": "c",
          "text": "Identifica il protocollo di livello applicativo utilizzato da un processo. Ogni porta è associata ad un particolare protocollo."
        },
        {
          "origKey": "d",
          "text": "Identifica il processo di livello applicativo che ha invocato l'entità di trasporto. L'identificazione tra processo e porta deve essere uno-a-uno."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 768, RFC 9293",
      "sourceNote": "Corretto il refuso di battitura nell'opzione originale ('ha ifai nvocato' → 'ha invocato').",
      "explanation": [
        "L'indirizzo IP identifica l'interfaccia di rete dell'host, ma su un computer girano contemporaneamente decine di programmi. Le <strong>porte</strong> (numeri interi a 16 bit, da <code>0</code> a <code>65535</code>) identificano i punti di accesso (<em>socket</em>) dei singoli <strong>processi applicativi</strong> sul livello trasporto, permettendo la multiplazione e demultiplazione dei flussi. Un singolo processo (es. un browser con più schede aperte) può aprire più porte effimere contemporaneamente."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 52,
      "title": "Caratteristiche funzionali principali del protocollo HTTP",
      "topic": "applicazione",
      "question": "Quali sono le caratteristiche funzionali principali del protocollo HTTP?",
      "options": [
        {
          "origKey": "a",
          "text": "Il client (browser) apre una o più connessioni TCP con la porta 80 del server (web server), avviene uno scambio di messaggi HTTP. Le connessioni vengono chiuse dal client o dal server in funzione della dinamica dell'applicazione, in genere con un \"reset\". HTTP, al contrario di TCP, è un protocollo che non mantiene informazioni di stato."
        },
        {
          "origKey": "b",
          "text": "Il client (browser) apre una connessione TCP dalla porta 80 con una porta effimera del server (web server), avviene uno scambio di messaggi HTTP, e poi la connessione viene chiusa dal server. HTTP, come TCP, è un protocollo che mantiene informazioni di stato per riscontrare gli oggetti ricevuti."
        },
        {
          "origKey": "c",
          "text": "Il client (browser) apre una connessione TCP dalla porta 80 con una porta effimera del server (web server), avviene uno scambio di messaggi HTTP, e poi la connessione viene chiusa dal server. HTTP, al contrario di TCP, è un protocollo che non mantiene informazioni di stato."
        },
        {
          "origKey": "d",
          "text": "Il client (browser) apre una connessione TCP con la porta 80 del server (web server), avviene uno scambio di messaggi HTTP, e poi la connessione viene chiusa quando la ricezione degli oggetti viene confermata dal client. HTTP, come TCP, è un protocollo che mantiene informazioni di stato per riscontrare gli oggetti ricevuti."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9110, RFC 9112",
      "explanation": [
        "Il client contatta la porta <em>well-known</em> <code>80</code> del web server aprendo una o più connessioni TCP (affidabili e con stato). Sopra di esse viaggiano i messaggi HTTP, che invece è un protocollo <strong>stateless</strong> (non conserva memoria delle richieste precedenti)."
      ],
      "wrongReasons": "La porta <code>80</code> è del <em>server</em>, mentre il client usa una porta effimera <code>&gt; 1024</code> ({{opt:b}}, {{opt:c}}); HTTP non mantiene informazioni di stato ({{opt:b}}, {{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 53,
      "title": "Rapporto tra livello Fisico e livello Data Link",
      "topic": "collegamento",
      "question": "Quale tra le seguenti affermazioni descrive meglio il rapporto tra livello fisico e livello data link?",
      "options": [
        {
          "origKey": "a",
          "text": "Il livello Data-Link utilizza i servizi offerti dal livello fisico (essenzialmente, la trasmissione fisica dei bit), ma in accordo con la separazione logica tra livelli il progetto del livello Data-Link è indipendente dal particolare livello fisico sottostante."
        },
        {
          "origKey": "b",
          "text": "Il livello Data-Link organizza logicamente il flusso di bit trasmesso a livello fisico, e generalmente ciò comporta la trasmissione di più bit rispetto a quanto strettamente necessario per il payload."
        },
        {
          "origKey": "c",
          "text": "Dal punto di vista della rilevazione di errore, il livello fisico si occupa della rilevazione di errori a livello di bit (ad esempio, osservando violazioni della codifica di linea), quello Data-Link a livello di trama."
        },
        {
          "origKey": "d",
          "text": "Il livello fisico incapsula le trame usando specifici header (ad esempio, Start Of Frame) e spaziandole con periodi di silenzio (ad esempio, Inter Frame Gap) per poterle differenziare in ricezione."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802",
      "explanation": [
        "Il livello <strong>Fisico</strong> fornisce al livello superiore un flusso grezzo e continuo di bit (0 e 1). Il livello <strong>Data Link</strong> organizza questo flusso in unità strutturate (<strong>trame/frame</strong>) aggiungendo bit di controllo (<em>overhead</em>): preamboli di sincronizzazione, indirizzi MAC, campi lunghezza e bit di CRC per la rilevazione degli errori."
      ],
      "wrongReasons": "In realtà il Livello 2 <em>non</em> è totalmente indipendente dal mezzo fisico sottostante ({{opt:a}}); il framing e gli spazi tra trame sono compiti del Livello 2, non del livello fisico ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 54,
      "title": "Affermazione SBAGLIATA sulle applicazioni di Internet",
      "topic": "applicazione",
      "question": "Quale tra le seguenti affermazioni sulle applicazioni di Internet è SBAGLIATA?",
      "options": [
        {
          "origKey": "a",
          "text": "Gli eventuali requisiti di privacy nelle applicazioni sono più facili da raggiungere se le applicazioni sono in cloud rispetto a quelle con architettura peer-to-peer (ogni peer rinuncia di fatto alla privacy rispetto agli altri)."
        },
        {
          "origKey": "b",
          "text": "Le applicazioni real-time non possono tollerare ritardi, ma possono talvolta tollerare perdite di dati e scarso throughput."
        },
        {
          "origKey": "c",
          "text": "Le applicazioni di trasferimento dati (come FTP) non possono tollerare la perdita di dati, ma possono talvolta tollerare un lieve ritardo e scarso throughput."
        },
        {
          "origKey": "d",
          "text": "Le applicazioni di instant messaging e la posta elettronica hanno in generale requisiti di ritardo e throughput non troppo stringenti, ma non possono tollerare la perdita di dati."
        }
      ],
      "correctKey": "a",
      "refs": "Requisiti delle applicazioni di rete",
      "explanation": [
        "La domanda chiede quale affermazione sia <strong>falsa/sbagliata</strong>. La ({{opt:a}}) è falsa perché nel modello Cloud (evoluzione del Client/Server) l'utente carica ed elabora i propri dati su server remoti gestiti da terze parti, cedendo loro il controllo sui dati. Le altre tre affermazioni ({{opt:b}}, {{opt:c}}, {{opt:d}}) descrivono invece correttamente i requisiti di ritardo e perdita delle applicazioni real-time, FTP e messaggistica/email."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 55,
      "title": "Valori della MTU (Maximum Transmission Unit)",
      "topic": "rete",
      "question": "Quali valori può assumere la MTU?",
      "options": [
        {
          "origKey": "a",
          "text": "Il valore minimo è 576B, lo standard di fatto è 1500B (MTU di Ethernet)."
        },
        {
          "origKey": "b",
          "text": "Il valore minimo è 576B, lo standard di fatto è 1538B (MTU di Ethernet)."
        },
        {
          "origKey": "c",
          "text": "Il valore minimo è 64B (per permettere a CSMA/CD di Ethernet di funzionare), lo standard di fatto è 1538B (MTU di Ethernet)."
        },
        {
          "origKey": "d",
          "text": "Il valore minimo è 64B (per permettere a CSMA/CD di Ethernet di funzionare), lo standard di fatto è 1500B (MTU di Ethernet)."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 791, IEEE 802.3",
      "explanation": [
        "La <strong>MTU</strong> è la dimensione massima del <strong>payload (dati)</strong> che può essere trasportato all'interno di una singola trama di Livello 2. Lo <strong>standard di fatto è 1500 byte</strong> (payload massimo di una trama Ethernet IEEE 802.3), mentre <strong>576 byte</strong> è la dimensione minima del datagramma IPv4 che ogni host deve poter ricevere e riassemblare secondo lo standard RFC 791."
      ],
      "wrongReasons": "64 byte è la dimensione <em>minima</em> di una trama Ethernet per far funzionare CSMA/CD, non la MTU; 1538 byte include anche header e trailer Ethernet, mentre la MTU riguarda il payload.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 56,
      "title": "Caratteristiche dell'header IPv4",
      "topic": "rete",
      "question": "Quali delle seguenti affermazioni sull'header IP è VERA?",
      "options": [
        {
          "origKey": "a",
          "text": "Il campo IP destinazione viene aggiornato a ogni inoltro, mettendo l'indirizzo del Next-Hop."
        },
        {
          "origKey": "b",
          "text": "Il campo TTL viene decrementato solo alla destinazione."
        },
        {
          "origKey": "c",
          "text": "La lunghezza complessiva dell'header IP, compresa di eventuali opzioni, deve essere un multiplo intero di 32 bit."
        },
        {
          "origKey": "d",
          "text": "Il campo checksum consente la rilevazione di errori sull'intero datagramma, incluso il payload."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791",
      "explanation": [
        "L'intestazione IPv4 ha una parte fissa di 20 byte (5 righe da 32 bit) più eventuali opzioni. Il campo <strong>IHL</strong> (<em>Internet Header Length</em>, 4 bit) misura la lunghezza dell'header in <strong>parole da 32 bit</strong> (4 byte): per questo motivo l'header (tramite l'aggiunta di bit di <em>padding</em>) deve sempre essere un <strong>multiplo intero di 32 bit</strong>."
      ],
      "wrongReasons": "L'IP destinazione non cambia mai lungo il percorso, cambiano solo gli indirizzi MAC ({{opt:a}}); il TTL viene decrementato ad ogni hop (router), non solo a destinazione ({{opt:b}}); il checksum IP controlla <em>solo l'header</em>, non il payload ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 57,
      "title": "Periodo di vulnerabilità T_v nello Slotted Aloha",
      "topic": "collegamento",
      "question": "Si consideri una generica trama F e sia t<sub>0</sub> l'istante di inizio della trasmissione della trama F. Si ricordi la definizione di tempo di vulnerabilità T<sub>v</sub> per una trama F, ovvero l'intervallo temporale all'interno del quale la generazione di una trama da parte di un'altra stazione porta ad una collisione. Nel protocollo slotted Aloha con slot di durata temporale T, quanto vale T<sub>v</sub>?",
      "options": [
        {
          "origKey": "a",
          "text": "T<sub>v</sub> = T. In particolare la trama considerata collide con tutte le trame generate nello slot (di durata T) precedente al tempo t<sub>0</sub>."
        },
        {
          "origKey": "b",
          "text": "T<sub>v</sub> = 2T. In particolare la trama considerata collide con tutte le trame generate nell'intervallo T di trasmissione della trama stessa, e con quelle generate nello slot precedente."
        },
        {
          "origKey": "c",
          "text": "T<sub>v</sub> = T/2. In particolare la trama considerata collide solamente con le trame generate prima di t<sub>0</sub>, ma non con quelle generate nella prima parte dello slot precedente perché sono già state trasmesse."
        },
        {
          "origKey": "d",
          "text": "T<sub>v</sub> = T. In particolare la trama considerata collide con tutte le trame generate nell'intervallo T di trasmissione della trama stessa, quindi tra t<sub>0</sub> e t<sub>0</sub>+T."
        }
      ],
      "correctKey": "a",
      "refs": "Analisi Aloha / Slotted Aloha",
      "explanation": [
        "Nell'<strong>Aloha puro</strong>, una trama trasmessa all'istante <em>t<sub>0</sub></em> collide con qualsiasi altra trama iniziata tra <em>t<sub>0</sub> − T</em> e <em>t<sub>0</sub> + T</em>, quindi il periodo di vulnerabilità è <code>2T</code>.",
        "Nello <strong>Slotted Aloha</strong>, il tempo è diviso in slot discreti di durata <em>T</em> e le stazioni possono trasmettere <em>solo all'inizio di uno slot</em>. Affinché una trama trasmessa allo slot che inizia in <em>t<sub>0</sub></em> subisca una collisione, un'altra stazione deve aver generato un pacchetto durante lo <strong>slot precedente</strong> (tra <em>t<sub>0</sub> − T</em> e <em>t<sub>0</sub></em>) per poi trasmetterlo anch'essa in <em>t<sub>0</sub></em>. Il periodo di vulnerabilità si dimezza quindi a <code>T<sub>v</sub> = T</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 58,
      "title": "Operazione di forwarding in un router",
      "topic": "rete",
      "question": "Si considerino le funzioni proprie di un router. L'operazione di forwarding:",
      "options": [
        {
          "origKey": "a",
          "text": "Modifica le intestazioni di livello fisico e data-link (livelli 1 e 2) per poter inoltrare il pacchetto su un'interfaccia diversa da quella da cui l'ha ricevuto; la decisione di instradamento dipende dall'intestazione del datagramma, che non deve mai essere modificata per consentire la corretta ricezione al destinatario."
        },
        {
          "origKey": "b",
          "text": "Opera in base all'intestazione del datagramma, prendendo delle decisioni di instradamento che dipendono dal contenuto di questa intestazione, e aggiungendo l'indirizzo del prossimo router verso la destinazione (next hop) all'interno dell'intestazione."
        },
        {
          "origKey": "c",
          "text": "Opera in base all'intestazione del datagramma, prendendo delle decisioni di instradamento che dipendono dal contenuto di questa intestazione ed eventualmente modificandola prima di inoltrarla verso la destinazione (o un altro router)."
        },
        {
          "origKey": "d",
          "text": "Prende la decisione di instradamento in base all'intestazione del datagramma, e inoltra il pacchetto verso la destinazione trasformando l'indirizzo della destinazione finale in un indirizzo di livello 2 per poter effettuare la consegna sulla rete fisica."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 791",
      "explanation": [
        "Quando un router inoltra (<em>forwarding</em>) un pacchetto da una sottorete a un'altra, estrae il datagramma IP dalla trama L2 di ingresso, consulta la tabella di routing basandosi sull'<strong>IP di destinazione</strong> (lasciando intatti gli indirizzi IP di sorgente e destinazione) e re-incapsula il datagramma in una <strong>nuova trama di Livello 2</strong> adatta al collegamento di uscita (cambiando gli indirizzi MAC). <em>(Nota: nell'header IP viene comunque decrementato il TTL e ricalcolato il checksum, ma gli indirizzi IP end-to-end restano invariati.)</em>"
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 59,
      "title": "Throughput di Aloha e Slotted Aloha",
      "topic": "collegamento",
      "question": "Sotto opportune ipotesi semplificative (numero infinito di stazioni, tempo di trama fisso, generazione delle trame per ogni stazione che segue un processo di Poisson e stazione bloccata durante la trasmissione, tempo di ritrasmissione molto maggiore del tempo di trama), e detto G il traffico medio offerto da ogni stazione (espresso in trame offerte per tempo di trama e comprensivo delle ritrasmissioni), quanto vale il throughput per i protocolli di accesso al mezzo Aloha e Slotted Aloha?",
      "options": [
        {
          "origKey": "a",
          "text": "G e<sup>−2G</sup> per Aloha e G e<sup>−G</sup> per Slotted Aloha, il throughput massimo di Slotted Aloha è il doppio di quello di Aloha."
        },
        {
          "origKey": "b",
          "text": "G e<sup>−2G</sup> per Aloha e 2G e<sup>−2G</sup> per Slotted Aloha, il throughput massimo di Slotted Aloha è il doppio di quello di Aloha."
        },
        {
          "origKey": "c",
          "text": "G e<sup>−G</sup> per Aloha e 2G e<sup>−G</sup> per Slotted Aloha, il throughput massimo di Slotted Aloha è il doppio di quello di Aloha."
        },
        {
          "origKey": "d",
          "text": "G e<sup>−G</sup> per Aloha e G e<sup>−2G</sup> per Slotted Aloha, il throughput massimo di Slotted Aloha è e volte quello di Aloha."
        }
      ],
      "correctKey": "a",
      "refs": "Analisi prestazionale ALOHA",
      "explanation": [
        "Assumendo arrivi secondo un processo di Poisson con traffico offerto <em>G</em>, la probabilità che non ci siano altre trasmissioni nel periodo di vulnerabilità <em>T<sub>v</sub></em> è <code>e<sup>−G·(T<sub>v</sub>/T)</sup></code>.",
        "• <strong>Aloha puro</strong> (<em>T<sub>v</sub> = 2T</em>): <code>S = G · e<sup>−2G</sup></code>, massimo per <em>G = 0.5</em> pari a <code>1/(2e) ≈ 0.184</code> (18–19%).",
        "• <strong>Slotted Aloha</strong> (<em>T<sub>v</sub> = T</em>): <code>S = G · e<sup>−G</sup></code>, massimo per <em>G = 1</em> pari a <code>1/e ≈ 0.368</code> (37%), esattamente il <strong>doppio</strong> rispetto ad Aloha puro."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 60,
      "title": "Il Three-Way Handshake di TCP",
      "topic": "trasporto",
      "question": "TCP per aprire una connessione logica tra un client e un server effettua una procedura chiamata Three Way Handshake iniziata dal client. Durante questa procedura, chiamando rispettivamente S1, S2 e S3 i tre messaggi scambiati tra client e server si ha:",
      "options": [
        {
          "origKey": "a",
          "text": "Flag SYN: vale 1 in S1 e S2, e 0 in S3; Campo Sequence Number: ha un valore in S1 e S2 che dipende dalle dimensioni dell'oggetto da trasferire sulla connessione TCP (ISN1 e ISN2), in S3 ha un valore uguale alla dimensione in byte del segmento trasmesso, eventualmente uguale a zero se il segmento non contiene dati; Flag ACK: vale 0 in S1, 1 in S2 e S3; Campo Acknowledgement Number: indefinito in S1, vale ISN1+1 in S2 e ISN2+1 in S3."
        },
        {
          "origKey": "b",
          "text": "Flag SYN: vale 1 in S1 e S2, e 0 in S3; Campo Sequence Number: ha un valore fisso che dipende dall'host in S1 e S2 (ISN1 e ISN2 rispettivamente) da cui TCP comincia a contare le proprie PDU (in byte), in S3 indica effettivamente il \"sequence number\" del primo byte del segmento; Flag ACK: vale 1 in S1 e S2, e 0 in S3; Campo Acknowledgement Number: indefinito in S1, S2 e S3."
        },
        {
          "origKey": "c",
          "text": "Flag SYN: vale 1 in S1, S2 e S3; Campo Sequence Number: ha un valore generato casualmente in S1, S2 e S3 (ISN1, ISN2 e ISN3 rispettivamente) da cui TCP comincia a contare le proprie PDU (in byte); Flag ACK: vale 0 in S1, S2 e S3, perché i segmenti non contengono dati da riscontrare; Campo Acknowledgement Number: indefinito in S1, S2 e S3."
        },
        {
          "origKey": "d",
          "text": "Flag SYN: vale 1 in S1 e S2, e 0 in S3; Campo Sequence Number: ha un valore generato casualmente in S1 e S2 (ISN1 e ISN2 rispettivamente) da cui TCP comincia a contare le proprie PDU (in byte), in S3 indica effettivamente il \"sequence number\" del primo byte del segmento; Flag ACK: vale 1 in S2 e S3, e 0 in S1; Campo Acknowledgement Number: indefinito in S1, vale ISN1+1 in S2 e ISN2+1 in S3."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293",
      "explanation": [
        "Prima di scambiare dati, client e server aprono la connessione logica TCP con 3 messaggi (<strong>Three-Way Handshake</strong>):<br>1. <strong>S1 (SYN):</strong> Il client invia <code>SYN = 1</code>, <code>ACK = 0</code> e sceglie un numero di sequenza iniziale casuale <code>ISN1</code> (ACK Number non valido/indefinito).<br>2. <strong>S2 (SYN + ACK):</strong> Il server risponde con <code>SYN = 1</code>, <code>ACK = 1</code>, sceglie il proprio numero iniziale casuale <code>ISN2</code> e riscontra il SYN del client ponendo <code>ACK Number = ISN1 + 1</code>.<br>3. <strong>S3 (ACK):</strong> Il client conferma con <code>SYN = 0</code>, <code>ACK = 1</code>, <code>Sequence Number = ISN1 + 1</code> (primo byte di dati) e riscontra il SYN del server ponendo <code>ACK Number = ISN2 + 1</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 61,
      "title": "Importanza della multiplazione a livello trasporto",
      "topic": "trasporto",
      "question": "Tra le funzioni fondamentali del livello trasporto la multiplazione è tra le più fondamentali, perché?",
      "options": [
        {
          "origKey": "a",
          "text": "Definisce in modo chiaro i punti di accesso alla rete, evitando che le informazioni di host diversi vengano confuse tra loro."
        },
        {
          "origKey": "b",
          "text": "Consente la coesistenza di un numero arbitrario di applicazioni sullo stesso protocollo di trasporto."
        },
        {
          "origKey": "c",
          "text": "Consente la coesistenza di diverse connessioni TCP per una stessa applicazione (ad esempio HTTP) migliorando la velocità di trasferimento."
        },
        {
          "origKey": "d",
          "text": "Consente di identificare i flussi dei dati in modo univoco in qualsiasi punto della rete."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 768, RFC 9293",
      "explanation": [
        "Il livello IP consegna i pacchetti all'host, ma non distingue tra i vari programmi in esecuzione su di esso. Grazie alle <strong>porte</strong>, il livello trasporto (TCP/UDP) raccoglie i flussi provenienti da più processi applicativi contemporaneamente e li convoglia sull'unico livello di rete sottostante (<strong>multiplazione</strong>), smistandoli poi al processo corretto in arrivo (<strong>demultiplazione</strong>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 62,
      "title": "Funzioni implementate da UDP",
      "topic": "trasporto",
      "question": "UDP (User Datagram Protocol) è, insieme a TCP, il più diffuso protocollo di livello trasporto in Internet. Quali dei seguenti gruppi di funzioni vengono implementate in UDP?",
      "options": [
        {
          "origKey": "a",
          "text": "Multiplazione e demultiplazione; Incapsulamento dei dati di livello applicativo; Consegna dei dati al livello applicativo; Setup della connessione."
        },
        {
          "origKey": "b",
          "text": "Multiplazione e demultiplazione; Incapsulamento dei dati di livello applicativo; Consegna dei dati al livello applicativo; Controllo di flusso ma non di congestione."
        },
        {
          "origKey": "c",
          "text": "Multiplazione e demultiplazione; Incapsulamento dei dati di livello applicativo; Consegna dei dati al livello applicativo; Controllo di correttezza opzionale."
        },
        {
          "origKey": "d",
          "text": "Multiplazione e demultiplazione; Incapsulamento dei dati di livello applicativo; Consegna in ordine dei dati al livello applicativo."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 768",
      "explanation": [
        "<strong>UDP</strong> (<em>User Datagram Protocol</em>) è un protocollo di trasporto minimale e <em>connectionless</em>: aggiunge solo le porte (per multiplazione/demultiplazione) e un campo <strong>Checksum a 16 bit</strong> (opzionale in IPv4, obbligatorio in IPv6) per rilevare eventuali errori, senza aprire connessioni, senza riordinare i pacchetti e senza fare controllo di flusso o congestione."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 63,
      "title": "Cosa fa un dispositivo NAT",
      "topic": "rete",
      "question": "Un dispositivo NAT (Network Address Translation):",
      "options": [
        {
          "origKey": "a",
          "text": "È un dispositivo che consente a host con indirizzo IP privato di accedere a Internet cambiando l'indirizzo IP sorgente dei pacchetti in uscita e di conseguenza quello destinazione dei pacchetti in ingresso."
        },
        {
          "origKey": "b",
          "text": "È un dispositivo che consente a host con indirizzo IP privato di accedere a Internet cambiando l'indirizzo IP destinazione dei pacchetti in uscita e di conseguenza quello sorgente dei pacchetti in ingresso."
        },
        {
          "origKey": "c",
          "text": "È un qualsiasi router che capisce gli indirizzi IP privati."
        },
        {
          "origKey": "d",
          "text": "È un router che collega una subnet privata a una subnet pubblica."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 3022",
      "explanation": [
        "Gli indirizzi IP privati (RFC 1918: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>) non possono viaggiare su Internet. Quando un pacchetto esce dalla rete locale verso Internet, il NAT sostituisce l'IP privato del mittente (<strong>IP sorgente</strong>) con l'IP pubblico del NAT stesso. Quando arriva la risposta da Internet, il NAT compie l'operazione inversa, sostituendo l'<strong>IP destinazione</strong> pubblico con l'IP privato dell'host originario."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 64,
      "title": "Come opera nel dettaglio un NAT / NAPT",
      "topic": "rete",
      "question": "Un dispositivo di tipo NAT (Network Address Translator) permette a dei dispositivi con indirizzo IP privato di accedere ad Internet. In che modo?",
      "options": [
        {
          "origKey": "a",
          "text": "Intercettando i segmenti TCP o i datagrammi UDP \"impersonando\" l'host con indirizzo IP privato. Ad esempio, nel caso l'host interno alla rete privata tenti di instaurare una connessione TCP, il NAT risponde come se fosse l'host di destinazione e, al contempo, instaura una connessione TCP fra di esso e l'effettivo host di destinazione. Una volta instaurate le due connessioni, il NAT si occupa di trasferire i segmenti da una connessione all'altra."
        },
        {
          "origKey": "b",
          "text": "Impersonando la destinazione in base al servizio richiesto. Ad esempio, nel caso in cui l'host con indirizzo IP privato stia tentando di visitare un sito web attraverso richieste HTTP, il NAT interpreta la richiesta HTTP, si collega all'effettiva destinazione ed effettua la richiesta HTTP al posto dell'host interno, inoltrando poi la risposta al client."
        },
        {
          "origKey": "c",
          "text": "Modificando l'indirizzo IP sorgente, impostandolo come l'indirizzo IP pubblico dell'interfaccia del NAT esposta verso Internet e, se necessario, modificando la porta sorgente. Nell'effettuare tale operazione, il dispositivo salva tale mappatura in una tabella in modo da poter fare la conversione inversa sui pacchetti di ritorno."
        },
        {
          "origKey": "d",
          "text": "Incapsulando il pacchetto con indirizzo IP privato all'interno di un altro pacchetto IP (tunneling IP) avente come IP sorgente l'indirizzo IP pubblico dell'interfaccia del NAT esposta verso Internet e come destinazione l'effettiva destinazione. Il ricevitore risponderà con un incapsulamento simile (solamente a indirizzi invertiti) permettendo poi al NAT di decapsulare la risposta e inoltrarla all'interno della rete privata come un normale pacchetto IP."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 3022",
      "explanation": [
        "Per permettere a centinaia di dispositivi privati di condividere un <strong>unico IP pubblico</strong>, il NAT (nella versione <strong>NAPT</strong>, <em>Network Address and Port Translation</em>) modifica sia l'IP sorgente sia la <strong>porta sorgente</strong> dei pacchetti in uscita, annotando l'associazione <code>(IP_privato, Porta_privata) &lt;-&gt; (IP_pubblico, Porta_NAT)</code> in una tabella di stato dinamica per poter instradare correttamente i pacchetti di ritorno."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 65,
      "title": "Rappresentazione di una rete tramite grafo G=(V,A)",
      "topic": "fondamenti",
      "question": "Un grafo G=(V,A) rappresenta correttamente una rete di telecomunicazione quando:",
      "options": [
        {
          "origKey": "a",
          "text": "V è l'insieme dei dispositivi della rete, inclusi i terminali, e A è l'insieme delle funzioni logiche implementate che consentono l'interconnessione di dispositivi e terminali."
        },
        {
          "origKey": "b",
          "text": "V è l'insieme dei commutatori della rete e A è l'insieme dei canali di trasmissione che interconnettono i commutatori."
        },
        {
          "origKey": "c",
          "text": "V è l'insieme dei nodi della rete e A è l'insieme delle schede di rete che consentono la trasmissione sui canali trasmissivi."
        },
        {
          "origKey": "d",
          "text": "V è l'insieme dei canali di trasmissione e A è l'insieme delle funzioni di commutazione che li interconnettono."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti del corso p. 5",
      "explanation": [
        "Negli appunti (pagina 5), la topologia di una rete di telecomunicazioni è formalizzata come un grafo <em>G = (V, A)</em>, dove i vertici <strong>V</strong> rappresentano i <strong>nodi di commutazione</strong> (dove i canali vengono interconnessi, es. router/switch) e gli archi <strong>A</strong> rappresentano i <strong>canali di trasmissione</strong> che li collegano."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 66,
      "title": "Invio di un'immagine JPEG allegata a un'email",
      "topic": "applicazione",
      "question": "Un messaggio di posta elettronica con un allegato in formato JPEG (immagine):",
      "options": [
        {
          "origKey": "a",
          "text": "Contiene nel corpo del messaggio l'URL (Universal Resource Locator) da cui lo User Agent di posta può scaricare l'immagine; nell'intestazione deve essere specificato l'uso del protocollo da usare per scaricare l'immagine, ad esempio HTTP, MIME, FTP."
        },
        {
          "origKey": "b",
          "text": "È un normale messaggio di posta che alla fine contiene il file binario codificato JPEG con l'immagine, l'intestazione indica il numero di allegati presenti."
        },
        {
          "origKey": "c",
          "text": "Contiene nel corpo del messaggio il file immagine codificato JPEG; nell'intestazione deve essere specificato l'uso dei formati MIME (Multimedia Internet Mail Extension) e la versione di MIME, il contenuto del file e l'indicazione dell'applicativo usato per produrre il file."
        },
        {
          "origKey": "d",
          "text": "Contiene nel corpo del messaggio il file immagine codificato 'base64'; nell'intestazione deve essere specificato l'uso dei formati MIME (Multimedia Internet Mail Extension) e la versione di MIME, il codice usato per rendere il file compatibile con SMTP e il tipo di contenuto del file stesso."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 2045, RFC 2046",
      "explanation": [
        "Il protocollo SMTP (RFC 5321) fu progettato originariamente per trasportare solo puro testo ASCII a 7 bit. Per inviare file binari (come immagini JPEG, PDF, audio), si usano le estensioni <strong>MIME</strong>: nell'intestazione si dichiarano la versione MIME (<code>MIME-Version: 1.0</code>), il tipo di contenuto (<code>Content-Type: image/jpeg</code>) e la codifica (<code>Content-Transfer-Encoding: base64</code>), che trasforma i byte binari dell'immagine in caratteri testuali ASCII compatibili con SMTP."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 67,
      "title": "Range di indirizzi per la consegna diretta in una subnet /16",
      "topic": "rete",
      "question": "Un host con indirizzo <code>162.168.0.15/16</code> effettua una consegna diretta dei datagrammi ai seguenti range di indirizzi:",
      "options": [
        {
          "origKey": "a",
          "text": "<code>162.168.0.1--162.168.255.255</code>"
        },
        {
          "origKey": "b",
          "text": "<code>162.168.0.0--162.168.0.255</code>"
        },
        {
          "origKey": "c",
          "text": "<code>162.168.16.0--162.168.255.255</code>"
        },
        {
          "origKey": "d",
          "text": "<code>162.168.0.2--162.168.255.254</code> (.0.1 è riservato al router e .255.255 non è un indirizzo unicast)"
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 950, RFC 4632",
      "explanation": [
        "L'host ha indirizzo <code>162.168.0.15/16</code>: i primi 16 bit (<code>162.168</code>) identificano la rete (NetID), mentre gli ultimi 16 bit identificano gli host (HostID).",
        "Tutti gli indirizzi che iniziano per <code>162.168.</code> fanno parte della stessa subnet e ricevono quindi una <strong>consegna diretta</strong> (dal primo indirizzo utile <code>162.168.0.1</code> fino all'indirizzo di broadcast diretto <code>162.168.255.255</code>, poiché <code>162.168.0.0</code> è l'indirizzo di rete e non è un destinatario valido)."
      ],
      "wrongReasons": "La ({{opt:d}}) è errata: l'indirizzo <code>.0.1</code> non è riservato al router da alcun protocollo (è solo una consuetudine amministrativa) e anche il broadcast <code>.255.255</code> viene consegnato direttamente nella subnet.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 68,
      "title": "Astrazione offerta dal livello Trasporto",
      "topic": "trasporto",
      "question": "Un protocollo di livello trasporto:",
      "options": [
        {
          "origKey": "a",
          "text": "Fornisce una astrazione end-to-end dell'intera rete, consentendo ai protocolli di livello applicativo di conoscere i dettagli e la topologia della rete sottostante quando ne hanno bisogno."
        },
        {
          "origKey": "b",
          "text": "Fornisce una astrazione end-to-end dell'intera rete, nascondendo ai protocolli di livello applicativo qualsiasi dettaglio dei livelli sottostanti, inclusa la topologia della rete."
        },
        {
          "origKey": "c",
          "text": "Consente di effettuare l'instradamento delle connessioni su IP anche se IP è un protocollo a commutazione di pacchetto."
        },
        {
          "origKey": "d",
          "text": "Consente di gestire connessioni unicast fra sorgente e destinazione, per le connessioni multicast invece le applicazioni devono per forza usare direttamente il livello IP per controllare l'opportuna duplicazione delle informazioni verso i molti utenti."
        }
      ],
      "correctKey": "b",
      "refs": "Architettura protocollare",
      "explanation": [
        "Il livello Trasporto viene implementato <strong>solo sugli host terminali</strong> (client e server) e non nei router intermedi. In questo modo vede l'intera rete sottostante come una \"scatola nera\" (<em>black box</em>) e fornisce alle applicazioni un canale logico diretto <strong>end-to-end</strong> tra processi, nascondendo completamente percorsi, router e tecnologie trasmissive."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 69,
      "title": "Significato del flag ACK = 1 in TCP",
      "topic": "trasporto",
      "question": "Un segmento TCP con il flag di ACK posto a 1:",
      "options": [
        {
          "origKey": "a",
          "text": "È un segmento di riscontro, l'ACK Number è nel payload."
        },
        {
          "origKey": "b",
          "text": "È un segmento di riscontro, il campo ACK Number dell'header è valido."
        },
        {
          "origKey": "c",
          "text": "È un segmento di riscontro, e non può contenere dati."
        },
        {
          "origKey": "d",
          "text": "Può essere un segmento di riscontro, non lo è nei casi in cui anche SYN o FIN siano a 1 (handshake e gentle closure)."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9293",
      "explanation": [
        "Nell'intestazione TCP c'è un bit di controllo chiamato <strong>flag <code>ACK</code></strong>. Quando questo bit è posto a 1, indica al ricevitore che il numero contenuto nel campo <code>Acknowledgment Number</code> dell'header è significativo e valido."
      ],
      "wrongReasons": "L'ACK Number sta nell'<em>header</em>, non nel payload ({{opt:a}}); grazie al <em>piggybacking</em>, un segmento con <code>ACK = 1</code> può trasportare contemporaneamente anche dati utente ({{opt:c}}); anche durante handshake (<code>SYN+ACK</code>) e chiusura (<code>FIN+ACK</code>) il flag <code>ACK</code> è attivo e riscontra i flag ricevuti ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 70,
      "title": "Definizione di architettura protocollare",
      "topic": "fondamenti",
      "question": "Una architettura protocollare:",
      "options": [
        {
          "origKey": "a",
          "text": "È la descrizione di tutte e sole le funzioni essenziali e obbligatorie per il corretto funzionamento di una rete di telecomunicazione; i singoli protocolli implementano tutte queste funzioni ed eventualmente altre funzioni aggiuntive. Nella descrizione dell'architettura, tuttavia, non vengono mai incluse funzioni che non siano essenziali."
        },
        {
          "origKey": "b",
          "text": "È la descrizione, al più alto livello di astrazione, dell'organizzazione fisica di una rete di telecomunicazione, dei suoi dispositivi e dei suoi canali di comunicazione."
        },
        {
          "origKey": "c",
          "text": "È la descrizione, al più alto livello di astrazione, dell'organizzazione logica di una rete di telecomunicazione."
        },
        {
          "origKey": "d",
          "text": "È la descrizione dettagliata delle funzioni di un protocollo, indipendentemente dal suo livello protocollare."
        }
      ],
      "correctKey": "c",
      "refs": "Appunti del corso pp. 2, 7",
      "explanation": [
        "Come definito nel dizionario e nel capitolo dedicato degli appunti (pagine 2 e 7), un'<strong>architettura protocollare</strong> è l'insieme dei protocolli (organizzati in uno <em>stack a livelli</em>) e delle loro interrelazioni che definiscono l'<strong>organizzazione logica</strong> della comunicazione, astraendo dai singoli dispositivi fisici o dai cavi materiali."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 71,
      "title": "Struttura binaria della Subnet Mask IPv4",
      "topic": "rete",
      "question": "Una Subnet Mask di un indirizzo IPv4 è una sequenza di 32 bit in cui:",
      "options": [
        {
          "origKey": "a",
          "text": "Tutti i bit corrispondenti alla parte netID dell'indirizzo sono posti a 1 mentre i bit corrispondenti alla parte hostID replicano i bit dell'indirizzo stesso."
        },
        {
          "origKey": "b",
          "text": "I bit più a sinistra sono i bit dell'indirizzo di rete (netID), mentre i bit più a destra sono messi a 0 per \"mascherare\" l'hostID."
        },
        {
          "origKey": "c",
          "text": "Tutti i bit corrispondenti alla parte netID dell'indirizzo sono posti a 0 e tutti i bit corrispondenti alla parte hostID sono messi a 1."
        },
        {
          "origKey": "d",
          "text": "Tutti i bit corrispondenti alla parte netID dell'indirizzo sono posti a 1 e tutti i bit corrispondenti alla parte hostID sono messi a 0."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 950",
      "explanation": [
        "La <strong>Subnet Mask</strong> è una sequenza di 32 bit associata all'indirizzo IPv4 che serve a separare la parte di rete da quella dell'host: ha <strong>tutti bit a 1</strong> in corrispondenza dei bit del NetID e <strong>tutti bit a 0</strong> in corrispondenza dei bit dell'HostID. Eseguendo un <code>AND</code> bit a bit tra l'indirizzo IP e la Subnet Mask si estrae immediatamente l'indirizzo della sottorete."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 72,
      "title": "Switch Ethernet e domini di collisione / broadcast",
      "topic": "collegamento",
      "question": "Uno switch Ethernet:",
      "options": [
        {
          "origKey": "a",
          "text": "Spezza sia il dominio di broadcast sia il dominio di collisione."
        },
        {
          "origKey": "b",
          "text": "Spezza il dominio di collisione ma non il dominio di broadcast."
        },
        {
          "origKey": "c",
          "text": "Spezza il dominio di broadcast ma non il dominio di collisione."
        },
        {
          "origKey": "d",
          "text": "Non spezza né il dominio di broadcast né il dominio di collisione."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.1D",
      "explanation": [
        "Un <strong>hub</strong> (Livello 1) ripete elettricamente ogni bit su tutte le porte, creando un unico grande dominio di collisione e un unico dominio di broadcast.",
        "Uno <strong>switch</strong> (Livello 2), invece, ha buffer sulle porte e inoltra le trame unicast solo sulla porta del destinatario: <strong>ogni singola porta dello switch costituisce un dominio di collisione separato</strong> (quindi spezza il dominio di collisione). Tuttavia, quando riceve una trama broadcast L2, lo switch la replica su tutte le porte, perciò <strong>non spezza il dominio di broadcast</strong> (a meno di configurare VLAN)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 73,
      "title": "Funzionamento dello Switch Ethernet",
      "topic": "collegamento",
      "question": "Uno Switch Ethernet:",
      "options": [
        {
          "origKey": "a",
          "text": "È un router in grado di operare su una LAN Ethernet."
        },
        {
          "origKey": "b",
          "text": "È un dispositivo multiporta store-and-forward in grado di ricevere trame da tutte le porte e di inoltrare le trame unicast selettivamente sulla porta corretta, e replicare le trame broadcast su tutte le porte."
        },
        {
          "origKey": "c",
          "text": "È un dispositivo multiporta store-and-forward in grado di ricevere trame da tutte le porte e scartarle se sono errate. Le trame corrette vengono re-inoltrate su tutte le porte per rispettare il dominio di broadcast."
        },
        {
          "origKey": "d",
          "text": "È un repeater multi-porta che copia le trame bit-a-bit su tutte le porte."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.1D",
      "explanation": [
        "Lo switch è un commutatore multiporta di Livello 2 che apprende gli indirizzi MAC associati alle proprie porte tramite <em>backward learning</em> (leggendo il MAC sorgente delle trame in ingresso). Quando riceve una trama unicast, legge il MAC destinazione e la inoltra <strong>solo</strong> sulla porta corrispondente; se il MAC è ignoto o è un indirizzo broadcast, la replica su tutte le altre porte."
      ],
      "wrongReasons": "Non è un router (Livello 3) ({{opt:a}}), non inoltra le trame unicast su tutte le porte ({{opt:c}}) e non è un repeater bit-a-bit di Livello 1 ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 74,
      "title": "Perché nel Wi-Fi (802.11) non si usa il Collision Detection (CD)",
      "topic": "collegamento",
      "question": "WiFi, ovvero 802.11, è un protocollo di livello MAC basato su CSMA/CA, ovvero Carrier Sense Multiple Access with Collision Avoidance. Per quale motivo non si utilizza Collision Detection come in Ethernet?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché nelle reti wireless la potenza ricevuta è diversi ordini di grandezza inferiore alla potenza trasmessa, rendendo impossibile rilevare una seconda trasmissione."
        },
        {
          "origKey": "b",
          "text": "Non c'è una ragione specifica, è un accidente storico in quanto l'evoluzione dello standard 802.11 è stato principalmente dettato da logiche commerciali."
        },
        {
          "origKey": "c",
          "text": "Perché nelle reti wireless si possono avere al ricevitore segnali generati da più trasmettitori contemporaneamente e quindi non ha senso rilevare le collisioni."
        },
        {
          "origKey": "d",
          "text": "Perché nelle reti wireless non si può ascoltare il canale, come invece avviene su connessioni cablate in cui si ha un unico punto di accesso al canale."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.11",
      "explanation": [
        "Su un cavo coassiale Ethernet la potenza del segnale resta quasi costante, quindi una scheda che trasmette riesce a \"sentire\" se un'altra scheda trasmette contemporaneamente.",
        "Nelle trasmissioni radio (Wi-Fi), la potenza decade con il quadrato della distanza (<code>P<sub>ric</sub> = k · P<sub>tx</sub> / d<sup>2</sup></code>) e viene attenuata dall'ambiente (differenze anche di 10<sup>4</sup>–10<sup>6</sup> volte): l'antenna che sta trasmettendo è completamente \"assordata\" dal proprio stesso segnale e non può rilevare il debolissimo segnale di un'altra stazione distante. Inoltre esiste il problema del terminale nascosto."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 75,
      "title": "Come funziona il Collision Avoidance (CA) nel Wi-Fi",
      "topic": "collegamento",
      "question": "WiFi, ovvero 802.11, è un protocollo di livello MAC basato su CSMA/CA, ovvero Carrier Sense Multiple Access with Collision Avoidance, dove CA significa che:",
      "options": [
        {
          "origKey": "a",
          "text": "Esiste una procedura di risoluzione delle contese basato su una procedura di backoff che evita le collisioni, questa procedura viene svolta periodicamente, precisamente ogni TXOP secondi."
        },
        {
          "origKey": "b",
          "text": "Viene implementato un handshake preliminare per prenotare il canale e eliminare le collisioni."
        },
        {
          "origKey": "c",
          "text": "Quando le stazioni rilevano il canale occupato restano in ascolto e, quando il canale si libera, effettuano una procedura di backoff estraendo un numero casuale di slot in una data finestra di contesa. Ciascuna stazione fa il countdown degli slot e trasmette quando raggiunge 0, il countdown si interrompe se nel frattempo il canale diventa occupato."
        },
        {
          "origKey": "d",
          "text": "Quando le stazioni rilevano il canale occupato restano in ascolto e, quando il canale si libera, estraggono una variabile casuale per decidere se trasmettere immediatamente oppure rimandare la trasmissione in un tempo futuro scelto a caso (p-persistenza)."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.11 DCF",
      "explanation": [
        "Non potendo rilevare le collisioni in corso, il Wi-Fi le previene (<strong>CSMA/CA</strong>): se il canale è occupato, le stazioni attendono la fine del dialogo (incluso l'ACK) più un tempo <strong>DIFS</strong>. Poi ciascuna estrae un numero casuale di slot nella finestra di contesa <em>CW</em> e avvia un conto alla rovescia (<em>backoff</em>). Chi arriva prima a 0 trasmette; le altre stazioni <strong>congelano</strong> il proprio contatore non appena sentono il canale tornare occupato e lo riprenderanno alla finestra successiva."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 76,
      "title": "Inoltro di un datagramma tra due schede Ethernet di un router",
      "topic": "rete",
      "question": "Un router è dotato di due interfacce di rete, entrambe Ethernet, ma su due schede (NIC) diverse, chiamate A e B per semplicità. Quando un datagramma è inoltrato da A a B:",
      "options": [
        {
          "origKey": "a",
          "text": "Il router estrae il datagramma IP dalla trama Ethernet della scheda A memorizzando l'indirizzo MAC sorgente (chiamato MAC-IN). Quindi modifica TTL, ricalcola il Checksum e incapsula il datagramma IP nella trama Ethernet della scheda B mettendo come indirizzo MAC sorgente MAC-IN e come indirizzo MAC destinazione quello del next-hop selezionato."
        },
        {
          "origKey": "b",
          "text": "Il router estrae il datagramma IP dalla trama Ethernet della scheda A memorizzando l'indirizzo MAC sorgente (chiamato MAC-IN). Quindi modifica TTL, ricalcola il Checksum e incapsula il datagramma IP nella trama Ethernet della scheda B, mettendo come indirizzo MAC sorgente MAC-IN e come indirizzo MAC destinazione quello del destinatario finale del datagramma."
        },
        {
          "origKey": "c",
          "text": "Il router estrae il datagramma IP dalla trama Ethernet della scheda A (gli indirizzi MAC sono eliminati). In seguito decrementa TTL e, se TTL > 0, incapsula il datagramma IP nella trama Ethernet della scheda B, mettendo come indirizzo MAC sorgente il proprio e come indirizzo MAC destinazione quello del next-hop selezionato e ricalcola il checksum del livello MAC."
        },
        {
          "origKey": "d",
          "text": "Il router estrae il datagramma IP dalla trama Ethernet della scheda A (gli indirizzi MAC sono eliminati). In seguito controlla TTL senza modificarlo, se TTL > 0, ricalcola il Checksum e incapsula il datagramma IP nella trama Ethernet della scheda B, se invece TTL = 0 consegna il datagramma ai livelli superiori perché è arrivato a destinazione."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791, RFC 1812",
      "explanation": [
        "Gli indirizzi MAC hanno validità strettamente locale al singolo collegamento. Quando un pacchetto attraversa un router dalla scheda A alla scheda B:<br>1. Il router decapsula il datagramma IP scartando la vecchia trama Ethernet (e i vecchi MAC).<br>2. Decrementa di 1 il campo <strong>TTL</strong> (e aggiorna il checksum IP); se <code>TTL = 0</code> scarta il pacchetto e manda un errore ICMP.<br>3. Re-incapsula il datagramma in una <strong>nuova trama Ethernet</strong> sulla scheda B usando come <strong>MAC sorgente</strong> l'indirizzo della propria scheda B e come <strong>MAC destinazione</strong> l'indirizzo del <strong>next-hop</strong> (il router successivo o l'host finale se è nella stessa subnet)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 77,
      "title": "Come il ricevitore TCP attua il controllo di flusso",
      "topic": "trasporto",
      "question": "In che modo un ricevitore TCP implementa il controllo di flusso (per quanto gli compete)?",
      "options": [
        {
          "origKey": "a",
          "text": "Inviando segmenti vuoti con il flag RWND settato e nel campo Dimension la quantità di spazio ancora libero nel buffer di ricezione."
        },
        {
          "origKey": "b",
          "text": "Inviando nel campo RWND degli ACK validi la quantità di spazio ancora libero nel buffer di ricezione in numero di segmenti."
        },
        {
          "origKey": "c",
          "text": "Inviando nel campo RWND la quantità di dati attualmente memorizzata nel buffer di ricezione."
        },
        {
          "origKey": "d",
          "text": "Inviando nel campo RWND degli ACK validi la quantità di spazio (espresso in byte) ancora libero nel buffer di ricezione."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293",
      "explanation": [
        "TCP lavora orientato al flusso di <strong>byte</strong>. In ogni segmento di riscontro (<code>ACK</code>), il ricevitore compila il campo a 16 bit <em>Window</em> (<code>RWND</code>) indicando esattamente <strong>quanti byte di spazio libero</strong> sono rimasti nel proprio buffer di ricezione, informando il mittente su quanti altri byte può ancora inviare in sicurezza."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 78,
      "title": "Record DNS di tipo MX",
      "topic": "applicazione",
      "question": "In un Record di tipo MX del DNS (Domain Name System):",
      "options": [
        {
          "origKey": "a",
          "text": "Il campo name è il nome del dominio; il campo value è il nome dell'host che ospita il server di posta elettronica per quel dominio."
        },
        {
          "origKey": "b",
          "text": "Il campo name è il nome alias dell'host; il campo value è il nome autentico o 'canonico'."
        },
        {
          "origKey": "c",
          "text": "Il campo name è il nome del dominio; il campo value è l'indirizzo IP del server TLD o comunque del server gerarchicamente superiore nel DNS."
        },
        {
          "origKey": "d",
          "text": "Il campo name è il nome del dominio; il campo value è il nome del server di competenza per quel dominio."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1035",
      "explanation": [
        "Quando invii un'email a <code>utente@unibs.it</code>, il tuo server di posta deve sapere qual è il server email responsabile per <code>unibs.it</code>. Interroga quindi il DNS chiedendo il <strong>Record MX</strong> (<em>Mail Exchange</em>): il campo <code>name</code> è il dominio (<code>unibs.it</code>) e il campo <code>value</code> restituisce il nome canonico dell'host che gestisce la posta di quel dominio (es. <code>mail.unibs.it</code>, che verrà poi tradotto in IP tramite un Record <code>A</code>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 79,
      "title": "Valori della MTU (formulazione estesa)",
      "topic": "rete",
      "question": "Quali valori può assumere la MTU?",
      "options": [
        {
          "origKey": "a",
          "text": "Qualsiasi valore sia deciso dal protocollo di livello Data-Link. Tuttavia il valore minimo è 64 B (per permettere a CSMA/CD di Ethernet di funzionare), lo standard di fatto è 1538 B (MTU di Ethernet)."
        },
        {
          "origKey": "b",
          "text": "Il valore minimo è 576 B, ma tutti i protocolli Data-Link negoziano con il livello IP per trovare il valore ottimo."
        },
        {
          "origKey": "c",
          "text": "Qualsiasi valore sia deciso dal protocollo di livello Data-Link. Tuttavia il valore minimo è 576 B e lo standard di fatto è 1500 B (MTU di Ethernet)."
        },
        {
          "origKey": "d",
          "text": "Qualsiasi valore sia deciso dal protocollo di livello Data-Link. Tuttavia il valore minimo è 64 B (per permettere a CSMA/CD di Ethernet di funzionare), lo standard di fatto è 1500 B (MTU di Ethernet)."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791, IEEE 802.3",
      "explanation": [
        "La <strong>MTU</strong> (<em>Maximum Transmission Unit</em>) è fissata dalla tecnologia di Livello 2 utilizzata (ad esempio Wi-Fi ammette oltre 2000 byte, Ethernet 1500 byte). In Internet, il valore minimo garantito per la ricezione/riassemblaggio di datagrammi IPv4 è <strong>576 byte</strong> (RFC 791), mentre lo <strong>standard di fatto</strong> su cui si basano tutti i sistemi è <strong>1500 byte</strong> (la MTU di Ethernet)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 80,
      "title": "Funzione che NON appartiene al livello Data Link",
      "topic": "collegamento",
      "question": "Quali tra le seguenti funzioni NON rientra tra quelle svolte dal livello DL (Data-Link)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il livello DL opera un controllo di flusso, per evitare di causare un overflow nel buffer di un ricevitore lento a smaltire le trame inviate da un trasmettitore veloce."
        },
        {
          "origKey": "b",
          "text": "Per apparire ai livelli superiori come un data pipe (\"tubo di dati\"), il livello DL opera il riordino dei bit arrivati fuori sequenza prima della consegna della trama al livello di rete."
        },
        {
          "origKey": "c",
          "text": "Il livello DL coordina l'accesso ad un mezzo broadcast condiviso, attraverso specifici protocolli MAC (Medium Access Control)."
        },
        {
          "origKey": "d",
          "text": "Il livello DL si occupa del framing, cioè la delimitazione delle diverse unità dati (trame), per poterle distinguere temporalmente le une dagli altri."
        }
      ],
      "correctKey": "b",
      "refs": "Livello Data Link",
      "explanation": [
        "Su un collegamento fisico punto-punto o broadcast, i bit viaggiano in sequenza sul mezzo trasmissivo e <strong>non possono arrivare fuori ordine</strong> (il riordino riguarda semmai i segmenti IP/TCP su percorsi diversi a livello superiore, non i singoli bit a Livello 2). Le altre tre opzioni — controllo di flusso ({{opt:a}}), accesso al mezzo condiviso MAC ({{opt:c}}) e framing ({{opt:d}}) — sono invece le funzioni fondamentali del livello Data Link."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 81,
      "title": "Caratteristiche e compiti del protocollo ICMP",
      "topic": "rete",
      "question": "Il protocollo ICMP (Internet Control Message Protocol):",
      "options": [
        {
          "origKey": "a",
          "text": "È un protocollo di supporto a IP i cui messaggi, incapsulati direttamente in un datagramma IP, servono a notificare a una interfaccia IP stati e condizioni della rete come ad esempio: la raggiungibilità di una interfaccia o di una sottorete, condizioni di errore come TTL (Time To Live) = 0, o la mancanza di un percorso valido verso l'host selezionato dall'indirizzo IP (no route to host)."
        },
        {
          "origKey": "b",
          "text": "È un protocollo di supporto a IP i cui messaggi, veicolati attraverso una connessione TCP per affidabilità, servono a notificare a un host stati e condizioni della rete come ad esempio: la raggiungibilità di una interfaccia o di una sottorete, condizioni di errore come TTL (Time To Live) = 0, o la mancanza di un percorso valido verso l'host selezionato dall'indirizzo IP (no route to host)."
        },
        {
          "origKey": "c",
          "text": "È un protocollo applicativo di supporto a IP i cui messaggi, incapsulati in un datagramma UDP, consentono di realizzare i comandi \"ping\" e \"traceroute\" per scoprire l'esistenza di un host con un dato indirizzo IP e il percorso effettuato per raggiungerlo."
        },
        {
          "origKey": "d",
          "text": "È un protocollo applicativo di supporto a IP i cui messaggi, incapsulati in un datagramma UDP, servono a notificare a una interfaccia IP stati e condizioni della rete come ad esempio: la raggiungibilità di una interfaccia o di una sottorete, condizioni di errore come TTL (Time To Live) = 0, o la mancanza di un percorso valido verso l'host selezionato dall'indirizzo IP (no route to host)."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 792",
      "explanation": [
        "<strong>ICMP</strong> è il compagno inseparabile di IP al <strong>Livello 3 (Rete)</strong>: non usa TCP né UDP perché deve effettuare segnalazioni e misure direttamente dentro la rete (anche nei router). I suoi messaggi sono incapsulati direttamente dentro i datagrammi IP (con campo <code>Protocol = 1</code>) e segnalano eventi come <em>Echo Request/Reply</em> (<code>ping</code>), <em>Time Exceeded</em> (<code>TTL = 0</code>, usato da <code>traceroute</code>) e <em>Destination Unreachable</em>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 82,
      "title": "Con cosa inizia una trama Ethernet",
      "topic": "collegamento",
      "question": "Una trama Ethernet inizia con:",
      "options": [
        {
          "origKey": "a",
          "text": "Indirizzo MAC destinazione che è il primo campo che devono leggere gli switch per inoltrare la trama."
        },
        {
          "origKey": "b",
          "text": "Il campo CRC per controllare la correttezza della trama e scartarla se contiene errori."
        },
        {
          "origKey": "c",
          "text": "Un preambolo di <code>10101010...</code> usato per sincronizzare il ricevitore terminato dal byte <code>10101011</code> che indica l'inizio della trama vera e propria."
        },
        {
          "origKey": "d",
          "text": "Indirizzo MAC sorgente per capire da chi proviene la trama e gestirla correttamente."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.3",
      "explanation": [
        "Poiché Ethernet nasce su canali condivisi in cui tra una trama e l'altra c'è silenzio, la scheda ricevente deve prima sincronizzare il proprio clock con quello del trasmettitore. Per questo la trama inizia con un <strong>Preambolo</strong> (7 byte formati dalla sequenza alternata <code>10101010</code>) seguito dallo <strong>Start of Frame Delimiter (SFD)</strong>, un byte <code>10101011</code> i cui due bit finali <code>11</code> segnalano: \"ora inizia l'indirizzo MAC di destinazione\"."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 83,
      "title": "Portata di un datagramma Limited Broadcast (255.255.255.255)",
      "topic": "rete",
      "question": "Quali destinazioni verranno raggiunte da un datagramma con indirizzo destinazione <code>255.255.255.255</code> (limited broadcast) generato da un host che insiste sulla subnet <code>78.91.2.0/23</code>?",
      "options": [
        {
          "origKey": "a",
          "text": "Tutti i nodi di Internet, limitatamente agli indirizzi unicast pubblici."
        },
        {
          "origKey": "b",
          "text": "Tutti i nodi della subnet, limitatamente a quelli con funzioni di server (DHCP, DNS, ecc.)."
        },
        {
          "origKey": "c",
          "text": "Gli stessi nodi che sarebbero raggiunti da un datagramma con indirizzo <code>78.91.255.255</code>."
        },
        {
          "origKey": "d",
          "text": "Gli stessi nodi che sarebbero raggiunti da un datagramma con indirizzo <code>78.91.3.255</code>."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 919, RFC 922",
      "explanation": [
        "L'indirizzo <code>255.255.255.255</code> (<em>Limited Broadcast</em>) raggiunge <strong>tutti e soli gli host della sottorete locale</strong> (i router non lo inoltrano mai verso l'esterno).",
        "Calcoliamo l'indirizzo di <em>Direct Broadcast</em> della subnet <code>78.91.2.0/23</code>:<br>• Il prefisso <code>/23</code> fissa i primi 23 bit (<code>8 + 8 + 7</code>). Il terzo ottetto è <code>2<sub>10</sub> = 00000010<sub>2</sub></code>: i primi 7 bit (<code>0000001</code>) appartengono alla rete, mentre l'ultimo bit del terzo ottetto e tutti gli 8 bit del quarto ottetto appartengono all'HostID.<br>• Ponendo tutti i 9 bit dell'HostID a 1, il terzo ottetto diventa <code>00000011<sub>2</sub> = 3<sub>10</sub></code> e il quarto ottetto diventa <code>11111111<sub>2</sub> = 255<sub>10</sub></code>, ottenendo <strong><code>78.91.3.255</code></strong>, che raggiunge esattamente gli stessi nodi della subnet."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 84,
      "title": "Numero di livelli nell'architettura protocollare di Internet",
      "topic": "fondamenti",
      "question": "Il numero di livelli nell'architettura protocollare di Internet:",
      "options": [
        {
          "origKey": "a",
          "text": "È variabile tra 3 e 6 a seconda dell'applicazione che si usa."
        },
        {
          "origKey": "b",
          "text": "È pari a 5: Fisico, Collegamento, Rete, Trasporto, Applicazione."
        },
        {
          "origKey": "c",
          "text": "È pari a 7: Fisico, Collegamento, Rete, Trasporto, Sessione, Presentazione, Applicazione."
        },
        {
          "origKey": "d",
          "text": "È variabile tra 3 e 5 a seconda del mezzo trasmissivo usato."
        }
      ],
      "correctKey": "b",
      "refs": "Architettura TCP/IP",
      "explanation": [
        "A differenza del modello teorico ISO/OSI che ha 7 livelli, l'architettura protocollare di Internet (TCP/IP) è strutturata su <strong>5 livelli</strong>: <strong>Fisico</strong>, <strong>Collegamento</strong> (Data Link), <strong>Rete</strong> (IP), <strong>Trasporto</strong> (TCP/UDP) e <strong>Applicazione</strong> (che ingloba le funzioni di Sessione e Presentazione)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 85,
      "title": "Funzionamento del protocollo CSMA p-persistente",
      "topic": "collegamento",
      "question": "Un protocollo CSMA (Carrier Sense Multiple Access) p-persistente, quando ha una trama da trasmettere, ascolta il canale e se lo trova occupato:",
      "options": [
        {
          "origKey": "a",
          "text": "Trasmette la trama con probabilità p e con probabilità 1−p la scarta non avendo un buffer di attesa per le trasmissioni."
        },
        {
          "origKey": "b",
          "text": "Attende che il canale si liberi e quando il canale è libero trasmette la trama con probabilità p e con probabilità 1−p allo slot successivo, essendo un protocollo slotted."
        },
        {
          "origKey": "c",
          "text": "Trasmette la trama in ogni caso per forzare una collisione e poter attivare l'algoritmo di backoff esponenziale che risolve la contesa."
        },
        {
          "origKey": "d",
          "text": "Attende che il canale si liberi e quando il canale si libera trasmette la trama con probabilità p, viceversa, con probabilità 1−p rimanda la trasmissione per un tempo t' molto maggiore del tempo di trasmissione della trama."
        }
      ],
      "correctKey": "b",
      "refs": "Protocolli MAC CSMA",
      "explanation": [
        "Nel <strong>CSMA p-persistente</strong> (usato su canali slottizzati), se una stazione vuole trasmettere e sente il canale occupato, resta in ascolto finché il canale non si libera. Appena il canale diventa libero, per evitare che tutte le stazioni in attesa trasmettano insieme collidendo (come accade nell'1-persistente), la stazione trasmette nello slot corrente con probabilità <strong>p</strong> e rimanda allo slot successivo con probabilità <strong>1 − p</strong> (ripetendo il tentativo se il canale è ancora libero)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 86,
      "title": "Significato della capacità C di un canale AWGN (Shannon)",
      "topic": "fondamenti",
      "question": "Quale di queste affermazioni è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "La capacità C di un canale AWGN, in base alla formula di Shannon, individua il massimo rate R per il quale è teoricamente possibile occupare una banda B del canale trasmissivo pari a R."
        },
        {
          "origKey": "b",
          "text": "La capacità C di un canale AWGN, in base alla formula di Shannon, individua il massimo rate R per il quale è possibile trasmettere informazione senza errori."
        },
        {
          "origKey": "c",
          "text": "Il rate R di una trasmissione è pari alla capacità C del canale quando la banda B del canale trasmissivo è utilizzata interamente."
        },
        {
          "origKey": "d",
          "text": "Il rate R di una trasmissione deve essere maggiore della capacità C di un canale AWGN, in base alla formula di Shannon, per garantire che esista un meccanismo per il recupero dei bit in ricezione senza errori."
        }
      ],
      "correctKey": "b",
      "refs": "Teorema di Shannon-Hartley",
      "explanation": [
        "È la formulazione specifica per il canale AWGN dello stesso principio della Domanda 49: la capacità <code>C = B log<sub>2</sub>(S/N + 1)</code> rappresenta l'estremo superiore alla velocità di trasmissione <em>R</em> (bit/s) al di sotto del quale è teoricamente possibile trasmettere dati con probabilità d'errore nulla."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 87,
      "title": "Quando un protocollo MAC si dice instabile",
      "topic": "collegamento",
      "question": "A livello MAC un protocollo si dice instabile quando:",
      "options": [
        {
          "origKey": "a",
          "text": "All'aumentare del numero di stazioni presenti sul canale, il traffico offerto viene bloccato dal protocollo di accesso al canale."
        },
        {
          "origKey": "b",
          "text": "All'aumentare del traffico offerto dalle stazioni al canale, il traffico smaltito dal canale stesso subisce delle oscillazioni tra un massimo e un minimo (instabilità)."
        },
        {
          "origKey": "c",
          "text": "All'aumentare del traffico offerto dalle stazioni al canale, oltre una soglia che definisce il throughput massimo, il traffico smaltito dal canale stesso diminuisce fino ad azzerarsi."
        },
        {
          "origKey": "d",
          "text": "All'aumentare del traffico smaltito dal canale, le stazioni non riescono ad offrire abbastanza traffico per il corretto funzionamento del protocollo di accesso."
        }
      ],
      "correctKey": "c",
      "refs": "Stabilità dei protocolli ad accesso casuale",
      "explanation": [
        "Nei protocolli ad accesso casuale come <strong>Aloha</strong>, <strong>Slotted Aloha</strong> e <strong>CSMA 1-persistente</strong>, quando il carico offerto <em>G</em> supera una certa soglia critica (es. <em>G = 0.5</em> per Aloha puro), il numero di collisioni esplode. Le stazioni sono costrette a ritrasmettere continuamente, generando ancora più traffico e facendo crollare il <strong>throughput</strong> (traffico smaltito <em>S</em>) verso zero (collasso della rete). Un protocollo con questo comportamento si definisce <strong>instabile</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 88,
      "title": "Ruolo della rotta di default (0.0.0.0/0) nella tabella di routing",
      "topic": "rete",
      "question": "In una tabella di routing, la rotta di default con destinazione <code>0.0.0.0/0</code>:",
      "options": [
        {
          "origKey": "a",
          "text": "Indica il next-hop per i pacchetti con destinazione non direttamente raggiungibile."
        },
        {
          "origKey": "b",
          "text": "Indica il next-hop da utilizzare nel caso il default router sia temporaneamente irraggiungibile."
        },
        {
          "origKey": "c",
          "text": "Indica il next-hop per i datagrammi di un host con indirizzo sorgente in una rete locale che vanno instradati verso il resto di Internet."
        },
        {
          "origKey": "d",
          "text": "Indica il next-hop per i datagrammi il cui indirizzo di destinazione non è compreso nel campo destinazione di nessun'altra riga della tabella di routing."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 1812",
      "explanation": [
        "La tabella di routing viene consultata cercando la corrispondenza più specifica (<em>longest prefix match</em>) con l'IP di destinazione. La riga <code>0.0.0.0/0</code> (maschera a zero bit) fa <em>match</em> con qualsiasi indirizzo IP: viene usata come \"ultima spiaggia\" (<strong>default gateway</strong>) per inoltrare tutti i pacchetti diretti verso reti non esplicitamente elencate nelle righe più specifiche."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 89,
      "title": "Quando avviene la consegna indiretta di un datagramma IP",
      "topic": "rete",
      "question": "La consegna indiretta di un datagramma IP avviene quando:",
      "options": [
        {
          "origKey": "a",
          "text": "La sorgente non conosce l'indirizzo IP della destinazione ma solo il suo nome (Fully Qualified Domain Name - FQDN)."
        },
        {
          "origKey": "b",
          "text": "A livello IP è necessario l'intervento di uno o più router per inoltrare il datagramma."
        },
        {
          "origKey": "c",
          "text": "Ci sono più di due link di trasmissione tra la sorgente e la destinazione e quindi è necessario fare una commutazione."
        },
        {
          "origKey": "d",
          "text": "Ci sono uno o più switch Ethernet tra la sorgente e la destinazione."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 791",
      "explanation": [
        "Quando l'host sorgente verifica (tramite la Subnet Mask) che l'IP di destinazione <strong>non appartiene alla propria sottorete</strong>, non può consegnarlo direttamente: lo invia al proprio router (<em>default gateway</em>), il quale lo inoltrerà di hop in hop attraverso uno o più router fino alla subnet finale (<strong>consegna indiretta</strong>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 90,
      "title": "Assegnazione dell'HostID (Interface ID) in IPv6",
      "topic": "rete",
      "question": "Come viene assegnata la parte di indirizzo di HostID in IPv6:",
      "options": [
        {
          "origKey": "a",
          "text": "È fissato dal produttore, tanto gli indirizzi sono talmente tanti (2<sup>128</sup>) che non ci sono rischi di duplicazione."
        },
        {
          "origKey": "b",
          "text": "Dal DNS IPv6."
        },
        {
          "origKey": "c",
          "text": "Devono essere configurati a mano (per adesso) perché IPv6 è ancora poco diffuso."
        },
        {
          "origKey": "d",
          "text": "In modo autonomo dall'Host a partire dal MAC address dell'interfaccia a cui si assegna l'indirizzo IPv6."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 4291, RFC 4862 (SLAAC)",
      "explanation": [
        "Un indirizzo IPv6 è lungo <strong>128 bit</strong>, diviso esattamente a metà: 64 bit per la rete e <strong>64 bit per l'Interface ID (HostID)</strong>. Tramite il meccanismo standard <strong>SLAAC</strong> (<em>Stateless Address Autoconfiguration</em>, RFC 4862), l'host può generare autonomamente questi 64 bit partendo dai 48 bit del proprio <strong>indirizzo MAC</strong> (formato <em>Modified EUI-64</em>, inserendo i 16 bit fissi <code>FFFE</code> al centro), riducendo così la necessità di un server DHCP."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 91,
      "title": "Definizione formale di Protocollo",
      "topic": "fondamenti",
      "question": "Un protocollo:",
      "options": [
        {
          "origKey": "a",
          "text": "Definisce la sintassi, la temporizzazione e la semantica dei messaggi che si scambiano due entità di reti di livelli adiacenti (ad esempio N ed N−1) attraverso le primitive dei protocolli."
        },
        {
          "origKey": "b",
          "text": "Definisce i formati e i campi dei messaggi che si scambiano due calcolatori per comunicare tra loro."
        },
        {
          "origKey": "c",
          "text": "Definisce la sintassi, la temporizzazione e la semantica dei messaggi che si scambiano due entità di pari livello in due sistemi collegati direttamente attraverso dei mezzi trasmissivi."
        },
        {
          "origKey": "d",
          "text": "Definisce la sintassi, la temporizzazione e la semantica dei messaggi che si scambiano entità di pari livello in sistemi collegati (anche indirettamente) attraverso dei mezzi trasmissivi."
        }
      ],
      "correctKey": "d",
      "refs": "Architetture protocollari",
      "explanation": [
        "Un <strong>protocollo</strong> regola la comunicazione orizzontale tra <strong>due entità di pari livello</strong> (es. TCP del client e TCP del server, anche se separati da decine di router) definendo:<br>• <strong>Sintassi:</strong> formato e struttura dei campi dei messaggi.<br>• <strong>Semantica:</strong> significato di ciascun campo e azioni da intraprendere.<br>• <strong>Temporizzazione:</strong> ordine dei messaggi e gestione dei timeout.<br><em>(Tra livelli adiacenti dello stesso sistema non si usano protocolli, ma chiamate a funzioni tramite interfacce/SAP).</em>"
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 92,
      "title": "Perché FTP si differenzia dagli altri protocolli applicativi",
      "topic": "applicazione",
      "question": "Perché il protocollo FTP (File Transfer Protocol) si differenzia dagli altri protocolli di livello applicativo di Internet?",
      "options": [
        {
          "origKey": "a",
          "text": "È stateless, come HTTP, ma pur usando due connessioni TCP in parallelo può trasferire un solo file alla volta."
        },
        {
          "origKey": "b",
          "text": "È stateful e usa una connessione TCP sulla porta 21 del server per i comandi (connessione di controllo) e una connessione TCP con HTTP per trasferire i file (oggetti del trasferimento)."
        },
        {
          "origKey": "c",
          "text": "È stateless, ma usando connessioni TCP separate, una per ciascun file, per consentire trasferimenti in parallelo e non bloccare il funzionamento in caso di trasferimento di un file molto grosso."
        },
        {
          "origKey": "d",
          "text": "È stateful e usa due connessioni TCP separate: una per i comandi (connessioni di controllo) e una per il trasferimento dei file."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 959",
      "explanation": [
        "A differenza di HTTP o DNS che sono <em>stateless</em>, <strong>FTP</strong> è l'unico protocollo applicativo classico di Internet ad essere <strong>stateful</strong>: il server mantiene memoria dello stato della sessione utente (cartella corrente, autenticazione). Inoltre apre <strong>due connessioni TCP distinte</strong> (<em>out-of-band control</em>): una permanente per i comandi di controllo (porta <code>21</code>) e una dedicata esclusivamente al trasferimento dei dati/file (porta <code>20</code> in modalità attiva)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 93,
      "title": "Record DNS di tipo NS",
      "topic": "applicazione",
      "question": "In un record di tipo NS del DNS (Domain Name System):",
      "options": [
        {
          "origKey": "a",
          "text": "Il campo name è il nome alias dell'host; il campo value è il nome autentico o 'canonico'."
        },
        {
          "origKey": "b",
          "text": "Il campo name è il nome del dominio; il campo value è il nome dell'host che ospita il server di competenza per quel dominio."
        },
        {
          "origKey": "c",
          "text": "Il campo name è il nome del dominio; il campo value è l'indirizzo IP del server TLD o comunque del server gerarchicamente superiore nel DNS."
        },
        {
          "origKey": "d",
          "text": "Il campo name è il nome del server DNS di competenza; il campo value è il nome del dominio cercato."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 1035",
      "explanation": [
        "Il <strong>Record NS</strong> (<em>Name Server</em>) serve a delegare la gerarchia DNS: indica qual è il server autorevole per un determinato dominio. Nel record, <code>name</code> è il nome del dominio (es. <code>unibs.it</code>) e <code>value</code> è il nome dell'host del server DNS autoritativo che lo gestisce (es. <code>dns.unibs.it</code>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 94,
      "title": "Rilevamento errori a livello Data Link",
      "topic": "collegamento",
      "question": "Il livello Data-Link implementa spesso una funzione di rilevamento errori. In che modo?",
      "options": [
        {
          "origKey": "a",
          "text": "Il trasmettitore applica una funzione ai byte della trama e ottiene un numero, chiamato checksum, che viene inviato al ricevitore su un canale sicuro. Quando riceve anche la trama, il ricevitore effettua lo stesso calcolo e accetta la trama solamente se il risultato calcolato localmente è uguale al valore sul canale sicuro."
        },
        {
          "origKey": "b",
          "text": "Implementando un codice a correzione degli errori che consente al ricevitore di correggere eventuali errori sui bit."
        },
        {
          "origKey": "c",
          "text": "Calcolando al trasmettitore un bit di parità per ogni byte trasmesso. Il ricevitore accetta la trama solo se tutti i bit di parità sono corretti."
        },
        {
          "origKey": "d",
          "text": "Il trasmettitore applica una funzione ai byte della trama e ottiene un numero, chiamato checksum, che viene incluso nell'intestazione. Il ricevitore effettua lo stesso calcolo e accetta la trama solamente se il risultato calcolato localmente è uguale al valore del campo checksum."
        }
      ],
      "correctKey": "d",
      "refs": "IEEE 802.3",
      "explanation": [
        "Per accorgersi se il canale fisico ha alterato qualche bit, il trasmettitore L2 calcola un codice di controllo (<strong>checksum / CRC</strong>) sull'intera trama e lo inserisce nella trama stessa (nell'header o nel trailer FCS). Il ricevitore ripete identicamente il calcolo sui bit ricevuti: se il risultato coincide con il checksum ricevuto, la trama viene accettata; altrimenti viene scartata."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 95,
      "title": "Campi sempre presenti in una trama Ethernet",
      "topic": "collegamento",
      "question": "Nell'intestazione di una trama Ethernet si trovano sempre:",
      "options": [
        {
          "origKey": "a",
          "text": "Indirizzo MAC destinazione, Indirizzo MAC sorgente, specifica dell'encoding usato a livello fisico."
        },
        {
          "origKey": "b",
          "text": "Indirizzo MAC destinazione, ma non l'indirizzo MAC sorgente che è inutile essendoci l'indirizzo IP."
        },
        {
          "origKey": "c",
          "text": "Indirizzo MAC destinazione, indirizzo MAC sorgente, CRC su 32 bit."
        },
        {
          "origKey": "d",
          "text": "Indirizzo MAC destinazione, indirizzo MAC sorgente, indirizzo IP destinazione, indirizzo IP sorgente."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.3",
      "explanation": [
        "Ogni trama Ethernet (Livello 2) trasporta nell'intestazione l'<strong>indirizzo MAC di destinazione</strong> (6 byte) e l'<strong>indirizzo MAC sorgente</strong> (6 byte), e termina in coda con il campo <strong>Checksum (CRC a 32 bit)</strong> per il controllo degli errori."
      ],
      "wrongReasons": "Gli indirizzi IP ({{opt:d}}) stanno dentro il datagramma incapsulato nel payload, non nell'header Ethernet.",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 96,
      "title": "Perché Internet ha 5 livelli invece dei 7 di ISO/OSI",
      "topic": "fondamenti",
      "question": "Internet ha una architettura protocollare definita su 5 livelli: fisico, data-link, rete, trasporto, applicazione. Scegliere l'affermazione che spiega meglio questa scelta.",
      "options": [
        {
          "origKey": "a",
          "text": "È il numero massimo di annidamento ammesso dai sistemi operativi degli host, che non sono in grado di gestire un numero superiore di incapsulamenti."
        },
        {
          "origKey": "b",
          "text": "È il numero di livelli del modello ISO/OSI, che è uno standard internazionale; inizialmente ISO/OSI aveva 7 livelli, ma con l'avvento di internet sono stati ridotti a 5."
        },
        {
          "origKey": "c",
          "text": "È un compromesso che lascia al livello applicazione tutti i compiti relativi alla gestione sintattica dei dati, dalla sincronizzazione dei flussi, alla rappresentazione delle immagini e così via."
        },
        {
          "origKey": "d",
          "text": "È il numero che deriva da una procedura di ottimizzazione effettuata a partire dai 7 livelli del modello ISO/OSI."
        }
      ],
      "correctKey": "c",
      "refs": "Architettura TCP/IP vs ISO/OSI",
      "explanation": [
        "Nell'architettura TCP/IP mancano i livelli <strong>Sessione</strong> (sincronizzazione dei flussi audio/video) e <strong>Presentazione</strong> (codifica e rappresentazione dei formati dati) presenti nel modello ISO/OSI. Tutte queste responsabilità sono state accorpate direttamente nel livello <strong>Applicazione</strong>, rendendo la rete più semplice ma obbligando le singole app (es. Teams, VLC, browser) a gestire internamente i formati dati."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 97,
      "title": "Funzionamento di un server Proxy HTTP (Web Cache)",
      "topic": "applicazione",
      "question": "Un server Proxy HTTP:",
      "options": [
        {
          "origKey": "a",
          "text": "Intercetta le richieste dei client (browser), verifica che le richieste siano valide e in caso positivo le inoltra al server specificato nella richiesta, se no le scarta."
        },
        {
          "origKey": "b",
          "text": "Intercetta le richieste dei client (browser) che sono stati configurati per usare il Proxy e se ha risposta valida nella cache risponde direttamente, altrimenti inoltra la richiesta al server specificato nella richiesta, intercetta la risposta e infine la invia al client."
        },
        {
          "origKey": "c",
          "text": "È una forma evoluta di NAT (Network Address Translation) che consente un'efficienza maggiore nella traduzione degli indirizzi perché conosce già il protocollo usato, inoltre può fare caching delle risposte per riusarle se necessario."
        },
        {
          "origKey": "d",
          "text": "Intercetta le richieste dei client con indirizzi IP privati e modifica l'indirizzo IP del client in modo che la richiesta possa essere inoltrata su internet, intercetta poi la risposta e la inoltra al client con l'indirizzo privato."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9110, RFC 9111",
      "explanation": [
        "Un <strong>Proxy HTTP</strong> funge da intermediario e memoria cache locale per una rete (es. un'università o un'azienda): quando un client richiede una pagina Web, il proxy controlla se ne possiede già una copia aggiornata nella propria cache (usando eventualmente un <code>GET</code> condizionale). Se ce l'ha, la restituisce subito risparmiando banda verso Internet; altrimenti la scarica dal server originale, la salva in cache e la consegna al client."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 98,
      "title": "Vantaggio principale delle connessioni HTTP persistenti",
      "topic": "applicazione",
      "question": "L'uso di connessioni persistenti rende HTTP più efficiente?",
      "options": [
        {
          "origKey": "a",
          "text": "Sì, perché si possono usare connessioni in parallelo per inviare le richieste successive senza aspettare la fine di un trasferimento per iniziare il successivo."
        },
        {
          "origKey": "b",
          "text": "No, l'efficienza di HTTP è indipendente dal numero di connessioni aperte o dalla loro persistenza, ma dipende solamente dall'RTT che se è grande rallenta il trasferimento dei dati."
        },
        {
          "origKey": "c",
          "text": "No, l'uso di connessioni persistenti non è legato alle prestazioni ma alla sicurezza in rete."
        },
        {
          "origKey": "d",
          "text": "Sì, perché si evita il costo di un three-way-handshake per ogni oggetto da trasferire dato che si trasferiscono più oggetti sulla stessa connessione TCP."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9112",
      "explanation": [
        "Aprire una connessione TCP richiede un <em>Three-Way Handshake</em> (1 RTT di ritardo prima ancora di chiedere il file) e fa ripartire la finestra di congestione da <code>1 MSS</code> (Slow Start). Riutilizzando la stessa connessione TCP per scaricare tutti gli oggetti di una pagina Web (<strong>connessione persistente</strong>), si paga il costo di apertura <strong>una sola volta</strong> anziché per ogni singolo oggetto."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 99,
      "title": "Prestazioni del CSMA puro 1-persistente rispetto ad ALOHA",
      "topic": "collegamento",
      "question": "Come si comporta il protocollo CSMA puro (ovvero senza la capacità di rilevare perdite o collisioni) nella sua versione 1-persistente rispetto ad ALOHA?",
      "options": [
        {
          "origKey": "a",
          "text": "Funziona molto meglio in termini di throughput, poiché ogni volta che trova il canale occupato ritenta dopo un tempo casuale. Di fatto dunque trasmette solamente se il canale è effettivamente libero."
        },
        {
          "origKey": "b",
          "text": "Può causare grandi ritardi di trasmissione poiché attende che il canale si liberi prima di trasmettere, mentre in ALOHA questo non accade."
        },
        {
          "origKey": "c",
          "text": "Leggermente meglio in termini di throughput di rete, poiché nonostante la sua aggressività (trasmissione deterministica del frame non appena il canale si libera) evita perlomeno di trasmettere mentre qualcun altro sta già utilizzando il canale."
        },
        {
          "origKey": "d",
          "text": "In termini di throughput funziona meglio della versione pura di ALOHA, ma peggio di quella slotted, poiché causa più collisioni."
        }
      ],
      "correctKey": "c",
      "refs": "Protocolli MAC CSMA vs ALOHA",
      "explanation": [
        "Nel <strong>CSMA 1-persistente</strong>, se una stazione trova il canale occupato, aspetta che si liberi e poi trasmette immediatamente (con probabilità 1). Questo comportamento è aggressivo (se due stazioni aspettavano insieme, collidono appena il canale si libera), quindi il throughput crolla ad alti carichi; tuttavia funziona comunque meglio di <strong>Aloha puro</strong> perché, ascoltando prima il canale (<em>Carrier Sense</em>), evita almeno di interrompere una trasmissione già in corso."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 100,
      "title": "Vantaggio del NAPT (Network Address and Port Translation)",
      "topic": "rete",
      "question": "La funzione NAPT (Network Address and Port Translation) è la più usata per interconnettere reti IP private alla internet pubblica, un NAPT consente:",
      "options": [
        {
          "origKey": "a",
          "text": "Di mappare IP privati su IP pubblici consentendo anche di raggiungere in modo trasparente i server con indirizzo IP privato."
        },
        {
          "origKey": "b",
          "text": "Di mappare un singolo IP privato su un singolo IP pubblico legandoli in modo biunivoco per la durata della connessione."
        },
        {
          "origKey": "c",
          "text": "Di mappare IP privati su IP pubblici, ma solo per il protocollo di trasporto TCP che è orientato alla connessione e usa le porte per identificare i flussi dati."
        },
        {
          "origKey": "d",
          "text": "Di mappare un numero pressoché illimitato di IP privati su un singolo IP pubblico grazie alla flessibilità di modificare anche le porte sorgente dei client con IP privati."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 3022",
      "explanation": [
        "Un NAT base tradurrebbe 1 IP privato in 1 IP pubblico (non risolvendo la scarsità di indirizzi). Il <strong>NAPT</strong> sfrutta invece i 16 bit del campo <strong>porta sorgente</strong> (oltre all'IP e alla porta di destinazione): modificando la porta sorgente di ogni flusso in uscita, permette a centinaia o migliaia di host privati di navigare contemporaneamente usando <strong>un unico indirizzo IP pubblico</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 101,
      "title": "Come funziona il comando traceroute",
      "topic": "rete",
      "question": "Il comando \"traceroute\":",
      "options": [
        {
          "origKey": "a",
          "text": "Sfrutta il fatto che i router dovrebbero inviare un messaggio ICMP di notifica alla sorgente del messaggio ICMP traceroute quando lo inoltrano: traceroute è un messaggio specifico di ICMP."
        },
        {
          "origKey": "b",
          "text": "Sfrutta il fatto che i router dovrebbero inviare un messaggio ICMP di errore alla sorgente di un datagramma con TTL = 0 (time to live scaduto, e quindi il datagramma viene scartato)."
        },
        {
          "origKey": "c",
          "text": "Chiede alla destinazione di rimandare alla sorgente un messaggio ICMP che, nel percorso di andata, ha raccolto l'indirizzo IP di tutti i router attraversati."
        },
        {
          "origKey": "d",
          "text": "Interroga le tabelle di routing per trovare il percorso sorgente-destinazione."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 792",
      "explanation": [
        "Per scoprire tutti i router attraversati fino a una destinazione, <code>traceroute</code> invia una sequenza di pacchetti IP incrementando progressivamente il campo <strong>TTL</strong>:<br>• Il primo pacchetto parte con <code>TTL = 1</code>: il primo router lo decrementa a 0, lo scarta e risponde con un messaggio ICMP <strong>Time Exceeded</strong> (<code>Type = 11</code>), rivelando così il proprio indirizzo IP.<br>• Il secondo parte con <code>TTL = 2</code> e scopre il secondo router, e così via finché non si raggiunge l'host finale."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 102,
      "title": "Caratteristica della topologia ad anello bidirezionale",
      "topic": "fondamenti",
      "question": "La topologia ad anello con canali bidirezionali:",
      "options": [
        {
          "origKey": "a",
          "text": "È la topologia in assoluto più economica perché ha il numero minimo di canali possibili."
        },
        {
          "origKey": "b",
          "text": "È la più semplice topologia che ammette una ridondanza di cammini tra tutti i nodi e quindi consente il funzionamento della rete anche in presenza di un singolo canale non funzionante."
        },
        {
          "origKey": "c",
          "text": "È la topologia più usata nelle reti locali per semplicità di cablaggio."
        },
        {
          "origKey": "d",
          "text": "È la topologia più complessa che si può usare senza la necessità di calcolare i cammini migliori tra i nodi."
        }
      ],
      "correctKey": "b",
      "refs": "Topologie di rete",
      "explanation": [
        "L'anello bidirezionale utilizza <code>C = N</code> canali (solo 1 canale in più rispetto all'albero, che non ha alcuna ridondanza). Grazie al doppio senso di percorrenza, esistono <strong>due percorsi alternativi</strong> tra ogni coppia di nodi: se un cavo si trancia, la rete continua a funzionare instradando il traffico lungo l'altro arco dell'anello (a capacità dimezzata)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 103,
      "title": "Caratteristiche del protocollo HTTP/2",
      "topic": "applicazione",
      "question": "Il protocollo HTTP/2, attualmente in fase di adozione da parte di quasi tutti gli host in internet, ha le seguenti caratteristiche:",
      "options": [
        {
          "origKey": "a",
          "text": "È basato sull'apertura di una singola connessione TCP crittografata (https, ovvero http su TLS) tra client e server e definisce i concetti di 'stream' e 'frame' che consentono di multiplare la trasmissione di diversi oggetti sulla stessa connessione, evitando il fenomeno di 'blocco' che potrebbe accadere su una singola connessione se il primo oggetto richiesto impiega molto a essere trasferito. È una evoluzione del protocollo SPDY proprietario di Google ed è stato standardizzato nel 2015."
        },
        {
          "origKey": "b",
          "text": "È basato sull'apertura di una singola connessione TCP crittografata (https, ovvero http su TLS) tra client e server e definisce i concetti di 'stream' e 'frame' per lasciare maggiore libertà ai client (browser) sull'ordine e la priorità con cui scaricare gli oggetti della pagina Web in modo da poter ottimizzare il suo 'rendering' sul terminale dell'utente."
        },
        {
          "origKey": "c",
          "text": "È una semplice evoluzione di http/1.1 che consente di crittografare le connessioni rendendole sicure (https, ovvero http su TLS), inoltre permette ai client di scegliere con maggiore libertà l'ordine con cui scaricare gli oggetti che compongono la pagina Web."
        },
        {
          "origKey": "d",
          "text": "È basato sull'apertura di una singola connessione crittografata che non usa TCP, ma UDP (http su DTLS) per evitare che le fluttuazioni della finestra TCP dovuta alle perdite rendano difficile la trasmissione di contenuti multimediali."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 7540 / RFC 9113",
      "explanation": [
        "In HTTP/1.1, anche con il pipelining su connessione persistente, se il primo oggetto richiesto era lento a generarsi bloccava tutti i successivi (<em>Head-of-Line blocking</em> applicativo). <strong>HTTP/2</strong> (derivato da SPDY di Google e standardizzato IETF nel 2015) risolve il problema aprendo <strong>una sola connessione TCP cifrata (TLS)</strong> e suddividendo i flussi in <strong>stream</strong> spezzettati in <strong>frame</strong> binari, che vengono <strong>multiplati in parallelo</strong> sulla stessa connessione."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 104,
      "title": "Perché Internet permette lo sviluppo illimitato di nuove applicazioni",
      "topic": "fondamenti",
      "question": "Quale delle seguenti affermazioni è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Per sviluppare una applicazione su internet è necessario far registrare un nome a dominio da un registrar e, in ultima analisi da IANA, in modo che l'applicazione sia nota e possa essere trovata dai processi client."
        },
        {
          "origKey": "b",
          "text": "Le applicazioni di internet sono illimitate perché possono essere sviluppate negli host terminali senza dover modificare le funzioni all'interno della rete."
        },
        {
          "origKey": "c",
          "text": "Le applicazioni di internet sono moltissime, ma sono limitate dai servizi offerti dai protocolli di livello trasporto: se non esiste un protocollo di livello trasporto opportuno allora non si può sviluppare una nuova applicazione."
        },
        {
          "origKey": "d",
          "text": "Ad ogni applicazione corrisponde uno e un solo protocollo di livello applicativo, ad esempio FTP per file transfer, HTTP per il Web, SMTP per la posta elettronica e così via."
        }
      ],
      "correctKey": "b",
      "refs": "Principio end-to-end / Modello a clessidra",
      "explanation": [
        "Uno dei pilastri architetturali di Internet (modello a clessidra) è che <strong>i servizi e le applicazioni risiedono esclusivamente ai confini della rete (negli host terminali)</strong>, mentre il nucleo della rete (router e IP) fa solo da vettore <em>best effort</em> di pacchetti. Chiunque può inventare e distribuire una nuova applicazione (Web, streaming, gaming, VoIP) scrivendo software sugli host senza dover chiedere permessi o modificare i router della rete."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 105,
      "title": "Il campo Checksum nell'header UDP",
      "topic": "trasporto",
      "question": "L'header di un segmento UDP (User Datagram Protocol) contiene un campo checksum opzionale lungo 16 bit, esso:",
      "options": [
        {
          "origKey": "a",
          "text": "Permette la correzione degli errori nell'header UDP, e rileva errori nei dati del payload e anche alcune informazioni dell'header IP (pseudo-header IP)."
        },
        {
          "origKey": "b",
          "text": "Permette la correzione degli errori, coprendo l'header UDP e anche alcune informazioni dell'header IP (pseudo-header IP)."
        },
        {
          "origKey": "c",
          "text": "Permette la rilevazione degli errori, coprendo l'header UDP e alcune informazioni dell'header IP (pseudo-header IP), opzionalmente può coprire anche i dati nel payload."
        },
        {
          "origKey": "d",
          "text": "Permette la correzione di fino a 16 bit errati, coprendo l'header UDP, i dati del payload e anche alcune informazioni dell'header IP (pseudo-header IP)."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 768",
      "explanation": [
        "Il checksum UDP (16 bit) serve esclusivamente a <strong>rilevare</strong> (non a correggere) eventuali bit alterati. Per verificare che il segmento non sia stato consegnato per errore a un host o a un protocollo sbagliato, il calcolo include, oltre all'header UDP (e opzionalmente al payload), anche uno <strong>pseudo-header IP</strong> contenente IP sorgente, IP destinazione e numero di protocollo (creando una nota violazione della separazione tra livelli)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 106,
      "title": "Come si ottiene il framing in Ethernet",
      "topic": "collegamento",
      "question": "Il framing (delimitazione delle trame) in Ethernet si ottiene:",
      "options": [
        {
          "origKey": "a",
          "text": "Da un inter packet gap (IPG, un periodo di silenzio) sia prima che dopo la trama."
        },
        {
          "origKey": "b",
          "text": "Con il byte start of frame <code>10101011</code> al termine del preambolo di sincronizzazione (costituito da una sequenza <code>101010...</code>) e anche come byte finale della trama."
        },
        {
          "origKey": "c",
          "text": "Con il byte start of frame <code>10101011</code> al termine del preambolo di sincronizzazione (costituito da una sequenza <code>101010...</code>) e inoltre specificando la lunghezza della trama stessa in un campo apposito dell'header."
        },
        {
          "origKey": "d",
          "text": "Dall'indirizzo MAC della destinazione all'inizio della trama e dal campo checksum che contiene il CRC alla fine della trama."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.3",
      "explanation": [
        "Ethernet (IEEE 802.3) combina due tecniche di framing:<br>1. L'<strong>inizio della trama</strong> è individuato dal Preambolo (<code>10101010...</code>) seguito dal byte <strong>Start of Frame Delimiter</strong> (<code>10101011</code>).<br>2. La <strong>fine della trama</strong> è determinata leggendo il campo <strong>Length</strong> presente nell'header Ethernet (tecnica del <em>character count</em>), che indica esattamente quanti byte di payload seguono prima del CRC finale."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 107,
      "title": "Modellazione a grafo di una porzione di Internet",
      "topic": "fondamenti",
      "question": "Un grafo G=(V,A) può rappresentare efficacemente la topologia di una porzione di internet quando:",
      "options": [
        {
          "origKey": "a",
          "text": "V è l'insieme dei dispositivi della rete (router più host) e A è l'insieme delle connessioni TCP attualmente aperte."
        },
        {
          "origKey": "b",
          "text": "V è l'insieme delle subnet della porzione di rete e A è l'insieme delle connessioni logiche tra i router."
        },
        {
          "origKey": "c",
          "text": "V è l'insieme dei router della rete e A è l'insieme di tutti gli host che stanno nelle subnet dei router."
        },
        {
          "origKey": "d",
          "text": "V è l'insieme dei router considerati e A è l'insieme delle subnet che interconnettono i router. Se una subnet interconnette più di un router, allora questa viene rappresentata in A come archi distinti per ogni coppia di router."
        }
      ],
      "correctKey": "d",
      "refs": "Modellazione topologica di rete",
      "explanation": [
        "A livello di rete (Livello 3), la topologia di Internet è costituita dai <strong>router</strong> (i nodi di commutazione <em>V</em>) interconnessi tra loro dalle <strong>sottoreti (subnet)</strong> (gli archi <em>A</em>). Poiché in un grafo standard un arco collega due vertici, se una stessa LAN/subnet collega 3 o più router (es. tramite uno switch), viene modellata come una maglia di archi punto-punto tra ogni coppia di router collegati a quella subnet."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 108,
      "title": "Significato di MTU e frammentazione IP",
      "topic": "rete",
      "question": "Qual è il significato di MTU, con particolare riferimento alla frammentazione dei datagrammi IP:",
      "options": [
        {
          "origKey": "a",
          "text": "La MTU (minimum transmission unit) è la dimensione minima del payload dei datagrammi in un dato segmento di rete, datagrammi più piccoli che lo attraversano vengono allungati a MTU tramite il padding."
        },
        {
          "origKey": "b",
          "text": "La MTU (maximum transmission unit) è la dimensione massima delle trame in un dato segmento di rete: un datagramma più grande che attraversa tale segmento viene compresso (ad esempio con l'algoritmo di Lempel-Ziv) per diventare più corto di MTU."
        },
        {
          "origKey": "c",
          "text": "La MTU (maximum transmission unit) è la dimensione massima del payload di una trama in un dato segmento di rete: un datagramma più grande che attraversa tale segmento deve essere frammentato oppure scartato."
        },
        {
          "origKey": "d",
          "text": "La MTU (minimum transmission unit) è la dimensione minima delle trame perché il livello 2 possa funzionare correttamente."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791, RFC 8200",
      "explanation": [
        "La <strong>MTU</strong> indica quanti byte al massimo può contenere il campo dati (<em>payload</em>) di una trama L2 su un determinato collegamento. Se un datagramma IP supera la MTU del collegamento successivo, in IPv4 viene spezzato in più datagrammi più piccoli (<strong>frammentazione</strong>, a meno che il flag <code>DF</code> <em>Don't Fragment</em> sia attivo), mentre in IPv6 (e nei router moderni che evitano la frammentazione per prestazioni) viene <strong>scartato</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 109,
      "title": "Quando sono indispensabili i protocolli Aloha e Slotted Aloha",
      "topic": "collegamento",
      "question": "I protocolli aloha e slotted aloha:",
      "options": [
        {
          "origKey": "a",
          "text": "Sono usati in WiFi per prenotare il canale (collision avoidance)."
        },
        {
          "origKey": "b",
          "text": "Hanno una pura rilevanza storica e non sono più usati in alcuna rete."
        },
        {
          "origKey": "c",
          "text": "Sono gli unici protocolli MAC utilizzabili quando non sia possibile ascoltare il canale di trasmissione e non sia possibile avere una entità centralizzata che coordina l'accesso."
        },
        {
          "origKey": "d",
          "text": "Si possono usare solo nelle reti radio, perché in una rete cablata se il canale è occupato la trasmissione è automaticamente inibita."
        }
      ],
      "correctKey": "c",
      "refs": "Protocolli MAC",
      "explanation": [
        "<strong>Aloha</strong> e <strong>Slotted Aloha</strong> trasmettono senza ascoltare preventivamente il canale (<em>no carrier sense</em>) e senza un coordinatore centrale. Sono perciò l'unica soluzione possibile quando:<br>1. Non esiste un controllore centrale (es. fase iniziale di accesso random access alla rete cellulare da parte di uno smartphone); oppure<br>2. Il tempo di propagazione del segnale è maggiore della durata della trama (es. collegamenti satellitari), caso in cui ascoltare il canale prima di trasmettere sarebbe inutile perché l'informazione sullo stato del canale arriverebbe già obsoleta."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 110,
      "title": "Funzionalità del protocollo IMAP",
      "topic": "applicazione",
      "question": "Il protocollo IMAP consente ad uno User Agent di posta elettronica:",
      "options": [
        {
          "origKey": "a",
          "text": "Di inviare messaggi di posta elettronica al proprio server, mentre per riceverli bisogna usare POP3."
        },
        {
          "origKey": "b",
          "text": "Di scaricare i messaggi da un server, eventualmente cancellandoli dal server, ma non di gestirli sul server stesso."
        },
        {
          "origKey": "c",
          "text": "Di gestire i messaggi direttamente sul server senza poterli scaricare in locale."
        },
        {
          "origKey": "d",
          "text": "Di scaricare i messaggi da un server e di gestirli in modo coordinato su tutti gli User Agent che si collegano alla casella di posta elettronica (PC, Smartphone, etc.)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9051",
      "explanation": [
        "A differenza del vecchio POP3 (RFC 1939, che scarica le email su un singolo dispositivo e di norma le cancella dal server), <strong>IMAP</strong> (<em>Internet Mail Access Protocol</em>) mantiene la casella e le cartelle organizzate direttamente sul server di posta, consentendo all'utente di scaricare e sincronizzare lo stato dei messaggi (letti, spostati, eliminati) su <strong>più dispositivi contemporaneamente</strong> (PC, smartphone, tablet)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 111,
      "title": "Funzionamento del GET condizionale in HTTP",
      "topic": "applicazione",
      "question": "Nel protocollo HTTP il metodo GET condizionale consente di interrogare un server Web:",
      "options": [
        {
          "origKey": "a",
          "text": "Per sapere se un oggetto è stato modificato dopo una data che viene specificata nella richiesta; se l'oggetto non è stato modificato il server risponde con il codice '304 not modified', altrimenti trasferisce l'oggetto."
        },
        {
          "origKey": "b",
          "text": "Per sapere se un oggetto che non era disponibile è diventato disponibile e può essere scaricato."
        },
        {
          "origKey": "c",
          "text": "Per sapere se un oggetto è stato modificato dopo una data che viene specificata nella richiesta; se l'oggetto non è stato modificato il server risponde con il codice '304 not modified', altrimenti risponde con il codice '222 object modified' e il client può decidere se scaricarla o meno."
        },
        {
          "origKey": "d",
          "text": "Specificando nella richiesta una condizione per scaricare l'oggetto richiesto, ad esempio se l'oggetto è di dimensione inferiore a una data soglia; se l'oggetto rispetta la condizione il server lo trasferisce, altrimenti risponde con il codice '444 condition not met'."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9110, RFC 9111",
      "explanation": [
        "Quando un browser o un server Proxy ha già in cache una pagina o un'immagine, prima di visualizzarla può inviare al server una richiesta HTTP con l'intestazione <code>If-Modified-Since: &lt;data&gt;</code>. Se il file sul server non è cambiato dopo quella data, il server risponde con un messaggio leggerissimo <strong><code>304 Not Modified</code></strong> (senza ritrasmettere il file), risparmiando banda e tempo; altrimenti invia la nuova versione con codice <code>200 OK</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 112,
      "title": "Uso delle porte da parte del client nell'architettura Client / Server",
      "topic": "trasporto",
      "question": "L'architettura di servizio dominante in internet è l'architettura client/server. In questa architettura il processo client, una volta conosciuto l'indirizzo IP dell'host in cui risiede il processo server:",
      "options": [
        {
          "origKey": "a",
          "text": "Inizia la comunicazione usando come porta destinazione una porta effimera assegnata dal sistema operativo in modo casuale per evitare conflitti."
        },
        {
          "origKey": "b",
          "text": "Apre una connessione TCP usando le porte comunicate dal DNS insieme all'indirizzo IP."
        },
        {
          "origKey": "c",
          "text": "Inizia la comunicazione usando come porta destinazione la porta, normalmente \"well known\" del servizio e usando come porta sorgente una porta effimera assegnata dal sistema operativo."
        },
        {
          "origKey": "d",
          "text": "Inizia la comunicazione usando come porta destinazione la porta, normalmente \"well known\", del servizio e usando come porta sorgente la stessa porta per consentire il ritorno dei pacchetti."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 6335",
      "explanation": [
        "Per contattare un server, il client deve conoscerne l'indirizzo IP e la <strong>porta ben nota (well-known, 0–1023)</strong> del servizio richiesto (es. 80 per HTTP, 25 per SMTP), che inserisce come <strong>porta destinazione</strong>. Come <strong>porta sorgente</strong>, invece, il sistema operativo del client assegna dinamicamente un numero casuale maggiore di 1024 detto <strong>porta effimera</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 113,
      "title": "Effetti dello scadere del Retransmission Timeout (RTO) in TCP",
      "topic": "trasporto",
      "question": "Lo scadere del retransmission timeout (RTO) in un trasferimento TCP:",
      "options": [
        {
          "origKey": "a",
          "text": "È una condizione che non può verificarsi dopo la ricezione del terzo ACK duplicato perché la ritrasmissione del segmento perso è gestita da Fast Retransmit/Fast Recovery."
        },
        {
          "origKey": "b",
          "text": "Causa il dimezzamento della SSTHR (SSTHR = SSTHR/2) e la ritrasmissione del segmento perso ponendo CWND = 1 MSS."
        },
        {
          "origKey": "c",
          "text": "Causa il raddoppio di RTO e la ritrasmissione del primo segmento della finestra di trasmissione ponendo CWND = 1 MSS."
        },
        {
          "origKey": "d",
          "text": "Causa SSTHR = CWND/2, CWND = SSTHR + 3 e la ritrasmissione del segmento perso."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 6298, RFC 5681",
      "explanation": [
        "Quando scade il timer <strong>RTO</strong> senza che sia arrivato l'ACK, TCP interpreta l'evento come una congestione grave della rete ed esegue la procedura di recupero da timeout:<br>1. <strong>Raddoppia il valore dell'RTO</strong> (<em>Karn's algorithm / exponential backoff</em>, poiché non ha un nuovo campione RTT valido per ricalcolarlo).<br>2. Imposta la soglia <code>SSTHR = CWND / 2</code> e fa crollare la finestra di congestione a <strong><code>CWND = 1 MSS</code></strong>.<br>3. <strong>Ritrasmette il primo segmento</strong> della finestra (quello non ancora riscontrato) e riparte dalla fase di <em>Slow Start</em>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 114,
      "title": "Avanzamento dei puntatori LP e UP nella finestra di trasmissione TCP",
      "topic": "trasporto",
      "question": "In un protocollo di trasporto affidabile tipo TCP, che numera i byte trasmessi, la finestra di trasmissione può essere identificata da un puntatore LP che punta al primo byte della finestra ed un puntatore UP che punta all'ultimo byte della finestra. Si supponga che ad un dato istante LP = 1340, e UP = 1739 e il trasmettitore riceve un ACK cumulativo che riscontra i byte da 1340 a 1389. Quanto valgono LP e UP dopo la ricezione dell'ACK?",
      "options": [
        {
          "origKey": "a",
          "text": "LP = 1391, UP = 1800"
        },
        {
          "origKey": "b",
          "text": "LP = 1390, la finestra di trasmissione si allunga di 100 byte, quindi UP = 1889"
        },
        {
          "origKey": "c",
          "text": "LP = 1390, UP dipende da se e come evolve la finestra di trasmissione"
        },
        {
          "origKey": "d",
          "text": "Il trasmettitore attende i riscontri di tutti i byte nella finestra di trasmissione (o va in timeout), poi LP = 1750 e UP = 2149"
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 9293",
      "explanation": [
        "La finestra di trasmissione TCP è delimitata dal puntatore inferiore <strong>LP</strong> (<em>Lower Pointer</em>, <code>SND.UNA</code>, il primo byte inviato ma non ancora riscontrato) e dal puntatore superiore <strong>UP</strong> (<em>Upper Pointer</em>, l'ultimo byte trasmissibile).",
        "Inizialmente <code>LP = 1340</code>. Quando il trasmettitore riceve un ACK cumulativo che riscontra i byte fino a <code>1389</code> (quindi con <code>ACK Number = 1390</code>), la finestra scorre in avanti e il nuovo primo byte non riscontrato diventa esattamente <strong><code>LP = 1390</code></strong>. La nuova posizione di <strong>UP</strong> (<code>UP = LP + TXWND − 1</code>) dipende invece da come evolve la dimensione della finestra di trasmissione (in base a <em>CWND</em> e <em>RWND</em>)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 115,
      "title": "Obiettivo di un protocollo MAC (Medium Access Control)",
      "topic": "collegamento",
      "question": "Il compito di un protocollo MAC (Medium Access Control) è:",
      "options": [
        {
          "origKey": "a",
          "text": "Assegnare le risorse trasmissive di un canale condiviso alle stazioni, in modo che non ci possano essere contese."
        },
        {
          "origKey": "b",
          "text": "Organizzare l'accesso delle stazioni a un canale di trasmissione condiviso avendo come obiettivo primario la riduzione del tempo di attesa delle trame prima della trasmissione, ciò anche a discapito dell'equità nell'accesso pur di evitare che una singola stazione lenta possa penalizzare le altre."
        },
        {
          "origKey": "c",
          "text": "Organizzare l'accesso delle stazioni a un canale di trasmissione condiviso dividendo le risorse del canale in modo rigorosamente uguale tra tutte le stazioni."
        },
        {
          "origKey": "d",
          "text": "Organizzare l'accesso delle stazioni a un canale di trasmissione condiviso cercando di massimizzare l'uso del canale stesso mantenendo contemporaneamente un livello di equità accettabile."
        }
      ],
      "correctKey": "d",
      "refs": "IEEE 802",
      "explanation": [
        "Quando più stazioni condividono lo stesso mezzo trasmissivo (come l'etere nel Wi-Fi), il sottolivello <strong>MAC</strong> coordina chi può trasmettere e quando, bilanciando due obiettivi fondamentali: <strong>sfruttare al massimo la capacità del canale</strong> (evitando collisioni e tempi morti) e <strong>garantire equità (fairness)</strong> affinché nessuna stazione resti bloccata indefinitamente senza poter trasmettere."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 116,
      "title": "Suddivisione dei 128 bit di un indirizzo IPv6",
      "topic": "rete",
      "question": "I 128 bit degli indirizzi IPv6 sono:",
      "options": [
        {
          "origKey": "a",
          "text": "Divisi in un numero di bit b per l'instradamento globale variabile tra 48 e 64 bit per l'identificazione delle singole interfacce locali ed eventuale subnetting usando i 64 − b bit avanzati."
        },
        {
          "origKey": "b",
          "text": "Rigidamente divisi in 32 bit per l'instradamento globale, 32 bit per la suddivisione in subnet locali e 64 bit per l'identificazione delle singole interfacce locali."
        },
        {
          "origKey": "c",
          "text": "Rigidamente divisi in 63 bit per l'instradamento globale e 63 bit per l'identificazione delle singole interfacce locali, con eventuale subnetting effettuando da maschere di sottorete da 64 bit."
        },
        {
          "origKey": "d",
          "text": "Rigidamente divisi in 48 bit per l'instradamento globale, 16 bit per la suddivisione in subnet locali e 64 bit per l'identificazione delle singole interfacce locali."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 3587, RFC 4291",
      "explanation": [
        "Un indirizzo unicast globale <strong>IPv6</strong> (128 bit totali) ha una struttura gerarchica fissa:<br>• <strong>48 bit</strong> per il prefisso di <strong>instradamento globale</strong> (esaminati dai router di dorsale Tier 1).<br>• <strong>16 bit</strong> per il <strong>Subnet ID</strong> (usati internamente dall'organizzazione/ISP per creare fino a <code>2<sup>16</sup> = 65536</code> sottoreti locali).<br>• <strong>64 bit</strong> per l'<strong>Interface ID</strong> (identifica la singola scheda di rete nella sottorete)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 117,
      "title": "Affermazione FALSA sulla capacità di Shannon",
      "topic": "fondamenti",
      "question": "Claude Shannon, padre della teoria dell'informazione, ha proposto un modello di canale di trasmissione noto come additive white gaussian noise (AWGN). Siano B la banda del canale in Hz, S l'energia associata ai bit trasmessi e N l'energia del rumore additivo per ciascun bit. In base alla teoria di Shannon, la capacità massima C in bit/s di questo canale trasmissivo è C = B log<sub>2</sub>(S/N + 1). Quale di queste affermazioni è FALSA?",
      "options": [
        {
          "origKey": "a",
          "text": "Raddoppiando la banda del canale la capacità raddoppia."
        },
        {
          "origKey": "b",
          "text": "Raddoppiando l'energia del segnale la capacità aumenta di quattro volte."
        },
        {
          "origKey": "c",
          "text": "Se l'energia per bit del rumore N è maggiore dell'energia per bit del segnale la capacità diventa minore di B bit/s."
        },
        {
          "origKey": "d",
          "text": "Aumentando l'energia del segnale la capacità aumenta."
        }
      ],
      "correctKey": "b",
      "refs": "Teorema di Shannon-Hartley",
      "explanation": [
        "Nella formula <code>C = B log<sub>2</sub>(S/N + 1)</code>, la banda <em>B</em> è un fattore moltiplicativo lineare (quindi se raddoppi <em>B</em>, raddoppia <em>C</em>: la ({{opt:a}}) è vera). L'energia del segnale <em>S</em> si trova invece <strong>all'interno del logaritmo</strong> in base 2: raddoppiando <em>S</em>, la capacità <em>C</em> aumenta di molto meno del doppio (e mai di quattro volte!). Pertanto la ({{opt:b}}) è <strong>falsa</strong>. <em>(Anche la ({{opt:c}}) è vera: se N &gt; S, allora S/N &lt; 1 ⇒ S/N + 1 &lt; 2 ⇒ log<sub>2</sub>(S/N + 1) &lt; 1 ⇒ C &lt; B).</em>"
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 118,
      "title": "Struttura dell'intestazione delle risposte HTTP",
      "topic": "applicazione",
      "question": "La struttura dell'intestazione (header) delle risposte HTTP è (&lt;SP&gt; rappresenta uno spazio):",
      "options": [
        {
          "origKey": "a",
          "text": "Contrariamente alle richieste che sono in formato testuale, è formata da campi binari di dimensione fissa per velocizzare l'elaborazione nel browser."
        },
        {
          "origKey": "b",
          "text": "La prima riga ha la seguente forma fissa: <code>&lt;metodo&gt;&lt;SP&gt;&lt;versione&gt;&lt;SP&gt;&lt;risposta&gt;CRLF</code> ; le righe successive hanno la forma generica: <code>&lt;tag&gt;:&lt;SP&gt;&lt;valore&gt;CRLF</code>"
        },
        {
          "origKey": "c",
          "text": "La prima riga ha la seguente forma fissa: <code>&lt;versione&gt;&lt;SP&gt;&lt;codice di stato&gt;&lt;SP&gt;&lt;espressione di stato&gt;CRLF</code> ; le righe successive hanno la forma generica: <code>&lt;tag&gt;:&lt;SP&gt;&lt;valore&gt;CRLF</code>"
        },
        {
          "origKey": "d",
          "text": "È formata da campi testuali descrittivi con un formato compatibile con XML così è facile da parsificare."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 9112",
      "sourceNote": "Nel testo originale della domanda c'è un refuso di stampa e si legge 'richieste HTTP' anziché 'risposte HTTP' (mentre la domanda 38 riguarda le richieste).",
      "explanation": [
        "La prima riga di un messaggio di <strong>risposta HTTP</strong> (detta <em>status-line</em>) ha esattamente la struttura: versione del protocollo, codice numerico di stato ed espressione testuale (es. <code>HTTP/1.1 200 OK\\r\\n</code>), seguita dalle righe di intestazione <code>Tag: Valore\\r\\n</code>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 119,
      "title": "Sindrome del terminale nascosto nel Wi-Fi",
      "topic": "collegamento",
      "question": "La cosiddetta \"sindrome del terminale nascosto\" è dovuta a:",
      "options": [
        {
          "origKey": "a",
          "text": "Una condizione patologica che impedisce a un ricevitore di \"trovare\" il terminale che sta trasmettendo."
        },
        {
          "origKey": "b",
          "text": "Due terminali che non si sentono l'un l'altro e trasmettono verso la stessa destinazione causando collisioni sistematiche."
        },
        {
          "origKey": "c",
          "text": "Due terminali che non si sentono l'un l'altro e quindi non possono trasmettere reciprocamente."
        },
        {
          "origKey": "d",
          "text": "Una condizione patologica che impedisce ai trasmettitori di ricevere correttamente gli ACK dei ricevitori."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.11",
      "explanation": [
        "Supponiamo che le stazioni A e C siano entrambe nel raggio d'azione dell'Access Point B, ma siano troppo lontane (o separate da un ostacolo) per sentirsi tra loro. Se A sta trasmettendo verso B, C ascolta il canale, non sente nulla (perché A è nascosto) e inizia a trasmettere anche lei verso B, provocando una <strong>collisione sistematica</strong> sul ricevitore B. Il problema si risolve con l'handshake <strong>RTS/CTS</strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 120,
      "title": "Lunghezza di una trama Ethernet che trasporta un ACK TCP",
      "topic": "collegamento",
      "question": "Un ACK di TCP, quindi un segmento senza payload, deve essere trasmesso attraverso una porzione di rete Ethernet. Quanto è lunga la trama, ignorando l'Inter Frame Gap e il preambolo?",
      "options": [
        {
          "origKey": "a",
          "text": "66 byte: 8 byte di start of frame, 14 byte di header Ethernet, 20 byte di header IP, 20 byte di header TCP, 4 byte di trailer Ethernet."
        },
        {
          "origKey": "b",
          "text": "60 byte: 14 byte di header Ethernet, 20 byte di header IP, 20 byte di header TCP, 2 byte di Acknowledgement number, 4 byte di trailer Ethernet."
        },
        {
          "origKey": "c",
          "text": "64 byte: 14 byte di header Ethernet, 20 byte di header IP, 20 byte di header TCP, 6 byte di padding, 4 byte di trailer Ethernet."
        },
        {
          "origKey": "d",
          "text": "58 byte: 14 byte di header Ethernet, 20 byte di header IP, 20 byte di header TCP, 4 byte di trailer Ethernet."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.3, IETF RFC 791, RFC 9293",
      "explanation": [
        "Sommiamo le dimensioni standard delle intestazioni (ignorando preambolo di 7 B, SFD di 1 B e IPG di 12 B):<br>• Header Ethernet (MAC dest 6 B + MAC src 6 B + Type/Len 2 B) = <strong>14 byte</strong><br>• Header IPv4 (senza opzioni) = <strong>20 byte</strong><br>• Header TCP (senza opzioni, 0 byte dati perché è un puro ACK) = <strong>20 byte</strong><br>• Trailer Ethernet (FCS / CRC-32) = <strong>4 byte</strong>",
        "La somma parziale è <code>14 + 20 + 20 + 4 = 58 byte</code>. Tuttavia, per garantire il rilevamento collisioni in IEEE 802.3, ogni trama Ethernet deve avere una <strong>lunghezza minima di 64 byte</strong>: il livello Ethernet aggiunge automaticamente <strong>6 byte di padding</strong> per arrivare a 64 byte."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 121,
      "title": "Cosa risolve sempre il protocollo ARP",
      "topic": "collegamento",
      "question": "Il protocollo ARP (Address Resolution Protocol) risolve sempre:",
      "options": [
        {
          "origKey": "a",
          "text": "L'indirizzo IP della URL specificata nella richiesta."
        },
        {
          "origKey": "b",
          "text": "L'indirizzo IP del Default Gateway a cui consegnare il datagramma per l'inoltro."
        },
        {
          "origKey": "c",
          "text": "L'indirizzo MAC corrispondente all'indirizzo IP di destinazione."
        },
        {
          "origKey": "d",
          "text": "L'indirizzo MAC del next-hop, ovvero dell'host o router a cui deve essere consegnato il datagramma IP per il corretto inoltro verso la destinazione."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 826",
      "explanation": [
        "Il protocollo ARP opera esclusivamente all'interno della sottorete locale. Se il destinatario finale si trova nella stessa subnet, ARP risolve il MAC del destinatario stesso; se invece il destinatario si trova su un'altra rete su Internet, l'host deve consegnare il pacchetto al proprio router, quindi ARP risolve l'<strong>indirizzo MAC del router (next-hop)</strong> a cui affidare il datagramma. In entrambi i casi, ARP risolve sempre il MAC del <em>next-hop</em>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 122,
      "title": "Coesistenza di routing, inoltro (forwarding) e NAPT",
      "topic": "rete",
      "question": "Considerando le funzioni logiche di routing, inoltro e NAPT (Network Address and Port Translation):",
      "options": [
        {
          "origKey": "a",
          "text": "Spesso sono implementate su dispositivi diversi dato che le funzioni di NAPT e inoltro sono indipendenti: nel flusso in uscita da una rete privata verso la rete pubblica si può operare l'inoltro senza il NAPT e viceversa."
        },
        {
          "origKey": "b",
          "text": "Se implementate sullo stesso dispositivo, è necessario avere molta memoria disponibile perché entrambe le funzioni logiche devono memorizzare informazioni di stato. Se invece sono su dispositivi diversi la memoria è di meno perché le informazioni di stato non si moltiplicano."
        },
        {
          "origKey": "c",
          "text": "Spesso sono implementate sullo stesso dispositivo anche se coinvolgono livelli diversi (NAPT coinvolge anche il livello trasporto) dato che alla funzione NAPT è sempre associata una corrispondente funzione di inoltro."
        },
        {
          "origKey": "d",
          "text": "Che siano implementate sullo stesso dispositivo o meno, l'importante è che siano funzioni coordinate perché si complementano: l'inoltro lavora a livello di rete e il NAPT al livello di trasporto."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 3022",
      "explanation": [
        "Il <strong>forwarding</strong> (Livello 3) inoltra i pacchetti tra sottoreti diverse, mentre il <strong>NAPT</strong> (che tocca Livello 3 e Livello 4 per tradurre IP e porte) serve proprio a collegare una rete privata a una rete pubblica. Poiché il passaggio tra rete privata e pubblica richiede sempre l'instradamento/inoltro dei pacchetti tra due interfacce di rete diverse, le funzioni di router e NAPT vengono quasi sempre integrate nello stesso apparato (come il router di casa)."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 123,
      "title": "Indirizzi IP usati nei messaggi DHCP Discover e DHCP Offer",
      "topic": "rete",
      "question": "DHCP (Dynamic Host Configuration Protocol) serve a configurare in modo automatico un host quando questo si collega ad una rete locale. Quali indirizzi IP vengono usati da client e server nel primo scambio (discover/offer) supponendo che l'indirizzo del server sia <code>222.1.1.5</code> e quello offerto al client <code>222.1.1.33</code>?",
      "options": [
        {
          "origKey": "a",
          "text": "Discover: SRC <code>0.0.0.0</code>; DEST: <code>255.255.255.255</code> — Offer: SRC: <code>222.1.1.5</code>; DEST: <code>255.255.255.255</code>"
        },
        {
          "origKey": "b",
          "text": "Discover: SRC <code>255.255.255.255</code>; DEST: <code>0.0.0.0</code> — Offer: SRC: <code>222.1.1.5</code>; DEST: <code>255.255.255.255</code>"
        },
        {
          "origKey": "c",
          "text": "Discover: SRC <code>0.0.0.0</code>; DEST: <code>222.1.1.5</code> — Offer: SRC: <code>222.1.1.5</code>; DEST: <code>222.1.1.33</code>"
        },
        {
          "origKey": "d",
          "text": "Discover: SRC <code>0.0.0.0</code>; DEST: <code>255.255.255.255</code> — Offer: SRC: <code>255.255.255.255</code>; DEST: <code>255.255.255.255</code> or <code>222.1.1.33</code>"
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 2131",
      "explanation": [
        "• <strong>DHCP Discover (Client → Server):</strong> Il client non ha ancora un IP, quindi mette come sorgente l'indirizzo speciale <em>this computer</em> (<code>0.0.0.0</code>), e non conoscendo l'IP del server usa come destinazione il limited broadcast (<code>255.255.255.255</code>).",
        "• <strong>DHCP Offer (Server → Client):</strong> Il server mette il proprio IP (<code>222.1.1.5</code>) come sorgente (così il client impara chi è il server), mentre come destinazione usa il broadcast (<code>255.255.255.255</code>) perché il client non ha ancora configurato ufficialmente il nuovo IP proposto."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 124,
      "title": "Affermazione FALSA sull'header IPv4",
      "topic": "rete",
      "question": "Quale delle seguenti affermazioni sull'header IP è FALSA?",
      "options": [
        {
          "origKey": "a",
          "text": "Il campo TTL viene decrementato ad ogni hop, il suo scopo è permettere di scartare datagrammi che sono presenti in rete \"da troppo tempo\"."
        },
        {
          "origKey": "b",
          "text": "Il campo checksum consente la rilevazione di errori nell'header IP (ma non nel payload)."
        },
        {
          "origKey": "c",
          "text": "I campi IP sorgente e IP destinazione non vengono mai modificati dai nodi intermedi (a meno che non si attraversi un NAT)."
        },
        {
          "origKey": "d",
          "text": "La lunghezza complessiva dell'header IP, compresa di eventuali opzioni, deve essere un multiplo di 20 byte (che è la lunghezza dell'header senza opzioni). Per questo scopo viene usato il campo padding che aggiunge bit tutti a zero."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 791",
      "explanation": [
        "La ({{opt:d}}) è <strong>falsa</strong>: come visto nella Domanda 56, la lunghezza dell'header IPv4 (compreso il padding) deve essere un multiplo di <strong>32 bit (cioè 4 byte)</strong>, non di 20 byte (20 byte è solo la lunghezza minima dell'header senza opzioni). Le affermazioni ({{opt:a}}), ({{opt:b}}) e ({{opt:c}}) sono invece tutte vere."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 125,
      "title": "Comportamento di un host nella consegna indiretta",
      "topic": "rete",
      "question": "Un host con indirizzo <code>130.192.1.15/24</code> deve consegnare un datagramma a un host con indirizzo <code>130.192.2.27/24</code>. Come si comporta?",
      "options": [
        {
          "origKey": "a",
          "text": "Effettua una consegna diretta perché sono nella stessa subnet."
        },
        {
          "origKey": "b",
          "text": "Invia il datagramma al router di default della sottorete di destinazione e quindi all'indirizzo <code>130.192.2.0</code>, che è l'indirizzo di rete corrispondente all'indirizzo unicast <code>130.192.2.27/24</code>."
        },
        {
          "origKey": "c",
          "text": "Risolve l'indirizzo del default gateway con ARP (se non lo ha già nella cache ARP) e lo consegna al default gateway."
        },
        {
          "origKey": "d",
          "text": "Risolve il nome dell'host di destinazione con il servizio DNS e poi invia il datagramma al router di destinazione corretto."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791, RFC 826",
      "explanation": [
        "L'host sorgente è <code>130.192.1.15/24</code> (NetID: <code>130.192.1</code>), mentre il destinatario è <code>130.192.2.27/24</code> (NetID: <code>130.192.2</code>). I due NetID sono diversi, quindi <strong>non sono nella stessa subnet</strong>. L'host deve effettuare una <strong>consegna indiretta</strong>: cerca nella propria cache ARP l'indirizzo MAC del <strong>default gateway</strong> (il router della sua sottorete), se non lo ha lo risolve tramite ARP e gli invia la trama."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 126,
      "title": "Formula dell'RTO (Retransmission Timeout) in TCP",
      "topic": "trasporto",
      "question": "Con quale formula viene calcolato l'RTO (retransmission timeout) di TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "RTO = 4 × SRTT + RTTVAR, dove SRTT è la stima del valor medio di RTT e RTTVAR è la stima della sua varianza."
        },
        {
          "origKey": "b",
          "text": "RTO = SRTT + max(G, 4 × RTTVAR), dove SRTT è la stima del valor medio di RTT, RTTVAR è la stima della sua varianza e G è un valore che dipende dal sistema operativo."
        },
        {
          "origKey": "c",
          "text": "RTO = 2 × SRTT + RTTVAR, dove SRTT è la stima del valor medio di RTT e RTTVAR è la stima della sua varianza."
        },
        {
          "origKey": "d",
          "text": "RTO = SRTT + RTTVAR + G, dove SRTT è la stima del valor medio di RTT, RTTVAR è la stima della sua varianza e G è un valore che dipende dal sistema operativo."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 6298, Sez. 2.2–2.3",
      "explanation": [
        "Partendo dalla media mobile <em>SRTT</em> e dalla varianza <em>RTTVAR</em> (Domanda 7), TCP calcola il timer di ritrasmissione sommando alla media un margine di sicurezza pari a 4 volte la varianza (oppure la granularità <em>G</em> del clock del sistema operativo, se maggiore):<br><code>RTO = SRTT + max(G, 4 × RTTVAR)</code>"
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 127,
      "title": "Scopo della finestra di ricezione di TCP",
      "topic": "trasporto",
      "question": "La finestra di ricezione di TCP:",
      "options": [
        {
          "origKey": "a",
          "text": "Implementa il controllo di flusso impedendo al default gateway di inviare più informazioni di quanta il ricevitore ne possa ricevere."
        },
        {
          "origKey": "b",
          "text": "Implementa il controllo di flusso impedendo al sistema operativo di passare al ricevitore più informazioni di quanta questo ne possa memorizzare."
        },
        {
          "origKey": "c",
          "text": "È la massima dimensione dei segmenti (MSS) inviati dal trasmettitore: segmenti più grossi non potrebbero stare nel buffer di ricezione."
        },
        {
          "origKey": "d",
          "text": "Implementa il controllo di flusso impedendo al trasmettitore di inviare più informazioni di quanta il ricevitore ne possa ricevere."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293",
      "explanation": [
        "La finestra di ricezione (<em>RWND</em>) è il cuore del <strong>controllo di flusso</strong> end-to-end di TCP: comunica al <strong>trasmettitore</strong> la capacità residua del buffer del destinatario, impedendogli di inviare più byte di quanti il ricevitore sia in grado di immagazzinare."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 128,
      "title": "Significato della finestra di ricezione nei protocolli a finestra",
      "topic": "trasporto",
      "question": "Cosa rappresenta la finestra di ricezione in un protocollo a finestra del livello trasporto:",
      "options": [
        {
          "origKey": "a",
          "text": "La quantità di dati che il ricevitore può accettare in sequenza dal trasmettitore, eventuali dati fuori sequenza vengono scartati."
        },
        {
          "origKey": "b",
          "text": "È il parametro fondamentale per realizzare il controllo di flusso, perché rappresenta la massima quantità di dati che il ricevitore può memorizzare e quindi la massima quantità di dati che il trasmettitore può inviare senza ricevere riscontri per non rischiare che il buffer del ricevitore vada in overflow."
        },
        {
          "origKey": "c",
          "text": "La quantità di dati che il ricevitore memorizza prima di iniziare a trasferirli al livello applicativo, quindi è fondamentale per non rischiare che vada in overflow il buffer dell'applicazione."
        },
        {
          "origKey": "d",
          "text": "È il parametro fondamentale per realizzare il controllo di congestione, infatti è uguale alla quantità di dati che il trasmettitore potrebbe ritrasmettere a causa delle perdite in rete (Go Back N - N è la dimensione della finestra di ricezione)."
        }
      ],
      "correctKey": "b",
      "refs": "Controllo di flusso",
      "explanation": [
        "È la definizione completa del concetto della Domanda 5: la finestra di ricezione fissa il tetto massimo di dati non ancora riscontrati che possono essere spediti dal trasmettitore senza far traboccare (<em>overflow</em>) la memoria del buffer di ricezione del destinatario."
      ],
      "wrongReasons": "Il ricevitore <em>accetta</em> e memorizza anche dati fuori sequenza purché rientrino nella finestra ({{opt:a}}); non riguarda il buffer dell'applicazione ({{opt:c}}) né il controllo di congestione ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 129,
      "title": "Probabilità che la stazione A trasmetta con successo in 802.11 (CW_min = 32)",
      "topic": "collegamento",
      "question": "Due stazioni A e B di un BSS 802.11 rilevano il canale occupato e attendono quindi la fine del dialogo sul canale per iniziare una procedura di accesso. Nell'ipotesi che siano le uniche due stazioni coinvolte nella procedura e che CW<sub>min</sub> = 32 per entrambe, qual è la probabilità che A trasmetta la propria trama con successo?",
      "options": [
        {
          "origKey": "a",
          "text": "2/32"
        },
        {
          "origKey": "b",
          "text": "1/2"
        },
        {
          "origKey": "c",
          "text": "1/32"
        },
        {
          "origKey": "d",
          "text": "(1/2 − 1/32)"
        }
      ],
      "correctKey": "d",
      "refs": "IEEE 802.11 DCF",
      "sourceNote": "Nel testo del corso la probabilità di successo di A è espressa nella forma approssimata (1/2 − 1/32); il valore combinatorio esatto è ½·(1 − 1/32) = 31/64 ≈ 0.484.",
      "explanation": [
        "Riprendiamo lo scenario della Domanda 10: due sole stazioni A e B estraggono ciascuna un numero casuale uniforme tra 0 e 31 (32 valori possibili). I possibili esiti sono tre:<br>1. <strong>Collisione</strong> (A e B estraggono lo stesso numero): <code>P(coll) = 1/32</code>.<br>2. <strong>Vittoria di A</strong> (A estrae un numero strettamente minore di B).<br>3. <strong>Vittoria di B</strong> (B estrae un numero strettamente minore di A).",
        "La probabilità totale che <em>non</em> ci sia collisione è <code>1 − 1/32</code>. Per simmetria tra le due stazioni, la probabilità esatta che A vinca è <code>½ · (1 − 1/32) = 31/64 ≈ 0.484</code>, che nei materiali del corso è espressa nella forma approssimata <strong><code>(1/2 − 1/32)</code></strong>."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 130,
      "title": "Quando NON viene generato un messaggio ICMP",
      "topic": "rete",
      "question": "Un messaggio ICMP (Internet Control Message Protocol):",
      "options": [
        {
          "origKey": "a",
          "text": "È il payload di un segmento UDP che contiene una segnalazione di errore relativa ad un pacchetto IP, oppure la risposta a un messaggio ICMP, oppure ancora una condizione di errore globale, ad esempio \"network unreachable\"."
        },
        {
          "origKey": "b",
          "text": "Non viene generato se un pacchetto IP ha la checksum errata, l'unica azione del router è semplicemente di scartare il pacchetto."
        },
        {
          "origKey": "c",
          "text": "Viene generato dal protocollo IP in risposta a una condizione di errore, come risposta a un altro messaggio ICMP (tranne i messaggi di errore), o infine come messaggio di segnalazione, ad esempio per verificare la funzionalità di una interfaccia."
        },
        {
          "origKey": "d",
          "text": "Può a sua volta generare un altro pacchetto ICMP in caso di errore."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 792, RFC 1122 Sez. 3.2.2",
      "explanation": [
        "Per evitare di inondare la rete di segnalazioni inutili o di innescare tempeste di errori, lo standard IETF ICMP (RFC 792 / RFC 1122 Sez. 3.2.2) vieta esplicitamente di generare un messaggio di errore ICMP in risposta a un altro messaggio di errore ICMP, a pacchetti broadcast/multicast, oppure quando un pacchetto IP arriva con l'<strong>header corrotto (checksum errata)</strong> — anche perché l'indirizzo IP sorgente stesso potrebbe essere stato alterato dall'errore! In tal caso il router si limita a scartare silenziosamente il datagramma."
      ],
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 131,
      "title": "Richieste e risposte nel protocollo HTTP/2",
      "topic": "applicazione",
      "question": "Le richieste (GET, PUT, ...) e le risposte di HTTP/2",
      "options": [
        {
          "origKey": "a",
          "text": "Restano le stesse di HTTP1.1 e mantengono anche la stessa sintassi, tranne per il fatto che sono criptografate."
        },
        {
          "origKey": "b",
          "text": "Sono inseriti in frame di tipo DATA come pseudo-header, il frame inizia con la keyword HEADERS e richieste e risposte sono identificati da una stringa tipo:<br><code>:&lt;message header field&gt; = &lt;value&gt;</code><br>ad esempio<br><code>:method = GET</code>"
        },
        {
          "origKey": "c",
          "text": "Sono inseriti in frame di tipo DATA come pseudo-header, il frame di richiesta inizia con il metodo della richiesta, ad esempio<br><code>GET someresource HTTP/2</code><br>e il frame di risposta con la riga di stato, ad esempio<br><code>200 OK</code><br>seguito dalla risposta al metodo se presente."
        },
        {
          "origKey": "d",
          "text": "Sono inseriti in frame di tipo HEADER e quindi si riferiscono a uno specifico stream, ma a parte questo sono le stesse di HTTP1.1"
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 7540 / RFC 9113",
      "sourceNote": "Nello standard IETF RFC 7540/9113 gli pseudo-header viaggiano tecnicamente in frame di tipo HEADERS (compressi in binario con HPACK), mentre nella formulazione del corso sono descritti come pseudo-header introdotti dalla keyword HEADERS con sintassi :&lt;campo&gt; = &lt;valore&gt;.",
      "explanation": [
        "In <strong>HTTP/2</strong> i messaggi non usano più la riga testuale iniziale di HTTP/1.1 (<code>GET /risorsa HTTP/1.1</code> o <code>HTTP/1.1 200 OK</code>), ma vengono scomposti in <strong>frame</strong> binari multiplati su <strong>stream</strong> paralleli.",
        "Le informazioni della riga di richiesta e della riga di stato vengono rappresentate tramite speciali campi chiamati <strong>pseudo-header</strong>, il cui nome inizia sempre con i due punti (<code>:</code>), nella forma <code>:&lt;message header field&gt; = &lt;value&gt;</code>: ad esempio <code>:method = GET</code>, <code>:path = /...</code>, <code>:scheme = https</code> per le richieste e <code>:status = 200</code> per le risposte."
      ],
      "wrongReasons": "HTTP/2 non mantiene la sintassi testuale di HTTP/1.1 ({{opt:a}}, {{opt:d}}), e non usa più la vecchia <em>request-line</em> o <em>status-line</em> testuale come <code>GET someresource HTTP/2</code> o <code>200 OK</code> ({{opt:c}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 132,
      "title": "Caratteristiche funzionali principali di HTTP/1.1",
      "topic": "applicazione",
      "question": "Quali sono le caratteristiche funzionali principali del protocollo HTTP1.1?",
      "options": [
        {
          "origKey": "a",
          "text": "Il client (browser) apre una connessione TCP dalla propria porta 80 verso la porta 80 o 443 del server, avviene uno scambio di messaggi HTTP, la connessione viene chiusa con una gentle closure se possibile."
        },
        {
          "origKey": "b",
          "text": "Il client (browser) apre una connessione TCP verso la porta 80 o 443 del server, avviene uno scambio di messaggi HTTP, e poi la connessione viene chiusa quando la ricezione degli oggetti viene confermata dal client. HTTP è un protocollo che mantiene informazioni di stato per riscontrare gli oggetti ricevuti."
        },
        {
          "origKey": "c",
          "text": "Il client (browser) apre una connessione TCP dalla propria porta 80 o 443 verso una porta effimera del server, avviene uno scambio di messaggi HTTP, e poi la connessione viene chiusa dal server."
        },
        {
          "origKey": "d",
          "text": "Il client (browser) apre una o più connessioni TCP con la porta 80 o 443 del server, avviene uno scambio di messaggi HTTP. Le connessioni vengono chiuse dal client o dal server in funzione della dinamica dell'applicazione, in genere con un \"reset\"."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9110, RFC 9112",
      "explanation": [
        "Il client (browser) utilizza una <strong>porta effimera</strong> (<code>&gt; 1024</code>) per contattare la porta <em>well-known</em> del server Web: <strong>80</strong> per HTTP oppure <strong>443</strong> per HTTPS (HTTP su TLS).",
        "Possono essere aperte una o più connessioni TCP (persistenti o parallele) su cui viaggiano i messaggi HTTP (protocollo <strong>stateless</strong>). La connessione viene poi chiusa dal client o dal server in funzione della dinamica dell'applicazione, tipicamente con un \"reset\"."
      ],
      "wrongReasons": "Il client non usa mai la porta 80 o 443 come porta <em>sorgente</em>, ma una porta effimera ({{opt:a}}, {{opt:c}}); inoltre il server ascolta sulle porte 80/443, non su una porta effimera ({{opt:c}}), e HTTP è un protocollo <em>stateless</em> che non mantiene informazioni di stato ({{opt:b}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 133,
      "title": "Definizione di stream in HTTP/2",
      "topic": "applicazione",
      "question": "Uno stream di una sessione HTTP/2 è:",
      "options": [
        {
          "origKey": "a",
          "text": "Un metodo aggiunto ad HTTP/2 per migliorare le prestazioni del trasferimento di audio e video stream."
        },
        {
          "origKey": "b",
          "text": "Un flusso bidirezionale di informazioni composto da tanti frame diversi; dato che i frame sono delimitati in modo chiaro è possibile multiplare tanti stream in una unica connessione TLS alternando frame dei diversi stream."
        },
        {
          "origKey": "c",
          "text": "Un flusso bidirezionale di informazioni composto da tanti frame diversi; uno stream corrisponde a una sessione HTTP/2 e i frame consentono di fare multiplazione durante la trasmissione."
        },
        {
          "origKey": "d",
          "text": "Un flusso monodirezionale di informazioni composto da tanti frame diversi; ciascuno stream corrisponde a una richiesta o una risposta del protocollo HTTP/2"
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 7540 / RFC 9113",
      "explanation": [
        "In <strong>HTTP/2</strong> l'intera comunicazione avviene su <strong>un'unica connessione TCP/TLS</strong>. All'interno di questa connessione vengono aperti più <strong>stream</strong>: ciascuno stream è un <strong>flusso bidirezionale</strong> logico di informazioni suddiviso in <strong>frame</strong> binari.",
        "Poiché ogni frame è chiaramente delimitato e identificato dal proprio <em>Stream ID</em>, è possibile <strong>multiplare tanti stream contemporaneamente</strong> dentro la stessa connessione TLS alternando i frame dei diversi stream, evitando così il blocco applicativo (<em>Head-of-Line blocking</em>)."
      ],
      "wrongReasons": "Non è un metodo HTTP dedicato ad audio/video ({{opt:a}}); in una stessa sessione/connessione HTTP/2 coesistono <em>molti</em> stream, non uno solo ({{opt:c}}); inoltre ogni stream è <em>bidirezionale</em> (trasporta sia richiesta che risposta), non monodirezionale ({{opt:d}}).",
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 201,
      "custom": true,
      "difficulty": "facile",
      "title": "Distinzione tra Bit e Byte e Notazioni di Velocità",
      "topic": "fondamenti",
      "question": "Nelle reti di telecomunicazioni, quale delle seguenti affermazioni riguardo all'uso delle unità di misura per frequenza di cifra (bit rate) e capacità di memoria è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Le velocità di trasmissione sui canali si misurano usando multipli binari (1 kbit/s = 1024 bit/s), mentre le memorie usano multipli decimali."
        },
        {
          "origKey": "b",
          "text": "Le velocità di trasmissione sui canali si misurano in multipli decimali di bit al secondo (1 Mbit/s = 10^6 bit/s), mentre le dimensioni in memoria si esprimono in byte con multipli binari (1 KiB = 1024 byte)."
        },
        {
          "origKey": "c",
          "text": "Bit e Byte sono unità equivalenti poiché nei protocolli di rete moderni ogni bit trasmesso corrisponde a una parola di memoria di 1 byte."
        },
        {
          "origKey": "d",
          "text": "Un canale a 10 Mbit/s è in grado di trasferire esattamente 10 Megabyte di file al secondo verso il disco locale dell'host."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 00 (Convenzioni Notazionali) & Cap. 02",
      "explanation": [
        "Come specificato nelle convenzioni del corso: le velocità di trasmissione e frequenze di cifra ($R$) usano tassativamente i multipli <strong>decimali</strong> dello standard SI: $1\\unit{kbit/s} = 10^3\\unit{bit/s}$, $1\\unit{Mbit/s} = 10^6\\unit{bit/s}$, $1\\unit{Gbit/s} = 10^9\\unit{bit/s}$.",
        "La capacità delle memorie RAM e dei buffer si esprime invece in multipli <strong>binari</strong> di byte: $1\\unit{KiB} = 2^{10}\\unit{byte} = 1024\\unit{byte}$, $1\\unit{MiB} = 2^{20}\\unit{byte}$.",
        "Confondere bit e byte comporta un errore macroscopico pari a un fattore 8 ($1\\unit{byte} = 8\\unit{bit}$)."
      ],
      "wrongReasons": "I canali usano prefissi decimali ({{opt:a}}); 1 byte vale 8 bit ({{opt:c}}); un link a 10 Mbit/s trasferisce al massimo 1.25 MB/s teorici (10 / 8), non 10 MB/s ({{opt:d}})."
    },
    {
      "id": 202,
      "custom": true,
      "difficulty": "facile",
      "title": "L'Architettura a Clessidra (Hourglass Model) di Internet",
      "topic": "fondamenti",
      "question": "Per quale motivo l'architettura della suite di protocolli Internet viene comunemente definita \"a clessidra\" (Hourglass Model)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il ritardo di propagazione aumenta ai livelli estremi (fisico e applicativo) e si annulla al centro (IP)."
        },
        {
          "origKey": "b",
          "text": "Perché supporta molteplici applicazioni in alto e svariate tecnologie fisiche in basso, convergendo su un unico protocollo universale e comune al centro (IP)."
        },
        {
          "origKey": "c",
          "text": "Perché impone che il throughput diminuisca progressivamente mentre i pacchetti salgono lungo lo stack protocollare."
        },
        {
          "origKey": "d",
          "text": "Perché la larghezza dei buffer di memoria nei router ha forma rastremata verso i nodi di confine."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 01 Sez. 2 (Architettura a Clessidra)",
      "explanation": [
        "Il modello a clessidra (*hourglass architecture*) rappresenta il principio cardine di Internet: <strong>'Everything over IP, IP over everything'</strong>.",
        "Alla base troviamo una grande varietà di mezzi trasmissivi e tecnologie di livello 1 e 2 (Ethernet, Wi-Fi, fibra ottica, 4G/5G, satellite).",
        "Al vertice troviamo una moltitudine di applicazioni e protocolli applicativi (HTTP, DNS, SMTP, video streaming).",
        "Al centro (il collo stretto della clessidra) esiste un solo protocollo comune: <strong>Internet Protocol (IP)</strong>, che rende possibile l'interconnessione globale trasparente."
      ],
      "wrongReasons": "Non riguarda i ritardi di propagazione ({{opt:a}}), né il throughput dello stack ({{opt:c}}), né la forma dei buffer dei router ({{opt:d}})."
    },
    {
      "id": 203,
      "custom": true,
      "difficulty": "medio",
      "title": "Teorema del Campionamento di Nyquist vs Teorema di Shannon",
      "topic": "fondamenti",
      "question": "Dati un canale con banda B = 3000 Hz e un rapporto segnale-rumore SNR = 1000 (circa 30 dB), quali sono le conclusioni corrette confrontando i teoremi di Nyquist e Shannon?",
      "options": [
        {
          "origKey": "a",
          "text": "Shannon stabilisce il limite invalicabile di circa 30 kbit/s in presenza di rumore, mentre Nyquist indicherebbe che con opportuni livelli di segnale M si potrebbe teoricamente superare tale valore se il canale fosse ideale privo di rumore."
        },
        {
          "origKey": "b",
          "text": "Nyquist impone un limite fisico invalicabile di 6000 bit/s indipendente dal rumore e dal numero di livelli di segnale M."
        },
        {
          "origKey": "c",
          "text": "La formula di Shannon fornisce una stima valida solo per la commutazione di circuito, mentre per i pacchetti vale solo la formula di Nyquist."
        },
        {
          "origKey": "d",
          "text": "Se il rumore tende a infinito (SNR -> 0), la capacità di Shannon tende a infinito grazie alla modulazione multilivello."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 01 & Cap. 02 (Banda, Capacità e Velocità)",
      "explanation": [
        "Il <strong>Teorema di Nyquist</strong> ($C = 2B \\log_2 M$) considera un canale privo di rumore: aumentando i livelli di modulazione $M$ (simboli), la velocità teorica crescerebbe indefinitamente.",
        "Il <strong>Teorema di Shannon</strong> ($C = B \\log_2(1 + \\text{SNR})$) introduce il vincolo termodinamico del rumore gaussiano additivo: con $B = 3000\\unit{Hz}$ e $\\text{SNR} = 1000$, si ha $C = 3000 \\cdot \\log_2(1001) \\approx 3000 \\cdot 9.967 \\approx 29.9\\unit{kbit/s}$ (circa $30\\unit{kbit/s}$).",
        "Nessuna modulazione o algoritmo potrà mai superare questo limite asintotico su quel canale reale rumoroso."
      ],
      "wrongReasons": "Nyquist dipende da $\\log_2 M$ e non è limitato a 6000 bit/s ({{opt:b}}); i teoremi valgono per qualsiasi trasmissione su canale fisico continuo ({{opt:c}}); se SNR -> 0 la capacità tende a 0 ({{opt:d}})."
    },
    {
      "id": 204,
      "custom": true,
      "difficulty": "medio",
      "title": "Scomposizione Analitica del Ritardo di Trasferimento End-to-End",
      "topic": "fondamenti",
      "question": "Il ritardo totale sperimentato da un pacchetto su un collegamento punto-punto è dato da d_tot = d_proc + d_queue + d_trans + d_prop. Quale delle seguenti affermazioni caratterizza esattamente i contributi d_trans e d_prop?",
      "options": [
        {
          "origKey": "a",
          "text": "d_trans = d / v (dipende dalla lunghezza del cavo) e d_prop = L / R (dipende dal bit rate del link)."
        },
        {
          "origKey": "b",
          "text": "d_trans = L / R (tempo necessario a emettere tutti i bit sul canale) e d_prop = d / v (tempo impiegato dall'onda elettromagnetica a percorrere la tratta fisica)."
        },
        {
          "origKey": "c",
          "text": "Aumentando la banda da 10 Mbit/s a 1 Gbit/s si riduce proporzionalmente d_prop, mentre d_trans rimane invariato."
        },
        {
          "origKey": "d",
          "text": "d_prop è nullo nelle fibre ottiche poiché la velocità della luce nel silicio è infinita."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 00 & Cap. 02 (Ritardi e Prestazioni)",
      "explanation": [
        "<strong>Ritardo di trasmissione ($d_{\\text{trans}} = L / R$):</strong> tempo impiegato dal trasmettitore per 'pompare' tutti gli $L$ bit del pacchetto sul link alla frequenza di cifra $R$.",
        "<strong>Ritardo di propagazione ($d_{\\text{prop}} = d / v$):</strong> tempo impiegato dal fronte d'onda per viaggiare lungo la distanza $d$ del mezzo trasmissivo alla velocità della luce nel mezzo $v$ (circa $2 \\cdot 10^8\\unit{m/s}$ in rame/fibra, $3 \\cdot 10^8\\unit{m/s}$ in vuoto/aria).",
        "Aumentare il bit rate $R$ riduce drasticamente $d_{\\text{trans}}$, ma non ha alcun effetto su $d_{\\text{prop}}$ che dipende unicamente dalla distanza geografica e dalla fisica del canale."
      ],
      "wrongReasons": "Inverte le due formule ({{opt:a}}); l'aumento di banda riduce $d_{\\text{trans}}$, non $d_{\\text{prop}}$ ({{opt:c}}); in fibra $v \\approx 200\\,000\\unit{km/s}$, non infinita ({{opt:d}})."
    },
    {
      "id": 205,
      "custom": true,
      "difficulty": "medio",
      "title": "Prodotto Banda-Ritardo (Bandwidth-Delay Product - BDP)",
      "topic": "fondamenti",
      "question": "Un canale punto-punto ha capacità R = 100 Mbit/s e un Round-Trip Time RTT = 50 ms. Qual è il valore del Prodotto Banda-Ritardo (BDP) e cosa rappresenta fisicamente?",
      "options": [
        {
          "origKey": "a",
          "text": "BDP = 5 Mbit (circa 625 kB); rappresenta il volume massimo di bit che possono essere contemporaneamente \"in volo\" sul canale prima di ricevere un riscontro."
        },
        {
          "origKey": "b",
          "text": "BDP = 2 Mbit; rappresenta il numero massimo di connessioni TCP apribili contemporaneamente."
        },
        {
          "origKey": "c",
          "text": "BDP = 500 byte; rappresenta la dimensione minima dell'header IP per evitare frammentazione."
        },
        {
          "origKey": "d",
          "text": "BDP = 50 Gbit; rappresenta la capacità massima del buffer di memoria RAM del router."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 00 & Cap. 02 (BDP)",
      "explanation": [
        "Il <strong>Bandwidth-Delay Product (BDP)</strong> si calcola come:<br><code>BDP = R · RTT = (100 · 10^6 bit/s) · (50 · 10^-3 s) = 5 · 10^6 bit = 5 Mbit</code>.",
        "In byte corrisponde a: <code>5 · 10^6 / 8 = 625 000 byte ≈ 625 kB</code>.",
        "Fisicamente rappresenta la capacità volumetrica del canale (il 'tubo pieno'): se la finestra del protocollo di trasporto affidabile è inferiore al BDP, il trasmettitore sarà costretto a fermarsi in attesa di ACK, lasciando il canale parzialmente inutilizzato."
      ],
      "wrongReasons": "Le opzioni ({{opt:b}}), ({{opt:c}}) e ({{opt:d}}) riportano valori numerici errati e significati inventati."
    },
    {
      "id": 206,
      "custom": true,
      "difficulty": "difficile",
      "title": "Intensità di Traffico Dati e Asintoto di Accodamento (M/M/1)",
      "topic": "fondamenti",
      "question": "Sia I = (lambda * L) / R l'intensità di traffico su un buffer di trasmissione di un router. Cosa accade al ritardo medio di accodamento (d_queue) quando I si avvicina a 1?",
      "options": [
        {
          "origKey": "a",
          "text": "Il ritardo di accodamento rimane costante e pari a L/R grazie al controllo di flusso hardware."
        },
        {
          "origKey": "b",
          "text": "Il ritardo di accodamento cresce asintoticamente verso infinito a causa della variabilità stocastica negli arrivi dei pacchetti."
        },
        {
          "origKey": "c",
          "text": "Il ritardo di accodamento decresce poiché il canale raggiunge l'efficienza massima unitaria al 100%."
        },
        {
          "origKey": "d",
          "text": "I pacchetti vengono smistati istantaneamente senza toccare la memoria RAM."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 02 Sez. 1.5 (Teoria delle Code)",
      "explanation": [
        "L'intensità di traffico dati è $I = \\frac{\\lambda L}{R}$, dove $\\lambda$ è il tasso medio di arrivo (pacchetti/s), $L$ la dimensione media e $R$ la capacità del canale.",
        "Nella teoria delle code (modello $M/M/1$), il ritardo medio totale nel nodo è proporzionale a $\\frac{1}{1 - I}$.",
        "Quando $I \\to 1$ (il traffico in ingresso eguaglia la capacità del canale), le fluttuazioni statistiche casuali negli arrivi provocano l'accumulo inesorabile dei pacchetti, facendo tendere il ritardo medio e la lunghezza della coda a <strong>infinito</strong> ($d_{\\text{queue}} \\to \\infty$). Nei buffer reali finiti, questo si traduce in saturazione del buffer e massiccio scarto dei pacchetti (*packet drop*)."
      ],
      "wrongReasons": "Non rimane costante ({{opt:a}}); non decresce ({{opt:c}}); i buffer servono proprio ad assorbire i picchi ({{opt:d}})."
    },
    {
      "id": 207,
      "custom": true,
      "difficulty": "medio",
      "title": "Commutazione di Circuito vs Commutazione di Pacchetto",
      "topic": "fondamenti",
      "question": "Qual è la differenza fondamentale tra la commutazione di circuito (es. rete telefonica tradizionale) e la commutazione di pacchetto (es. Internet)?",
      "options": [
        {
          "origKey": "a",
          "text": "La commutazione di circuito dedica risorse fisse e riservate (canale fisico o slot TDM/FDM) per tutta la durata della sessione, mentre la commutazione di pacchetto usa multiplazione statistica condividendo le risorse su richiesta (*store-and-forward*)."
        },
        {
          "origKey": "b",
          "text": "La commutazione di circuito suddivide i dati in datagrammi indipendenti senza instradamento fisso."
        },
        {
          "origKey": "c",
          "text": "La commutazione di pacchetto richiede sempre una fase preliminare di segnalazione per bloccare la banda prima di inviare qualsiasi bit."
        },
        {
          "origKey": "d",
          "text": "La commutazione di circuito è immune a qualsiasi attenuazione fisica del segnale radio o ottico."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 5 (Tecniche di Commutazione)",
      "explanation": [
        "Nella <strong>commutazione di circuito</strong> viene stabilito un percorso fisico o logico dedicato (*call setup*); le risorse rimangono riservate anche nei momenti di silenzio (inefficienza per traffico a raffica), garantendo banda costante e ritardo deterministico.",
        "Nella <strong>commutazione di pacchetto</strong> i dati vengono divisi in pacchetti instradati tramite <strong>multiplazione statistica</strong> e meccanismo <em>store-and-forward</em>: le risorse sono occupate solo durante l'emissione effettiva dei bit, permettendo l'overbooking e un utilizzo molto più efficiente del link."
      ],
      "wrongReasons": "I datagrammi indipendenti sono tipici della commutazione di pacchetto ({{opt:b}}); la commutazione di pacchetto pura (datagramma) non richiede blocco preliminare della banda ({{opt:c}}); l'attenuazione fisica affligge qualsiasi canale ({{opt:d}})."
    },
    {
      "id": 208,
      "custom": true,
      "difficulty": "facile",
      "title": "Topologie di Rete e Calcolo degli Archi",
      "topic": "fondamenti",
      "question": "In una rete con N nodi interconnessi, quanti collegamenti punto-punto bidirezionali sono necessari per realizzare rispettivamente una topologia a Maglia Completa (Full Mesh) e una topologia ad Albero (Tree)?",
      "options": [
        {
          "origKey": "a",
          "text": "Maglia Completa: N · (N − 1) / 2; Albero: N − 1."
        },
        {
          "origKey": "b",
          "text": "Maglia Completa: N; Albero: N^2."
        },
        {
          "origKey": "c",
          "text": "Maglia Completa: 2N; Albero: N / 2."
        },
        {
          "origKey": "d",
          "text": "Maglia Completa: N − 1; Albero: N · (N − 1) / 2."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 4 (Topologie di Rete)",
      "explanation": [
        "Una <strong>topologia a maglia completa</strong> collega ogni nodo con tutti gli altri $N-1$ nodi: il numero di canali non orientati è la combinazione semplice $\\binom{N}{2} = \\frac{N(N-1)}{2}$. Garantisce la massima ridondanza ma ha costo quadratico $O(N^2)$.",
        "Una <strong>topologia ad albero</strong> è un grafo connesso e privo di cicli: il numero minimo di canali per garantire connettività tra tutti gli $N$ nodi è esattamente <strong>C = N − 1</strong>."
      ],
      "wrongReasons": "Invertono le formule o riportano valori geometricamente assurdi ({{opt:b}}, {{opt:c}}, {{opt:d}})."
    },
    {
      "id": 209,
      "custom": true,
      "difficulty": "difficile",
      "title": "Gerarchia degli ISP: Tier-1, Accordi di Peering vs Transit",
      "topic": "fondamenti",
      "question": "Nel contesto della gerarchia globale degli Internet Service Provider (ISP), quale delle seguenti definizioni descrive accuratamente la relazione tra accordi di Peering e Transit?",
      "options": [
        {
          "origKey": "a",
          "text": "Nel Transit due ISP scambiano solo traffico dei propri clienti gratuitamente; nel Peering un ISP paga l'altro per raggiungere l'intera Internet."
        },
        {
          "origKey": "b",
          "text": "Nel Peering due reti scambiano traffico bilaterale tra i rispettivi clienti tipicamente a costo zero (*settlement-free*) presso gli Internet Exchange Point (IXP), mentre nel Transit un ISP cliente paga un ISP provider a monte per accedere all'intera tabella di instradamento globale."
        },
        {
          "origKey": "c",
          "text": "Gli ISP Tier-1 sono costretti a pagare accordi di Transit a tutti gli ISP regionali Tier-2."
        },
        {
          "origKey": "d",
          "text": "Il Peering richiede l'apertura di tunnel crittografici IPsec obbligatori per legge."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 01 Sez. 2.3 (Gerarchia degli ISP)",
      "explanation": [
        "<strong>Transit:</strong> accordo commerciale asimmetrico cliente-fornitore; il cliente paga il provider Tier-1/Tier-2 per farsi instradare il traffico verso e da qualsiasi destinazione di Internet (accesso globale).",
        "<strong>Peering:</strong> accordo simmetrico (*settlement-free*) tra due ISP di pari livello o content provider che si collegano direttamente (spesso presso un <strong>IXP</strong>, <em>Internet Exchange Point</em>) per scambiarsi traffico destinato esclusivamente ai propri clienti, riducendo i costi di transito.",
        "Gli <strong>ISP Tier-1</strong> non pagano il transito a nessuno: formano una maglia completa di peering tra loro al vertice di Internet."
      ],
      "wrongReasons": "Inverte transit e peering ({{opt:a}}); i Tier-1 non comprano transit da nessuno ({{opt:c}}); non c'entra con tunnel IPsec ({{opt:d}})."
    },
    {
      "id": 210,
      "custom": true,
      "difficulty": "medio",
      "title": "Framing: Vulnerabilità del Metodo Character Count",
      "topic": "collegamento",
      "question": "Nel livello di collegamento, qual è il principale svantaggio del metodo di delimitazione delle trame basato su Character Count (Conteggio dei Caratteri)?",
      "options": [
        {
          "origKey": "a",
          "text": "Se un errore di trasmissione altera il campo conteggio, il ricevitore perde la sincronizzazione dell'inizio e della fine della trama corrente e di tutte le trame successive (*catastrophic framing desynchronization*)."
        },
        {
          "origKey": "b",
          "text": "Richiede una CPU dedicata a 64 bit all'interno del cavo di rame."
        },
        {
          "origKey": "c",
          "text": "Funziona solo su trame di dimensione fissa esattamente pari a 64 byte."
        },
        {
          "origKey": "d",
          "text": "Impedisce l'invio di caratteri ASCII stampabili nel payload."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 4.1 (Character Count)",
      "explanation": [
        "Nel <strong>Character Count</strong>, il primo campo dell'header della trama indica il numero totale di caratteri/byte della trama stessa.",
        "Se un bit del campo conteggio viene corrotto dal rumore, il ricevitore leggerà una lunghezza errata e cercherà l'inizio della trama successiva nel punto sbagliato del flusso.",
        "Questo provoca una <strong>perdita catastrofica di sincronizzazione</strong> che si propaga a valanga a tutti i frame successivi finché non interviene un reset di livello superiore."
      ],
      "wrongReasons": "Non richiede CPU nel cavo ({{opt:b}}); il conteggio serviva proprio per frame a lunghezza variabile ({{opt:c}}); trasporta qualsiasi dato ({{opt:d}})."
    },
    {
      "id": 211,
      "custom": true,
      "difficulty": "medio",
      "title": "Framing: Meccanismo di Byte Stuffing (Character Stuffing)",
      "topic": "collegamento",
      "question": "Nel Byte Stuffing (o Character Stuffing), per delimitare la trama si usano byte speciali di FLAG. Se nel payload applicativo compare casualmente la sequenza di byte corrispondente a FLAG o al carattere di escape DLE, come si comporta il trasmettitore?",
      "options": [
        {
          "origKey": "a",
          "text": "Scarta la trama e richiede all'applicazione di rigenerare dati che non contengano FLAG."
        },
        {
          "origKey": "b",
          "text": "Inserisce un byte di escape (DLE) prima di ogni occorrenza di FLAG o DLE presente nei dati; il ricevitore, riconoscendo il DLE, lo rimuove e interpreta il byte successivo come dato puro."
        },
        {
          "origKey": "c",
          "text": "Inverte tutti i bit del payload per evitare la corrispondenza con FLAG."
        },
        {
          "origKey": "d",
          "text": "Sostituisce il FLAG con un byte nullo 0x00 senza informare il ricevitore."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 03 Sez. 4.2 (Byte Stuffing)",
      "explanation": [
        "Per garantire la <strong>trasparenza del dato</strong>, se il payload contiene un byte uguale al <code>FLAG</code> (che indica inizio/fine trama), il trasmettitore vi antepone un carattere di escape <code>DLE</code> (<em>Data Link Escape</em>).",
        "Se nel payload compare lo stesso carattere <code>DLE</code>, il trasmettitore inserisce un secondo <code>DLE</code> (<code>DLE DLE</code>).",
        "Il ricevitore effettua l'operazione inversa (*byte destuffing*): quando incontra un singolo <code>DLE</code>, lo rimuove e accetta il byte seguente come dato trasparente ordinario."
      ],
      "wrongReasons": "Il protocollo deve essere trasparente, non scartare i dati ({{opt:a}}); non inverte i bit ({{opt:c}}); non altera silenziosamente il contenuto ({{opt:d}})."
    },
    {
      "id": 212,
      "custom": true,
      "difficulty": "difficile",
      "title": "Framing: Bit Stuffing nel Protocollo HDLC",
      "topic": "collegamento",
      "question": "Nel protocollo HDLC, le trame sono delimitate dalla sequenza flag 01111110 (sei '1' consecutivi tra due '0'). Come opera l'algoritmo di Bit Stuffing per garantire la trasparenza binaria?",
      "options": [
        {
          "origKey": "a",
          "text": "Il trasmettitore inserisce automaticamente un bit '0' dopo ogni sequenza di cinque bit '1' consecutivi nel corpo della trama; il ricevitore, se rileva cinque '1' seguiti da uno '0', scarta lo '0' ripristinando il dato originale."
        },
        {
          "origKey": "b",
          "text": "Il trasmettitore inserisce un bit '1' dopo ogni sequenza di cinque bit '0' consecutivi."
        },
        {
          "origKey": "c",
          "text": "Se il trasmettitore trova sei '1' consecutivi, calcola il complemento a due dell'intera trama."
        },
        {
          "origKey": "d",
          "text": "Il trasmettitore trasmette solo caratteri a 7 bit riservando l'ottavo bit come parità."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 4.3 (Bit Stuffing HDLC)",
      "explanation": [
        "Il flag di inizio/fine in HDLC è <code>01111110</code> (0, sei '1', 0).",
        "Per impedire che il payload generi accidentalmente questo flag, il trasmettitore osserva il flusso: ogni volta che incontra <strong>cinque '1' consecutivi</strong>, inserisce tassativamente un bit <strong>'0'</strong> (<em>bit stuffing</em>).",
        "All'arrivo, il ricevitore esamina il flusso: se vede cinque '1' seguiti da uno '0', <strong>elimina quello '0'</strong> (*destuffing*); se invece vede cinque '1' seguiti da un sesto '1' e poi uno '0', riconosce il vero <code>FLAG</code> di chiusura trama (se seguito da sette o più '1' segnala errore di <em>abort</em>)."
      ],
      "wrongReasons": "Si inserisce uno '0' dopo cinque '1', non viceversa ({{opt:b}}); non usa complementi a due ({{opt:c}}); opera a livello di singoli bit arbitrari, non su caratteri a 7 bit ({{opt:d}})."
    },
    {
      "id": 213,
      "custom": true,
      "difficulty": "medio",
      "title": "Distanza di Hamming Minima e Capacità di Rilevazione/Correzione",
      "topic": "collegamento",
      "question": "Dato un codice a blocchi con distanza di Hamming minima d_min = 5, quanti errori a singolo bit è in grado rispettivamente di rilevare o di correggere?",
      "options": [
        {
          "origKey": "a",
          "text": "Rileva fino a 4 errori; corregge fino a 2 errori."
        },
        {
          "origKey": "b",
          "text": "Rileva fino a 5 errori; corregge fino a 5 errori."
        },
        {
          "origKey": "c",
          "text": "Rileva fino a 2 errori; corregge fino a 4 errori."
        },
        {
          "origKey": "d",
          "text": "Rileva solo 1 errore; non è in grado di correggere alcun errore."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 5 (Codici di Hamming)",
      "explanation": [
        "La <strong>Distanza di Hamming minima ($d_{\\min}$)</strong> tra due parole di codice valide è il numero minimo di bit in cui differiscono.",
        "<strong>Rilevazione:</strong> per rilevare fino a $e$ errori occorre che nessuna parola errata coincida con un'altra parola valida, quindi $d_{\\min} \\ge e + 1 \\implies e = d_{\\min} - 1 = 5 - 1 = 4$ errori rilevabili.",
        "<strong>Correzione:</strong> per correggere fino a $t$ errori, le sfere di Hamming di raggio $t$ attorno alle parole valide non devono sovrapporsi, quindi $d_{\\min} \\ge 2t + 1 \\implies t = \\lfloor (d_{\\min} - 1) / 2 \\rfloor = \\lfloor 4 / 2 \\rfloor = 2$ errori correggibili."
      ],
      "wrongReasons": "Invertono le relazioni o ignorano la disuguaglianza fondamentale $d_{\\min} \\ge 2t+1$ ({{opt:b}}, {{opt:c}}, {{opt:d}})."
    },
    {
      "id": 214,
      "custom": true,
      "difficulty": "difficile",
      "title": "Proprietà Matematiche del Polinomio Generatore CRC",
      "topic": "collegamento",
      "question": "Nel calcolo del CRC (Cyclic Redundancy Check) basato su aritmetica polinomiale in GF(2), quali proprietà deve possedere il polinomio generatore G(x) per rilevare tutti gli errori a singolo bit e tutti gli errori composti da un numero dispari di bit invertiti?",
      "options": [
        {
          "origKey": "a",
          "text": "Deve avere termine noto x^0 = 1 (non divisibile per x) per i singoli bit, e contenere il fattore (x + 1) per tutti gli errori dispari."
        },
        {
          "origKey": "b",
          "text": "Deve essere un monomio del tipo x^k senza termini intermedi."
        },
        {
          "origKey": "c",
          "text": "Deve essere composto esclusivamente da coefficienti negativi in base 10."
        },
        {
          "origKey": "d",
          "text": "Deve avere grado inferiore alla dimensione del pacchetto IP."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 5.3 (Polinomi Generatori CRC)",
      "explanation": [
        "Un errore a singolo bit corrisponde a un polinomio $E(x) = x^i$. Perché il resto della divisione $E(x) / G(x)$ sia diverso da zero per qualsiasi $i$, $G(x)$ non deve dividere $x^i$, il che richiede che $G(x)$ abbia <strong>termine noto non nullo ($x^0 = 1$)</strong>.",
        "Un errore con numero dispari di bit invertiti soddisfa $E(1) = 1$ in $GF(2)$. Se $G(x)$ possiede come fattore <strong>$(x + 1)$</strong>, allora qualsiasi suo multiplo $Q(x)G(x)$ valutato in $x=1$ dà $Q(1) \\cdot (1+1) = Q(1) \\cdot 0 = 0$, rendendo matematicamente impossibile che $G(x)$ divida un $E(x)$ dispari.",
        "Tutti i CRC industriali standard (es. CRC-32 IEEE 802.3) soddisfano queste proprietà."
      ],
      "wrongReasons": "Un monomio $x^k$ non rileva errori consecutivi ({{opt:b}}); l'algebra è in GF(2) con coefficienti in {0, 1} senza numeri negativi ({{opt:c}}); il grado di $G(x)$ corrisponde al numero di bit di controllo (es. 32), non alla dimensione IP ({{opt:d}})."
    },
    {
      "id": 215,
      "custom": true,
      "difficulty": "medio",
      "title": "Struttura dell'Indirizzo MAC a 48 bit e Significato dei Primi Bit",
      "topic": "collegamento",
      "question": "Un indirizzo MAC Ethernet (IEEE 802) ha una dimensione di 48 bit (6 byte). Qual è il significato dei primi 24 bit e del bit meno significativo del primo ottetto?",
      "options": [
        {
          "origKey": "a",
          "text": "I primi 24 bit identificano l'interfaccia IP del router; il bit meno significativo indica la versione del protocollo TCP."
        },
        {
          "origKey": "b",
          "text": "I primi 24 bit costituiscono l'OUI (Organizationally Unique Identifier) assegnato dall'IEEE al produttore hardware; il bit meno significativo del primo ottetto (bit I/G) distingue tra indirizzo unicast (0) e multicast/broadcast (1)."
        },
        {
          "origKey": "c",
          "text": "I primi 24 bit sono assegnati dal server DHCP locale durante la procedura Discover."
        },
        {
          "origKey": "d",
          "text": "Tutti i 48 bit sono generati casualmente dall'host ad ogni riavvio della scheda di rete."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.3 & Appunti TLC - Cap. 03",
      "explanation": [
        "L'indirizzo MAC (48 bit) si divide in: <strong>primi 24 bit (OUI)</strong>, assegnati dall'IEEE al costruttore della scheda (es. Intel, Cisco), e <strong>ultimi 24 bit</strong>, serializzati dal produttore per identificare univocamente la scheda.",
        "Nel primo byte, il bit meno significativo (<strong>bit I/G</strong>, <em>Individual/Group</em>) vale: <code>0</code> per indirizzi unicast (destinati a una sola interfaccia) e <code>1</code> per indirizzi di gruppo (multicast o broadcast <code>FF:FF:FF:FF:FF:FF</code>).",
        "Il secondo bit meno significativo (<strong>bit U/L</strong>, <em>Universal/Local</em>) specifica se l'indirizzo è globale IEEE (0) o amministrato localmente (1)."
      ],
      "wrongReasons": "Non c'entra con IP/TCP ({{opt:a}}); non è assegnato da DHCP ({{opt:c}}); è inciso in fabbrica dal produttore ({{opt:d}})."
    },
    {
      "id": 216,
      "custom": true,
      "difficulty": "facile",
      "title": "Collocazione Architetturale del Data Link: NIC vs Kernel Space",
      "topic": "collegamento",
      "question": "In un moderno sistema di calcolo, dove risiede fisicamente l'implementazione del livello di collegamento dati (MAC e framing)?",
      "options": [
        {
          "origKey": "a",
          "text": "È implementato direttamente nell'hardware/firmware della scheda di rete (NIC - Network Interface Card), che interagisce con il kernel del sistema operativo tramite interrupt e canali DMA (Direct Memory Access)."
        },
        {
          "origKey": "b",
          "text": "È eseguito interamente in user space all'interno dell'applicazione web del browser."
        },
        {
          "origKey": "c",
          "text": "È implementato esclusivamente nel router di default dell'ISP."
        },
        {
          "origKey": "d",
          "text": "È simulato dal compilatore C++ in fase di compilazione del programma."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 2.2 (Collocazione Architetturale NIC)",
      "explanation": [
        "A differenza dei livelli superiori (Rete e Trasporto, che risiedono nel <strong>kernel space</strong> del sistema operativo, e Applicazione in <strong>user space</strong>), il livello di collegamento (MAC/Fisico) è collocato nell'<strong>hardware della scheda di rete (NIC)</strong>.",
        "A velocità elevate (es. 10 Gbit/s e superiori), la CPU centrale non potrebbe elaborare bit per bit il framing, il calcolo del CRC e il controllo di accesso senza saturarsi; la NIC esegue queste operazioni in hardware e trasferisce le trame nella memoria RAM tramite <strong>DMA</strong>."
      ],
      "wrongReasons": "Non risiede in user space nel browser ({{opt:b}}); la scheda locale dell'host implementa il data link locale ({{opt:c}}); è un sottosistema hardware/firmware reale ({{opt:d}})."
    },
    {
      "id": 217,
      "custom": true,
      "difficulty": "medio",
      "title": "Le Tre Classi di Servizio Offerte dal Data Link al Livello di Rete",
      "topic": "collegamento",
      "question": "Quale delle seguenti corrispondenze tra classe di servizio di Livello 2 e tecnologia di rete reale è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Servizio non connesso e non riscontrato: Wi-Fi 802.11; Servizio connesso e riscontrato: Ethernet."
        },
        {
          "origKey": "b",
          "text": "Servizio non connesso e non riscontrato: Ethernet (basso tasso d'errore su cavo); Servizio non connesso con riscontro: Wi-Fi 802.11 (canale radio rumoroso e soggetto a fading)."
        },
        {
          "origKey": "c",
          "text": "Tutti i protocolli di livello 2 implementano obbligatoriamente il servizio connesso con riscontro numerato."
        },
        {
          "origKey": "d",
          "text": "Nessun protocollo di livello 2 può inviare riscontri (ACK)."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 03 Sez. 3 (Tre Classi di Servizio)",
      "explanation": [
        "<strong>1. Non connesso e non riscontrato:</strong> ideale per canali affidabili (cavi rame e fibra ottica come in <strong>Ethernet</strong>); se una trama è corrotta viene scartata senza ACK, delegando l'affidabilità a TCP.",
        "<strong>2. Non connesso con riscontro (ACK):</strong> necessario su canali rumorosi e instabili come il <strong>Wi-Fi (IEEE 802.11)</strong>; se la trama non riceve l'ACK di livello 2 viene ritrasmessa subito localmente senza aspettare i lunghi timeout di TCP.",
        "<strong>3. Connesso con riscontro:</strong> stabilisce connessione logica a livello 2 (es. vecchi link HDLC punto-punto)."
      ],
      "wrongReasons": "Inverte Ethernet e Wi-Fi ({{opt:a}}); Ethernet non è orientato alla connessione ({{opt:c}}); Wi-Fi invia ACK a livello 2 ({{opt:d}})."
    },
    {
      "id": 218,
      "custom": true,
      "difficulty": "difficile",
      "title": "Controllo di Parità Bidimensionale (2D Parity Check)",
      "topic": "collegamento",
      "question": "In uno schema di controllo degli errori con Parità Incrociata Bidimensionale (disposizione dei dati in una matrice con bit di parità su ciascuna riga e su ciascuna colonna), quali sono le capacità esatte di rilevazione e correzione?",
      "options": [
        {
          "origKey": "a",
          "text": "È in grado di correggere univocamente qualsiasi errore a singolo bit (all'incrocio della riga e della colonna che falliscono la parità) e di rilevare con certezza fino a 3 errori a singolo bit."
        },
        {
          "origKey": "b",
          "text": "Non è in grado di correggere alcun errore e rileva solo errori a burst superiori a 100 bit."
        },
        {
          "origKey": "c",
          "text": "Corregge fino a 10 errori qualsiasi purché consecutivi."
        },
        {
          "origKey": "d",
          "text": "La matrice bidimensionale ha distanza di Hamming d_min = 1."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 5.1 (Parità Bidimensionale)",
      "explanation": [
        "Nella parità bidimensionale, i bit sono disposti in una matrice $M \\times N$ e si aggiunge un bit di parità per ogni riga e per ogni colonna.",
        "Se si verifica <strong>1 solo errore</strong>, esattamente una riga e una colonna avranno parità violata: la cella all'intersezione individua univocamente il bit errato, che viene corretto invertendolo.",
        "La distanza minima del codice è $d_{\\min} = 4$. Pertanto rileva con certezza qualsiasi combinazione fino a $d_{\\min} - 1 = 3$ errori."
      ],
      "wrongReasons": "La parità 2D corregge gli errori singoli ({{opt:b}}); non corregge 10 errori ({{opt:c}}); se avesse d_min=1 non rileverebbe nulla ({{opt:d}})."
    },
    {
      "id": 219,
      "custom": true,
      "difficulty": "medio",
      "title": "ALOHA Puro: Periodo Vulnerabile e Throughput Massimo",
      "topic": "collegamento",
      "question": "Nel protocollo di accesso casuale ALOHA Puro (senza slot temporali), dato T_tx il tempo di trasmissione di una trama, qual è l'intervallo di vulnerabilità per una collisione e qual è l'efficienza massima teorica del canale?",
      "options": [
        {
          "origKey": "a",
          "text": "Intervallo di vulnerabilità pari a 2 · T_tx; throughput massimo pari a S_max = 1 / (2e) ≈ 18.4% raggiunto per carico G = 0.5."
        },
        {
          "origKey": "b",
          "text": "Intervallo di vulnerabilità pari a 1 · T_tx; throughput massimo pari a S_max = 1 / e ≈ 36.8% raggiunto per carico G = 1."
        },
        {
          "origKey": "c",
          "text": "Intervallo di vulnerabilità nullo; throughput pari al 100%."
        },
        {
          "origKey": "d",
          "text": "Intervallo di vulnerabilità pari a 4 · T_tx; throughput massimo pari al 50%."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 6.1 (ALOHA Puro)",
      "explanation": [
        "In <strong>ALOHA Puro</strong>, se una stazione inizia a trasmettere all'istante $t_0$, ci sarà collisione se qualsiasi altra stazione inizia a trasmettere nell'intervallo $(t_0 - T_{tx}, t_0 + T_{tx})$: l'intervallo di vulnerabilità ha durata <strong>$2 T_{tx}$</strong>.",
        "Assumendo arrivi di Poisson con carico $G$, la probabilità che non vi siano altre trasmissioni in $2 T_{tx}$ è $e^{-2G}$.",
        "La legge di throughput è <code>S = G · e^(-2G)</code>. Derivando rispetto a $G$ si trova il massimo per $G = 0.5$, dove <code>S_max = 0.5 · e^(-1) = 1 / (2e) ≈ 0.184 (18.4%)</code>."
      ],
      "wrongReasons": "Vulnerabilità $T_{tx}$ e 36.8% si riferiscono a Slotted ALOHA ({{opt:b}}); l'intervallo non è nullo ({{opt:c}}); valori errati ({{opt:d}})."
    },
    {
      "id": 220,
      "custom": true,
      "difficulty": "medio",
      "title": "Slotted ALOHA: Vincoli di Sincronizzazione e Throughput Raddoppiato",
      "topic": "collegamento",
      "question": "In che modo lo Slotted ALOHA raddoppia l'efficienza massima rispetto all'ALOHA Puro, raggiungendo circa il 36.8%?",
      "options": [
        {
          "origKey": "a",
          "text": "Aumentando la potenza di emissione delle antenne radio di un fattore 4."
        },
        {
          "origKey": "b",
          "text": "Suddividendo il tempo in slot discreti sincronizzati pari a T_tx e imponendo che le trasmissioni inizino solo all'inizio di ogni slot, dimezzando l'intervallo di vulnerabilità a T_tx (legge S = G · e^(-G))."
        },
        {
          "origKey": "c",
          "text": "Eliminando totalmente la possibilità di collisioni sul canale."
        },
        {
          "origKey": "d",
          "text": "Obbligando le stazioni ad ascoltare il canale prima di trasmettere (Carrier Sense)."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 03 Sez. 6.2 (Slotted ALOHA)",
      "explanation": [
        "Nello <strong>Slotted ALOHA</strong> le stazioni trasmettono solo all'inizio dei 'time slot' discreti di durata $T_{tx}$.",
        "Se due trame collidono, collidono per intero nello stesso slot; non è più possibile che una trama urti la coda o la testa di un'altra. L'intervallo di vulnerabilità si dimezza da $2 T_{tx}$ a <strong>$T_{tx}$</strong>.",
        "La probabilità di successo diventa $e^{-G}$ e il throughput è <code>S = G · e^(-G)</code>, con massimo in $G = 1$ pari a <code>S_max = 1/e ≈ 0.368 (36.8%)</code>."
      ],
      "wrongReasons": "Non dipende dalla potenza RF ({{opt:a}}); le collisioni possono ancora verificarsi se due stazioni scelgono lo stesso slot ({{opt:c}}); l'ascolto prima della trasmissione è proprio del CSMA, non di Slotted ALOHA ({{opt:d}})."
    },
    {
      "id": 221,
      "custom": true,
      "difficulty": "difficile",
      "title": "CSMA p-persistente e il Ruolo dei Micro-slot di Contesa",
      "topic": "collegamento",
      "question": "Nel protocollo CSMA p-persistente formulato da Kleinrock e Tobagi (1975) e analizzato a lezione, qual è il funzionamento esatto quando una stazione rileva il canale occupato e quale ruolo svolgono i \"micro-slot\"?",
      "options": [
        {
          "origKey": "a",
          "text": "I micro-slot dividono l'intero asse temporale in intervalli pari a T_tx esattamente come in Slotted ALOHA per sincronizzare le trasmissioni."
        },
        {
          "origKey": "b",
          "text": "La stazione attende che il canale si liberi; quando il canale torna libero, il tempo viene scandito in micro-slot tau << T_tx (tempo di contesa): la stazione trasmette subito con probabilità p, oppure con probabilità 1 - p rinvia la decisione al micro-slot successivo."
        },
        {
          "origKey": "c",
          "text": "La stazione trasmette immediatamente a prescindere dallo stato del canale con probabilità p."
        },
        {
          "origKey": "d",
          "text": "La stazione esegue un backoff fisso di 1 ora prima di ritentare l'accesso."
        }
      ],
      "correctKey": "b",
      "refs": "Appunti TLC - Cap. 03 Sez. 6.3 & Nota del Docente Kleinrock-Tobagi 1975",
      "explanation": [
        "Come espressamente sottolineato dal docente: la formulazione originale di <strong>Kleinrock e Tobagi (1975)</strong> per il <strong>CSMA p-persistente</strong> assume che alla fine di una trasmissione (quando il canale si libera) il tempo venga scandito in <strong>micro-slot di contesa $\\tau \\ll T_{tx}$</strong>.",
        "Questi micro-slot non hanno nulla a che vedere con Slotted ALOHA: servono unicamente a gestire la contesa all'uscita dall'occupazione (molto simile al meccanismo degli slot time del CSMA/CA di Wi-Fi).",
        "La stazione valuta il canale: con probabilità <strong>$p$</strong> trasmette subito nello slot; con probabilità <strong>$1 - p$</strong> rimanda la decisione allo slot successivo. Se nello slot successivo il canale è ancora libero, ripete la procedura probabilistica; se un'altra stazione ha iniziato a trasmettere, si arresta come se fosse occupato."
      ],
      "wrongReasons": "Non divide l'asse temporale in slot pari a $T_{tx}$ come in Slotted ALOHA ({{opt:a}}, errore comune chiarito dal docente); non trasmette se il canale è occupato ({{opt:c}}); ritardi irragionevoli ({{opt:d}})."
    },
    {
      "id": 222,
      "custom": true,
      "difficulty": "medio",
      "title": "CSMA 1-persistente vs CSMA Non-persistente",
      "topic": "collegamento",
      "question": "Confrontando il CSMA 1-persistente e il CSMA Non-persistente, quale delle seguenti affermazioni descrive correttamente il trade-off prestazionale tra i due?",
      "options": [
        {
          "origKey": "a",
          "text": "Il CSMA 1-persistente ha ritardo di accesso inferiore a basso carico ma causa collisioni certe se due o più stazioni attendono la fine della stessa trasmissione; il CSMA Non-persistente riduce drasticamente le collisioni ad alto carico ma introduce ritardi più elevati a basso carico."
        },
        {
          "origKey": "b",
          "text": "Il CSMA 1-persistente non colliderebbe mai perché usa token ring virtuali."
        },
        {
          "origKey": "c",
          "text": "Il CSMA Non-persistente ha throughput sempre nullo pari a zero."
        },
        {
          "origKey": "d",
          "text": "Entrambi hanno efficienza identica a quella di ALOHA Puro."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 03 Sez. 6.3 (Confronto Varianti CSMA)",
      "explanation": [
        "<strong>1-persistente:</strong> ascolta il canale; se occupato, attende continuamente e non appena il canale si libera <strong>trasmette con probabilità 1</strong>. Se due stazioni hanno generato dati durante la trasmissione in corso, trasmetteranno entrambe simultaneamente non appena il canale si libera, <strong>collidendo con probabilità 1</strong>.",
        "<strong>Non-persistente:</strong> se trova il canale occupato, non rimane in ascolto continuo, ma attende un tempo casuale estratto da una distribuzione prima di riascoltare. Riduce moltissimo le collisioni al liberarsi del canale (maggiore throughput ad alto carico), ma se il canale si libera durante l'attesa casuale il link rimane vuoto, aumentando il ritardo medio."
      ],
      "wrongReasons": "1-persistente causa collisioni garantite se due stazioni erano in attesa ({{opt:b}}); il non-persistente raggiunge throughput elevati ad alto carico ({{opt:c}}); CSMA supera di gran lunga ALOHA grazie al carrier sensing ({{opt:d}})."
    },
    {
      "id": 223,
      "custom": true,
      "difficulty": "difficile",
      "title": "CSMA/CD: Condizione Fondamentale T_tx >= 2*T_p e Lunghezza Minima del Frame",
      "topic": "collegamento",
      "question": "In una rete Ethernet a bus condiviso che adotta CSMA/CD, per quale ragione la durata della trama deve soddisfare tassativamente la condizione T_tx >= 2 * T_p (dove T_p è il tempo di propagazione massimo end-to-end)?",
      "options": [
        {
          "origKey": "a",
          "text": "Per consentire alla stazione trasmittente di rilevare l'eventuale collisione prima di terminare l'emissione dei bit della trama stessa sul canale."
        },
        {
          "origKey": "b",
          "text": "Per permettere al router di default di convertire l'indirizzo MAC in indirizzo IPv6."
        },
        {
          "origKey": "c",
          "text": "Perché le schede di rete non possiedono clock con precisione inferiore a 2 * T_p."
        },
        {
          "origKey": "d",
          "text": "Per raddoppiare la banda disponibile sul cavo coassiale."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3 & Appunti TLC - Cap. 03 Sez. 7 (CSMA/CD)",
      "explanation": [
        "Nel caso peggiore, una stazione A trasmette a $t=0$; il segnale arriva alla stazione B all'estremo opposto all'istante $t = T_p - \\epsilon$. B sente il canale ancora libero e trasmette, generando collisione.",
        "L'effetto della collisione viaggia a ritroso verso A e giunge ad A solo all'istante $t \\approx 2 T_p$ (*Round-Trip Propagation Time* o *slot time*).",
        "Se la trama durasse meno di $2 T_p$ ($T_{tx} < 2 T_p$), A avrebbe già terminato di trasmettere e considererebbe il pacchetto inviato con successo, non potendo accorgersi della distruzione della trama.",
        "Da questa condizione nasce la <strong>dimensione minima del frame Ethernet ($64\\unit{byte} = 512\\unit{bit}$)</strong>."
      ],
      "wrongReasons": "Non riguarda la conversione MAC/IPv6 ({{opt:b}}); non riguarda la frequenza del clock ({{opt:c}}); non raddoppia la banda fisica ({{opt:d}})."
    },
    {
      "id": 224,
      "custom": true,
      "difficulty": "medio",
      "title": "Algoritmo di Backoff Esponenziale Binario (BEB) in Ethernet",
      "topic": "collegamento",
      "question": "In Ethernet CSMA/CD, in cosa consiste l'algoritmo Binary Exponential Backoff (BEB) applicato dopo una collisione?",
      "options": [
        {
          "origKey": "a",
          "text": "La stazione raddoppia la dimensione del pacchetto dopo ogni collisione per forzare il passaggio."
        },
        {
          "origKey": "b",
          "text": "Dopo k collisioni consecutive (con k <= 10), la stazione estrae un tempo di attesa casuale r slot time, dove r è un intero scelto uniformemente nell'intervallo [0, 2^k - 1]."
        },
        {
          "origKey": "c",
          "text": "La stazione moltiplica per 10 la frequenza di trasmissione della scheda di rete."
        },
        {
          "origKey": "d",
          "text": "La stazione si disconnette definitivamente dalla rete al secondo tentativo fallito."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.3 & Appunti TLC - Cap. 03 Sez. 7.2 (BEB)",
      "explanation": [
        "Al primo tentativo fallito ($k=1$), la stazione sceglie $r \\in \\{0, 1\\}$ slot time.",
        "Al secondo fallimento consecutivo ($k=2$), l'intervallo raddoppia a $\\{0, 1, 2, 3\\}$ ($2^2 - 1 = 3$).",
        "In generale, dopo $k$ collisioni sceglie casualmente tra <code>[0, 2^min(k, 10) - 1]</code> intervalli slot time ($51.2\\unit{\\mu s}$).",
        "Questo meccanismo adatta dinamicamente il tempo di attesa al livello di contesa della rete: se molte stazioni tentano di trasmettere contemporaneamente, l'intervallo si allarga esponenzialmente riducendo la probabilità di ricollisione immediata. Dopo 16 collisioni la trama viene scartata."
      ],
      "wrongReasons": "Non raddoppia la dimensione della trama ({{opt:a}}); non altera la frequenza di bit rate ({{opt:c}}); il limite massimo è 16 tentativi prima dello scarto ({{opt:d}})."
    },
    {
      "id": 225,
      "custom": true,
      "difficulty": "medio",
      "title": "Perché il Wi-Fi (802.11) adotta CSMA/CA invece di CSMA/CD",
      "topic": "collegamento",
      "question": "Per quale motivo fondamentale le reti senza fili Wi-Fi (IEEE 802.11) adottano il protocollo CSMA/CA (Collision Avoidance) invece del CSMA/CD (Collision Detection) usato nelle reti cablate Ethernet?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché un ricetrasmettitore radio non può rilevare collisioni mentre trasmette, dato che la potenza del proprio segnale emesso sovrasta e acceca il ricevitore locale, rendendo impossibile rilevare segnali di collisione deboli provenienti da altre stazioni."
        },
        {
          "origKey": "b",
          "text": "Perché lo standard Wi-Fi non supporta le trasmissioni broadcast."
        },
        {
          "origKey": "c",
          "text": "Perché il ritardo di propagazione radio nell'aria è nullo e quindi non possono verificarsi collisioni."
        },
        {
          "origKey": "d",
          "text": "Perché le frequenze a 2.4 GHz e 5 GHz vietano per legge l'ascolto della portante."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.11 & Appunti TLC - Cap. 03 Sez. 8 (CSMA/CA)",
      "explanation": [
        "In un ricetrasmettitore radio wireless, la potenza del segnale emesso dall'antenna locale è immensamente superiore (spesso di vari ordini di grandezza, oltre $60-90\\unit{dB}$) rispetto ai segnali ricevuti da stazioni remote.",
        "Durante la trasmissione, la stazione radio 'acceca' il proprio ricevitore (*self-interference*): non è tecnicamente in grado di fare <strong>Collision Detection (CD)</strong> affidabile.",
        "Inoltre, nelle reti radio esistono i problemi del <strong>terminale nascosto</strong> e del <strong>terminale esposto</strong>, che rendono inefficace il rilevamento diretto della collisione. Si adotta quindi il <strong>Collision Avoidance (CA)</strong> con spazi interframe (DIFS, SIFS), backoff preventivo e opzionale handshake RTS/CTS."
      ],
      "wrongReasons": "Il Wi-Fi supporta il broadcast ({{opt:b}}); nell'aria $v = 300\\,000\\unit{km/s}$, non infinita ({{opt:c}}); il carrier sense è parte integrante di CSMA/CA ({{opt:d}})."
    },
    {
      "id": 226,
      "custom": true,
      "difficulty": "difficile",
      "title": "Il Problema del Terminale Nascosto e Meccanismo RTS/CTS in 802.11",
      "topic": "collegamento",
      "question": "Nelle reti wireless IEEE 802.11, in cosa consiste il \"Problema del Terminale Nascosto\" e come viene risolto dall'handshake opzionale RTS/CTS?",
      "options": [
        {
          "origKey": "a",
          "text": "Due stazioni A e C sono fuori dalla reciproca portata radio ma entrambe vicine all'Access Point B: trasmettendo contemporaneamente verso B collidono; con RTS/CTS, B invia un CTS in broadcast che annuncia la prenotazione del canale a tutte le stazioni (NAV), silenziando C durante la trasmissione di A."
        },
        {
          "origKey": "b",
          "text": "È un problema di sicurezza crittografica risolto impostando una password WPA2 complessa."
        },
        {
          "origKey": "c",
          "text": "Riguarda l'impossibilità di collegare host con indirizzi IP privati senza NAT."
        },
        {
          "origKey": "d",
          "text": "Due stazioni si sentono ma non riescono a sentire l'Access Point a causa di un muro di piombo."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.11 & Appunti TLC - Cap. 03 Sez. 8.2 (RTS/CTS e NAV)",
      "explanation": [
        "<strong>Terminale Nascosto:</strong> la stazione A sente B (l'AP); la stazione C sente B; ma A e C non si sentono tra loro. Se A sta trasmettendo a B, C fa carrier sensing, sente il canale libero e trasmette a sua volta a B, distruggendo entrambi i frame su B.",
        "<strong>Soluzione RTS/CTS:</strong> A invia un piccolo frame <em>Request to Send (RTS)</em> a B. Se B è libero, risponde con un <em>Clear to Send (CTS)</em> trasmesso a piena potenza.",
        "C riceve il CTS da B e legge nel campo durata il <strong>Network Allocation Vector (NAV)</strong>: imposta il proprio timer interno e rimane in silenzio fino al termine della trasmissione di A, eliminando la collisione."
      ],
      "wrongReasons": "Non riguarda WPA2 o password ({{opt:b}}); non riguarda IP o NAT ({{opt:c}}); se non sentono l'AP non possono comunicare ({{opt:d}})."
    },
    {
      "id": 227,
      "custom": true,
      "difficulty": "medio",
      "title": "Spazi Interframe in Wi-Fi 802.11: Differenza tra SIFS e DIFS",
      "topic": "collegamento",
      "question": "Nello standard IEEE 802.11, quale relazione intercorre tra l'intervallo temporale SIFS (Short Interframe Space) e il DIFS (Distributed Interframe Space)?",
      "options": [
        {
          "origKey": "a",
          "text": "SIFS < DIFS; questa differenza garantisce priorità assoluta ai messaggi di controllo critici (come gli ACK e i CTS) rispetto alle nuove trasmissioni di dati ordinari."
        },
        {
          "origKey": "b",
          "text": "SIFS > DIFS; per rallentare gli ACK e permettere l'accumulo dei buffer."
        },
        {
          "origKey": "c",
          "text": "SIFS = DIFS = 0; non esiste alcuna attesa tra frame consecutivi in Wi-Fi."
        },
        {
          "origKey": "d",
          "text": "SIFS si applica solo sui cavi Ethernet, DIFS solo sui ponti radio."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.11 & Appunti TLC - Cap. 03 Sez. 8.1 (Spazi Interframe)",
      "explanation": [
        "In Wi-Fi, le priorità di accesso al canale condiviso sono regolate dalla durata dei tempi di silenzio obbligatorio tra frame (*Interframe Spaces*):",
        "<strong>SIFS (Short IFS):</strong> è l'intervallo più breve. Viene utilizzato per messaggi che devono ottenere il canale senza contesa, come l'<strong>ACK</strong> immediato del ricevitore o la risposta <strong>CTS</strong> all'RTS.",
        "<strong>DIFS (Distributed IFS):</strong> è più lungo (<code>DIFS = SIFS + 2 · SlotTime</code>). Una stazione che vuole trasmettere una nuova trama dati deve attendere che il canale sia libero per almeno un intero DIFS prima di avviare il backoff.",
        "Poiché <code>SIFS < DIFS</code>, una stazione in attesa di ACK prenderà sempre il canale prima che chiunque altro possa iniziare una nuova trasmissione dati."
      ],
      "wrongReasons": "SIFS è più breve di DIFS, non più lungo ({{opt:b}}); non sono nulli ({{opt:c}}); sono entrambi specifici dello standard radio IEEE 802.11 ({{opt:d}})."
    },
    {
      "id": 228,
      "custom": true,
      "difficulty": "medio",
      "title": "Efficienza del Protocollo Stop-and-Wait su Canale con Alto BDP",
      "topic": "trasporto",
      "question": "Nel protocollo di trasferimento dati affidabile Stop-and-Wait ARQ, l'efficienza teorica di utilizzo del canale è data da eta = T_tx / (T_tx + 2 * T_p) = 1 / (1 + 2a), con a = T_p / T_tx. Cosa accade all'efficienza eta quando il collegamento presenta un elevato prodotto banda-ritardo (BDP)?",
      "options": [
        {
          "origKey": "a",
          "text": "L'efficienza crolla a valori vicini allo 0%, poiché il trasmettitore passa la maggior parte del tempo fermo inattivo in attesa dell'ACK dal ricevitore."
        },
        {
          "origKey": "b",
          "text": "L'efficienza tende al 100% poiché il canale ad alta velocità trasmette istantaneamente gli ACK."
        },
        {
          "origKey": "c",
          "text": "L'efficienza rimane costante al 50% indipendentemente dal ritardo di propagazione T_p."
        },
        {
          "origKey": "d",
          "text": "Il protocollo Stop-and-Wait converte automaticamente il canale in full-duplex senza ACK."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 04 Sez. 5 (Stop-and-Wait e Pipeline)",
      "explanation": [
        "In Stop-and-Wait, il trasmettitore invia 1 pacchetto (tempo $T_{tx} = L/R$) e si ferma finché non riceve l'ACK ($2 T_p$).",
        "Il tempo totale per un ciclo è $T_{tx} + 2 T_p$. L'efficienza è $\\eta = \\frac{T_{tx}}{T_{tx} + 2 T_p} = \\frac{1}{1 + 2 (T_p / T_{tx})}$.",
        "Se il canale ha banda alta (piccolo $T_{tx}$) e lunga distanza geografica (grande $T_p$, cioè grande BDP), il parametro $a = T_p / T_{tx} \\gg 1$, rendendo $\\eta \\to 0$.",
        "Esempio su link satellitare ($RTT = 500\\unit{ms}$, pacchetto da $1\\unit{KB}$ a $1\\unit{Gbit/s}$, $T_{tx} = 8\\unit{\\mu s}$): l'efficienza è inferiore allo $0.002\\%$. Per questo si usano i protocolli a finestra (pipelining: GBN, Selective Repeat, TCP)."
      ],
      "wrongReasons": "Non tende al 100% ({{opt:b}}); non rimane al 50% ({{opt:c}}); richiede sempre ACK per l'affidabilità ({{opt:d}})."
    },
    {
      "id": 229,
      "custom": true,
      "difficulty": "difficile",
      "title": "Go-Back-N vs Selective Repeat: Dimensione Massima della Finestra",
      "topic": "trasporto",
      "question": "In un protocollo a finestra scorrevole con numeri di sequenza rappresentati su k bit (aritmetica modulo 2^k), quali sono le dimensioni massime ammissibili della finestra di trasmissione W_T per Go-Back-N e Selective Repeat per evitare ambiguità nell'interpretazione degli ACK?",
      "options": [
        {
          "origKey": "a",
          "text": "Go-Back-N: W_T <= 2^k - 1 (con W_R = 1); Selective Repeat: W_T <= 2^(k - 1) (con W_T = W_R)."
        },
        {
          "origKey": "b",
          "text": "Go-Back-N: W_T <= 2^k; Selective Repeat: W_T <= 2^k."
        },
        {
          "origKey": "c",
          "text": "Go-Back-N: W_T = 1; Selective Repeat: W_T = 2^k - 1."
        },
        {
          "origKey": "d",
          "text": "Entrambi devono avere finestra limitata esattamente a k pacchetti."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 04 Sez. 6 & Sez. 7 (GBN e Selective Repeat)",
      "explanation": [
        "<strong>Go-Back-N ($W_R = 1$):</strong> il ricevitore accetta solo il pacchetto successivo in ordine. Perché il trasmettitore non confonda una serie di ACK persi con un ciclo successivo di numeri di sequenza, deve essere <code>W_T <= 2^k - 1</code>.",
        "<strong>Selective Repeat ($W_R = W_T$):</strong> il ricevitore memorizza anche i pacchetti fuori sequenza all'interno della propria finestra di ricezione. Perché la finestra di ricezione non si sovrapponga a numeri di sequenza del ciclo precedente ancora in volo, la somma deve essere $W_T + W_R \\le 2^k$. Con finestre simmetriche ($W_T = W_R$), si ottiene tassativamente <code>W_T <= 2^(k - 1)</code> (la metà dello spazio dei numeri di sequenza)."
      ],
      "wrongReasons": "Se $W_T = 2^k$ in GBN si ha ambiguità totale tra ACK nuovo e vecchio ({{opt:b}}); $W_T=1$ è Stop-and-Wait ({{opt:c}}); $k$ è il numero di bit, lo spazio è $2^k$ ({{opt:d}})."
    },
    {
      "id": 230,
      "custom": true,
      "difficulty": "medio",
      "title": "Lo Pseudo-Header nel Checksum UDP e TCP",
      "topic": "trasporto",
      "question": "Durante il calcolo dell'Internet Checksum a livello di trasporto per UDP e TCP, perché viene incluso uno \"Pseudo-Header\" contenente gli indirizzi IP sorgente e destinazione del livello di rete?",
      "options": [
        {
          "origKey": "a",
          "text": "Per verificare che il datagramma non sia stato recapitato all'host sbagliato a causa di errori non rilevati nell'header IP (garantendo l'integrità dell'instradamento end-to-end)."
        },
        {
          "origKey": "b",
          "text": "Perché il protocollo IP non ha un proprio checksum."
        },
        {
          "origKey": "c",
          "text": "Per crittografare il payload con chiave asimmetrica RSA a livello 4."
        },
        {
          "origKey": "d",
          "text": "Per raddoppiare il throughput della connessione TCP durante lo Slow Start."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 768 (UDP), RFC 9293 (TCP) & Appunti TLC - Cap. 04",
      "explanation": [
        "Lo <strong>Pseudo-Header</strong> è una struttura virtuale a 12 byte (in IPv4) composta da: IP Sorgente, IP Destinazione, byte di zeri, campo Protocollo (17 per UDP, 6 per TCP) e Lunghezza del segmento di trasporto.",
        "Non viene trasmesso sul canale: viene prepilato localmente dal mittente durante il calcolo del checksum e ricalcolato dal destinatario.",
        "Serve a verificare la corretta consegna: se un router corrompe l'IP di destinazione o il campo protocollo ma il checksum IP non lo rileva (o in IPv6 dove l'header IP non ha checksum), il livello trasporto rileverà che il segmento è finito all'host o al protocollo sbagliato e lo scarterà."
      ],
      "wrongReasons": "In IPv4 il checksum dell'header IP esiste ({{opt:b}}); non ha scopi crittografici ({{opt:c}}); non c'entra con Slow Start ({{opt:d}})."
    },
    {
      "id": 231,
      "custom": true,
      "difficulty": "difficile",
      "title": "TCP 4-Way Teardown e Significato dello Stato TIME_WAIT",
      "topic": "trasporto",
      "question": "Nella chiusura di una connessione TCP (4-way handshake con segmenti FIN e ACK), l'estremità che esegue la chiusura attiva entra nello stato TIME_WAIT e vi rimane per 2 * MSL (Maximum Segment Lifetime). A cosa serve questa attesa?",
      "options": [
        {
          "origKey": "a",
          "text": "Serve a garantire che l'ultimo ACK inviato raggiunga il destinatario (permettendogli di uscire dallo stato LAST_ACK se l'ACK andasse perso e venisse ritrasmesso il FIN) e ad assicurare che eventuali segmenti duplicati o ritardati della vecchia connessione svaniscano dalla rete prima di riutilizzare la stessa 4-upla di porte/IP."
        },
        {
          "origKey": "b",
          "text": "Serve a dare tempo all'applicazione utente di terminare la computazione in CPU senza interruzioni."
        },
        {
          "origKey": "c",
          "text": "Serve ad azzerare il router di default dell'ISP."
        },
        {
          "origKey": "d",
          "text": "Serve a verificare se il server possiede ancora spazio su disco fisso."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 9293 & Appunti TLC - Cap. 04 Sez. 10.3 (Chiusura TCP e TIME_WAIT)",
      "explanation": [
        "Lo stato <strong>TIME_WAIT</strong> (tipicamente $2 \\text{MSL} \\approx 1-2$ minuti) assolve due funzioni critiche di robustezza in TCP:",
        "<strong>1. Affidabilità della chiusura:</strong> se l'ultimo ACK di A andasse perso, B ritrasmetterebbe il suo <code>FIN</code>. Se A non fosse in TIME_WAIT, risponderebbe con un <code>RST</code> segnalando errore anomalo invece di confermare la chiusura pulita.",
        "<strong>2. Drenaggio dei pacchetti residui (*quiet time*):</strong> garantisce che tutti i segmenti vaganti della vecchia connessione (ritardati nei buffer dei router) muoiano nella rete prima che venga aperta una nuova connessione con la stessa identica coppia di socket (IP sorg/dest, porta sorg/dest)."
      ],
      "wrongReasons": "Non riguarda la CPU applicativa ({{opt:b}}); non resetta router ({{opt:c}}); non verifica dischi ({{opt:d}})."
    },
    {
      "id": 232,
      "custom": true,
      "difficulty": "difficile",
      "title": "Algoritmo di Karn per il Calcolo dell'RTO su Segmenti Ritrasmessi",
      "topic": "trasporto",
      "question": "Nel calcolo del Timeout di Ritrasmissione (RTO) di TCP, quale regola essenziale impone l'algoritmo di Karn?",
      "options": [
        {
          "origKey": "a",
          "text": "Non campionare mai il Round Trip Time (RTT) per segmenti che sono stati ritrasmessi (evitando l'ambiguità dell'ACK), e raddoppiare l'RTO (backoff esponenziale del timer) a ogni ritrasmissione consecutiva."
        },
        {
          "origKey": "b",
          "text": "Impostare l'RTO sempre a un valore statico costante pari a 10 secondi."
        },
        {
          "origKey": "c",
          "text": "Calcolare l'RTO sommando il tempo di elaborazione del kernel diviso per il numero di core della CPU."
        },
        {
          "origKey": "d",
          "text": "Ritrasmettere immediatamente il pacchetto ogni 1 millisecondo senza aspettare ACK."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 6298 & Appunti TLC - Cap. 04 Sez. 11 (Algoritmo di Karn)",
      "explanation": [
        "Se un segmento viene ritrasmesso e successivamente arriva un ACK, è impossibile sapere se l'ACK conferma la prima trasmissione (che aveva solo subìto forte ritardo) o la seconda (<strong>ambiguità di ACK</strong>).",
        "L'<strong>algoritmo di Karn</strong> stabilisce: <strong>1)</strong> non considerare mai campioni di RTT per pacchetti ritrasmessi per non inquinare le stime di SRTT e RTTVAR; <strong>2)</strong> raddoppiare l'RTO ad ogni timeout consecutivo (<code>RTO = 2 · RTO</code>, analogo al backoff esponenziale di Ethernet) per decongestionare la rete."
      ],
      "wrongReasons": "L'RTO è dinamico e adattativo, non statico ({{opt:b}}); non dipende dal numero di core della CPU ({{opt:c}}); non spamma pacchetti ogni ms ({{opt:d}})."
    },
    {
      "id": 233,
      "custom": true,
      "difficulty": "difficile",
      "title": "Silly Window Syndrome: Soluzione di Clark e Algoritmo di Nagle",
      "topic": "trasporto",
      "question": "La \"Silly Window Syndrome\" (SWS) è un fenomeno patologico che riduce il throughput di TCP a livelli minimi trasferendo segmenti con pochissimi byte di dati rispetto all'overhead di intestazione. Come viene risolta rispettivamente dal lato ricevitore e dal lato trasmettitore?",
      "options": [
        {
          "origKey": "a",
          "text": "Ricevitore: Soluzione di Clark (evita di annunciare incrementi di finestra inferiori a min(MSS, Buffer/2)); Trasmettitore: Algoritmo di Nagle (accumula i dati applicativi e li invia solo quando ha un intero MSS pronto o quando tutti gli ACK pendenti sono stati ricevuti)."
        },
        {
          "origKey": "b",
          "text": "Ricevitore: azzera la memoria RAM; Trasmettitore: invia segmenti UDP al posto di TCP."
        },
        {
          "origKey": "c",
          "text": "Entrambi disabilitano il controllo di flusso impostando RWND a infinito."
        },
        {
          "origKey": "d",
          "text": "Il ricevitore scarta tutti i pacchetti con payload inferiore a 1500 byte."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 896 (Nagle), RFC 1122 & Appunti TLC - Cap. 04 Sez. 12",
      "explanation": [
        "<strong>Silly Window Syndrome:</strong> se un'applicazione legge i dati 1 byte alla volta, il ricevitore TCP annuncia una finestra di ricezione $RWND = 1$ byte; il trasmettitore invia un pacchetto con 40 byte di header (20 IP + 20 TCP) per trasportare 1 solo byte di payload (efficienza $1/41 \\approx 2.4\\%$).",
        "<strong>Soluzione di Clark (Ricevitore):</strong> il ricevitore non annuncia mai una finestra di 1 byte, ma mantiene la finestra chiusa a 0 finché lo spazio disponibile nel buffer non diventa almeno pari a <code>min(MSS, SpazioBuffer/2)</code>.",
        "<strong>Algoritmo di Nagle (Trasmettitore):</strong> se l'applicazione genera piccoli frammenti di dati, il trasmettitore invia il primo frammento e accumula i successivi nel buffer; invia un nuovo pacchetto solo quando ha accumulato almeno <strong>1 MSS intero</strong> oppure quando ha ricevuto il riscontro (ACK) del segmento precedente."
      ],
      "wrongReasons": "Non passa a UDP ({{opt:b}}); RWND a infinito manderebbe in crash il buffer ({{opt:c}}); il ricevitore non scarta pacchetti corretti ({{opt:d}})."
    },
    {
      "id": 234,
      "custom": true,
      "difficulty": "medio",
      "title": "DNS: Risoluzione Iterativa vs Ricorsiva e Tipologie di Record",
      "topic": "applicazione",
      "question": "Nel Domain Name System (DNS), qual è la differenza fondamentale tra risoluzione ricorsiva e iterativa, e qual è il significato del Record di tipo CNAME?",
      "options": [
        {
          "origKey": "a",
          "text": "Nella ricorsiva il server interrogato si assume l'onere di risolvere l'intero percorso chiedendo agli altri server e ritornando la risposta finale al client; nell'iterativa risponde indicando l'IP del prossimo server da interrogare (referral). Il record CNAME definisce un alias per un nome canonico ufficiale."
        },
        {
          "origKey": "b",
          "text": "La risoluzione iterativa funziona solo su protocollo TCP, la ricorsiva solo su UDP."
        },
        {
          "origKey": "c",
          "text": "Il record CNAME serve esclusivamente ad associare un indirizzo IPv6 a un nome di dominio."
        },
        {
          "origKey": "d",
          "text": "I server radice (Root DNS) eseguono sempre risoluzioni ricorsive per tutti i client del mondo."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 1034, RFC 1035 & Appunti TLC - Cap. 05 Sez. 2",
      "explanation": [
        "<strong>Risoluzione Ricorsiva:</strong> tipica tra client (stub resolver) e il server DNS locale; il server locale prende in carico la richiesta e risponde solo quando ha ottenuto la traduzione completa.",
        "<strong>Risoluzione Iterativa:</strong> tipica tra server DNS locale e la gerarchia (Root, TLD, Autoritativi); il server Root o TLD non risolve direttamente il nome, ma ritorna al richiedente il riferimento (*referral*) al server competente del livello successivo ('Non so chi sia, ma chiedi a questo IP').",
        "<strong>Record CNAME (Canonical Name):</strong> mappa un nome alias (es. <code>www.unibs.it</code>) sul vero nome canonico (es. <code>server01.ict.unibs.it</code>). Per IPv6 si usa il record <strong>AAAA</strong> (non CNAME)."
      ],
      "wrongReasons": "Entrambe usano UDP porta 53 ({{opt:b}}); l'IPv6 usa record AAAA, CNAME è per gli alias ({{opt:c}}); i server root rifiutano la ricorsione per non saturarsi e rispondono solo in modo iterativo ({{opt:d}})."
    },
    {
      "id": 235,
      "custom": true,
      "difficulty": "difficile",
      "title": "Evoluzione di HTTP: Da HTTP/1.1 a HTTP/2 e HTTP/3 su QUIC",
      "topic": "applicazione",
      "question": "Quale problema architetturale critico presente in HTTP/2 su TCP è stato definitivamente risolto da HTTP/3 mediante l'adozione del protocollo di trasporto QUIC (su UDP)?",
      "options": [
        {
          "origKey": "a",
          "text": "L'Head-of-Line (HoL) Blocking a livello di trasporto TCP: in HTTP/2, poiché tutti gli stream applicativi viaggiano su un'unica connessione TCP, la perdita di un singolo pacchetto IP blocca tutti gli stream paralleli fino alla ritrasmissione; HTTP/3 su QUIC gestisce gli stream in modo indipendente."
        },
        {
          "origKey": "b",
          "text": "L'impossibilità di usare immagini in formato JPEG nelle pagine web."
        },
        {
          "origKey": "c",
          "text": "La mancata crittografia TLS che in HTTP/3 è stata eliminata per velocizzare i trasferimenti."
        },
        {
          "origKey": "d",
          "text": "Il superamento del limite dei 4 GB per singolo file trasferibile."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 7540 (HTTP/2), RFC 9000 (QUIC), RFC 9114 (HTTP/3) & Appunti TLC - Cap. 05 Sez. 3",
      "explanation": [
        "In <strong>HTTP/1.1</strong> esisteva l'HoL blocking a livello applicativo (richieste in pipelining dovevano essere risposte in ordine sequenziale).",
        "<strong>HTTP/2</strong> ha introdotto il <em>binary framing</em> e il <strong>multiplexing di stream indipendenti</strong> su una singola connessione TCP. Tuttavia, poiché per TCP esiste un solo flusso ordinato di byte, se un singolo pacchetto IP va perso nel canale, il ricevitore TCP blocca la consegna al browser di <em>tutti</em> i dati degli altri stream (<strong>Head-of-Line Blocking a livello trasporto</strong>).",
        "<strong>HTTP/3</strong> risolve questo difetto strutturale sostituendo TCP con <strong>QUIC</strong> (sopra UDP): gli stream sono isolati anche a livello trasporto; se un pacchetto dello stream A va perso, lo stream B continua a essere consegnato all'applicazione senza alcun ritardo."
      ],
      "wrongReasons": "Non riguarda il formato delle immagini ({{opt:b}}); QUIC integra TLS 1.3 obbligatorio fin dal primo byte dell'handshake ({{opt:c}}); non riguarda limiti di 4 GB ({{opt:d}})."
    },
    {
      "id": 236,
      "custom": true,
      "difficulty": "medio",
      "title": "Architetture Applicative: Scalabilità Client-Server vs Peer-to-Peer (P2P)",
      "topic": "applicazione",
      "question": "Nel problema della distribuzione di un file di dimensione F a N client, come si confrontano le proprietà di scalabilità del tempo minimo di distribuzione nel paradigma Client-Server rispetto al paradigma Peer-to-Peer (P2P come BitTorrent)?",
      "options": [
        {
          "origKey": "a",
          "text": "Nel Client-Server il tempo minimo di distribuzione cresce linearmente con N (scala come O(N)) a causa della capacità di upload finita del server; nel P2P il tempo di distribuzione si stabilizza asintoticamente (crescita logaritmica/costante) poiché ogni nuovo client contribuisce con la propria banda di upload."
        },
        {
          "origKey": "b",
          "text": "Il Client-Server scala meglio del P2P all'aumentare dei client poiché il server diventa più veloce man mano che riceve richieste."
        },
        {
          "origKey": "c",
          "text": "Il P2P non può mai trasferire file di dimensioni superiori a 1 Megabyte."
        },
        {
          "origKey": "d",
          "text": "In entrambi i casi il tempo di distribuzione è rigorosamente indipendente dal numero di client N."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 05 Sez. 1.4 (Architetture Client-Server vs P2P)",
      "explanation": [
        "<strong>Modello Client-Server:</strong> il server deve trasmettere $N$ copie del file: il tempo per servire $N$ client è almeno $D_{\\text{CS}} \\ge \\max \\left( \\frac{F}{u_s}, \\frac{F}{d_{\\min}}, \\frac{N \\cdot F}{u_s} \\right)$. All'aumentare di $N$, il tempo cresce linearmente con $N$ ($O(N)$), saturando l'uplink del server $u_s$.",
        "<strong>Modello P2P:</strong> ogni peer scarica chunk del file e contemporaneamente li ri-condivide in upload con gli altri peer. La capacità aggregata del sistema cresce con $N$: $D_{\\text{P2P}} \\ge \\max \\left( \\frac{F}{u_s}, \\frac{F}{d_{\\min}}, \\frac{N \\cdot F}{u_s + \\sum u_i} \\right)$.",
        "All'aumentare dei client, la capacità di upload totale della rete cresce di pari passo con la domanda, rendendo il P2P intrinsecamente auto-scalabile."
      ],
      "wrongReasons": "Il client-server non scala meglio all'aumentare di N ({{opt:b}}); P2P distribuisce file giganti ({{opt:c}}); nel client-server dipende linearmente da N ({{opt:d}})."
    },
    {
      "id": 237,
      "custom": true,
      "difficulty": "facile",
      "title": "Multiplexing TDM vs FDM",
      "topic": "fondamenti",
      "question": "Qual è la differenza fondamentale tra la multiplazione FDM (Frequency Division Multiplexing) e la multiplazione TDM (Time Division Multiplexing)?",
      "options": [
        {
          "origKey": "a",
          "text": "FDM divide la banda spettrale del canale in sottobande di frequenza dedicate separate da bande di guardia; TDM suddivide il tempo in frame ciclici con time-slot assegnati a turno a ciascuna sorgente."
        },
        {
          "origKey": "b",
          "text": "FDM trasmette solo pacchetti IP, TDM solo trame Ethernet."
        },
        {
          "origKey": "c",
          "text": "TDM richiede antenne paraboliche, FDM funziona solo su doppino in rame."
        },
        {
          "origKey": "d",
          "text": "In FDM tutti gli utenti trasmettono contemporaneamente sulla stessa frequenza senza divisione spettrale."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 5 (Multiplazione)",
      "explanation": [
        "In <strong>FDM (Frequency Division Multiplexing)</strong> l'ampiezza di banda analogica $B$ viene ripartita in porzioni di frequenza fisse assegnate ai diversi utenti; per evitare interferenze adiacenti si inseriscono *bande di guardia*.",
        "In <strong>TDM (Time Division Multiplexing)</strong> l'intera banda è a disposizione di un singolo utente alla volta per un breve intervallo (*time slot*); gli slot si ripetono ciclicamente all'interno di una trama temporale (*frame*)."
      ],
      "wrongReasons": "Entrambi sono metodi generali di multiplazione del livello fisico indipendenti da IP/Ethernet ({{opt:b}}); non dipendono dal mezzo fisico specifico ({{opt:c}}); in FDM le frequenze sono separate ({{opt:d}})."
    },
    {
      "id": 238,
      "custom": true,
      "difficulty": "medio",
      "title": "La Legge di Little nei Sistemi di Coda (N = lambda * T)",
      "topic": "fondamenti",
      "question": "Nella teoria dei sistemi di telecomunicazione e delle code, cosa stabilisce la Legge di Little (N = lambda · T)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il numero medio di pacchetti presenti nel sistema (N) è pari al tasso medio di arrivo (lambda) moltiplicato per il tempo medio di permanenza di un pacchetto nel sistema (T)."
        },
        {
          "origKey": "b",
          "text": "Il ritardo di propagazione è proporzionale al quadrato della capacità di banda del router."
        },
        {
          "origKey": "c",
          "text": "La probabilità di perdita di un pacchetto è sempre inferiore al 10%."
        },
        {
          "origKey": "d",
          "text": "Il numero di hop di routing non può mai superare lambda diviso T."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 1.5 (Legge di Little)",
      "explanation": [
        "La <strong>Legge di Little</strong> è un teorema fondamentale valido per qualsiasi sistema di accodamento stabile, indipendente dalla distribuzione degli arrivi o del tempo di servizio:",
        "<code>N = λ · T</code>",
        "dove $N$ è il numero medio di elementi nel sistema, $\\lambda$ è il tasso medio di arrivo e $T$ è il tempo medio di permanenza (attesa in coda + tempo di trasmissione)."
      ],
      "wrongReasons": "Non riguarda il ritardo di propagazione ({{opt:b}}); non stima perdite di pacchetti ({{opt:c}}); non riguarda il numero di hop ({{opt:d}})."
    },
    {
      "id": 239,
      "custom": true,
      "difficulty": "facile",
      "title": "Canali Simplex, Half-Duplex e Full-Duplex",
      "topic": "fondamenti",
      "question": "Quale delle seguenti definizioni distingue correttamente le modalità di comunicazione Simplex, Half-Duplex e Full-Duplex?",
      "options": [
        {
          "origKey": "a",
          "text": "Simplex: trasmissione rigorosamente unidirezionale (es. broadcast radio/TV); Half-Duplex: bidirezionale ma alternata nel tempo (es. walkie-talkie o Ethernet a bus); Full-Duplex: bidirezionale e simultanea nello stesso istante (es. Ethernet su switch con canali Tx/Rx separati)."
        },
        {
          "origKey": "b",
          "text": "Half-Duplex trasmette a metà della velocità della luce, Full-Duplex alla velocità massima."
        },
        {
          "origKey": "c",
          "text": "Simplex supporta fino a 10 utenti contemporanei, Full-Duplex solo 2."
        },
        {
          "origKey": "d",
          "text": "Tutti i canali radio Wi-Fi moderni operano nativamente in modalità Full-Duplex simultanea sulla stessa frequenza."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 3.2 (Modalità di Comunicazione)",
      "explanation": [
        "<strong>Simplex:</strong> l'informazione viaggia solo in una direzione (trasmettitore fisso e ricevitore fisso).",
        "<strong>Half-Duplex:</strong> entrambi i nodi possono trasmettere e ricevere, ma non contemporaneamente (condivisione nel tempo del canale).",
        "<strong>Full-Duplex:</strong> trasmissione e ricezione simultanee indipendenti senza collisioni (es. Ethernet moderno commutato con coppie di fili o fibre dedicate per Tx e Rx)."
      ],
      "wrongReasons": "Non c'entra con la velocità della luce ({{opt:b}}); non riguarda il numero di utenti ({{opt:c}}); il Wi-Fi radio classico opera in half-duplex per evitare auto-interferenza ({{opt:d}})."
    },
    {
      "id": 240,
      "custom": true,
      "difficulty": "medio",
      "title": "Multiplazione Statica vs Multiplazione Statistica (Overbooking)",
      "topic": "fondamenti",
      "question": "Si consideri un link con capacità C = 10 Mbit/s e N utenti ciascuno dei quali richiede R = 1 Mbit/s ma è attivo solo per il 10% del tempo (p = 0.1). Come differiscono la commutazione di circuito e la commutazione di pacchetto?",
      "options": [
        {
          "origKey": "a",
          "text": "La commutazione di circuito può allocare al massimo C / R = 10 utenti dedicati; la commutazione di pacchetto può supportare molti più utenti (es. 35 utenti) sfruttando la multiplazione statistica (overbooking), con probabilità di congestione simultanea trascurabile."
        },
        {
          "origKey": "b",
          "text": "La commutazione di pacchetto può supportare al massimo 1 utente alla volta."
        },
        {
          "origKey": "c",
          "text": "La commutazione di circuito adatta dinamicamente la banda raddoppiandola per ogni nuovo utente."
        },
        {
          "origKey": "d",
          "text": "Entrambe supportano esattamente lo stesso numero di utenti pari a 10."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 5 (Multiplazione Statistica)",
      "explanation": [
        "In <strong>commutazione di circuito</strong>, ogni utente ottiene $1\\unit{Mbit/s}$ garantito: su $10\\unit{Mbit/s}$ possono collegarsi solo $10/1 = 10$ utenti.",
        "In <strong>commutazione di pacchetto</strong>, poiché ciascun utente trasmette solo per il $10\\%$ del tempo, con 35 utenti la probabilità che più di 10 utenti trasmettano simultaneamente (calcolata con la coda della distribuzione binomiale) è inferiore allo $0.0004$ ($0.04\\%$).",
        "La multiplazione statistica consente quindi un utilizzo enormemente più efficiente del link per traffico a raffica (*bursty traffic*)."
      ],
      "wrongReasons": "La commutazione di pacchetto supporta molti più utenti ({{opt:b}}); la capacità fisica del link è fissa a 10 Mbit/s ({{opt:c}}); non supportano lo stesso numero di utenti ({{opt:d}})."
    },
    {
      "id": 241,
      "custom": true,
      "difficulty": "medio",
      "title": "Tempo di Trasferimento Store-and-Forward Multi-Hop con Pipelining",
      "topic": "fondamenti",
      "question": "Un file di dimensione complessiva F viene frammentato in P pacchetti di dimensione L bit e trasmesso attraverso H collegamenti punto-punto in cascata identici (H hop), ciascuno con frequenza di cifra R e ritardo di propagazione trascurabile. Qual è il tempo totale di trasferimento trascurando il ritardo di elaborazione?",
      "options": [
        {
          "origKey": "a",
          "text": "T_tot = (H + P − 1) · (L / R)."
        },
        {
          "origKey": "b",
          "text": "T_tot = H · P · (L / R)."
        },
        {
          "origKey": "c",
          "text": "T_tot = (H · L) / (P · R)."
        },
        {
          "origKey": "d",
          "text": "T_tot = P · (L / R) indipendente dal numero di hop H."
        }
      ],
      "correctKey": "a",
      "refs": "Appunti TLC - Cap. 02 Sez. 5.2 (Pipelining dei Pacchetti)",
      "explanation": [
        "Il primo pacchetto impiega $H \\cdot (L/R)$ per attraversare tutti gli $H$ router in cascata (store-and-forward su ogni hop).",
        "Grazie al <strong>pipelining</strong> (mentre il secondo router inoltra il pacchetto 1, il primo router sta già trasmettendo il pacchetto 2), ciascuno dei restanti $P - 1$ pacchetti giunge a destinazione a intervalli regolari di $L/R$.",
        "Il tempo totale è quindi: <code>T_tot = H · (L/R) + (P − 1) · (L/R) = (H + P − 1) · (L/R)</code>.",
        "Senza frammentazione (singolo pacchetto $F$), il tempo sarebbe $H \\cdot (F/R) = H \\cdot P \\cdot (L/R)$, molto superiore."
      ],
      "wrongReasons": "$H \\cdot P \\cdot (L/R)$ è il tempo senza frammentazione ({{opt:b}}); formule non coerenti dimensionalmente ({{opt:c}}, {{opt:d}})."
    },
    {
      "id": 242,
      "custom": true,
      "difficulty": "medio",
      "title": "Spanning Tree Protocol (STP - IEEE 802.1D)",
      "topic": "collegamento",
      "question": "A quale scopo fondamentale viene impiegato lo Spanning Tree Protocol (STP) nelle reti locali Ethernet commutate con switch ridondanti?",
      "options": [
        {
          "origKey": "a",
          "text": "Disabilita selettivamente le porte ridondanti per rompere i loop fisici ed evitare broadcast storm e duplicazione infinita delle trame, mantenendo un albero logico aciclico di copertura."
        },
        {
          "origKey": "b",
          "text": "Assegna indirizzi IP dinamici agli switch tramite broadcast."
        },
        {
          "origKey": "c",
          "text": "Crittografa le trame Ethernet con algoritmo AES-256."
        },
        {
          "origKey": "d",
          "text": "Converte automaticamente le trame Ethernet in celle ATM a 53 byte."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.1D & Appunti TLC - Cap. 03",
      "explanation": [
        "Nelle reti Ethernet, se vi sono collegamenti fisici ridondanti (loop), una trama di broadcast (come una richiesta ARP) verrebbe replicata all'infinito dagli switch, provocando un <strong>broadcast storm</strong> che satura i link e corrompe le tabelle MAC (*MAC table thrashing*).",
        "L'algoritmo <strong>Spanning Tree (STP)</strong> elegge un <em>Root Bridge</em> e pone in stato di blocco (*blocking*) i collegamenti ridondanti, lasciando attivo un solo percorso aciclico (albero). Se un link attivo fallisce, STP sblocca automaticamente una porta di riserva."
      ],
      "wrongReasons": "Non assegna indirizzi IP (compito di DHCP, {{opt:b}}); non riguarda la crittografia ({{opt:c}}); non converte in ATM ({{opt:d}})."
    },
    {
      "id": 243,
      "custom": true,
      "difficulty": "medio",
      "title": "Codifica Manchester e Manchester Differenziale",
      "topic": "collegamento",
      "question": "Qual è il principale vantaggio e il principale svantaggio della codifica di linea Manchester impiegata nell'Ethernet a 10 Mbit/s (10BASE-T)?",
      "options": [
        {
          "origKey": "a",
          "text": "Vantaggio: presenta una transizione al centro di ogni bit che consente l'estrazione sicura del clock (auto-sincronizzazione) e annulla la componente continua; Svantaggio: richiede una frequenza di segnalazione doppia (Baud rate = 2 · Bit rate), dimezzando l'efficienza spettrale."
        },
        {
          "origKey": "b",
          "text": "Vantaggio: quadruplica la velocità di trasmissione del canale; Svantaggio: funziona solo su fibra ottica."
        },
        {
          "origKey": "c",
          "text": "Vantaggio: non produce calore nei cavi di rame; Svantaggio: richiede pacchetti di dimensione fissa a 1500 byte."
        },
        {
          "origKey": "d",
          "text": "Non presenta alcuna transizione durante la trasmissione di sequenze di bit '0'."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3 & Appunti TLC - Cap. 03 (Codifiche di Linea)",
      "explanation": [
        "Nella <strong>codifica Manchester</strong>, un bit '1' è rappresentato da una transizione alto->basso e uno '0' da basso->alto al centro del periodo di bit.",
        "<strong>Vantaggio:</strong> ogni bit garantisce una transizione di livello logico, permettendo al ricevitore di sincronizzare il proprio clock ed evitando derive su lunghe sequenze di '0' o '1' consecutivi.",
        "<strong>Svantaggio:</strong> per trasmettere $10\\unit{Mbit/s}$ occorrono fino a $20\\unit{Mbaud}$ (20 milioni di transizioni al secondo), richiedendo il doppio della banda analogica rispetto a una codifica NRZ pura."
      ],
      "wrongReasons": "Non quadruplica la velocità ({{opt:b}}); non c'entra con la dissipazione termica o la dimensione fissa ({{opt:c}}); garantisce transizioni per ogni bit, inclusi gli '0' ({{opt:d}})."
    },
    {
      "id": 244,
      "custom": true,
      "difficulty": "difficile",
      "title": "Codifica a Blocchi 4B/5B in Fast Ethernet",
      "topic": "collegamento",
      "question": "Perché lo standard Fast Ethernet (100BASE-TX) ha sostituito la codifica Manchester con la codifica a blocchi 4B/5B abbinata a NRZI?",
      "options": [
        {
          "origKey": "a",
          "text": "Per ridurre l'overhead di banda dal 100% (della codifica Manchester) al solo 25%: mappa quartetti di 4 bit in simboli a 5 bit che garantiscono almeno due transizioni, richiedendo solo 125 Mbaud per trasmettere 100 Mbit/s."
        },
        {
          "origKey": "b",
          "text": "Per consentire la trasmissione di 5 byte contemporaneamente su doppino telefonico."
        },
        {
          "origKey": "c",
          "text": "Per eliminare la necessità del checksum CRC nelle trame."
        },
        {
          "origKey": "d",
          "text": "Per convertire il segnale in frequenze FM analogiche."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3u & Appunti TLC - Cap. 03",
      "explanation": [
        "A $100\\unit{Mbit/s}$, la codifica Manchester avrebbe richiesto $200\\unit{Mbaud}$, insostenibile sui cavi in rame UTP Cat 5.",
        "La <strong>codifica 4B/5B</strong> mappa blocchi di 4 bit di dati su parole a 5 bit scelte in modo che non vi siano mai più di tre zeri consecutivi. Questo introduce un overhead di solo <code>5/4 = 1.25 (25%)</code>.",
        "Il flusso a $125\\unit{Mbit/s}$ viene poi modulato con NRZI (transizione in corrispondenza dell'1), assicurando frequenti transizioni per il clock e limitando la banda richiesta a $125\\unit{Mbaud}$."
      ],
      "wrongReasons": "Mappa 4 bit su 5 bit, non 5 byte ({{opt:b}}); il CRC rimane indispensabile ({{opt:c}}); è una codifica di banda base digitale, non FM ({{opt:d}})."
    },
    {
      "id": 245,
      "custom": true,
      "difficulty": "medio",
      "title": "Ethernet II vs IEEE 802.3: Interpretazione del Campo EtherType/Length",
      "topic": "collegamento",
      "question": "Nel formato della trama Ethernet, come fa la scheda di rete a distinguere se i 2 byte posizionati dopo gli indirizzi MAC rappresentano la Lunghezza del payload (IEEE 802.3) o il Tipo di Protocollo (EtherType - Ethernet II)?",
      "options": [
        {
          "origKey": "a",
          "text": "Se il valore numerico è maggiore o uguale a 0x0600 (1536 decimale) rappresenta l'EtherType (es. 0x0800 per IPv4, 0x0806 per ARP); se è minore o uguale a 1500 (0x05DC) rappresenta la lunghezza del payload."
        },
        {
          "origKey": "b",
          "text": "Se il bit di parità è 0 è Ethernet II, se è 1 è IEEE 802.3."
        },
        {
          "origKey": "c",
          "text": "Dipende esclusivamente dalla tensione elettrica misurata sul cavo (5V vs 12V)."
        },
        {
          "origKey": "d",
          "text": "Lo switch invia un pacchetto speciale ICMP prima di ogni trama per avvisare la scheda."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3 / RFC 894 & Appunti TLC - Cap. 03",
      "explanation": [
        "La dimensione massima del payload Ethernet (MTU) è <strong>1500 byte</strong> (<code>0x05DC</code>).",
        "Tutti i valori assegnati da IANA/IEEE per identificare i protocolli di livello superiore (<strong>EtherType</strong>) sono stati scelti rigorosamente <strong>maggiori o uguali a 1536</strong> (<code>0x0600</code>): ad esempio <code>0x0800</code> per IPv4, <code>0x86DD</code> per IPv6, <code>0x0806</code> per ARP.",
        "Una scheda di rete può quindi distinguere istantaneamente il formato esaminando quel singolo campo a 16 bit."
      ],
      "wrongReasons": "Non esiste bit di parità nell'header ({{opt:b}}); non dipende dal voltaggio ({{opt:c}}); non usa messaggi ICMP preventivi ({{opt:d}})."
    },
    {
      "id": 246,
      "custom": true,
      "difficulty": "difficile",
      "title": "Gigabit Ethernet: Carrier Extension e Packet Bursting",
      "topic": "collegamento",
      "question": "Nello standard Gigabit Ethernet a 1 Gbit/s in modalità half-duplex CSMA/CD, per quale motivo è stato introdotto il meccanismo di Carrier Extension e Packet Bursting?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché alla velocità di 1 Gbit/s, una trama minima di 64 byte avrebbe una durata di soli 512 ns, limitando la dimensione massima del cavo a pochi metri; la Carrier Extension estende lo slot time a 512 byte aggiungendo simboli di padding sul canale."
        },
        {
          "origKey": "b",
          "text": "Per consentire l'utilizzo di indirizzi IPv6 a 128 bit sui router di vecchia generazione."
        },
        {
          "origKey": "c",
          "text": "Per impedire il surriscaldamento dei connettori RJ45."
        },
        {
          "origKey": "d",
          "text": "Per raddoppiare la frequenza di campionamento audio nei telefoni VoIP."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3z & Appunti TLC - Cap. 03 Sez. 7.3",
      "explanation": [
        "La condizione $T_{tx} \\ge 2 T_p$ impone che per mantenere un raggio di rete a $100\\unit{m}$, a $1\\unit{Gbit/s}$ lo slot time deve essere almeno pari a $512\\unit{byte}$ ($4096\\unit{bit}$), invece dei $64\\unit{byte}$ di 10/100 Mbps.",
        "<strong>Carrier Extension:</strong> se la trama è inferiore a 512 byte, il trasmettitore appende simboli di estensione (*carrier extension*) sul mezzo fisico fino a raggiungere 512 byte, garantendo la collision detection.",
        "<strong>Packet Bursting:</strong> per evitare che l'invio continuo di trame da 64 byte con padding sprechi banda, una stazione che ha più pacchetti può inviarli in raffica (*burst*) consecutiva senza rilasciare il canale, pagando la carrier extension solo sul primo frame."
      ],
      "wrongReasons": "Non riguarda IPv6 ({{opt:b}}); non riguarda il calore fisico ({{opt:c}}); non riguarda il VoIP ({{opt:d}})."
    },
    {
      "id": 247,
      "custom": true,
      "difficulty": "difficile",
      "title": "Throughput di CSMA al Variare del Parametro a = T_p / T_tx",
      "topic": "collegamento",
      "question": "Nel protocollo CSMA, l'efficienza massima di canale dipende fortemente dal parametro normalizzato a = T_p / T_tx (rapporto tra tempo di propagazione e tempo di trasmissione). Cosa accade alle prestazioni quando il parametro a cresce (a >> 1)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il throughput crolla drasticamente degradandosi verso le prestazioni di ALOHA Puro, poiché le stazioni impiegano troppo tempo a percepire che un'altra stazione ha già iniziato a trasmettere, rendendo il carrier sensing inefficace."
        },
        {
          "origKey": "b",
          "text": "Il throughput sale al 100% poiché le collisioni non possono più verificarsi."
        },
        {
          "origKey": "c",
          "text": "Il parametro a non ha alcuna influenza sulle prestazioni di CSMA."
        },
        {
          "origKey": "d",
          "text": "La rete converte automaticamente il protocollo in TDMA a frequenza variabile."
        }
      ],
      "correctKey": "a",
      "refs": "Kleinrock & Tobagi 1975 & Appunti TLC - Cap. 03",
      "explanation": [
        "Il punto di forza di CSMA risiede nella capacità di 'ascoltare prima di parlare' (<em>Carrier Sense</em>).",
        "Tuttavia, quando una stazione inizia a trasmettere, il segnale impiega un tempo $T_p$ per raggiungere le altre stazioni. Durante questo intervallo, le altre stazioni sentono il canale libero anche se è già occupato.",
        "Se $a = T_p / T_{tx}$ è molto piccolo ($a \\to 0$, rete spazialmente compatta e pacchetti lunghi), il carrier sensing è quasi istantaneo ed efficace (efficienza $> 80-90\\%$).",
        "Se invece $a$ cresce ($a \\ge 1$, link lunghi o velocità altissime con pacchetti corti), l'ascolto della portante arriva troppo tardi e l'efficienza precipita a valori paragonabili ad ALOHA."
      ],
      "wrongReasons": "Non sale al 100% ({{opt:b}}); l'influenza è determinante ({{opt:c}}); non converte in TDMA ({{opt:d}})."
    },
    {
      "id": 248,
      "custom": true,
      "difficulty": "medio",
      "title": "Frame Check Sequence (FCS) e Magic Residue del CRC-32",
      "topic": "collegamento",
      "question": "Nel controllo di errore Ethernet (CRC-32), in che modo il ricevitore convalida l'integrità della trama ricevuta?",
      "options": [
        {
          "origKey": "a",
          "text": "Divide l'intero blocco ricevuto (dati + campo FCS a 32 bit) per il polinomio generatore standard G(x): se non ci sono stati errori di trasmissione, il resto della divisione binaria in GF(2) è rigorosamente nullo (o corrisponde a una costante nota detta magic residue)."
        },
        {
          "origKey": "b",
          "text": "Calcola la media aritmetica dei valori decimali dei byte e verifica se è divisibile per 8."
        },
        {
          "origKey": "c",
          "text": "Invia una richiesta ARP al trasmettitore per farsi reinviare il CRC originale."
        },
        {
          "origKey": "d",
          "text": "Verifica se l'indirizzo IP del mittente è presente nella tabella di routing."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3 & Appunti TLC - Cap. 03 Sez. 5.3",
      "explanation": [
        "Il trasmettitore calcola il resto $R(x)$ della divisione $M(x) \\cdot x^{32} / G(x)$ e lo appende come campo <strong>FCS (32 bit)</strong> in coda alla trama.",
        "Il ricevitore divide la sequenza completa ricevuta per lo stesso polinomio $G(x)$. Per le proprietà dell'aritmetica in $GF(2)$, se nessun bit è stato corrotto, il dividendo è un multiplo esatto di $G(x)$ e il <strong>resto deve risultare zero</strong> (o il valore costante complementato *magic residue* <code>0xC704DD7B</code>).",
        "Se il resto è diverso dal valore atteso, la trama viene scartata immediatamente."
      ],
      "wrongReasons": "Non usa la media aritmetica ({{opt:b}}); non fa richieste ARP ({{opt:c}}); non riguarda tabelle di routing ({{opt:d}})."
    },
    {
      "id": 249,
      "custom": true,
      "difficulty": "medio",
      "title": "Autonegoziazione Ethernet (IEEE 802.3u / 802.3ab)",
      "topic": "collegamento",
      "question": "Cosa consente la procedura di Autonegoziazione (Auto-Negotiation) quando due schede Ethernet vengono collegate tramite cavo twisted-pair?",
      "options": [
        {
          "origKey": "a",
          "text": "I due apparati scambiano impulsi Fast Link Pulse (FLP) per concordare automaticamente la massima velocità comune (10, 100 o 1000 Mbit/s) e la modalità duplex più favorevole (Full-Duplex rispetto ad Half-Duplex)."
        },
        {
          "origKey": "b",
          "text": "Determina quale dei due host debba fungere da server DHCP per l'intera LAN."
        },
        {
          "origKey": "c",
          "text": "Assegna le credenziali di accesso Wi-Fi WPA3 alle schede cablate."
        },
        {
          "origKey": "d",
          "text": "Misura la lunghezza del cavo per fatturare la bolletta telefonica."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3 & Appunti TLC - Cap. 03",
      "explanation": [
        "L'<strong>autonegoziazione</strong> è un protocollo di livello fisico che opera prima dell'attivazione del link dati.",
        "Ciascun dispositivo trasmette una raffica di impulsi <em>Fast Link Pulse (FLP)</em> codificanti una parola di tecnologia a 16 bit contenente le proprie capacità operative.",
        "Entrambi gli endpoint selezionano la massima priorità comune: 1000BASE-T Full-Duplex > 1000BASE-T Half-Duplex > 100BASE-TX Full-Duplex > 100BASE-TX Half-Duplex > 10BASE-T."
      ],
      "wrongReasons": "Non elegge server DHCP ({{opt:b}}); non riguarda Wi-Fi o password ({{opt:c}}); non riguarda bollette telefoniche ({{opt:d}})."
    },
    {
      "id": 250,
      "custom": true,
      "difficulty": "difficile",
      "title": "FSM di TCP: Chiusura Simultanea (Simultaneous Close)",
      "topic": "trasporto",
      "question": "Cosa accade nella Macchina a Stati Finiti (FSM) di TCP se entrambi gli host A e B decidono di chiudere la connessione inviando contemporaneamente un segmento FIN prima di ricevere quello dell'altro (chiusura simultanea)?",
      "options": [
        {
          "origKey": "a",
          "text": "Entrambi passano da ESTABLISHED a FIN_WAIT_1; alla ricezione del rispettivo FIN transitano nello stato CLOSING; dopo aver riscontrato l'ultimo ACK transitano in TIME_WAIT per 2 MSL prima della chiusura definitiva (CLOSED)."
        },
        {
          "origKey": "b",
          "text": "La connessione entra in deadlock irreversibile e il computer deve essere riavviato."
        },
        {
          "origKey": "c",
          "text": "I segmenti FIN vengono entrambi annullati e la connessione rimane aperta per sempre."
        },
        {
          "origKey": "d",
          "text": "Uno dei due host viene eletto master tramite estrazione casuale e impone la riapertura."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 9293 & Appunti TLC - Cap. 04 Sez. 10 (FSM di TCP)",
      "explanation": [
        "Nella chiusura ordinaria asimmetrica, un nodo va in <code>FIN_WAIT_1 -> FIN_WAIT_2 -> TIME_WAIT</code> e l'altro in <code>CLOSE_WAIT -> LAST_ACK -> CLOSED</code>.",
        "Nella <strong>chiusura simultanea</strong>: entrambi inviano <code>FIN</code> passando a <code>FIN_WAIT_1</code>.",
        "Ciascuno riceve il <code>FIN</code> del peer (invece dell'ACK atteso) e transita nello stato intermedio <strong><code>CLOSING</code></strong>, inviando il relativo ACK.",
        "Alla ricezione dell'ACK dell'altro host, entrambi transitano nello stato <strong><code>TIME_WAIT</code></strong> dove rimangono per $2\\text{MSL}$ prima di deallocare i socket."
      ],
      "wrongReasons": "La FSM di TCP è progettata formalmente per gestire la chiusura simultanea senza deadlock ({{opt:b}}); non annulla i FIN ({{opt:c}}); non esiste elezione di master in TCP ({{opt:d}})."
    },
    {
      "id": 251,
      "custom": true,
      "difficulty": "difficile",
      "title": "Opzione TCP Window Scale (RFC 7323)",
      "topic": "trasporto",
      "question": "Il campo Window Size nell'header standard di TCP è limitato a 16 bit (valore massimo 65535 byte). Per quale motivo è stata introdotta l'opzione Window Scale (RFC 7323) e come funziona?",
      "options": [
        {
          "origKey": "a",
          "text": "Per consentire a TCP di saturare collegamenti ad altissimo prodotto banda-ritardo (BDP > 64 kB): definisce durante il 3-way handshake un fattore di scorrimento esponenziale (shift) fino a 14 bit, moltiplicando il valore annunciato fino a un massimo di circa 1 Gbyte."
        },
        {
          "origKey": "b",
          "text": "Per ridurre le dimensioni dell'header TCP da 20 byte a 8 byte."
        },
        {
          "origKey": "c",
          "text": "Per cifrare la finestra di trasmissione contro attacchi man-in-the-middle."
        },
        {
          "origKey": "d",
          "text": "Per forzare il ricevitore ad accettare solo pacchetti di dimensione inferiore a 100 byte."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 7323 & Appunti TLC - Cap. 04",
      "explanation": [
        "Su una linea a $10\\unit{Gbit/s}$ con $RTT = 50\\unit{ms}$, il BDP vale oltre $62.5\\unit{MB}$.",
        "Con la finestra limitata a 16 bit ($65\\,535\\unit{byte}$), TCP non potrebbe mai superare un throughput di $65535 \\times 8 / 0.05 \\approx 10.4\\unit{Mbit/s}$ (meno dello $0.1\\%$ del link!).",
        "L'opzione <strong>Window Scale</strong> negozia nei pacchetti <code>SYN</code> un fattore di scala $S \\in [0, 14]$. Il valore reale della finestra diventa $W = \\text{WindowSize} \\times 2^S$, estendendo la finestra massima a $65535 \\times 2^{14} \\approx 1.07\\unit{GB}$."
      ],
      "wrongReasons": "Le opzioni estendono l'header, non lo riducono ({{opt:b}}); non ha scopi crittografici ({{opt:c}}); serve per finestre grandi, non piccole ({{opt:d}})."
    },
    {
      "id": 252,
      "custom": true,
      "difficulty": "difficile",
      "title": "Opzione TCP Selective Acknowledgment (SACK - RFC 2018)",
      "topic": "trasporto",
      "question": "Quale vantaggio critico offre l'opzione TCP SACK (Selective Acknowledgment) rispetto al tradizionale riscontro cumulativo standard?",
      "options": [
        {
          "origKey": "a",
          "text": "Permette al ricevitore di specificare nell'header TCP fino a 4 intervalli contigui di byte ricevuti correttamente fuori sequenza, consentendo al mittente di ritrasmettere unicamente i segmenti mancanti senza dover ritrasmettere l'intera finestra come in Go-Back-N."
        },
        {
          "origKey": "b",
          "text": "Sostituisce il protocollo IP con il protocollo ATM."
        },
        {
          "origKey": "c",
          "text": "Elimina l'algoritmo di Slow Start portando la finestra istantaneamente a 1000 pacchetti."
        },
        {
          "origKey": "d",
          "text": "Garantisce la consegna dei pacchetti anche se il cavo fisico viene tranciato."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 2018 & Appunti TLC - Cap. 04",
      "explanation": [
        "Con l'ACK cumulativo standard, se vanno persi i pacchetti 2 e 5 su una raffica di 10 pacchetti, il mittente sa solo che il pacchetto 2 manca. Se ritrasmette il 2, non sa se 3, 4, 6..10 sono arrivati, rischiando di dover ritrasmettere tutto (comportamento Go-Back-N).",
        "Con <strong>SACK (RFC 2018)</strong>, l'ACK cumulativo rimane al byte 2, ma l'header TCP contiene blocchi SACK: <code>[3..4]</code> e <code>[6..10]</code>.",
        "Il mittente identifica con certezza chirurgica che mancano solo i pacchetti 2 e 5 e ritrasmette unicamente quelli, risparmiando banda e abbattendo i tempi di ripristino."
      ],
      "wrongReasons": "Non riguarda ATM ({{opt:b}}); non elimina lo Slow Start ({{opt:c}}); non supera i guasti fisici permanenti ({{opt:d}})."
    },
    {
      "id": 253,
      "custom": true,
      "difficulty": "difficile",
      "title": "Controllo di Congestione: Confronto tra TCP Tahoe, Reno e NewReno",
      "topic": "trasporto",
      "question": "Come differisce la risposta alla ricezione di 3 ACK duplicati (Fast Retransmit) tra TCP Tahoe e TCP Reno?",
      "options": [
        {
          "origKey": "a",
          "text": "TCP Tahoe imposta ssthresh = CWND / 2, fa crollare CWND = 1 MSS e ricomincia da Slow Start; TCP Reno imposta ssthresh = CWND / 2, ritrasmette il segmento perso e applica Fast Recovery impostando CWND = ssthresh + 3 MSS, evitando il crollo dello Slow Start."
        },
        {
          "origKey": "b",
          "text": "TCP Tahoe aumenta la finestra a infinito, TCP Reno chiude la connessione."
        },
        {
          "origKey": "c",
          "text": "Entrambi reagiscono azzerando la finestra a 0 e attendendo 60 secondi."
        },
        {
          "origKey": "d",
          "text": "TCP Reno non supporta la ricezione di ACK duplicati."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 5681 (TCP Congestion Control) & Appunti TLC - Cap. 04 Sez. 13",
      "explanation": [
        "<strong>TCP Tahoe:</strong> sia su timeout sia su 3 ACK duplicati, azzera <code>CWND = 1 MSS</code> e riparte in Slow Start fino a <code>ssthresh</code>.",
        "<strong>TCP Reno:</strong> distingue tra perdita grave da timeout (in cui azzera a 1 MSS) e perdita isolata da 3 ACK duplicati (che indica che i pacchetti successivi continuano a fluire verso il ricevitore generando gli ACK duplicati).",
        "Su 3 ACK duplicati, Reno applica <strong>Fast Recovery</strong>: dimezza <code>ssthresh = CWND / 2</code>, pone <code>CWND = ssthresh + 3 MSS</code> e prosegue in <strong>Congestion Avoidance (AIMD)</strong> senza ripassare dallo Slow Start, massimizzando il throughput."
      ],
      "wrongReasons": "Tahoe crolla a 1 MSS, Reno dimezza a ssthresh ({{opt:b}}, {{opt:c}}); Reno è nato proprio per gestire i 3 ACK duplicati con Fast Recovery ({{opt:d}})."
    },
    {
      "id": 254,
      "custom": true,
      "difficulty": "medio",
      "title": "Meccanismo di Delayed ACK in TCP (RFC 1122)",
      "topic": "trasporto",
      "question": "In cosa consiste l'algoritmo di Delayed ACK implementato nei ricevitori TCP secondo la RFC 1122?",
      "options": [
        {
          "origKey": "a",
          "text": "Il ricevitore non invia immediatamente un ACK per ogni singolo segmento ricevuto, ma attende fino a un massimo di 200-500 ms per accorpare il riscontro con dati applicativi di ritorno (piggybacking) o riscontrare due segmenti consecutivi con un unico ACK cumulativo."
        },
        {
          "origKey": "b",
          "text": "Il ricevitore posticipa gli ACK di 24 ore per ridurre il consumo della batteria."
        },
        {
          "origKey": "c",
          "text": "Gli ACK vengono inviati solo dopo che l'utente ha cliccato un pulsante sul browser."
        },
        {
          "origKey": "d",
          "text": "Il ricevitore scarta tutti gli ACK arrivati in ritardo."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 1122 & Appunti TLC - Cap. 04",
      "explanation": [
        "L'algoritmo di <strong>Delayed ACK</strong> è progettato per dimezzare il numero di segmenti ACK puri scambiati nella rete:",
        "Quando riceve un segmento valido e in ordine, il ricevitore TCP ritarda l'invio dell'ACK (per un massimo di $200-500\\unit{ms}$).",
        "Se durante questa attesa arriva un secondo segmento valido, il ricevitore invia immediatamente un unico ACK cumulativo per entrambi.",
        "Se l'applicazione locale invia dati in risposta, l'ACK viene allegato nell'header del segmento dati (*piggybacking*)."
      ],
      "wrongReasons": "Ritardi di 24 ore provocherebbero continui timeout sul mittente ({{opt:b}}); è un meccanismo del kernel di trasporto trasparente all'utente ({{opt:c}}); l'ACK viene generato dal ricevitore ({{opt:d}})."
    },
    {
      "id": 255,
      "custom": true,
      "difficulty": "medio",
      "title": "Tassonomia delle Porte TCP e UDP (IANA)",
      "topic": "trasporto",
      "question": "Come sono suddivisi i numeri di porta a 16 bit (da 0 a 65535) secondo la classificazione ufficiale dello standard IANA?",
      "options": [
        {
          "origKey": "a",
          "text": "0–1023: Porte Well-Known (servizi di sistema standard come HTTP 80, HTTPS 443, DNS 53); 1024–49151: Porte Registrate (assegnate a specifiche applicazioni); 49152–65535: Porte Dinamiche o Effimere (assegnate temporaneamente dal SO ai client per connessioni in uscita)."
        },
        {
          "origKey": "b",
          "text": "0–100: Porte per Windows; 101–200: Porte per Linux; 201–65535: Porte per macOS."
        },
        {
          "origKey": "c",
          "text": "Tutte le porte da 0 a 65535 sono assegnate casualmente ad ogni avvio del server."
        },
        {
          "origKey": "d",
          "text": "Le porte pari sono riservate a TCP, quelle dispari a UDP."
        }
      ],
      "correctKey": "a",
      "refs": "IANA Service Name and Port Number Registry & Appunti TLC - Cap. 04",
      "explanation": [
        "I 16 bit dei campi porta sorgente/destinazione consentono $2^{16} = 65536$ porte:",
        "<strong>Well-Known (0–1023):</strong> riservate ai protocolli storici e fondamentali (SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, HTTPS 443); nei sistemi Unix richiedono permessi di amministratore (*root*).",
        "<strong>Registered (1024–49151):</strong> registrate presso IANA da sviluppatori e vendor per servizi specifici (es. MySQL 3306, PostgreSQL 5432).",
        "<strong>Dynamic/Private/Ephemeral (49152–65535):</strong> allocate dinamicamente dallo stack IP del client per le connessioni uscenti."
      ],
      "wrongReasons": "Non dipendono dal sistema operativo ({{opt:b}}); non sono tutte casuali ({{opt:c}}); i numeri di porta TCP e UDP sono spazi indipendenti ({{opt:d}})."
    },
    {
      "id": 256,
      "custom": true,
      "difficulty": "difficile",
      "title": "Il Flag TCP RST (Reset)",
      "topic": "trasporto",
      "question": "In quali circostanze uno stack TCP genera un segmento con il flag RST (Reset) impostato a 1?",
      "options": [
        {
          "origKey": "a",
          "text": "Quando riceve un segmento destinato a una porta su cui non vi è alcun processo in ascolto (porta chiusa), oppure quando si desidera abortire immediatamente una connessione in stato anomalo scartando i dati nei buffer senza eseguire il 4-way handshake."
        },
        {
          "origKey": "b",
          "text": "Solo quando il computer viene spento correttamente dal menu di avvio."
        },
        {
          "origKey": "c",
          "text": "Durante la normale fase di avvio del 3-way handshake."
        },
        {
          "origKey": "d",
          "text": "Quando tutti i pacchetti sono stati riscontrati con successo."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 9293 & Appunti TLC - Cap. 04",
      "explanation": [
        "Il flag <strong>RST (Reset)</strong> indica che la connessione deve essere terminata istantaneamente senza attendere riscontri né drenare i buffer.",
        "Casi tipici di emissione di un <code>RST</code>:",
        "1. Un host riceve un segmento <code>SYN</code> o dati indirizzati a una porta TCP dove nessun server ha invocato <code>listen()</code> (equivalente al messaggio ICMP *Port Unreachable* di UDP).",
        "2. Un'applicazione invoca la chiusura con opzione <code>SO_LINGER</code> impostata a timeout zero per liberare subito le risorse.",
        "3. Rilevamento di numeri di sequenza o stati totalmente incoerenti che violano la FSM di TCP."
      ],
      "wrongReasons": "Lo spegnimento pulito invia FIN ({{opt:b}}); l'handshake usa SYN e ACK ({{opt:c}}); il successo usa ACK ({{opt:d}})."
    },
    {
      "id": 257,
      "custom": true,
      "difficulty": "medio",
      "title": "Attacco SYN Flood e Meccanismo dei SYN Cookies",
      "topic": "trasporto",
      "question": "In che modo l'adozione dei SYN Cookies protegge un server TCP dagli attacchi di tipo SYN Flood (Denial of Service)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il server non alloca alcuna risorsa di memoria (Transmission Control Block) nella tabella delle connessioni semi-aperte alla ricezione del SYN: calcola l'Initial Sequence Number (ISN) come hash crittografico dei parametri del flusso e alloca la connessione solo quando riceve l'ACK finale contenente il cookie validato."
        },
        {
          "origKey": "b",
          "text": "Invia un cookie HTTP al browser dell'attaccante per tracciarne l'indirizzo di casa."
        },
        {
          "origKey": "c",
          "text": "Chiude tutte le porte del firewall a partire dalla porta 80."
        },
        {
          "origKey": "d",
          "text": "Raddoppia la memoria RAM fisica del server ad ogni richiesta ricevuta."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 4987 & Appunti TLC - Cap. 04",
      "explanation": [
        "In un attacco <strong>SYN Flood</strong>, l'attaccante invia valanghe di pacchetti <code>SYN</code> con indirizzi IP sorgente contraffatti (*spoofed*); il server alloca memoria nella coda delle connessioni semi-aperte (*SYN backlog*) e attende l'ACK, esaurendo in pochi secondi la memoria disponibile.",
        "Con i <strong>SYN Cookies</strong>, il server non salva nulla in memoria alla ricezione del <code>SYN</code>. Calcola invece il proprio sequence number iniziale <code>ISN</code> tramite un hash crittografico di (IP sorg, IP dest, porte, MSS e secret key).",
        "Quando (e solo se) arriva l'<code>ACK</code> finale del client, il server verifica che <code>ack_num - 1</code> coincida con l'hash crittografico: solo in quel momento alloca la memoria della connessione, sventando l'attacco DoS."
      ],
      "wrongReasons": "Non riguarda cookie HTTP ({{opt:b}}); non chiude le porte ({{opt:c}}); la RAM fisica non cresce magicamente ({{opt:d}})."
    },
    {
      "id": 258,
      "custom": true,
      "difficulty": "medio",
      "title": "Web Caching e Validazione Condizionale (HTTP Conditional GET)",
      "topic": "applicazione",
      "question": "Nel protocollo HTTP, come opera una richiesta condizionale (Conditional GET) per verificare se una risorsa presente nella cache locale del client o del proxy è ancora valida?",
      "options": [
        {
          "origKey": "a",
          "text": "Il client invia una richiesta GET allegando l'header If-Modified-Since o If-None-Match (ETag): se la risorsa non è cambiata, il server risponde con status 304 Not Modified con corpo del messaggio vuoto, evitando il re-invio dei dati."
        },
        {
          "origKey": "b",
          "text": "Il client cancella la cache e riscarica l'intero sito web ad ogni click."
        },
        {
          "origKey": "c",
          "text": "Il server invia una scansione antivirus dei dati memorizzati nel browser."
        },
        {
          "origKey": "d",
          "text": "La richiesta condizionale usa solo il metodo POST su porta 443."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 9110 (HTTP Semantics) & Appunti TLC - Cap. 05 Sez. 3",
      "explanation": [
        "La validazione condizionale evita di scaricare nuovamente risorse già presenti in cache.",
        "Il client memorizza il tag di versione dell'oggetto (<strong>ETag</strong>) o la data dell'ultimo aggiornamento (<strong>Last-Modified</strong>).",
        "Nella richiesta successiva, inserisce <code>If-None-Match: \"xyz\"</code> o <code>If-Modified-Since: ...</code>.",
        "Se la risorsa sul server è identica, il server risponde con <strong><code>304 Not Modified</code></strong> privo di body: il client usa la copia in cache, azzerando il consumo di banda."
      ],
      "wrongReasons": "La cache serve proprio a evitare di riscaricare tutto ({{opt:b}}); non fa scansioni antivirus ({{opt:c}}); è un metodo GET standard ({{opt:d}})."
    },
    {
      "id": 259,
      "custom": true,
      "difficulty": "difficile",
      "title": "HTTP/1.1 Chunked Transfer Encoding",
      "topic": "applicazione",
      "question": "Nel protocollo HTTP/1.1, quando e perché viene utilizzato l'header Transfer-Encoding: chunked?",
      "options": [
        {
          "origKey": "a",
          "text": "Quando la dimensione complessiva del corpo della risposta non è nota a priori al momento dell'inizio della trasmissione (es. contenuti generati dinamicamente o streaming), consentendo di inviare i dati suddivisi in blocchi (chunk) ciascuno preceduto dalla propria lunghezza in esadecimale e terminati da un chunk di dimensione zero."
        },
        {
          "origKey": "b",
          "text": "Per cifrare le transazioni bancarie con chiave RSA a 4096 bit."
        },
        {
          "origKey": "c",
          "text": "Solo quando il client è connesso tramite modem dial-up a 56 kbit/s."
        },
        {
          "origKey": "d",
          "text": "Per indicare che il server rifiuta la connessione a causa di un errore 500."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 9112 & Appunti TLC - Cap. 05",
      "explanation": [
        "Nelle connessioni persistenti HTTP/1.1, il client deve sapere dove finisce il corpo della risposta corrente per leggere la successiva.",
        "Normalmente si usa <code>Content-Length: N</code>. Tuttavia, per pagine generate dinamicamente da script o flussi video in tempo reale, il server non conosce in anticipo la dimensione finale $N$.",
        "Con <strong><code>Transfer-Encoding: chunked</code></strong>, il server invia i dati a pezzi: ogni pezzo è preceduto da una riga con la lunghezza in esadecimale (es. <code>1A3\\r\\n</code>), seguita dai dati. La trasmissione si conclude con un chunk vuoto: <code>0\\r\\n\\r\\n</code>."
      ],
      "wrongReasons": "Non riguarda la crittografia ({{opt:b}}); non è per modem 56k ({{opt:c}}); non indica rifiuto della connessione ({{opt:d}})."
    },
    {
      "id": 260,
      "custom": true,
      "difficulty": "medio",
      "title": "Tassonomia dei Codici di Stato HTTP (Status Codes)",
      "topic": "applicazione",
      "question": "Nel protocollo HTTP, qual è il significato delle 5 classi di codici di stato identificate dalla prima cifra numerica (1xx, 2xx, 3xx, 4xx, 5xx)?",
      "options": [
        {
          "origKey": "a",
          "text": "1xx: Informativo; 2xx: Successo dell'operazione; 3xx: Reindirizzamento (Redirection); 4xx: Errore imputabile al client (es. risorsa non trovata o non autorizzata); 5xx: Errore del server."
        },
        {
          "origKey": "b",
          "text": "1xx: Errore gravissimo; 2xx: Cavo staccato; 3xx: Password errata; 4xx: Pagina valida; 5xx: Download completato."
        },
        {
          "origKey": "c",
          "text": "La prima cifra indica il numero di hop IP percorsi dal pacchetto."
        },
        {
          "origKey": "d",
          "text": "I codici 4xx indicano sempre che il server è andato in crash hardware."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 9110 & Appunti TLC - Cap. 05",
      "explanation": [
        "Lo standard HTTP classifica formalmente i codici di stato a 3 cifre in base al primo carattere:",
        "<strong>1xx (Informational):</strong> richiesta ricevuta, prosecuzione (es. <code>101 Switching Protocols</code>).",
        "<strong>2xx (Successful):</strong> operazione completata con successo (es. <code>200 OK</code>, <code>204 No Content</code>).",
        "<strong>3xx (Redirection):</strong> sono necessarie ulteriori azioni per completare la richiesta (es. <code>301 Moved Permanently</code>, <code>304 Not Modified</code>).",
        "<strong>4xx (Client Error):</strong> la richiesta contiene errori sintattici o non può essere soddisfatta (es. <code>400 Bad Request</code>, <code>403 Forbidden</code>, <code>404 Not Found</code>).",
        "<strong>5xx (Server Error):</strong> il server ha fallito l'elaborazione di una richiesta valida (es. <code>500 Internal Server Error</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>)."
      ],
      "wrongReasons": "Le classificazioni ({{opt:b}}, {{opt:c}}, {{opt:d}}) sono prive di fondamento nello standard."
    },
    {
      "id": 261,
      "custom": true,
      "difficulty": "medio",
      "title": "DNS Caching e Ruolo del Campo TTL (Time-To-Live)",
      "topic": "applicazione",
      "question": "Nel Domain Name System (DNS), qual è il ruolo fondamentale del campo TTL (Time to Live) associato a ciascun Resource Record?",
      "options": [
        {
          "origKey": "a",
          "text": "Indica il tempo in secondi per cui il record può essere memorizzato e considerato valido nella cache locale dei resolver e dei server DNS ricorsivi prima di dover interrogare nuovamente il server autoritativo."
        },
        {
          "origKey": "b",
          "text": "Indica il numero massimo di router che il pacchetto DNS può attraversare prima di essere scartato."
        },
        {
          "origKey": "c",
          "text": "Indica la durata della sessione TCP aperta con il server web."
        },
        {
          "origKey": "d",
          "text": "Indica la data di scadenza del dominio registrato presso il registrar."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 1034, RFC 1035 & Appunti TLC - Cap. 05",
      "explanation": [
        "Il <strong>TTL dei Resource Record DNS</strong> è un intero a 32 bit espresso in <strong>secondi</strong>.",
        "Quando un server DNS locale interroga un server autoritativo e riceve un record (es. record A con <code>TTL = 3600</code>), memorizza l'associazione IP-Nome nella propria cache per 1 ora.",
        "Durante questo intervallo, qualsiasi altra richiesta per lo stesso dominio viene soddisfatta istantaneamente dalla cache locale senza generare traffico verso i server autoritativi o radice.",
        "<em>Attenzione:</em> da non confondere con il campo TTL dell'header IPv4, che rappresenta un conteggio di hop decrementato dai router."
      ],
      "wrongReasons": "Il conteggio di hop è il TTL dell'header IP, non del record DNS ({{opt:b}}); non riguarda connessioni TCP ({{opt:c}}); la scadenza del dominio è contrattuale/Whois, non il TTL ({{opt:d}})."
    },
    {
      "id": 262,
      "custom": true,
      "difficulty": "difficile",
      "title": "DNS su UDP vs DNS su TCP: Quando e Perché",
      "topic": "applicazione",
      "question": "Sebbene il DNS utilizzi prevalentemente il protocollo UDP sulla porta 53, in quali casi specifici interviene obbligatoriamente il protocollo TCP sulla stessa porta 53?",
      "options": [
        {
          "origKey": "a",
          "text": "Per le operazioni di Zone Transfer (AXFR) tra server DNS primari e secondari, e ogni volta che la risposta DNS supera i 512 byte (quando il server imposta il flag TC di troncamento indicando al client di riprovare su TCP)."
        },
        {
          "origKey": "b",
          "text": "Solo quando il client richiede l'indirizzo MAC di una stampante di rete."
        },
        {
          "origKey": "c",
          "text": "Solo quando l'host è collegato tramite cavo a fibre ottiche sottomarine."
        },
        {
          "origKey": "d",
          "text": "TCP viene usato solo per i domini che terminano con l'estensione .org."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 1035, RFC 5966 & Appunti TLC - Cap. 05",
      "explanation": [
        "Il DNS usa <strong>UDP/53</strong> per le normali query/risposte leggere (basso overhead e velocità a 1 RTT).",
        "Tuttavia, usa tassativamente <strong>TCP/53</strong> in due circostanze critiche:",
        "<strong>1. Zone Transfer (AXFR / IXFR):</strong> la replica dell'intero database di una zona tra server master e slave richiede affidabilità assoluta e trasferisce grandi volumi di record.",
        "<strong>2. Risposte troncate (> 512 byte):</strong> nelle specifiche originarie di UDP, le risposte DNS non potevano superare 512 byte. Se la risposta supera tale soglia, il server imposta il flag <code>TC = 1</code> (<em>Truncated</em>): il client scarta la risposta parziale e riapre una connessione su <strong>TCP</strong> per ricevere i dati completi."
      ],
      "wrongReasons": "Non c'entra con stampanti ({{opt:b}}); non dipende dal tipo di fibra ({{opt:c}}); non dipende dal TLD ({{opt:d}})."
    },
    {
      "id": 263,
      "custom": true,
      "difficulty": "medio",
      "title": "Protocolli di Posta Elettronica: SMTP vs POP3 vs IMAP",
      "topic": "applicazione",
      "question": "Qual è la distinzione funzionale corretta tra i protocolli applicativi di posta elettronica SMTP, POP3 e IMAP?",
      "options": [
        {
          "origKey": "a",
          "text": "SMTP è un protocollo di invio (push) usato per trasmettere email dal client al server e tra server; POP3 è un protocollo di accesso (pull) semplice che scarica le email in locale e le cancella dal server; IMAP è un protocollo di accesso avanzato che mantiene i messaggi e le cartelle sincronizzati sul server per accessi simultanei da più dispositivi."
        },
        {
          "origKey": "b",
          "text": "SMTP serve per scaricare la posta, POP3 per inviarla e IMAP per crittografarla."
        },
        {
          "origKey": "c",
          "text": "Tutti e tre i protocolli sono stati aboliti e sostituiti da ICMP per motivi di sicurezza."
        },
        {
          "origKey": "d",
          "text": "POP3 supporta lo streaming audio in tempo reale, SMTP no."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 5321 (SMTP), RFC 1939 (POP3), RFC 9051 (IMAP) & Appunti TLC - Cap. 05",
      "explanation": [
        "<strong>SMTP (Simple Mail Transfer Protocol):</strong> protocollo *push*; serve per inviare posta dal mittente al proprio server di posta (MTA) e per inoltrare i messaggi tra i server di posta su Internet fino al server del destinatario.",
        "<strong>POP3 (Post Office Protocol v3):</strong> protocollo *pull* minimalista; scarica i messaggi sulla macchina locale del client (*download-and-delete* o *download-and-keep*), senza sincronizzazione remota delle cartelle.",
        "<strong>IMAP (Internet Message Access Protocol):</strong> mantiene le email memorizzate permanentemente sul server organizzate in cartelle (*folders*); consente la visualizzazione, la marcatura di lettura e la sincronizzazione trasparente su smartphone, webmail e client desktop multipli."
      ],
      "wrongReasons": "Inverte invio e ricezione ({{opt:b}}); ICMP è un protocollo di rete per messaggi di controllo, non posta ({{opt:c}}); POP3 non fa streaming audio ({{opt:d}})."
    },
    {
      "id": 264,
      "custom": true,
      "difficulty": "medio",
      "title": "Estensioni MIME per la Posta Elettronica (RFC 2045-2049)",
      "topic": "applicazione",
      "question": "Poiché il protocollo SMTP originale è nato per trasferire solo testo ASCII a 7 bit con righe di lunghezza limitata, come consentono le estensioni MIME (Multipurpose Internet Mail Extensions) l'invio di allegati binari (immagini, PDF, audio)?",
      "options": [
        {
          "origKey": "a",
          "text": "Introducono appositi header (Content-Type, Content-Transfer-Encoding) e convertono i byte arbitrari dei file binari in sequenze di caratteri ASCII stampabili sicuri tramite algoritmi di codifica come Base64 o Quoted-Printable."
        },
        {
          "origKey": "b",
          "text": "Costringono il router di confine a stampare il file su carta."
        },
        {
          "origKey": "c",
          "text": "Sostituiscono l'indirizzo IP con l'indirizzo MAC del destinatario."
        },
        {
          "origKey": "d",
          "text": "Cancellano tutti i byte che non corrispondono a vocali italiane."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 2045, RFC 2046 & Appunti TLC - Cap. 05",
      "explanation": [
        "I server di posta storici scartavano o alteravano i byte con l'ottavo bit a 1 (non-ASCII).",
        "<strong>MIME (RFC 2045)</strong> risolve il problema senza modificare i server SMTP esistenti:",
        "1. Definisce il tipo di contenuto con l'header <code>Content-Type: image/jpeg; boundary=\"...\"</code>.",
        "2. Specifica la codifica con <code>Content-Transfer-Encoding: base64</code>: l'algoritmo **Base64** raggruppa i bit binari a blocchi di 6 bit e li mappa su 64 caratteri ASCII sicuri (A-Z, a-z, 0-9, +, /), permettendo a qualsiasi allegato binario di viaggiare indenne su SMTP."
      ],
      "wrongReasons": "Non stampa su carta ({{opt:b}}); non riguarda indirizzi IP/MAC ({{opt:c}}); non altera il contenuto escludendo consonanti ({{opt:d}})."
    },
    {
      "id": 265,
      "custom": true,
      "difficulty": "difficile",
      "title": "Modalità FTP Attiva (Active) vs Passiva (Passive) e Interazione con i Firewall",
      "topic": "applicazione",
      "question": "Nel protocollo FTP (File Transfer Protocol), qual è la differenza tra modalità Attiva e Passiva, e perché la modalità Passiva è indispensabile in presenza di NAT e firewall lato client?",
      "options": [
        {
          "origKey": "a",
          "text": "In modalità Attiva il server inizia la connessione dati collegandosi dalla porta 20 verso una porta del client (che viene bloccata dai firewall del client); in modalità Passiva (PASV) è sempre il client a prendere l'iniziativa aprendo entrambe le connessioni (controllo e dati) verso porte aperte dal server, attraversando senza problemi firewall e NAT."
        },
        {
          "origKey": "b",
          "text": "In modalità Attiva il server scarica file solo di notte, in Passiva solo di giorno."
        },
        {
          "origKey": "c",
          "text": "La modalità Passiva non richiede credenziali di autenticazione."
        },
        {
          "origKey": "d",
          "text": "In modalità Attiva si usa UDP, in modalità Passiva si usa TCP."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 959 & Appunti TLC - Cap. 05",
      "explanation": [
        "FTP usa due canali TCP distinti: **Controllo** (porta 21) e **Dati**.",
        "<strong>FTP Attivo:</strong> il client apre la connessione di controllo (porta 21) e comunica con il comando <code>PORT</code> una propria porta effimera $N$. Il server tenta poi di aprire una connessione dati <em>da fuori verso dentro</em> partendo dalla propria porta 20 verso la porta $N$ del client. I firewall e i router NAT del client bloccano questa connessione in ingresso non richiesta.",
        "<strong>FTP Passivo (PASV):</strong> il client invia il comando <code>PASV</code>. Il server apre una porta effimera casuale $P$ e ne comunica l'IP e la porta al client. È quindi il <strong>client</strong> a iniziare la connessione dati verso il server (*outbound connection*), consentita naturalmente da firewall e NAT."
      ],
      "wrongReasons": "Non riguarda l'orario ({{opt:b}}); entrambe richiedono autenticazione ({{opt:c}}); entrambe usano connessioni TCP ({{opt:d}})."
    },
    {
      "id": 266,
      "custom": true,
      "difficulty": "difficile",
      "title": "Messaggi ICMP Redirect e Destination Unreachable",
      "topic": "rete",
      "question": "Qual è il significato e la funzione specifica dei messaggi ICMP Redirect (Tipo 5) e ICMP Destination Unreachable (Tipo 3)?",
      "options": [
        {
          "origKey": "a",
          "text": "ICMP Redirect viene inviato da un router per notificare all'host sorgente che esiste un router alternativo più efficiente sulla stessa sottorete locale per raggiungere la destinazione; ICMP Destination Unreachable segnala che il datagramma non è recapitato (es. per rete non raggiungibile, host spento o porta UDP chiusa)."
        },
        {
          "origKey": "b",
          "text": "ICMP Redirect serve a crittografare i file temporanei del browser."
        },
        {
          "origKey": "c",
          "text": "ICMP Destination Unreachable viene inviato solo quando il cavo sottomarino è scollegato."
        },
        {
          "origKey": "d",
          "text": "Entrambi sono comandi proprietari di Microsoft Windows che non fanno parte dello standard IP."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 792 & Appunti TLC - Cap. 02 & Cap. 04",
      "explanation": [
        "<strong>ICMP (Internet Control Message Protocol, RFC 792):</strong>",
        "<strong>ICMP Redirect (Tipo 5):</strong> se un host invia un pacchetto al Default Gateway $R_1$, ma $R_1$ si rende conto che il percorso ottimale per raggiungere la destinazione prevede l'inoltro al router $R_2$ presente sulla <em>stessa sottorete locale dell'host</em>, inoltra il pacchetto a $R_2$ e invia un ICMP Redirect all'host affinché aggiorni la propria tabella locale per inviare i pacchetti futuri direttamente a $R_2$.",
        "<strong>ICMP Destination Unreachable (Tipo 3):</strong> notifica errori di consegna: Codice 0 (Rete irraggiungibile), Codice 1 (Host irraggiungibile), Codice 3 (Porta irraggiungibile, tipica di UDP su porta chiusa)."
      ],
      "wrongReasons": "Non crittografa file ({{opt:b}}); non riguarda solo cavi sottomarini ({{opt:c}}); sono standard IETF definiti nella RFC 792 ({{opt:d}})."
    },
    {
      "id": 267,
      "custom": true,
      "difficulty": "medio",
      "title": "Funzionamento dell'Utility Traceroute e TTL IP",
      "topic": "rete",
      "question": "Come riesce il comando traceroute a determinare la sequenza di tutti i router attraversati lungo il cammino verso una destinazione?",
      "options": [
        {
          "origKey": "a",
          "text": "Invia una serie di pacchetti (UDP o ICMP Echo) impostando il campo Time-To-Live (TTL) dell'header IP progressivamente a 1, 2, 3...: ogni router i-esimo decrementa il TTL a 0, scarta il pacchetto e restituisce alla sorgente un messaggio di errore ICMP Time Exceeded (Tipo 11), rivelando il proprio indirizzo IP."
        },
        {
          "origKey": "b",
          "text": "Interroga un satellite GPS che fotografa la rotta dei cavi in fibra ottica."
        },
        {
          "origKey": "c",
          "text": "Legge una tabella segreta salvata nel BIOS della scheda madre."
        },
        {
          "origKey": "d",
          "text": "Costringe tutti i router della Terra a riavviarsi in sequenza."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 792 & Appunti TLC - Cap. 01 Sez. 2 / Cap. 02",
      "explanation": [
        "Il meccanismo di <strong>traceroute</strong> è una delle applicazioni più eleganti dell'architettura IP:",
        "1. Invia un pacchetto con <code>TTL = 1</code>: il primo router decrementa il TTL a 0, scarta il pacchetto e invia indietro un messaggio <strong><code>ICMP Time Exceeded (Type 11, Code 0)</code></strong>; l'IP sorgente di questo messaggio identifica il 1° router.",
        "2. Invia con <code>TTL = 2</code>: supera il primo router ed è scartato dal secondo, che risponde con ICMP Time Exceeded, rivelando il 2° router.",
        "3. Il procedimento prosegue finché il pacchetto raggiunge la destinazione finale (che risponde con ICMP Echo Reply o ICMP Port Unreachable se su porta UDP casuale chiusa)."
      ],
      "wrongReasons": "Non usa satelliti GPS per i router IP ({{opt:b}}); non è una tabella nel BIOS ({{opt:c}}); non riavvia i router ({{opt:d}})."
    },
    {
      "id": 268,
      "custom": true,
      "difficulty": "medio",
      "title": "Il Ruolo del DHCP Relay Agent nelle Reti Complesse",
      "topic": "rete",
      "question": "Poiché i messaggi DHCPDISCOVER sono inviati in broadcast di Livello 2 e Livello 3 e i router non inoltrano il traffico broadcast tra sottoreti diverse, come fa un singolo server DHCP centralizzato a configurare host situati in sottoreti multiple?",
      "options": [
        {
          "origKey": "a",
          "text": "Tramite un DHCP Relay Agent configurato sul router di ciascuna sottorete locale, che intercetta i pacchetti broadcast DHCP dei client, li incapsula in normali pacchetti unicast instradabili e li inoltra direttamente all'indirizzo IP del server DHCP centrale."
        },
        {
          "origKey": "b",
          "text": "È obbligatorio installare un server DHCP hardware fisico separato per ogni singolo computer collegato."
        },
        {
          "origKey": "c",
          "text": "Configurando tutti gli host con lo stesso indirizzo MAC per condividere l'IP."
        },
        {
          "origKey": "d",
          "text": "I router inoltrano sempre tutti i pacchetti broadcast sull'intera rete mondiale di Internet."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 2131 (DHCP) & Appunti TLC - Cap. 02",
      "explanation": [
        "Quando un host si connette, non ha un IP e invia un <code>DHCPDISCOVER</code> in broadcast limitato (<code>255.255.255.255</code>).",
        "I router bloccano tassativamente i pacchetti broadcast per non saturare la rete.",
        "Per evitare di dover posizionare un server DHCP in ogni singola LAN, il router locale agisce da <strong>DHCP Relay Agent (RFC 1542 / RFC 2131)</strong>: riceve il broadcast sulla porta UDP 67, inserisce l'indirizzo della sottorete locale nel campo <code>giaddr</code> del messaggio DHCP e lo invia in **unicast** attraverso la rete al server DHCP aziendale, che risponde con l'offerta appropriata."
      ],
      "wrongReasons": "Non serve un server fisico per ogni computer ({{opt:b}}); condividere il MAC causerebbe collisioni e conflitti gravissimi ({{opt:c}}); i router bloccano i broadcast, non li propagano su Internet ({{opt:d}})."
    },
    {
      "id": 269,
      "title": "Ritardo di Propagazione nei Mezzi Trasmissivi",
      "topic": "fondamenti",
      "question": "Quale tra le seguenti affermazioni descrive correttamente il ritardo di propagazione (d_prop) di un segnale lungo un collegamento fisico?",
      "options": [
        {
          "origKey": "a",
          "text": "Dipende esclusivamente dalla lunghezza fisica del collegamento e dalla velocità di propagazione del segnale nel mezzo trasmissivo (d_prop = d / s), ed è del tutto indipendente dalla dimensione del pacchetto e dal bit-rate della linea."
        },
        {
          "origKey": "b",
          "text": "Aumenta linearmente al crescere della lunghezza del pacchetto in bit e diminuisce proporzionalmente aumentando la velocità di trasmissione (bit-rate) dell'interfaccia di rete."
        },
        {
          "origKey": "c",
          "text": "Dipende dal numero di pacchetti presenti nella coda del router di ingresso e cresce in modo asintotico quando l'intensità di traffico si avvicina a 1."
        },
        {
          "origKey": "d",
          "text": "È sempre identico alla velocità della luce nel vuoto (3 × 10^8 m/s) in qualsiasi mezzo trasmissivo, inclusi doppino in rame e fibra ottica."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 1.3 · Ritardi nelle Reti a Commutazione di Pacchetto",
      "explanation": [
        "Il ritardo di propagazione è il tempo impiegato da un singolo bit per percorrere fisicamente la distanza d tra due nodi adiacenti alla velocità di propagazione s del mezzo (tipicamente circa 2 × 10^8 m/s in fibra ottica o rame). Non dipende né dalla lunghezza L del pacchetto né dal bit-rate R dell'interfaccia."
      ],
      "wrongReasons": {
        "b": "La dipendenza da L/R caratterizza il ritardo di trasmissione (d_trans), non quello di propagazione.",
        "c": "Il comportamento legato alla lunghezza della coda e all'intensità di traffico ρ descrive il ritardo di accodamento (d_queue).",
        "d": "Nei mezzi guidati come rame e fibra ottica la velocità di propagazione è inferiore a c (circa 2/3 di c, ovvero ~2 × 10^8 m/s) a causa dell'indice di rifrazione del mezzo."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 270,
      "title": "Significato Fisico della Capacità di Shannon",
      "topic": "fondamenti",
      "question": "Quale di queste affermazioni è corretta in base alla formula di Shannon C = B log₂(S/N + 1)?",
      "options": [
        {
          "origKey": "a",
          "text": "La capacità C di un canale AWGN individua la massima velocità di trasmissione per la quale è possibile trasmettere in modalità a commutazione di circuito; per velocità più alte bisogna usare la tecnica di commutazione di pacchetto."
        },
        {
          "origKey": "b",
          "text": "La capacità C di un canale AWGN è la massima velocità di trasmissione per la quale è possibile trasmettere informazione senza errori dati B, S e N."
        },
        {
          "origKey": "c",
          "text": "La velocità di trasmissione è pari a C/2 perché bisogna usare un codice per correggere gli errori residui."
        },
        {
          "origKey": "d",
          "text": "La velocità di trasmissione è sempre maggiore della capacità C di un canale AWGN per garantire che esista un meccanismo per il recupero dei bit errati in ricezione."
        }
      ],
      "correctKey": "b",
      "refs": "Teorema della codifica di canale di Shannon / Slide 1.2",
      "explanation": [
        "Il teorema di codifica di canale di Shannon stabilisce che, per qualsiasi tasso di trasmissione R &lt; C, esiste una schema di codifica di canale che consente di trasmettere informazione con probabilità di errore arbitrariamente piccola. Al contrario, per R &gt; C non esiste alcuna codifica in grado di rendere arbitrariamente piccola la probabilità di errore."
      ],
      "wrongReasons": {
        "a": "La capacità di Shannon è un limite fisico di livello trasmissivo indipendente dalla tecnica di commutazione adottata (circuito o pacchetto): nessuna commutazione può superare il limite fisico C.",
        "c": "Il fattore 1/2 è arbitrario: i moderni codici a correzione d'errore (es. Turbo, LDPC, codici polari) permettono di avvicinarsi arbitrariamente a C, non solo a C/2.",
        "d": "Al contrario, superare C rende fisicamente impossibile la trasmissione affidabile: la velocità effettiva di informazione deve essere inferiore (o al limite uguale) a C."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 271,
      "title": "Organizzazione Gerarchica degli ISP (Falsa)",
      "topic": "fondamenti",
      "question": "A livello globale Internet è organizzata attraverso enti che si chiamano Internet Service Provider (ISP). Selezionare la risposta sbagliata:",
      "options": [
        {
          "origKey": "a",
          "text": "Un ISP di livello gerarchico inferiore deve sempre avere una relazione con un ISP di livello superiore."
        },
        {
          "origKey": "b",
          "text": "ISP dello stesso livello gerarchico possono stipulare contratti di peering e scambiare traffico senza oneri economici."
        },
        {
          "origKey": "c",
          "text": "Esistono diversi livelli gerarchici di ISP, chiamati Tier: gli ISP di livello gerarchico più alto sono Tier 1."
        },
        {
          "origKey": "d",
          "text": "Tutti gli ISP sono tra loro pari e definiscono una rete logicamente piatta."
        }
      ],
      "correctKey": "d",
      "refs": "Struttura gerarchica di Internet / ISP Tier 1-2-3 / Slide 1.2",
      "explanation": [
        "L'affermazione falsa (quindi la risposta da selezionare) è che tutti gli ISP siano tra loro pari in una rete piatta. In realtà Internet ha una struttura gerarchica (e quasi-gerarchica) basata su relazioni cliente-fornitore (transit) tra livelli diversi (Tier 3, Tier 2, Tier 1) e accordi di peering tra ISP di pari livello."
      ],
      "wrongReasons": {
        "a": "Questa affermazione è vera nel modello gerarchico di Internet: per raggiungere la connettività globale, un ISP di livello inferiore acquista servizio di transito da uno o più ISP di livello superiore.",
        "b": "Questa affermazione è vera: gli accordi di settlement-free peering permettono a ISP di pari livello con volumi di traffico bilanciati di scambiare traffico direttamente senza pagarsi a vicenda.",
        "c": "Questa affermazione è vera: la tassonomia standard suddivide gli ISP in Tier, con i Tier 1 al vertice della gerarchia che raggiungono tutta Internet esclusivamente tramite peering tra loro."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 272,
      "title": "Origini di ARPANET e Commutazione di Pacchetto",
      "topic": "fondamenti",
      "question": "Alla fine degli anni '60, il progetto ARPANET introdusse la commutazione di pacchetto in alternativa alla commutazione di circuito telefonica. Quali furono le motivazioni tecniche fondamentali di questa scelta?",
      "options": [
        {
          "origKey": "a",
          "text": "Garantire un ritardo di trasferimento rigorosamente costante per le chiamate vocali interattive e riservare banda dedicata a ciascuna coppia di calcolatori."
        },
        {
          "origKey": "b",
          "text": "Eliminare completamente la necessità di buffer nei nodi intermedi (IMP) e impedire la perdita di dati durante la trasmissione."
        },
        {
          "origKey": "c",
          "text": "Condividere in modo efficiente collegamenti costosi per traffico dati di tipo intermittente (bursty) e aumentare la resilienza della rete instradando i pacchetti su percorsi alternativi in caso di guasto."
        },
        {
          "origKey": "d",
          "text": "Sostituire i protocolli a livelli con un unico protocollo monolitico che gestisse direttamente sia la modulazione fisica sia l'interfaccia utente."
        }
      ],
      "correctKey": "c",
      "refs": "Storia di Internet / ARPANET / Slide 1.2",
      "explanation": [
        "Il traffico generato dai calcolatori è tipicamente a raffiche (bursty): riservare un circuito dedicato comporterebbe un enorme spreco di risorse costose durante i lunghi periodi di inattività. Inoltre, la commutazione di pacchetto (ispirata dagli studi di Baran, Davies e Kleinrock) permette di reinstradare dinamicamente i pacchetti attorno a nodi o collegamenti guasti senza dover abbattere e ricostruire circuiti fisici."
      ],
      "wrongReasons": {
        "a": "Ritardo costante e banda riservata sono caratteristiche della commutazione di circuito, non della commutazione di pacchetto.",
        "b": "Al contrario, la commutazione di pacchetto store-and-forward richiede necessariamente buffer nei nodi intermedi (IMP) e può subire perdite di pacchetti per congestione.",
        "d": "ARPANET e la successiva evoluzione verso TCP/IP hanno invece promosso un'architettura modulare a livelli, non un protocollo monolitico."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 273,
      "title": "Ruolo dell'IETF e dei Documenti RFC",
      "topic": "fondamenti",
      "question": "Nel processo di standardizzazione di Internet, qual è il ruolo dell'IETF (Internet Engineering Task Force) e cosa rappresentano i documenti RFC (Request for Comments)?",
      "options": [
        {
          "origKey": "a",
          "text": "L'IETF è l'organismo aperto che sviluppa e standardizza i protocolli della suite TCP/IP; le RFC sono la serie ufficiale di documenti tecnici che includono sia gli standard di Internet sia specifiche informative o sperimentali."
        },
        {
          "origKey": "b",
          "text": "L'IETF è un'agenzia governativa statunitense che assegna gli indirizzi IP pubblici, mentre le RFC sono norme giuridicamente vincolanti approvate esclusivamente dagli Stati membri."
        },
        {
          "origKey": "c",
          "text": "L'IETF standardizza esclusivamente i livelli Fisico e Data Link delle reti locali, mentre le RFC descrivono solo le interfacce elettriche dei connettori di rete."
        },
        {
          "origKey": "d",
          "text": "Le RFC sono bozze provvisorie che vengono eliminate non appena un protocollo viene approvato dall'IETF e convertito in uno standard ISO."
        }
      ],
      "correctKey": "a",
      "refs": "Standardizzazione di Internet / IETF e RFC / Slide 1.2",
      "explanation": [
        "L'IETF (Internet Engineering Task Force) coordina l'evoluzione ingegneristica dei protocolli Internet basandosi sul consenso tecnico aperto e su implementazioni funzionanti ('rough consensus and running code'). Le RFC (Request for Comments) costituiscono l'archivio permanente dei documenti tecnici di Internet, suddivisi in categorie quali Standards Track, Best Current Practice, Informational ed Experimental."
      ],
      "wrongReasons": {
        "b": "L'assegnazione degli indirizzi IP fa capo a IANA/ICANN e ai RIR (es. RIPE NCC), non all'IETF; inoltre le RFC non sono leggi governative ma standard tecnici adottati su base consensuale.",
        "c": "I livelli Fisico e Data Link delle LAN (Ethernet, Wi-Fi) sono standardizzati principalmente dall'IEEE (famiglia 802), mentre l'IETF si concentra sui livelli Rete, Trasporto e Applicazione di Internet.",
        "d": "Una RFC pubblicata non viene mai eliminata né convertita in standard ISO: mantiene permanentemente il proprio numero e può eventualmente essere resa obsoleta da una RFC successiva."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 274,
      "title": "Principio End-to-End nella Progettazione di Internet",
      "topic": "fondamenti",
      "question": "Uno dei pilastri architetturali di Internet è il cosiddetto principio 'end-to-end'. Quale filosofia progettuale esprime questo principio?",
      "options": [
        {
          "origKey": "a",
          "text": "Ogni router nel nucleo della rete deve mantenere lo stato di tutte le connessioni applicative attive per garantire il recupero immediato degli errori ad ogni singolo hop."
        },
        {
          "origKey": "b",
          "text": "Le funzioni complesse come il trasferimento affidabile, il riordinamento e il controllo di flusso vanno implementate agli estremi (end-system), mantenendo il nucleo della rete il più semplice e veloce possibile."
        },
        {
          "origKey": "c",
          "text": "Tutti i protocolli di rete devono stabilire un collegamento fisico diretto punto-punto tra mittente e destinatario senza attraversare dispositivi intermedi."
        },
        {
          "origKey": "d",
          "text": "Le applicazioni possono comunicare esclusivamente con host appartenenti alla stessa rete locale, delegando ai router la traduzione semantica dei messaggi applicativi."
        }
      ],
      "correctKey": "b",
      "refs": "Principio End-to-End (Saltzer, Reed, Clark) / Architettura di Internet / Slide 1.2-1.3",
      "explanation": [
        "Il principio end-to-end ('stupid network, smart edges') stabilisce che funzioni come il recupero degli errori, l'ordinamento dei dati e la crittografia end-to-end possono essere garantite completamente solo dagli host terminali. Implementarle nel nucleo della rete introdurrebbe complessità, stato e rallentamenti inutili per tutte le applicazioni, comprese quelle che non le richiedono."
      ],
      "wrongReasons": {
        "a": "Mantenere stato per-connessione in ogni router del nucleo viola frontalmente il principio end-to-end e compromette la scalabilità di Internet.",
        "c": "Il principio end-to-end riguarda la collocazione logica delle funzioni protocollari negli host terminali, non l'assenza di nodi intermedi o collegamenti fisici diretti.",
        "d": "Al contrario, i router del nucleo operano al livello di rete (IP) e restano completamente agnostici rispetto alla semantica dei protocolli applicativi."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 275,
      "title": "Organismi di Standardizzazione nelle Reti",
      "topic": "fondamenti",
      "question": "Quale delle seguenti associazioni tra ente di standardizzazione internazionale e relativo ambito principale di competenza nelle reti di telecomunicazioni è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "IEEE: protocolli applicativi Web (HTTP/DNS); IETF: standard LAN Ethernet e Wi-Fi; ITU-T: modello di riferimento OSI."
        },
        {
          "origKey": "b",
          "text": "ISO: assegnazione dei nomi di dominio DNS; IETF: reti ottiche SDH/SONET; IEEE: protocollo IPv6."
        },
        {
          "origKey": "c",
          "text": "IETF: protocolli Internet (TCP/IP, HTTP, DNS); IEEE: reti locali e metropolitane (famiglia 802 come Ethernet e Wi-Fi); ISO: modello di riferimento OSI; ITU-T: standard per telecomunicazioni pubbliche e reti telefoniche/ottiche."
        },
        {
          "origKey": "d",
          "text": "ITU-T: linguaggio HTML e fogli di stile CSS; ISO: protocolli di routing BGP e OSPF; IEEE: indirizzamento IPv4."
        }
      ],
      "correctKey": "c",
      "refs": "Organismi di standardizzazione (IETF, IEEE, ISO, ITU-T) / Slide 1.2-1.3",
      "explanation": [
        "Nel panorama delle telecomunicazioni ogni organismo ha un perimetro ben definito: l'IETF cura la suite Internet (RFC per IP, TCP, UDP, HTTP, DNS), l'IEEE standardizza i livelli Fisico e Data Link della famiglia 802 (802.3 Ethernet, 802.11 Wi-Fi), l'ISO ha definito il modello di riferimento OSI a 7 livelli, e l'ITU-T (agenzia ONU) cura gli standard per reti pubbliche di telecomunicazione, telefonia e trasporto ottico."
      ],
      "wrongReasons": {
        "a": "Scambia completamente i ruoli di IEEE (che cura Ethernet/Wi-Fi, non HTTP/DNS), IETF (che cura TCP/IP, non 802) e ITU-T/ISO.",
        "b": "L'assegnazione dei nomi DNS è coordinata da ICANN/IANA, mentre IPv6 è standardizzato dall'IETF, non dall'IEEE.",
        "d": "HTML e CSS sono standardizzati dal W3C (e WHATWG), mentre BGP, OSPF e IPv4 sono standard dell'IETF."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 276,
      "title": "Ruolo di IXP e PoP nella Struttura di Internet",
      "topic": "fondamenti",
      "question": "Nell'infrastruttura globale di Internet, quale distinzione descrive correttamente un PoP (Point of Presence) rispetto a un IXP (Internet Exchange Point)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il PoP è un protocollo di posta elettronica per scaricare i messaggi, mentre l'IXP è un protocollo di instradamento tra router di bordo."
        },
        {
          "origKey": "b",
          "text": "Il PoP collega esclusivamente ISP Tier 1 tramite fibra sottomarina, mentre l'IXP è il modem domestico installato presso l'utente finale."
        },
        {
          "origKey": "c",
          "text": "PoP e IXP sono sinonimi che indicano entrambi un data center privato di proprietà di un singolo fornitore di contenuti."
        },
        {
          "origKey": "d",
          "text": "Un PoP è un insieme di router appartenenti a un ISP fornitore presso cui gli ISP clienti si collegano per acquistare transito, mentre un IXP è un punto di interscambio condiviso dove più ISP si interconnettono direttamente in peering."
        }
      ],
      "correctKey": "d",
      "refs": "Struttura di Internet: PoP, IXP, Peering e Transit / Slide 1.2",
      "explanation": [
        "Un Point of Presence (PoP) è una sede fisica contenente router di un ISP fornitore (ad esempio Tier 1 o Tier 2) dove gli ISP clienti o grandi aziende possono collegarsi per ottenere accesso/transito. Un Internet Exchange Point (IXP, come il MIX di Milano) è invece un'infrastruttura fisica neutrale (tipicamente basata su switch ad alta velocità) in cui più ISP e content provider si incontrano per stabilire accordi di peering diretto, riducendo costi di transito e latenza."
      ],
      "wrongReasons": {
        "a": "Confonde il PoP (Point of Presence) infrastrutturale con il protocollo applicativo POP3 (Post Office Protocol) e attribuisce erroneamente all'IXP la natura di protocollo di routing.",
        "b": "I PoP sono presenti in molteplici città anche per ISP Tier 2 e regionali, mentre l'IXP è una grande infrastruttura di interconnessione tra reti autonome, non un apparato domestico.",
        "c": "I due termini indicano infrastrutture con ruoli e modelli economici distinti: punto di accesso di un singolo ISP (PoP) contro punto di incontro multi-operatore per il peering (IXP)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 277,
      "title": "Reti dei Content Provider e Multi-Homing",
      "topic": "fondamenti",
      "question": "Nell'evoluzione moderna della topologia di Internet, come interagiscono le reti private dei grandi Content Provider (es. Google, Meta, Netflix) con la gerarchia degli ISP, e cosa si intende per 'multi-homing'?",
      "options": [
        {
          "origKey": "a",
          "text": "I grandi Content Provider realizzano reti dorsali private e si connettono direttamente a ISP di livello inferiore e IXP per ridurre latenza e costi di transito; il multi-homing consiste nel collegare un ISP (o organizzazione) a due o più ISP fornitori per ridondanza e ottimizzazione."
        },
        {
          "origKey": "b",
          "text": "I Content Provider sono obbligati per regolamento IETF a far transitare tutto il proprio traffico attraverso almeno due ISP Tier 1; il multi-homing indica l'uso contemporaneo di IPv4 e IPv6 sullo stesso host."
        },
        {
          "origKey": "c",
          "text": "I Content Provider sostituiscono gli ISP di accesso fornendo direttamente la connessione domestica DSL a tutti gli utenti; il multi-homing consiste nell'assegnare più indirizzi MAC alla stessa scheda Ethernet."
        },
        {
          "origKey": "d",
          "text": "Il multi-homing è vietato agli ISP Tier 2 e Tier 3 per preservare la struttura ad albero puro di Internet, mentre i Content Provider operano esclusivamente tramite peering con un singolo ISP Tier 1."
        }
      ],
      "correctKey": "a",
      "refs": "Evoluzione della topologia di Internet / Content Provider Networks / Slide 1.2",
      "explanation": [
        "Per avvicinare i contenuti agli utenti finali, ridurre i costi di transito pagati ai Tier 1 e controllare la qualità del servizio, i grandi Content Provider costruiscono reti private globali e stabiliscono connessioni dirette (peering o cache locali) presso gli IXP e gli ISP di accesso. Il multi-homing, inoltre, rompe la gerarchia puramente ad albero consentendo a un ISP (o azienda) di connettersi a più fornitori contemporaneamente per aumentare l'affidabilità e scegliere percorsi più convenienti."
      ],
      "wrongReasons": {
        "b": "Non esiste alcun obbligo IETF di transitare dai Tier 1 (anzi, il bypass dei Tier 1 è il motivo principale delle reti dei Content Provider); l'uso simultaneo di IPv4 e IPv6 si chiama dual-stack, non multi-homing.",
        "c": "I Content Provider generalmente non sostituiscono gli ISP di accesso dell'ultimo miglio, e il multi-homing riguarda la connettività multipla verso più ISP, non gli indirizzi MAC.",
        "d": "Il multi-homing è una pratica diffusissima proprio tra ISP Tier 2, Tier 3 e grandi aziende per evitare un singolo punto di guasto."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 278,
      "title": "Reti di Accesso: Mezzi Dedicati vs Condivisi",
      "topic": "fondamenti",
      "question": "Confrontando le principali tecnologie di rete di accesso residenziale (DSL, HFC su cavo coassiale, FTTH PON e Wi-Fi), quale affermazione descrive correttamente la condivisione del mezzo trasmissivo?",
      "options": [
        {
          "origKey": "a",
          "text": "Nell'accesso HFC (Hybrid Fiber-Coax) ogni abitazione dispone di un cavo coassiale dedicato fino alla centrale, mentre nell'accesso DSL la linea in rame è condivisa tra tutto il quartiere."
        },
        {
          "origKey": "b",
          "text": "Nell'accesso DSL il doppino telefonico fino al DSLAM è dedicato al singolo utente, mentre nell'accesso HFC e nelle reti wireless locali il mezzo trasmissivo è condiviso tra più utenti della stessa area."
        },
        {
          "origKey": "c",
          "text": "Tutte le reti in fibra ottica FTTH utilizzano esclusivamente un mezzo broadcast wireless nell'ultimo tratto per collegare l'edificio alla centrale."
        },
        {
          "origKey": "d",
          "text": "Nelle reti di accesso residenziali la velocità in upstream (dall'utente alla rete) è sempre strettamente superiore a quella in downstream (dalla rete all'utente)."
        }
      ],
      "correctKey": "b",
      "refs": "Reti di accesso (DSL, HFC, FTTH, Wireless) / Slide 1.2",
      "explanation": [
        "Nel DSL (Digital Subscriber Line) il doppino telefonico in rame tra l'abitazione e il DSLAM in centrale è un collegamento dedicato al singolo abbonato. Al contrario, nelle reti HFC (cavo coassiale condiviso fino al nodo ottico di quartiere) e nelle reti wireless (Wi-Fi/cellulari), più utenti condividono lo stesso mezzo trasmissivo e competono per la capacità disponibile."
      ],
      "wrongReasons": {
        "a": "Inverte esattamente le due architetture: è il DSL ad avere un doppino dedicato fino al DSLAM, mentre l'HFC usa un mezzo coassiale condiviso tra decine o centinaia di abitazioni.",
        "c": "FTTH significa 'Fiber To The Home': la fibra ottica arriva fisicamente fino all'abitazione dell'utente, senza tratte wireless nell'ultimo miglio.",
        "d": "Nella maggior parte delle tecnologie residenziali (ADSL, VDSL, HFC, GPON) l'accesso è asimmetrico con banda maggiore in downstream, poiché gli utenti scaricano generalmente più dati di quanti ne inviino."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 279,
      "title": "Fasi e Proprietà della Commutazione di Circuito",
      "topic": "fondamenti",
      "question": "Quale delle seguenti affermazioni caratterizza correttamente il funzionamento della commutazione di circuito (circuit switching) in una rete di telecomunicazioni?",
      "options": [
        {
          "origKey": "a",
          "text": "Non richiede alcuna fase di segnalazione iniziale: i dati vengono trasmessi immediatamente e ogni nodo decide autonomamente il percorso di ciascun blocco."
        },
        {
          "origKey": "b",
          "text": "Permette di allocare la banda inutilizzata di una chiamata silenziosa ad altri utenti contemporanei senza necessità di rilascio del circuito."
        },
        {
          "origKey": "c",
          "text": "Prevede tre fasi distinte (instaurazione del circuito, trasferimento dati e abbattimento) con prenotazione dedicata di risorse end-to-end, garantendo prestazioni costanti ma con possibile spreco di capacità in presenza di traffico intermittente."
        },
        {
          "origKey": "d",
          "text": "Utilizza esclusivamente la multiplazione statistica store-and-forward per eliminare il ritardo di propagazione lungo i collegamenti."
        }
      ],
      "correctKey": "c",
      "refs": "Commutazione di circuito vs commutazione di pacchetto / Slide 1.2-1.3",
      "explanation": [
        "Nella commutazione di circuito è necessario instaurare un percorso end-to-end prima di inviare i dati (fase di setup), riservando risorse trasmissive (banda in FDM o slot temporali in TDM) per l'intera durata della comunicazione fino alla fase di abbattimento (teardown). Ciò garantisce un throughput costante e ritardi prevedibili, ma rende inefficiente il trasporto di traffico a raffiche (bursty) poiché le risorse riservate restano inutilizzate nei periodi di silenzio."
      ],
      "wrongReasons": {
        "a": "L'assenza di fase di setup e l'instradamento indipendente per ogni blocco descrivono la commutazione di pacchetto a datagramma, non quella di circuito.",
        "b": "Le risorse prenotate in un circuito (FDM o TDM) sono riservate esclusivamente a quella chiamata finché non viene abbattuta; la condivisione dinamica dei silenzi è invece propria della commutazione di pacchetto.",
        "d": "La commutazione di circuito non è store-and-forward e nessuna tecnica di commutazione può eliminare il ritardo fisico di propagazione del segnale."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 280,
      "title": "Packet Loss e Buffer Finiti nei Router",
      "topic": "fondamenti",
      "question": "In una rete a commutazione di pacchetto (come Internet), quale fenomeno causa tipicamente la perdita di pacchetti (packet loss) all'interno dei router intermedi?",
      "options": [
        {
          "origKey": "a",
          "text": "L'esaurimento del numero massimo di frequenze FDM disponibili sul collegamento di uscita."
        },
        {
          "origKey": "b",
          "text": "Il superamento del ritardo massimo di propagazione fisica consentito dal mezzo in fibra ottica."
        },
        {
          "origKey": "c",
          "text": "La scelta deliberata del router di scartare un pacchetto ogni due per ridurre l'intensità di traffico sotto 0.5."
        },
        {
          "origKey": "d",
          "text": "La saturazione del buffer finito di coda associato al collegamento di uscita quando il tasso di arrivo dei pacchetti supera temporaneamente la capacità di trasmissione del link."
        }
      ],
      "correctKey": "d",
      "refs": "Ritardo di accodamento e perdita di pacchetti / Slide 1.2-1.3",
      "explanation": [
        "I router dispongono di buffer di dimensione finita per accodare i pacchetti in attesa di essere trasmessi sul link di uscita. Quando, a causa di picchi di traffico, il tasso di arrivo supera la capacità di trasmissione del collegamento per un tempo sufficiente a riempire completamente il buffer, i nuovi pacchetti in arrivo non possono essere memorizzati e vengono scartati (buffer overflow / tail drop)."
      ],
      "wrongReasons": {
        "a": "La suddivisione in frequenze fisse (FDM) è tipica della commutazione di circuito e comporta il blocco di nuove chiamate, non il packet loss nei buffer di un router IP.",
        "b": "Il ritardo di propagazione è una proprietà fisica costante del mezzo (d/v) e non provoca lo scarto di pacchetti nei router.",
        "c": "Un router non scarta sistematicamente metà dei pacchetti a priori; lo scarto avviene per congestione/riempimento della coda (o tramite algoritmi di gestione attiva della coda solo in prossimità della congestione)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 281,
      "title": "Probabilità di Congestione in Multiplazione Statistica",
      "topic": "fondamenti",
      "question": "Un collegamento a commutazione di pacchetto ha capacità C = 10 Mbit/s ed è condiviso da N = 6 utenti indipendenti. Ciascun utente, quando è attivo, trasmette a un tasso costante R = 2 Mbit/s, ed è attivo solo per il 20% del tempo (probabilità p = 0.2). Qual è la probabilità che in un generico istante il collegamento si trovi in stato di congestione (tasso aggregato strettamente maggiore di C)?",
      "options": [
        {
          "origKey": "a",
          "text": "p_cong = (0.2)⁶ = 0.000064 (ovvero 0.0064%)."
        },
        {
          "origKey": "b",
          "text": "p_cong = 6 · (0.2)⁵ · (0.8) = 0.001536 (ovvero 0.1536%)."
        },
        {
          "origKey": "c",
          "text": "p_cong = 1 - (0.8)⁶ ≈ 0.7379 (ovvero 73.79%)."
        },
        {
          "origKey": "d",
          "text": "p_cong = (0.2)⁵ = 0.00032 (ovvero 0.032%)."
        }
      ],
      "correctKey": "a",
      "refs": "Guadagno di multiplazione statistica / Distribuzione binomiale / Slide 1.2",
      "explanation": [
        "Poiché C = 10 Mbit/s e ogni utente attivo richiede R = 2 Mbit/s, il link può supportare fino a 10 / 2 = 5 utenti contemporaneamente attivi senza andare in congestione. Con N = 6 utenti totali, la congestione si verifica esclusivamente quando tutti e 6 gli utenti sono attivi nello stesso istante. Per l'indipendenza degli utenti, tale probabilità vale P(X = 6) = p⁶ = (0.2)⁶ = 0.000064 (0.0064%)."
      ],
      "wrongReasons": {
        "b": "Questa formula calcola P(X = 5), ovvero esattamente 5 utenti attivi: in tal caso il traffico aggregato è 5 × 2 = 10 Mbit/s, che non supera la capacità C = 10 Mbit/s.",
        "c": "1 - (0.8)⁶ è la probabilità che almeno 1 utente sia attivo (P(X ≥ 1)), evento che non genera alcuna congestione.",
        "d": "(0.2)⁵ non rappresenta né P(X = 5) né P(X = 6) su N = 6 utenti, poiché ignora il sesto utente."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 282,
      "title": "Reti a Datagramma vs Reti a Circuito Virtuale",
      "topic": "fondamenti",
      "question": "All'interno delle reti a commutazione di pacchetto, qual è la differenza strutturale tra una rete a datagramma (es. IP) e una rete a circuito virtuale (es. ATM o MPLS)?",
      "options": [
        {
          "origKey": "a",
          "text": "Le reti a circuito virtuale non usano pacchetti ma un flusso continuo analogico, mentre le reti a datagramma usano pacchetti di dimensione fissa."
        },
        {
          "origKey": "b",
          "text": "Nelle reti a datagramma non esiste fase di setup e ogni pacchetto è instradato indipendentemente tramite l'indirizzo di destinazione; nelle reti a circuito virtuale si instaura un percorso logico preliminare e i nodi mantengono stato per inoltrare i pacchetti tramite un identificativo di circuito virtuale (etichetta/VCI)."
        },
        {
          "origKey": "c",
          "text": "Nelle reti a datagramma tutti i pacchetti di uno stesso flusso sono garantiti arrivare sempre nell'ordine di invio, mentre nei circuiti virtuali l'ordine non è mai preservato."
        },
        {
          "origKey": "d",
          "text": "Le reti a datagramma richiedono una tabella di stato nei router per ogni singola sessione utente attiva, mentre i circuiti virtuali sono completamente privi di stato nei nodi intermedi."
        }
      ],
      "correctKey": "b",
      "refs": "Commutazione di pacchetto: Datagramma vs Virtual Circuit / Slide 1.2-1.3",
      "explanation": [
        "Entrambe le modalità appartengono alla commutazione di pacchetto, ma gestiscono l'instradamento in modo opposto: una rete a datagramma è connectionless a livello di rete (nessun setup, nessun stato per flusso nei router, ogni pacchetto porta l'indirizzo completo del destinatario), mentre una rete a circuito virtuale è connection-oriented a livello di rete (fase di segnalazione per creare lo stato nei nodi lungo un percorso fisso e inoltro basato su etichette corte VCI/label)."
      ],
      "wrongReasons": {
        "a": "Anche le reti a circuito virtuale operano a commutazione di pacchetto (o celle); inoltre i datagrammi IP hanno lunghezza variabile, non fissa.",
        "c": "È esattamente il contrario: nei circuiti virtuali tutti i pacchetti seguono lo stesso percorso e arrivano in ordine, mentre nelle reti a datagramma pacchetti diversi possono seguire cammini diversi e arrivare fuori ordine.",
        "d": "Inverte la gestione dello stato: sono i circuiti virtuali a mantenere stato per-connessione nei nodi intermedi, mentre le reti a datagramma mantengono solo tabelle di inoltro aggregate per prefisso di destinazione."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 283,
      "title": "Ritardo di Trasmissione vs Ritardo di Propagazione",
      "topic": "fondamenti",
      "question": "Si confrontino il ritardo di trasmissione d_trans = L/R e il ritardo di propagazione d_prop = d/v su un collegamento punto-punto. Quale delle seguenti affermazioni è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Raddoppiando la capacità R del collegamento (in bit/s) si dimezzano contemporaneamente sia d_trans sia d_prop."
        },
        {
          "origKey": "b",
          "text": "Aumentando la lunghezza fisica d del collegamento aumenta linearmente d_trans, mentre d_prop dipende esclusivamente dalla lunghezza L del pacchetto."
        },
        {
          "origKey": "c",
          "text": "d_trans dipende dalla lunghezza del pacchetto L e dal bit rate R ma non dalla distanza fisica d; al contrario, d_prop dipende dalla distanza d e dal mezzo trasmissivo v ma non da L né da R."
        },
        {
          "origKey": "d",
          "text": "Su collegamenti geografici ad altissima velocità (es. 100 Gbit/s transoceanici) d_trans è sempre molto più grande di d_prop per pacchetti IP standard."
        }
      ],
      "correctKey": "c",
      "refs": "Componenti del ritardo nodale / Slide 1.2-1.3",
      "explanation": [
        "Il ritardo di trasmissione d_trans = L/R è il tempo necessario per immettere tutti gli L bit del pacchetto sul mezzo alla velocità R (indipendente dalla distanza). Il ritardo di propagazione d_prop = d/v è il tempo impiegato da un singolo bit (fronte elettromagnetico) per percorrere fisicamente la distanza d alla velocità v tipica del mezzo (circa 2·10⁸ m/s in fibra/rame), ed è completamente indipendente da L e R."
      ],
      "wrongReasons": {
        "a": "Raddoppiare il bit rate R dimezza solo d_trans = L/R, ma non altera in alcun modo la velocità fisica di propagazione v delle onde elettromagnetiche nel mezzo, quindi d_prop rimane invariato.",
        "b": "Scambia esattamente le dipendenze fisiche delle due grandezze: d influenza d_prop, mentre L influenza d_trans.",
        "d": "Su link geografici ad altissima velocità avviene l'opposto: un pacchetto da 1500 byte a 100 Gbit/s ha d_trans = 0.12 µs, mentre su 6000 km di fibra d_prop = 30 ms (250.000 volte maggiore)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 284,
      "title": "Calcolo Ritardo Store-and-Forward su 3 Link",
      "topic": "fondamenti",
      "question": "Un singolo pacchetto di lunghezza L = 12.000 bit viene trasmesso da un host A a un host B attraversando N = 3 collegamenti in serie (quindi 2 router intermedi che operano in modalità store-and-forward). Ciascun collegamento ha capacità R = 2 Mbit/s, lunghezza d = 1.000 km e velocità di propagazione v = 2·10⁸ m/s. Trascurando i ritardi di elaborazione e di accodamento, qual è il ritardo totale end-to-end?",
      "options": [
        {
          "origKey": "a",
          "text": "18 ms."
        },
        {
          "origKey": "b",
          "text": "21 ms."
        },
        {
          "origKey": "c",
          "text": "23 ms."
        },
        {
          "origKey": "d",
          "text": "33 ms."
        }
      ],
      "correctKey": "d",
      "refs": "Ritardo end-to-end store-and-forward / Slide 1.2-1.3",
      "explanation": [
        "Su ciascun collegamento il ritardo di trasmissione vale d_trans = L/R = 12.000 / (2·10⁶) = 6 ms, mentre il ritardo di propagazione vale d_prop = d/v = (1.000·10³) / (2·10⁸) = 5 ms. Poiché i router operano in modalità store-and-forward, ciascun router deve ricevere interamente il pacchetto prima di iniziare a ritrasmetterlo sul link successivo: il ritardo totale su 3 collegamenti identici è quindi 3 · (d_trans + d_prop) = 3 · (6 + 5) = 33 ms."
      ],
      "wrongReasons": {
        "a": "18 ms considera soltanto i 3 ritardi di trasmissione (3 × 6 ms) trascurando completamente i 3 ritardi di propagazione (3 × 5 ms = 15 ms).",
        "b": "21 ms somma un solo ritardo di trasmissione (6 ms) a 3 ritardi di propagazione (15 ms), dimenticando che i 2 router store-and-forward devono ritrasmettere l'intero pacchetto.",
        "c": "23 ms somma 3 ritardi di trasmissione (18 ms) a un solo ritardo di propagazione (5 ms), ignorando la distanza dei restanti due collegamenti."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 285,
      "title": "Pipelining di P Pacchetti su N Link Store-and-Forward",
      "topic": "fondamenti",
      "question": "Un messaggio di 30.000 bit viene suddiviso in P = 3 pacchetti da L = 10.000 bit ciascuno (trascurando l'overhead degli header) e inviato in pipeline su un cammino composto da N = 4 collegamenti identici in serie di capacità R = 10 Mbit/s, con router store-and-forward. Trascurando ritardi di propagazione, accodamento ed elaborazione, quanto tempo impiega l'intero messaggio a giungere a destinazione?",
      "options": [
        {
          "origKey": "a",
          "text": "6 ms."
        },
        {
          "origKey": "b",
          "text": "7 ms."
        },
        {
          "origKey": "c",
          "text": "12 ms."
        },
        {
          "origKey": "d",
          "text": "4 ms."
        }
      ],
      "correctKey": "a",
      "refs": "Store-and-Forward e Pipelining / Slide 1.2-1.3",
      "explanation": [
        "Il tempo di trasmissione di un singolo pacchetto su un link è L/R = 10.000 / 10⁷ = 1 ms. Il primo pacchetto attraversa tutti gli N = 4 collegamenti impiegando N · (L/R) = 4 ms; grazie al pipelining, ciascuno dei restanti (P - 1) = 2 pacchetti giunge a destinazione esattamente 1 ms dopo il precedente. Il tempo totale è quindi (N + P - 1) · (L/R) = (4 + 3 - 1) · 1 ms = 6 ms (la metà dei 12 ms necessari senza segmentazione)."
      ],
      "wrongReasons": {
        "b": "7 ms deriva dall'errore di applicare la formula (N + P) · (L/R) invece di (N + P - 1) · (L/R), contando due volte il primo pacchetto sull'ultimo link.",
        "c": "12 ms è il tempo richiesto per inviare l'intero messaggio come un unico blocco non segmentato su 4 link (4 × 3 ms), senza beneficiare del pipelining.",
        "d": "4 ms è soltanto il tempo impiegato dal primo pacchetto per arrivare a destinazione, non dall'intero messaggio di 3 pacchetti."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 286,
      "title": "Throughput End-to-End con Dorsale Condivisa",
      "topic": "fondamenti",
      "question": "Un collegamento dorsale di capacità R_c = 100 Mbit/s è condiviso equamente tra M = 10 flussi dati simultanei provenienti da 10 server distinti verso 10 client distinti. Ciascun server ha un link di accesso di capacità R_s = 20 Mbit/s e ciascun client ha un link di accesso di capacità R_d = 15 Mbit/s. Qual è il throughput massimo end-to-end ottenibile da ciascuno dei 10 flussi?",
      "options": [
        {
          "origKey": "a",
          "text": "15 Mbit/s, perché il collegamento di accesso del client è il link dedicato più lento."
        },
        {
          "origKey": "b",
          "text": "10 Mbit/s, perché la quota di capacità disponibile sul link dorsale condiviso (R_c / M) costituisce il collo di bottiglia."
        },
        {
          "origKey": "c",
          "text": "20 Mbit/s, poiché la capacità di invio del server determina il tasso massimo del flusso."
        },
        {
          "origKey": "d",
          "text": "100 Mbit/s, pari alla capacità massima del collegamento centrale attraversato."
        }
      ],
      "correctKey": "b",
      "refs": "Throughput end-to-end e Bottleneck Link / Slide 1.2-1.3",
      "explanation": [
        "Il throughput end-to-end di ciascun flusso è limitato dal minimo tra le capacità effettivamente disponibili lungo il percorso: min(R_s, R_d, R_c / M). Sostituendo i valori si ottiene min(20, 15, 100/10) = min(20, 15, 10) = 10 Mbit/s. Nonostante il link dorsale abbia la capacità nominale più alta (100 Mbit/s), la sua condivisione tra 10 flussi lo trasforma nel collo di bottiglia effettivo."
      ],
      "wrongReasons": {
        "a": "15 Mbit/s ignora la condivisione del link dorsale: 10 flussi a 15 Mbit/s richiederebbero 150 Mbit/s aggregati, superando la capacità fisica di 100 Mbit/s della dorsale.",
        "c": "20 Mbit/s viola sia il limite del link di accesso del client (15 Mbit/s) sia la quota disponibile sulla dorsale (10 Mbit/s).",
        "d": "100 Mbit/s è la capacità aggregata della dorsale per tutti i 10 flussi insieme e inoltre supera le capacità fisiche dei link di accesso di server e client."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 287,
      "title": "Calcolo del Bandwidth-Delay Product Unidirezionale",
      "topic": "fondamenti",
      "question": "Un collegamento punto-punto in fibra ottica è lungo d = 4.000 km, ha una velocità di propagazione v = 2·10⁸ m/s e una capacità di trasmissione R = 1 Gbit/s (10⁹ bit/s). Quanti bit (e quanti byte) possono trovarsi contemporaneamente 'in volo' sul collegamento in una singola direzione (Bandwidth-Delay Product unidirezionale)?",
      "options": [
        {
          "origKey": "a",
          "text": "2 Mbit (250 kByte)."
        },
        {
          "origKey": "b",
          "text": "40 Mbit (5 MByte)."
        },
        {
          "origKey": "c",
          "text": "20 Mbit (2,5 MByte)."
        },
        {
          "origKey": "d",
          "text": "50 Mbit (6,25 MByte)."
        }
      ],
      "correctKey": "c",
      "refs": "Bandwidth-Delay Product (BDP) / Slide 1.2-1.3",
      "explanation": [
        "Il ritardo di propagazione unidirezionale è d_prop = d / v = (4·10⁶ m) / (2·10⁸ m/s) = 0,02 s = 20 ms. Il Prodotto Banda-Ritardo (BDP) unidirezionale vale quindi R · d_prop = 10⁹ bit/s · 0,02 s = 2·10⁷ bit = 20 Mbit. Dividendo per 8 bit/byte si ottengono 2,5·10⁶ byte, ossia 2,5 MByte."
      ],
      "wrongReasons": {
        "a": "2 Mbit deriva da un errore di un ordine di grandezza nel calcolo di d_prop (2 ms invece di 20 ms).",
        "b": "40 Mbit (5 MByte) corrisponde al BDP calcolato sull'intero Round-Trip Time (2 · d_prop = 40 ms), non al volume di bit in volo in una singola direzione.",
        "d": "50 Mbit corrisponde a un ritardo di propagazione di 50 ms (cioè una fibra lunga 10.000 km anziché 4.000 km)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 288,
      "title": "Intensità di Traffico e Tasso Massimo di Arrivo",
      "topic": "fondamenti",
      "question": "Un router inoltra pacchetti di lunghezza media L = 1.250 byte su un collegamento di uscita con capacità R = 10 Mbit/s. Qual è il tasso medio massimo di arrivo a (in pacchetti/secondo) affinché l'intensità di traffico ρ = (L · a) / R rimanga strettamente inferiore a 0,8?",
      "options": [
        {
          "origKey": "a",
          "text": "a < 6.400 pacchetti/s."
        },
        {
          "origKey": "b",
          "text": "a < 1.000 pacchetti/s."
        },
        {
          "origKey": "c",
          "text": "a < 100 pacchetti/s."
        },
        {
          "origKey": "d",
          "text": "a < 800 pacchetti/s."
        }
      ],
      "correctKey": "d",
      "refs": "Intensità di traffico ρ = La/R / Teoria delle code / Slide 1.2-1.3",
      "explanation": [
        "Prima di applicare la formula occorre esprimere L in bit: L = 1.250 byte × 8 bit/byte = 10.000 bit. Imponendo ρ = (L · a) / R < 0,8 si ottiene (10.000 · a) / 10⁷ < 0,8, cioè a / 1.000 < 0,8, da cui a < 800 pacchetti/s."
      ],
      "wrongReasons": {
        "a": "6.400 pacchetti/s nasce dal classico errore di non convertire la lunghezza L da byte a bit (fattore 8 mancante).",
        "b": "1.000 pacchetti/s corrisponde alla soglia critica di saturazione ρ = 1 (dove il ritardo di accodamento diverge), non alla soglia richiesta ρ = 0,8.",
        "c": "100 pacchetti/s corrisponde a un'intensità di traffico ρ = 0,1, molto inferiore al limite 0,8 richiesto."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 289,
      "title": "Lunghezza Fisica di un Bit sul Mezzo Trasmissivo",
      "topic": "fondamenti",
      "question": "Su un collegamento punto-punto con velocità di trasmissione R = 100 Mbit/s e velocità di propagazione del segnale v = 2·10⁸ m/s, qual è la lunghezza fisica occupata da un singolo bit lungo il cavo?",
      "options": [
        {
          "origKey": "a",
          "text": "2 metri."
        },
        {
          "origKey": "b",
          "text": "0,5 metri."
        },
        {
          "origKey": "c",
          "text": "20 metri."
        },
        {
          "origKey": "d",
          "text": "0,2 metri."
        }
      ],
      "correctKey": "a",
      "refs": "Propagazione e durata di bit sul mezzo trasmissivo / Slide 1.2",
      "explanation": [
        "Il tempo di trasmissione di un singolo bit è T_bit = 1 / R = 1 / (10⁸ bit/s) = 10 ns. Durante questo intervallo il fronte iniziale del bit percorre una distanza fisica pari a L_bit = v · T_bit = v / R = (2·10⁸ m/s) / (10⁸ bit/s) = 2 metri."
      ],
      "wrongReasons": {
        "b": "0,5 metri si ottiene invertendo erroneamente il rapporto in R / v anziché calcolare v / R.",
        "c": "20 metri corrisponderebbe a un collegamento da 10 Mbit/s, non da 100 Mbit/s.",
        "d": "0,2 metri corrisponderebbe a un collegamento da 1 Gbit/s, dieci volte più veloce di quello indicato."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 290,
      "title": "Conversione SNR in dB e Capacità di Shannon",
      "topic": "fondamenti",
      "question": "Un canale AWGN ha una banda B = 1 MHz e un rapporto segnale-rumore espresso in decibel pari a SNR_dB = 20 dB. Qual è la sua capacità di Shannon approssimata?",
      "options": [
        {
          "origKey": "a",
          "text": "Circa 4,39 Mbit/s."
        },
        {
          "origKey": "b",
          "text": "Circa 6,66 Mbit/s."
        },
        {
          "origKey": "c",
          "text": "20 Mbit/s."
        },
        {
          "origKey": "d",
          "text": "Circa 13,32 Mbit/s."
        }
      ],
      "correctKey": "b",
      "refs": "Teorema di Shannon-Hartley e scala in decibel (dB) / Slide 1.2",
      "explanation": [
        "La formula di Shannon richiede il rapporto S/N in scala lineare, non in decibel. Poiché SNR_dB = 10 · log₁₀(S/N) = 20 dB, si ricava S/N = 10^(20/10) = 10² = 100. Applicando C = B · log₂(1 + S/N) si ottiene C = 10⁶ · log₂(101) ≈ 10⁶ · 6,658 ≈ 6,66 Mbit/s."
      ],
      "wrongReasons": {
        "a": "4,39 Mbit/s deriva dall'errore frequente di inserire direttamente il valore in decibel (20) nella formula di Shannon: 1 MHz · log₂(1 + 20) ≈ 4,39 Mbit/s.",
        "c": "20 Mbit/s moltiplica erroneamente la banda B per il valore in dB ignorando la natura logaritmica della formula di Shannon.",
        "d": "13,32 Mbit/s inserisce erroneamente un fattore 2 davanti a B (confondendo il coefficiente 2B di Nyquist con il coefficiente B di Shannon)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 291,
      "title": "Limite di Nyquist per Canale Privo di Rumore",
      "topic": "fondamenti",
      "question": "Un canale trasmissivo ideale privo di rumore ha una banda B = 4 kHz e impiega una modulazione digitale multilivello con M = 16 livelli distinti per simbolo. Qual è la velocità massima teorica di trasmissione secondo il teorema di Nyquist?",
      "options": [
        {
          "origKey": "a",
          "text": "16 kbit/s."
        },
        {
          "origKey": "b",
          "text": "64 kbit/s."
        },
        {
          "origKey": "c",
          "text": "32 kbit/s."
        },
        {
          "origKey": "d",
          "text": "128 kbit/s."
        }
      ],
      "correctKey": "c",
      "refs": "Teorema di Nyquist per canali privi di rumore / Slide 1.2",
      "explanation": [
        "Per un canale ideale privo di rumore di banda B, il tasso massimo di simboli (baud rate) è 2B = 8.000 simboli/s. Poiché ciascun simbolo a M = 16 livelli codifica log₂(16) = 4 bit, il bit rate massimo teorico di Nyquist è C = 2B · log₂(M) = 2 · 4.000 · 4 = 32.000 bit/s = 32 kbit/s."
      ],
      "wrongReasons": {
        "a": "16 kbit/s omette il fattore 2 del teorema di Nyquist (calcolando B · log₂(M) anziché 2B · log₂(M)).",
        "b": "64 kbit/s si ottiene moltiplicando erroneamente B per M (4 kHz × 16) invece di usare log₂(M).",
        "d": "128 kbit/s calcola erroneamente 2B · M (8.000 × 16) dimenticando il logaritmo in base 2 sul numero di livelli M."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 292,
      "title": "Confronto Operativo tra Limite di Nyquist e Limite di Shannon",
      "topic": "fondamenti",
      "question": "Un canale reale ha banda B = 10 kHz e rapporto segnale-rumore lineare S/N = 15. Un progettista intende adottare una modulazione con M = 8 livelli per simbolo. Combinando i teoremi di Nyquist e di Shannon, qual è la velocità massima alla quale è possibile trasmettere informazione in modo affidabile su questo canale?",
      "options": [
        {
          "origKey": "a",
          "text": "60 kbit/s, perché il limite di Nyquist (2B log₂ M) prevale sempre su quello di Shannon quando M ≥ 8."
        },
        {
          "origKey": "b",
          "text": "100 kbit/s, pari alla somma dei contributi di Nyquist (60 kbit/s) e Shannon (40 kbit/s)."
        },
        {
          "origKey": "c",
          "text": "30 kbit/s, calcolati applicando la formula di Nyquist senza il fattore 2 per tenere conto del rumore."
        },
        {
          "origKey": "d",
          "text": "40 kbit/s, perché il limite di Shannon (40 kbit/s) è più restrittivo del limite di Nyquist (60 kbit/s) e il rumore impedisce di distinguere in modo affidabile tutti gli 8 livelli alla massima frequenza di simbolo."
        }
      ],
      "correctKey": "d",
      "refs": "Teoremi di Nyquist e Shannon a confronto / Slide 1.2",
      "explanation": [
        "Il teorema di Nyquist fornisce C_N = 2B · log₂(M) = 2 · 10.000 · log₂(8) = 60 kbit/s, assumendo assenza di rumore. Il teorema di Shannon per il canale rumoroso fornisce C_S = B · log₂(1 + S/N) = 10.000 · log₂(16) = 40 kbit/s. Poiché entrambi i vincoli devono essere rispettati, la velocità affidabile massima è min(C_N, C_S) = 40 kbit/s: spingersi a 60 kbit/s causerebbe errori inevitabili dovuti al rumore."
      ],
      "wrongReasons": {
        "a": "Il limite di Shannon non può mai essere superato da una modulazione con M elevato: aumentare M in presenza di rumore riduce la distanza tra i livelli e fa esplodere il tasso d'errore.",
        "b": "I due teoremi rappresentano limiti superiori distinti che vanno presi nel loro minimo, non contributi additivi da sommare.",
        "c": "Non esiste alcuna regola che rimuova arbitrariamente il fattore 2 da Nyquist per modellare il rumore: il rumore è governato dal limite di Shannon (40 kbit/s)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 293,
      "title": "Proprietà del Rumore AWGN e Attenuazione",
      "topic": "fondamenti",
      "question": "Nel modello di canale trasmissivo AWGN (Additive White Gaussian Noise), cosa rappresentano esattamente i tre aggettivi che compongono l'acronimo e quale effetto ha l'attenuazione del mezzo fisico sulla capacità di Shannon?",
      "options": [
        {
          "origKey": "a",
          "text": "Il rumore si somma linearmente al segnale (Additive), ha densità spettrale di potenza costante su tutte le frequenze (White) e ampiezza con distribuzione normale (Gaussian); l'attenuazione riduce la potenza ricevuta S, abbassando il rapporto S/N e quindi la capacità C."
        },
        {
          "origKey": "b",
          "text": "Il rumore si moltiplica per il segnale (Additive), è concentrato su una singola frequenza portante (White) e ha distribuzione uniforme (Gaussian); l'attenuazione aumenta la banda B compensando la perdita di potenza."
        },
        {
          "origKey": "c",
          "text": "Il rumore è generato solo dai router digitali (Additive), scompare nella fibra ottica (White) e cresce linearmente con la lunghezza dei pacchetti (Gaussian); l'attenuazione non influisce sul rapporto S/N."
        },
        {
          "origKey": "d",
          "text": "Additive indica che la banda B si somma al rumore N, White indica l'assenza di errori di bit e Gaussian indica che i pacchetti arrivano secondo un processo di Poisson."
        }
      ],
      "correctKey": "a",
      "refs": "Modello AWGN, attenuazione e banda / Slide 1.2",
      "explanation": [
        "Nel modello AWGN il segnale ricevuto è r(t) = s(t) + n(t): il rumore è additivo (si somma al segnale utile), bianco (potenza distribuita uniformemente su tutto lo spettro di frequenze) e gaussiano (i campioni seguono una distribuzione normale a media nulla). Poiché il mezzo fisico attenua il segnale lungo la distanza, la potenza utile S al ricevitore diminuisce mentre il rumore termico N resta presente, riducendo S/N e quindi la capacità C."
      ],
      "wrongReasons": {
        "b": "Descrive in modo errato tutti e tre gli aggettivi (moltiplicativo, monocromatico, uniforme) e attribuisce falsamente all'attenuazione un aumento di banda.",
        "c": "Il rumore termico AWGN è un fenomeno fisico presente in qualunque ricevitore reale e l'attenuazione riduce direttamente S/N al ricevitore.",
        "d": "Confonde le proprietà statistiche del rumore di canale fisico con concetti estranei come l'assenza di errori o il processo di arrivo dei pacchetti."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 294,
      "title": "Topologia a Stella vs Topologia a Maglia Completa",
      "topic": "fondamenti",
      "question": "Confrontando una topologia a stella e una topologia a maglia completa (full mesh) per interconnettere N nodi, quale affermazione riassume correttamente il compromesso tra costo di cablaggio e affidabilità?",
      "options": [
        {
          "origKey": "a",
          "text": "La topologia a stella richiede N(N-1)/2 collegamenti ed è immune ai guasti di un singolo nodo, mentre la maglia completa richiede N-1 collegamenti ma presenta un singolo punto di guasto."
        },
        {
          "origKey": "b",
          "text": "La topologia a stella richiede solo N-1 collegamenti (o N verso un concentratore centrale) ma ha un singolo punto di guasto nel nodo centrale; la maglia completa offre la massima tolleranza ai guasti ma scala quadraticamente con N(N-1)/2 collegamenti."
        },
        {
          "origKey": "c",
          "text": "Entrambe le topologie richiedono esattamente N collegamenti, ma la maglia completa ha sempre un ritardo di propagazione doppio rispetto alla stella."
        },
        {
          "origKey": "d",
          "text": "La topologia a stella consente a due nodi periferici di comunicare direttamente senza attraversare il nodo centrale, mentre la maglia completa obbliga tutto il traffico a passare per un nodo radice."
        }
      ],
      "correctKey": "b",
      "refs": "Topologie di rete: Stella e Maglia Completa / Slide 1.3",
      "explanation": [
        "La topologia a stella è economica e semplice da gestire (numero di link lineare in N), ma se il nodo centrale (hub/switch/router) si guasta l'intera rete viene isolata (single point of failure). Al contrario, nella maglia completa ogni coppia di nodi è collegata direttamente tramite N(N-1)/2 archi: ciò garantisce massima ridondanza e instradamento diretto a singolo hop, ma rende il costo e il numero di interfacce per nodo (N-1) impraticabili per N grande."
      ],
      "wrongReasons": {
        "a": "Inverte completamente il numero di collegamenti e le proprietà di affidabilità delle due topologie.",
        "c": "N collegamenti caratterizza la topologia ad anello, non la stella né la maglia completa; inoltre la maglia completa ha percorsi diretti a 1 hop.",
        "d": "Scambia i comportamenti: nella stella ogni comunicazione tra nodi periferici attraversa il nodo centrale, mentre nella maglia completa i nodi comunicano direttamente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 295,
      "title": "Topologia a Bus Condiviso e Topologia ad Albero",
      "topic": "fondamenti",
      "question": "Quale delle seguenti affermazioni descrive correttamente le caratteristiche della topologia a bus condiviso e della topologia ad albero?",
      "options": [
        {
          "origKey": "a",
          "text": "La topologia a bus garantisce percorsi multipli ridondanti tra ogni coppia di nodi, mentre la topologia ad albero utilizza un unico cavo coassiale privo di dispositivi attivi."
        },
        {
          "origKey": "b",
          "text": "Nella topologia ad albero esistono sempre almeno due percorsi disgiunti tra qualsiasi coppia di foglie, rendendola immune al guasto dei nodi interni."
        },
        {
          "origKey": "c",
          "text": "Nella topologia a bus tutti i nodi condividono lo stesso canale fisico broadcast (richiedendo un protocollo di accesso multiplo per gestire le collisioni), mentre la topologia ad albero è gerarchica e aciclica, quindi il guasto di un nodo interno partiziona la rete isolando il relativo sottoalbero."
        },
        {
          "origKey": "d",
          "text": "La topologia ad albero richiede N(N-1)/2 collegamenti per N nodi, mentre la topologia a bus richiede esattamente 2N collegamenti punto-punto dedicati."
        }
      ],
      "correctKey": "c",
      "refs": "Topologie di rete: Bus e Albero / Slide 1.3",
      "explanation": [
        "In una topologia a bus tutti i nodi sono connessi allo stesso mezzo fisico condiviso: ogni trasmissione raggiunge tutti i nodi (broadcast) e trasmissioni simultanee collidono. Una topologia ad albero è invece un grafo connesso e aciclico (N-1 collegamenti per N nodi): esiste un unico percorso tra ogni coppia di nodi, per cui il guasto di un nodo interno o di un ramo superiore isola l'intero sottoalbero sottostante."
      ],
      "wrongReasons": {
        "a": "Inverte e distorce le caratteristiche: il bus non offre percorsi ridondanti (un'interruzione del cavo principale blocca la rete) e l'albero impiega nodi intermedi gerarchici.",
        "b": "Per definizione matematica, un albero è privo di cicli e presenta un unico percorso semplice tra ogni coppia di nodi: non esistono percorsi disgiunti.",
        "d": "Un albero di N nodi ha esattamente N-1 archi (non N(N-1)/2) e il bus utilizza un singolo mezzo condiviso anziché 2N link dedicati."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 296,
      "title": "Connettività e Tolleranza ai Guasti in Maglia Completa",
      "topic": "fondamenti",
      "question": "Si consideri una rete dorsale di N = 8 nodi interconnessi con una topologia a maglia completa tramite collegamenti bidirezionali. Quanti collegamenti contiene complessivamente la rete e qual è il numero massimo di collegamenti che possono guastarsi contemporaneamente in modo arbitrario mantenendo la garanzia matematica che la rete resti connessa?",
      "options": [
        {
          "origKey": "a",
          "text": "28 collegamenti; la rete resta certamente connessa fino a 6 guasti arbitrari di collegamento."
        },
        {
          "origKey": "b",
          "text": "56 collegamenti; la rete resta certamente connessa fino a 7 guasti arbitrari di collegamento."
        },
        {
          "origKey": "c",
          "text": "28 collegamenti; la rete resta certamente connessa fino a 21 guasti arbitrari di collegamento."
        },
        {
          "origKey": "d",
          "text": "16 collegamenti; la rete resta certamente connessa fino a 8 guasti arbitrari di collegamento."
        }
      ],
      "correctKey": "a",
      "refs": "Topologie a grafo / Grado di connessione / Slide 1.3",
      "explanation": [
        "In un grafo completo K_N con N = 8 nodi, il numero totale di collegamenti bidirezionali è N(N-1)/2 = 8·7/2 = 28, e ciascun nodo ha grado N-1 = 7. Nel caso peggiore, per isolare un singolo nodo è sufficiente che si guastino tutti i suoi 7 collegamenti incidenti; pertanto la rete è matematicamente garantita rimanere connessa per qualsiasi combinazione di al massimo (N-1) - 1 = 6 guasti di collegamento."
      ],
      "wrongReasons": {
        "b": "56 è il numero di collegamenti unidirezionali (N(N-1)), non bidirezionali; inoltre con 7 guasti concentrati sullo stesso nodo la rete si disconnette.",
        "c": "21 guasti lasciano 7 archi (il minimo per un albero su 8 nodi), ma solo se i guasti evitano di isolare un nodo: per guasti arbitrari (caso peggiore) bastano 7 guasti per disconnettere la rete.",
        "d": "16 collegamenti non corrisponde alla maglia completa su 8 nodi (28), e con 8 guasti è certamente possibile isolare almeno un nodo."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 297,
      "title": "Relazione tra SDU, PCI e PDU nei Livelli",
      "topic": "fondamenti",
      "question": "In un'architettura protocollare a livelli (secondo la terminologia ISO/OSI), quale relazione lega correttamente la PDU (Protocol Data Unit), la SDU (Service Data Unit) e la PCI (Protocol Control Information) al generico livello N?",
      "options": [
        {
          "origKey": "a",
          "text": "La SDU_N viene costruita aggiungendo la PCI_N alla PDU_N ricevuta dal livello inferiore N-1."
        },
        {
          "origKey": "b",
          "text": "La PDU_N è ottenuta incapsulando la SDU_N (cioè la PDU_(N+1) proveniente dal livello superiore) con le informazioni di controllo PCI_N (header ed eventualmente trailer) proprie del livello N."
        },
        {
          "origKey": "c",
          "text": "La PCI_N coincide con il payload applicativo dell'utente, mentre la SDU_N contiene esclusivamente gli indirizzi di instradamento del livello N."
        },
        {
          "origKey": "d",
          "text": "La PDU_N viene scartata prima di essere consegnata al livello N-1, trasferendo al livello sottostante soltanto la PCI_N."
        }
      ],
      "correctKey": "b",
      "refs": "Modello ISO/OSI: SDU, PCI, PDU e Incapsulamento / Slide 1.3",
      "explanation": [
        "Scendendo lungo lo stack in trasmissione, l'entità di livello N riceve dal livello superiore N+1 una SDU_N (che dal punto di vista del livello N+1 è la sua PDU_(N+1)). Aggiungendo la propria Protocol Control Information (PCI_N, ossia intestazione e/o coda), il livello N forma la PDU_N, che a sua volta diventerà la SDU_(N-1) per il livello sottostante."
      ],
      "wrongReasons": {
        "a": "Inverte la direzione dell'incapsulamento e i ruoli di SDU e PDU: è la PDU_N a essere formata da SDU_N + PCI_N, non viceversa.",
        "c": "Scambia il significato di PCI (informazioni di controllo/header del protocollo) e SDU (dati utili ricevuti dal livello superiore).",
        "d": "L'intera PDU_N (incluso il contenuto SDU_N) deve essere passata come SDU al livello N-1; scartare i dati utili impedirebbe la comunicazione."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 298,
      "title": "Ruolo dei SAP tra Livelli Adiacenti",
      "topic": "fondamenti",
      "question": "Nel modello di riferimento ISO/OSI, che cos'è un SAP (Service Access Point) e quale ruolo svolge nella comunicazione tra livelli?",
      "options": [
        {
          "origKey": "a",
          "text": "È il canale fisico condiviso che collega due router geograficamente distanti al livello di rete."
        },
        {
          "origKey": "b",
          "text": "È l'insieme delle regole sintattiche e semantiche scambiate orizzontalmente tra due entità di pari livello su host diversi."
        },
        {
          "origKey": "c",
          "text": "È il punto di interfaccia logica verticale attraverso cui un'entità di livello N espone ed eroga i propri servizi a un'entità di livello N+1 sullo stesso sistema, consentendo anche la demultiplazione."
        },
        {
          "origKey": "d",
          "text": "È il meccanismo di correzione automatica degli errori di bit implementato esclusivamente nella scheda di rete al livello fisico."
        }
      ],
      "correctKey": "c",
      "refs": "Modello ISO/OSI: Servizi, Interfacce e SAP / Slide 1.3",
      "explanation": [
        "Il Service Access Point (SAP) è l'interfaccia logica verticale tra due livelli adiacenti (N e N+1) all'interno dello stesso nodo. Ogni SAP è identificato da un indirizzo (es. i numeri di porta TCP/UDP fungono da SAP tra Trasporto e Applicazione) che consente al livello N di servire contemporaneamente più entità del livello N+1 e di smistare correttamente le SDU in ricezione."
      ],
      "wrongReasons": {
        "a": "Il SAP è un'interfaccia software/logica locale tra livelli adiacenti sullo stesso host, non un collegamento fisico tra router remoti.",
        "b": "La comunicazione orizzontale tra entità di pari livello su nodi diversi è definita da un protocollo, non da un SAP.",
        "d": "La correzione d'errore al livello fisico non ha relazione con il concetto architetturale di Service Access Point."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 299,
      "title": "Livelli di Sessione e Presentazione nel Modello ISO/OSI",
      "topic": "fondamenti",
      "question": "Quali funzioni specifiche sono assegnate rispettivamente ai livelli 5 (Sessione) e 6 (Presentazione) del modello ISO/OSI e come vengono gestite nella pila protocollare TCP/IP?",
      "options": [
        {
          "origKey": "a",
          "text": "Il livello Sessione esegue l'instradamento dei pacchetti tra reti diverse e il livello Presentazione gestisce l'accesso al mezzo condiviso; in TCP/IP corrispondono a IP ed Ethernet."
        },
        {
          "origKey": "b",
          "text": "Il livello Sessione implementa il controllo di congestione TCP e il livello Presentazione assegna gli indirizzi IP tramite DHCP."
        },
        {
          "origKey": "c",
          "text": "Entrambi i livelli sono obbligatoriamente implementati nei router del nucleo di Internet per convertire i formati video e audio durante l'inoltro."
        },
        {
          "origKey": "d",
          "text": "Il livello Sessione gestisce controllo del dialogo e sincronizzazione (checkpoint), mentre il livello Presentazione cura sintassi/codifica dei dati, compressione e crittografia; nella pila TCP/IP tali funzioni, se richieste, sono integrate direttamente nel livello Applicazione."
        }
      ],
      "correctKey": "d",
      "refs": "Confronto ISO/OSI (7 livelli) vs TCP/IP (5 livelli) / Slide 1.3",
      "explanation": [
        "Nel modello ISO/OSI il livello 5 (Sessione) coordina l'apertura, la gestione del dialogo e i punti di ripristino (checkpoint) delle sessioni, mentre il livello 6 (Presentazione) risolve le differenze di rappresentazione dei dati tra sistemi eterogenei (codifica, compressione, cifratura). La pila TCP/IP non prevede questi due livelli separati: qualora un'applicazione necessiti di tali servizi (es. TLS, JSON, gzip), li implementa direttamente nel livello Applicazione."
      ],
      "wrongReasons": {
        "a": "Instradamento e accesso al mezzo appartengono rispettivamente ai livelli 3 (Rete) e 2 (Data Link), non ai livelli 5 e 6.",
        "b": "Controllo di congestione appartiene al livello 4 (Trasporto) e DHCP è un protocollo applicativo di supporto alla configurazione di rete.",
        "c": "I router operano fino al livello 3 (Rete) e non implementano né i livelli Sessione/Presentazione né la transcodifica applicativa."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 300,
      "title": "Nomenclatura delle PDU nella Pila TCP/IP",
      "topic": "fondamenti",
      "question": "Scendendo dal livello più alto a quello più basso nella pila protocollare Internet a 5 livelli (Applicazione → Trasporto → Rete → Collegamento → Fisico), qual è la sequenza corretta dei nomi comunemente assegnati alle rispettive unità dati (PDU)?",
      "options": [
        {
          "origKey": "a",
          "text": "Messaggio → Segmento (o datagramma UDP) → Datagramma (o pacchetto IP) → Trama (frame) → Bit."
        },
        {
          "origKey": "b",
          "text": "Trama (frame) → Messaggio → Segmento → Datagramma IP → Bit."
        },
        {
          "origKey": "c",
          "text": "Messaggio → Datagramma IP → Segmento → Trama (frame) → Bit."
        },
        {
          "origKey": "d",
          "text": "Segmento → Messaggio → Trama (frame) → Datagramma IP → Bit."
        }
      ],
      "correctKey": "a",
      "refs": "Incapsulamento e PDU nello stack TCP/IP / Slide 1.3",
      "explanation": [
        "Nello stack TCP/IP il livello Applicazione produce un messaggio; il livello Trasporto aggiunge l'header TCP/UDP creando un segmento (o datagramma UDP); il livello Rete incapsula il segmento in un datagramma/pacchetto IP; il livello Collegamento (Data Link) incapsula il datagramma in una trama (frame); infine il livello Fisico trasmette la sequenza di bit sul mezzo."
      ],
      "wrongReasons": {
        "b": "Colloca erroneamente la trama (Livello 2) al vertice dello stack sopra il livello Applicazione.",
        "c": "Scambia l'ordine del livello Trasporto (Segmento) e del livello Rete (Datagramma IP): è il datagramma IP a incapsulare il segmento, non viceversa.",
        "d": "Inverte sia Applicazione/Trasporto sia Rete/Collegamento rispetto alla gerarchia reale dello stack."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 301,
      "title": "Dispositivi di Rete e Livelli dello Stack Elaborati",
      "topic": "fondamenti",
      "question": "In una tipica rete TCP/IP, fino a quale livello della pila protocollare elaborano normalmente le PDU rispettivamente un ripetitore/hub, uno switch Ethernet di livello 2, un router IP e un host terminale?",
      "options": [
        {
          "origKey": "a",
          "text": "Hub: Livello 2; Switch: Livello 3; Router: Livello 4; Host: Livello 5."
        },
        {
          "origKey": "b",
          "text": "Hub/Ripetitore: Livello 1 (Fisico); Switch Ethernet: Livelli 1-2 (fino a Data Link); Router: Livelli 1-3 (fino a Rete); Host terminale: tutti i livelli 1-5 (fino ad Applicazione)."
        },
        {
          "origKey": "c",
          "text": "Hub: Livello 1; Switch: Livelli 1-3; Router: Livelli 1-4; Host terminale: solo Livelli 4-5."
        },
        {
          "origKey": "d",
          "text": "Tutti i dispositivi di rete (hub, switch, router e host) devono implementare tutti i 5 livelli dello stack per poter inoltrare correttamente i pacchetti."
        }
      ],
      "correctKey": "b",
      "refs": "Architettura a livelli e dispositivi di rete / Slide 1.3",
      "explanation": [
        "L'architettura a livelli consente ai dispositivi intermedi di implementare solo i livelli strettamente necessari al proprio compito: ripetitori e hub rigenerano il segnale elettrico/ottico al Livello 1; gli switch Ethernet commutano trame ispezionando gli indirizzi MAC al Livello 2; i router instradano datagrammi IP al Livello 3; soltanto gli host terminali implementano i livelli Trasporto (4) e Applicazione (5)."
      ],
      "wrongReasons": {
        "a": "Sposta verso l'alto di un livello ciascun dispositivo intermedio: gli hub non leggono header di livello 2, gli switch L2 non leggono IP e i router standard non terminano il trasporto.",
        "c": "Attribuisce erroneamente il livello 3 agli switch L2 e il livello 4 ai router, oltre a ignorare che anche gli host implementano i livelli 1, 2 e 3.",
        "d": "Contraddice il principio stesso della stratificazione e del nucleo semplice di Internet: i nodi intermedi non implementano i livelli superiori."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 302,
      "title": "Servizi Connection-Oriented vs Connectionless",
      "topic": "fondamenti",
      "question": "Con riferimento ai servizi che un livello protocollare N può offrire al livello N+1, quale affermazione distingue correttamente un servizio orientato alla connessione (connection-oriented) da uno senza connessione (connectionless)?",
      "options": [
        {
          "origKey": "a",
          "text": "Un servizio connection-oriented è per definizione sempre affidabile e privo di perdite, mentre un servizio connectionless non può mai prevedere meccanismi di riscontro (ACK)."
        },
        {
          "origKey": "b",
          "text": "I servizi connection-oriented possono essere realizzati esclusivamente su reti a commutazione di circuito, mai su reti a commutazione di pacchetto."
        },
        {
          "origKey": "c",
          "text": "Un servizio connection-oriented prevede l'instaurazione preliminare di un'associazione logica (con mantenimento di stato tra le entità pari) prima dello scambio dati, mentre un servizio connectionless tratta ogni SDU in modo indipendente senza fase di apertura; affidabilità e orientamento alla connessione sono proprietà logicamente distinte."
        },
        {
          "origKey": "d",
          "text": "Un servizio connectionless richiede un handshake a tre vie prima di ogni pacchetto, mentre un servizio connection-oriented invia i dati direttamente senza alcuna intestazione."
        }
      ],
      "correctKey": "c",
      "refs": "Servizi connection-oriented vs connectionless / Modello ISO-OSI / Slide 1.3",
      "explanation": [
        "L'orientamento alla connessione indica che le entità pari eseguono una fase di setup per concordare parametri e mantenere uno stato condiviso fino alla chiusura (es. TCP). In un servizio connectionless (es. UDP o IP) ogni unità dati viene inviata autonomamente senza stato di sessione. Tuttavia, l'orientamento alla connessione è ortogonale all'affidabilità: esistono servizi connection-oriented non affidabili (es. telefonia/ATM UBR) e servizi connectionless con riscontro (es. Wi-Fi 802.11 a livello Data Link)."
      ],
      "wrongReasons": {
        "a": "Confonde due proprietà distinte: un servizio connection-oriented può non garantire il recupero delle perdite, mentre un servizio connectionless può comunque impiegare ACK pacchetto per pacchetto.",
        "b": "TCP è l'esempio più celebre di servizio connection-oriented costruito sopra una rete a commutazione di pacchetto connectionless (IP).",
        "d": "Inverte completamente le definizioni: è il servizio connection-oriented (come TCP) a usare l'handshake preliminare, e nessun protocollo a pacchetto trasmette senza intestazione."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 303,
      "title": "Multiplazione e Demultiplazione tra Livelli",
      "topic": "fondamenti",
      "question": "In un'architettura protocollare stratificata come TCP/IP, come vengono realizzate la multiplazione e la demultiplazione tra un livello N e i molteplici protocolli (o processi) del livello superiore N+1?",
      "options": [
        {
          "origKey": "a",
          "text": "Il livello N assegna una frequenza radio diversa a ciascun protocollo del livello N+1 e il ricevitore usa un filtro analogico per separarli."
        },
        {
          "origKey": "b",
          "text": "La demultiplazione avviene esclusivamente ispezionando il contenuto del payload applicativo alla ricerca di parole chiave testuali."
        },
        {
          "origKey": "c",
          "text": "Ogni host può eseguire un solo protocollo di livello N+1 alla volta, eliminando la necessità di campi identificativi nelle intestazioni."
        },
        {
          "origKey": "d",
          "text": "In trasmissione il livello N raccoglie SDU da più entità N+1 e inserisce nella propria intestazione (PCI) un campo identificativo del protocollo/SAP superiore (es. EtherType in Ethernet, Protocol in IP, numeri di porta in TCP/UDP), che il livello N ricevente utilizza per consegnare ciascuna SDU alla corretta entità N+1."
        }
      ],
      "correctKey": "d",
      "refs": "Multiplazione e demultiplazione nello stack protocollare / Slide 1.3",
      "explanation": [
        "Poiché più protocolli o processi del livello N+1 condividono lo stesso servizio sottostante di livello N (multiplazione), il mittente deve includere nell'header di livello N un identificatore esplicito del destinatario di livello superiore: ad esempio il campo EtherType nella trama Ethernet (per distinguere IPv4, IPv6, ARP), il campo Protocol nel datagramma IP (per distinguere TCP, UDP, ICMP) e i numeri di porta nei segmenti TCP/UDP (per smistare verso i processi applicativi)."
      ],
      "wrongReasons": {
        "a": "La multiplazione a divisione di frequenza (FDM) opera sul canale fisico, non è il meccanismo di demultiplazione tra livelli logici dello stack protocollare.",
        "b": "I livelli inferiori non interpretano il payload applicativo (che potrebbe essere compresso o cifrato): la demultiplazione si basa sui campi dedicati dell'header del livello N.",
        "c": "Al contrario, un singolo host esegue contemporaneamente decine di processi applicativi e più protocolli di trasporto/rete, rendendo indispensabile la demultiplazione."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 304,
      "title": "Indirizzi IPv4 Riservati alla Comunicazione Locale",
      "topic": "rete",
      "question": "Quale tra i seguenti blocchi di indirizzi IPv4 è riservato dallo standard IETF esclusivamente per il traffico di loopback interno all'host stesso (senza mai essere instradato sulla rete fisica)?",
      "options": [
        {
          "origKey": "a",
          "text": "169.254.0.0/16, utilizzato dall'host per testare lo stack TCP/IP locale quando l'interfaccia fisica è scollegata."
        },
        {
          "origKey": "b",
          "text": "127.0.0.0/8 (tipicamente 127.0.0.1), i cui datagrammi vengono reindirizzati internamente dal sistema operativo allo stesso host senza transitare sul mezzo fisico."
        },
        {
          "origKey": "c",
          "text": "192.168.0.0/16, riservato alla sola comunicazione tra processi residenti sulla stessa macchina."
        },
        {
          "origKey": "d",
          "text": "224.0.0.0/4, utilizzato per inviare datagrammi di diagnostica verso l'interfaccia di rete locale dell'host mittente."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 1122 / RFC 6890 · Slide 2.1 Indirizzi Speciali IPv4",
      "explanation": [
        "L'intero blocco 127.0.0.0/8 (con l'indirizzo convenzionale 127.0.0.1) è riservato al loopback: qualsiasi datagramma indirizzato a questo prefisso viene consegnato allo stack IP dell'host stesso senza mai lasciare l'host né apparire sul collegamento fisico."
      ],
      "wrongReasons": {
        "a": "169.254.0.0/16 è il blocco Link-Local (APIPA, RFC 3927) usato per l'autoconfigurazione su LAN in assenza di server DHCP, non per il loopback.",
        "c": "192.168.0.0/16 è uno dei tre blocchi privati RFC 1918 destinati alle reti locali (LAN) tra host distinti.",
        "d": "224.0.0.0/4 è lo spazio riservato agli indirizzi Multicast IPv4 (ex Classe D), non al loopback."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 305,
      "title": "Limited Broadcast in una subnet /23",
      "topic": "rete",
      "question": "Un datagramma con indirizzo di destinazione 255.255.255.255 (limited broadcast), inviato da un host appartenente alla subnet 78.91.2.0/23, raggiunge:",
      "options": [
        {
          "origKey": "a",
          "text": "Tutti gli host di Internet, limitatamente agli indirizzi unicast pubblici."
        },
        {
          "origKey": "b",
          "text": "Gli stessi host che riceverebbero un datagramma con indirizzo 78.91.3.255."
        },
        {
          "origKey": "c",
          "text": "Tutti gli host della subnet, limitatamente a quelli con funzioni di server (DHCP, DNS, ecc.)."
        },
        {
          "origKey": "d",
          "text": "Gli stessi host che riceverebbero un datagramma con indirizzo 78.91.5.255."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 919 / RFC 1812 / Slide 2.1",
      "explanation": [
        "L'indirizzo 255.255.255.255 (limited broadcast) è confinato al solo dominio di broadcast locale e non viene mai inoltrato dai router. Nella subnet 78.91.2.0/23 (9 bit di host, intervallo 78.91.2.0 – 78.91.3.255), l'indirizzo di broadcast diretto è esattamente 78.91.3.255, quindi entrambi raggiungono esattamente gli stessi host della sottorete locale."
      ],
      "wrongReasons": {
        "a": "I router non inoltrano mai datagrammi destinati a 255.255.255.255 al di fuori della rete locale di origine.",
        "c": "Il limited broadcast viene consegnato a tutti gli host della sottorete locale a livello 2 (MAC FF:FF:FF:FF:FF:FF), non solo ai server.",
        "d": "L'indirizzo 78.91.5.255 appartiene a una sottorete /23 distinta (78.91.4.0/23), non alla 78.91.2.0/23."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 306,
      "title": "Indirizzo IPv4 unicast pubblico valido",
      "topic": "rete",
      "question": "Gli indirizzi IP sono numeri interi di 32 bit, solitamente rappresentati nella notazione \"dotted decimal\", cioè con quattro interi separati da punti: X.Y.Z.W, insieme a una \"network mask\" espressa nella stessa forma; ad esempio 141.12.1.18; 255.255.255.0. Indicare quale tra i seguenti indirizzi rappresenta un indirizzo unicast valido e instradabile in Internet:",
      "options": [
        {
          "origKey": "a",
          "text": "8.122.11.13; 255.255.255.192"
        },
        {
          "origKey": "b",
          "text": "130.144.11.255; 255.255.255.0"
        },
        {
          "origKey": "c",
          "text": "130.190.3.0; 255.255.255.0"
        },
        {
          "origKey": "d",
          "text": "10.0.11.13; 255.255.255.128"
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1918 / RFC 4632 / Slide 2.1",
      "explanation": [
        "L'indirizzo 8.122.11.13 con maschera 255.255.255.192 (/26) appartiene alla sottorete pubblica 8.122.11.0/26, i cui indirizzi host validi vanno da 8.122.11.1 a 8.122.11.62 (con broadcast .63). Essendo né indirizzo di rete, né broadcast, né appartenente a un blocco privato RFC 1918, è un indirizzo unicast valido e instradabile su Internet."
      ],
      "wrongReasons": {
        "b": "Con maschera /24 (255.255.255.0), tutti i bit di host sono a 1 (.255): è l'indirizzo di broadcast della rete 130.144.11.0/24, non un indirizzo unicast di host.",
        "c": "Con maschera /24 (255.255.255.0), tutti i bit di host sono a 0 (.0): identifica la rete 130.190.3.0/24 e non può essere assegnato a un singolo host.",
        "d": "L'indirizzo ricade nel blocco 10.0.0.0/8 riservato alle reti private (RFC 1918), pertanto non è instradabile nella Internet pubblica."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 307,
      "title": "Campo IHL nell'header IPv4",
      "topic": "rete",
      "question": "Nell'intestazione di un datagramma IPv4, il campo IHL (Internet Header Length) è lungo 4 bit. Quale grandezza esprime e quali sono i suoi valori minimo e massimo validi?",
      "options": [
        {
          "origKey": "a",
          "text": "Esprime la lunghezza dell'header in byte; assume valori compresi tra 20 e 60."
        },
        {
          "origKey": "b",
          "text": "Esprime la lunghezza totale del datagramma in parole da 32 bit; il valore minimo è 5 e il massimo è 15."
        },
        {
          "origKey": "c",
          "text": "Esprime la lunghezza dell'header in parole da 32 bit (4 byte); assume valori compresi tra 5 (20 byte) e 15 (60 byte)."
        },
        {
          "origKey": "d",
          "text": "Esprime la lunghezza del campo Options in byte; assume valore 0 in assenza di opzioni e massimo 15."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "Poiché il campo IHL dispone solo di 4 bit (valori 0–15), codifica la lunghezza dell'intestazione IPv4 in unità di parole da 32 bit (4 byte). L'header minimo obbligatorio senza opzioni è di 20 byte (IHL = 5), mentre il valore massimo rappresentabile è IHL = 15, corrispondente a un header di 60 byte (di cui fino a 40 byte di opzioni)."
      ],
      "wrongReasons": {
        "a": "Con 4 bit non è possibile rappresentare numeri fino a 20 o 60 in byte; l'unità di misura è la parola da 4 byte.",
        "b": "La lunghezza totale del datagramma (header + payload) è indicata dal campo Total Length (16 bit), espresso in byte, non da IHL.",
        "d": "IHL misura l'intero header IPv4 (inclusi i 20 byte fissi), non soltanto le opzioni; per questo il suo valore minimo è 5 e non 0."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 308,
      "title": "Gestione del campo TTL nei router IPv4",
      "topic": "rete",
      "question": "Quale comportamento adotta correttamente un router IPv4 riguardo al campo TTL (Time To Live) di un datagramma ricevuto e destinato a un'altra rete?",
      "options": [
        {
          "origKey": "a",
          "text": "Incrementa il TTL di 1 per conteggiare il numero di hop attraversati e lo scarta solo se supera 255."
        },
        {
          "origKey": "b",
          "text": "Decrementa il TTL del numero di millisecondi trascorsi in coda nel router e scarta il pacchetto se il valore diventa negativo."
        },
        {
          "origKey": "c",
          "text": "Lascia invariato il TTL durante l'inoltro e lascia all'host destinatario il compito di verificare la scadenza del pacchetto."
        },
        {
          "origKey": "d",
          "text": "Decrementa il TTL di almeno 1 unità; se il valore risultante raggiunge 0, scarta il datagramma e di norma invia alla sorgente un messaggio ICMP Time Exceeded."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 791 / RFC 1812 / Slide 2.1",
      "explanation": [
        "Il campo TTL (8 bit) serve a impedire che datagrammi intrappolati in loop di routing circolino indefinitamente in rete. Ogni router che inoltra il datagramma decrementa il TTL di 1 (e aggiorna l'Header Checksum); se il TTL scende a 0, il pacchetto viene eliminato e il router genera un messaggio ICMP Time Exceeded verso la sorgente."
      ],
      "wrongReasons": {
        "a": "Il TTL è un contatore a decremento, non a incremento; la sorgente lo imposta a un valore iniziale (es. 64 o 128) che cala a ogni hop.",
        "b": "Sebbene la specifica originale menzionasse i secondi, nella pratica operativa (RFC 1812) il TTL funziona come contatore di hop decrementato di 1 a ogni router, non in millisecondi.",
        "c": "Se i router non decrementassero il TTL, un pacchetto intrappolato in un ciclo di instradamento non raggiungerebbe mai la destinazione e saturerebbe la rete all'infinito."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 309,
      "title": "Header Checksum IPv4 e ricalcolo hop-by-hop",
      "topic": "rete",
      "question": "In riferimento al campo Header Checksum (16 bit) di un datagramma IPv4, quale affermazione è tecnicamente corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Protegge esclusivamente l'intestazione IPv4 (non il payload) e deve essere verificato e ricalcolato a ogni router poiché almeno il campo TTL viene modificato."
        },
        {
          "origKey": "b",
          "text": "Protegge sia l'intestazione IPv4 sia il payload di livello trasporto e viene calcolato una sola volta dalla sorgente e verificato solo a destinazione."
        },
        {
          "origKey": "c",
          "text": "Utilizza un codice CRC-32 analogo a Ethernet per rilevare e correggere automaticamente fino a 2 bit errati nell'intestazione IP."
        },
        {
          "origKey": "d",
          "text": "È opzionale e può essere impostato a zero dalla sorgente per evitare il sovraccarico computazionale nei router intermedi."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 791 / RFC 1624 / Slide 2.1",
      "explanation": [
        "L'Header Checksum IPv4 è calcolato in complemento a uno a 16 bit esclusivamente sui byte dell'intestazione IPv4, lasciando la protezione del payload ai protocolli superiori (TCP/UDP). Poiché ogni router modifica almeno il campo TTL (e potenzialmente i campi di frammentazione o ECN), il checksum deve essere verificato in ingresso e aggiornato in uscita a ogni hop."
      ],
      "wrongReasons": {
        "b": "L'Header Checksum IPv4 non copre il payload e non può restare invariato lungo il percorso a causa del decremento del TTL ad ogni router.",
        "c": "IPv4 impiega la somma in complemento a uno a 16 bit (Internet Checksum), che rileva errori ma non effettua correzione (FEC) e non è un CRC-32.",
        "d": "A differenza del checksum UDP in IPv4, l'Header Checksum IPv4 è obbligatorio e un router scarta immediatamente i datagrammi con checksum errato."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 310,
      "title": "Ruolo del campo Protocol nell'header IPv4",
      "topic": "rete",
      "question": "A cosa serve il campo Protocol (8 bit) presente nell'header di un datagramma IPv4?",
      "options": [
        {
          "origKey": "a",
          "text": "Indica il protocollo di livello Data Link (es. Ethernet o Wi-Fi) utilizzato sul collegamento fisico successivo."
        },
        {
          "origKey": "b",
          "text": "Identifica il protocollo il cui messaggio è incapsulato nel campo dati del datagramma IP (es. ICMP=1, TCP=6, UDP=17), consentendo la demultiplazione a destinazione."
        },
        {
          "origKey": "c",
          "text": "Specifica l'algoritmo di routing (OSPF, BGP o RIP) usato dai router per determinare il percorso del pacchetto."
        },
        {
          "origKey": "d",
          "text": "Identifica la versione del protocollo IP (valore 4 per IPv4, valore 6 per IPv6)."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 791 / IANA Protocol Numbers / Slide 2.1",
      "explanation": [
        "Il campo Protocol (8 bit) consente allo strato IP dell'host destinatario di sapere a quale entità di protocollo consegnare il payload del datagramma ricevuto (demultiplazione). I valori più noti assegnati da IANA sono 1 per ICMP, 6 per TCP e 17 per UDP."
      ],
      "wrongReasons": {
        "a": "Il protocollo Data Link è gestito dal livello 2 (es. EtherType nella trama Ethernet), non dal campo Protocol dell'header IP.",
        "c": "I protocolli di routing popolano la tabella di inoltro nel piano di controllo; i normali datagrammi dati non indicano quale algoritmo di routing li ha instradati.",
        "d": "La versione del protocollo IP è indicata dal campo Version (primi 4 bit dell'header), non dal campo Protocol."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 311,
      "title": "Campi DSCP ed ECN nell'header IPv4",
      "topic": "rete",
      "question": "Il secondo byte dell'header IPv4, originariamente denominato Type of Service (ToS), è oggi suddiviso in due campi distinti: DSCP (6 bit) ed ECN (2 bit). Qual è la loro funzione?",
      "options": [
        {
          "origKey": "a",
          "text": "DSCP specifica il numero di frammenti attesi, mentre ECN indica se il datagramma è crittografato con IPsec."
        },
        {
          "origKey": "b",
          "text": "DSCP contiene la porta logica del processo applicativo, mentre ECN trasporta il bit di parità dell'intestazione."
        },
        {
          "origKey": "c",
          "text": "DSCP classifica i pacchetti in classi di servizio per la gestione differenziata della QoS (DiffServ), mentre ECN consente ai router di segnalare esplicitamente la congestione senza scartare il pacchetto."
        },
        {
          "origKey": "d",
          "text": "DSCP identifica il sistema autonomo (AS) sorgente, mentre ECN abilita il routing sorgente (Source Routing)."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 2474 / RFC 3168 / Slide 2.1",
      "explanation": [
        "Secondo le RFC 2474 e 3168, i 6 bit più significativi del vecchio campo ToS formano il DSCP (Differentiated Services Code Point), usato per assegnare priorità e politiche di accodamento (QoS) nei router DiffServ. I 2 bit meno significativi formano il campo ECN (Explicit Congestion Notification), che permette ai router congestionati di marcare i pacchetti avvisando gli endpoint prima che si verifichino scarti di buffer."
      ],
      "wrongReasons": {
        "a": "La frammentazione è gestita da Identification, Flags e Fragment Offset, mentre IPsec usa protocolli dedicati (AH/ESP), non ECN.",
        "b": "I numeri di porta appartengono al livello trasporto (TCP/UDP) e il controllo di errore dell'header è affidato all'Header Checksum.",
        "d": "I numeri di AS sono gestiti dal protocollo BGP e il Source Routing è un'opzione IPv4, non una funzione di DSCP/ECN."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 312,
      "title": "Campo Total Length e dimensione massima IPv4",
      "topic": "rete",
      "question": "Nell'header IPv4, il campo Total Length è codificato su 16 bit. Quale dimensione misura e qual è il limite massimo teorico di un singolo datagramma IPv4?",
      "options": [
        {
          "origKey": "a",
          "text": "Misura la lunghezza del solo payload in byte; la dimensione massima del datagramma è 1500 byte."
        },
        {
          "origKey": "b",
          "text": "Misura la lunghezza complessiva in parole da 32 bit; la dimensione massima del datagramma è 262.140 byte."
        },
        {
          "origKey": "c",
          "text": "Misura la lunghezza del solo header più il primo segmento TCP; la dimensione massima è 65.535 bit."
        },
        {
          "origKey": "d",
          "text": "Misura la lunghezza complessiva del datagramma (header + payload) in byte; la dimensione massima teorica è 65.535 byte."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "Il campo Total Length (16 bit senza segno) indica la lunghezza totale del datagramma IPv4 espressa in byte, comprensiva sia dell'intestazione IPv4 sia del payload trasportato. Il valore massimo rappresentabile è 2^16 − 1 = 65.535 byte (anche se nella pratica i datagrammi sono molto più piccoli per adattarsi alla MTU dei link, tipicamente 1500 byte su Ethernet)."
      ],
      "wrongReasons": {
        "a": "Include anche i byte dell'header IPv4 (almeno 20 byte) e il limite del campo è 65.535 byte, non la MTU Ethernet di 1500 byte.",
        "b": "A differenza di IHL (parole da 4 byte) e Fragment Offset (blocchi da 8 byte), Total Length è espresso direttamente in byte.",
        "c": "Total Length è espresso in byte (non in bit) e misura l'intero datagramma IPv4 (header + intero payload)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 313,
      "title": "Calcolo frammentazione IPv4 su MTU 1500 byte",
      "topic": "rete",
      "question": "Un datagramma IPv4 di lunghezza totale pari a 4000 byte (con header standard di 20 byte e flag DF = 0) deve attraversare un collegamento con MTU = 1500 byte. Quanti frammenti vengono generati dal router e quali sono i rispettivi valori di lunghezza totale (L), Fragment Offset (Off) e flag More Fragments (MF)?",
      "options": [
        {
          "origKey": "a",
          "text": "3 frammenti: (L=1500, Off=0, MF=1), (L=1500, Off=185, MF=1), (L=1040, Off=370, MF=0)."
        },
        {
          "origKey": "b",
          "text": "3 frammenti: (L=1500, Off=0, MF=1), (L=1500, Off=1480, MF=1), (L=1040, Off=2960, MF=0)."
        },
        {
          "origKey": "c",
          "text": "3 frammenti: (L=1500, Off=0, MF=1), (L=1500, Off=185, MF=1), (L=1000, Off=370, MF=0)."
        },
        {
          "origKey": "d",
          "text": "3 frammenti: (L=1480, Off=0, MF=1), (L=1480, Off=185, MF=1), (L=1040, Off=370, MF=1)."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "Il payload originale è 4000 − 20 = 3980 byte. Con MTU = 1500 byte e header da 20 byte, ogni frammento non finale trasporta al massimo 1480 byte di payload (multiplo di 8: 1480 / 8 = 185). I tre frammenti avranno payload 1480, 1480 e 1020 byte (totale 3980), quindi lunghezze totali 1500, 1500 e 1040 byte (ciascuno col proprio header da 20 byte), offset 0, 185 e 370 (2960 / 8), e flag MF pari a 1, 1 e 0."
      ],
      "wrongReasons": {
        "b": "I valori 1480 e 2960 sono espressi in byte anziché in unità da 8 byte; il campo Fragment Offset divide sempre lo spiazzamento in byte per 8.",
        "c": "Dimentica di sommare i 20 byte di header IPv4 replicati nell'ultimo frammento (1020 byte di payload + 20 byte di header = 1040, non 1000).",
        "d": "Indica erroneamente 1480 come lunghezza totale invece del payload e imposta MF=1 anche sull'ultimo frammento, che invece deve avere MF=0."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 314,
      "title": "Frammentazione IPv4 con MTU non multipla di 8",
      "topic": "rete",
      "question": "Un datagramma IPv4 di lunghezza totale 1000 byte (header di 20 byte, payload di 980 byte, DF = 0) giunge a un router che deve inoltrarlo su un link con MTU = 510 byte. Quali sono le dimensioni del payload e i campi (Offset, MF) dei frammenti prodotti?",
      "options": [
        {
          "origKey": "a",
          "text": "2 frammenti: payload 490 B (Off=0, MF=1) e payload 490 B (Off=61, MF=0)."
        },
        {
          "origKey": "b",
          "text": "3 frammenti: payload 488 B (Off=0, MF=1), payload 488 B (Off=61, MF=1) e payload 4 B (Off=122, MF=0)."
        },
        {
          "origKey": "c",
          "text": "3 frammenti: payload 488 B (Off=0, MF=1), payload 488 B (Off=61, MF=1) e payload 24 B (Off=122, MF=0)."
        },
        {
          "origKey": "d",
          "text": "2 frammenti: payload 488 B (Off=0, MF=1) e payload 492 B (Off=61, MF=0)."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "Con MTU = 510 byte e header IPv4 di 20 byte, lo spazio massimo per il payload è 490 byte; poiché il payload di ogni frammento non finale deve essere un multiplo di 8 byte, si arrotonda per difetto a floor(490 / 8) × 8 = 61 × 8 = 488 byte. I primi due frammenti trasportano 488 + 488 = 976 byte (offset 0 e 61, MF = 1), lasciando esattamente 980 − 976 = 4 byte di payload per il terzo e ultimo frammento (offset 976 / 8 = 122, MF = 0, lunghezza totale 24 byte)."
      ],
      "wrongReasons": {
        "a": "490 byte non è un multiplo di 8 (490 / 8 = 61.25), quindi non può essere usato come payload di un frammento intermedio.",
        "c": "Confonde la lunghezza totale dell'ultimo frammento (24 byte = 20 di header + 4 di payload) con la sola dimensione del payload (4 byte).",
        "d": "Il secondo frammento avrebbe lunghezza totale 492 + 20 = 512 byte, superando la MTU di 510 byte del collegamento."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 315,
      "title": "Unità di misura del campo Fragment Offset",
      "topic": "rete",
      "question": "Perché il campo Fragment Offset nell'header IPv4, pur avendo una lunghezza di soli 13 bit, riesce a posizionare correttamente frammenti di datagrammi lunghi fino a 65.535 byte?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché indica il numero ordinale del frammento (1°, 2°, 3°, ...) anziché la posizione in byte dei dati."
        },
        {
          "origKey": "b",
          "text": "Perché utilizza una codifica logaritmica in base 2 dello spiazzamento rispetto all'inizio del datagramma."
        },
        {
          "origKey": "c",
          "text": "Perché esprime lo spiazzamento in unità da 8 byte (64 bit), imponendo che il payload di ogni frammento non finale sia un multiplo di 8 byte."
        },
        {
          "origKey": "d",
          "text": "Perché viene combinato con i 3 bit del campo Flags per formare un indirizzo di spiazzamento a 16 bit in byte."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "Con 13 bit si rappresentano fino a 2^13 = 8192 valori (0..8191). Moltiplicando ciascuna unità per 8 byte si coprono spiazzamenti fino a 8191 × 8 = 65.528 byte, sufficienti per qualunque datagramma IPv4 (max 65.535 byte). Come conseguenza diretta, tutti i frammenti tranne l'ultimo devono trasportare un numero di byte di dati multiplo di 8."
      ],
      "wrongReasons": {
        "a": "Se indicasse il numero ordinale del frammento, una ri-frammentazione successiva su una MTU più piccola romperebbe la numerazione sequenziale.",
        "b": "Non esiste alcuna codifica logaritmica: il fattore di scala è lineare e fisso a 8 byte.",
        "d": "I 3 bit del campo Flags sono dedicati ai flag di controllo (bit riservato, DF, MF) e non estendono il campo Fragment Offset."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 316,
      "title": "Flag DF (Don't Fragment) e Path MTU Discovery",
      "topic": "rete",
      "question": "Cosa accade quando un datagramma IPv4 con il flag DF (Don't Fragment) impostato a 1 raggiunge un router il cui collegamento in uscita ha una MTU inferiore alla lunghezza totale del datagramma?",
      "options": [
        {
          "origKey": "a",
          "text": "Il router ignora il flag DF se il buffer è libero, frammenta comunque il datagramma e imposta il bit ECN per avvisare la sorgente."
        },
        {
          "origKey": "b",
          "text": "Il router comprime il payload del datagramma a livello 3 per farlo rientrare nella MTU del collegamento."
        },
        {
          "origKey": "c",
          "text": "Il router incapsula il datagramma in un tunnel temporaneo verso il router successivo e rinvia la frammentazione al salto seguente."
        },
        {
          "origKey": "d",
          "text": "Il router scarta il datagramma e invia alla sorgente un messaggio ICMP Destination Unreachable con codice \"Fragmentation Needed and DF set\" (Type 3, Code 4)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 791 / RFC 1191 / Slide 2.1-2.2",
      "explanation": [
        "Quando il flag DF = 1 vieta la frammentazione e il datagramma eccede la MTU del link di uscita, il router deve scartare il pacchetto e notificare la sorgente tramite un messaggio ICMP Destination Unreachable (Type 3, Code 4), riportando anche la MTU del link. Questo meccanismo è la base del Path MTU Discovery (PMTUD), che permette alla sorgente di ridurre la dimensione dei pacchetti evitando frammentazione."
      ],
      "wrongReasons": {
        "a": "Il flag DF è un vincolo rigoroso: un router conforme a RFC 791 non può mai frammentare un datagramma con DF = 1.",
        "b": "Il protocollo IPv4 non esegue compressione del payload nei router.",
        "c": "Il tunneling aumenterebbe ulteriormente la dimensione del pacchetto aggiungendo un nuovo header, peggiorando il superamento della MTU."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 317,
      "title": "Riassemblaggio dei frammenti IPv4 e perdita di un frammento",
      "topic": "rete",
      "question": "Dove viene eseguito il riassemblaggio dei frammenti di un datagramma IPv4 e cosa succede se uno solo dei frammenti viene perso lungo il percorso?",
      "options": [
        {
          "origKey": "a",
          "text": "Il riassemblaggio avviene esclusivamente nell'host destinatario finale; se un frammento va perso, allo scadere del timer di riassemblaggio l'intero datagramma viene scartato."
        },
        {
          "origKey": "b",
          "text": "Il riassemblaggio avviene nel primo router successivo che dispone di una MTU sufficientemente ampia; i frammenti persi vengono ritrasmessi dal router che li ha generati."
        },
        {
          "origKey": "c",
          "text": "Il riassemblaggio avviene nell'host destinatario finale, il quale consegna comunque ai livelli superiori i frammenti arrivati correttamente chiedendo via ICMP solo il frammento mancante."
        },
        {
          "origKey": "d",
          "text": "Il riassemblaggio avviene nel default gateway della rete di destinazione, che ricostruisce il datagramma originale prima di inoltrarlo in Ethernet."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "In IPv4 il riassemblaggio viene delegato esclusivamente all'host destinatario finale, perché frammenti dello stesso datagramma possono seguire percorsi diversi attraverso router distinti. Poiché IP è un servizio best-effort privo di ritrasmissione selettiva dei frammenti, la perdita di anche un solo frammento impedisce il completamento del datagramma, che viene interamente scartato allo scadere del timer di riassemblaggio."
      ],
      "wrongReasons": {
        "b": "I router intermedi non riassemblano mai i frammenti (sarebbe costoso in memoria e impossibile in caso di instradamento su cammini multipli) né ritrasmettono frammenti IP.",
        "c": "IP non consegna mai datagrammi incompleti al livello trasporto e ICMP non prevede un meccanismo di ritrasmissione selettiva di singoli frammenti.",
        "d": "Nemmeno il router di uscita (default gateway) effettua il riassemblaggio: l'operazione spetta unicamente allo stack IP dell'host destinatario."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 318,
      "title": "Ri-frammentazione in cascata di un frammento IPv4",
      "topic": "rete",
      "question": "Un frammento IPv4 intermedio (con Identification = 42, Offset = 185, MF = 1 e payload di 1480 byte) attraversa un secondo router il cui link in uscita ha MTU = 800 byte (header 20 byte). Come vengono impostati Identification, Offset e MF nei due sotto-frammenti prodotti?",
      "options": [
        {
          "origKey": "a",
          "text": "Vengono assegnati nuovi Identification (43 e 44), gli offset ripartono da 0 e 97, e il secondo sotto-frammento ha MF = 0."
        },
        {
          "origKey": "b",
          "text": "Mantengono Identification = 42, hanno offset 185 e 282, ma il secondo sotto-frammento viene impostato con MF = 0 per chiudere la sotto-frammentazione."
        },
        {
          "origKey": "c",
          "text": "Mantengono Identification = 42, hanno offset 185 (payload 776 B) e 282 (payload 704 B), ed entrambi mantengono MF = 1."
        },
        {
          "origKey": "d",
          "text": "Un frammento IPv4 già frammentato non può essere ulteriormente frammentato e viene scartato automaticamente dal secondo router."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "La frammentazione IPv4 è progettata per supportare la ri-frammentazione trasparente. Con MTU = 800 byte e header 20 byte, il massimo payload multiplo di 8 è floor(780 / 8) × 8 = 97 × 8 = 776 byte. I due sotto-frammenti conservano Identification = 42, hanno offset 185 e 185 + 97 = 282 (payload 776 B e 704 B), ed entrambi hanno MF = 1 perché il frammento padre aveva MF = 1 (seguono ancora altri byte del datagramma originale)."
      ],
      "wrongReasons": {
        "a": "Cambiare Identification o azzerare gli offset impedirebbe al destinatario di ricomporre i sotto-frammenti nel datagramma originale.",
        "b": "Se il secondo sotto-frammento avesse MF = 0, il destinatario crederebbe erroneamente che il datagramma originale termini lì, troncando i frammenti successivi.",
        "d": "IPv4 consente esplicitamente la ri-frammentazione in cascata ogniqualvolta il flag DF è pari a 0."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 319,
      "title": "Classi di indirizzamento IPv4 Classful",
      "topic": "rete",
      "question": "Nell'originario schema di indirizzamento IPv4 classful, come veniva identificata la classe di appartenenza di un indirizzo (A, B, C, D, E) osservando i bit più significativi del primo ottetto?",
      "options": [
        {
          "origKey": "a",
          "text": "Classe A: 10; Classe B: 110; Classe C: 0; Classe D: 1110; Classe E: 1111."
        },
        {
          "origKey": "b",
          "text": "Classe A: 00; Classe B: 01; Classe C: 10; Classe D: 110; Classe E: 111."
        },
        {
          "origKey": "c",
          "text": "La classe non dipendeva dai bit dell'indirizzo, ma era codificata in un campo dedicato di 3 bit nell'header IPv4."
        },
        {
          "origKey": "d",
          "text": "Classe A: 0 (0–127); Classe B: 10 (128–191); Classe C: 110 (192–223); Classe D: 1110 (224–239, multicast); Classe E: 1111 (240–255, riservata)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 791 / Slide 2.1",
      "explanation": [
        "Nello schema classful la classe era codificata tramite un prefisso binario auto-delimitante nei bit più significativi del primo ottetto: 0 per Classe A (/8), 10 per Classe B (/16), 110 per Classe C (/24), 1110 per Classe D (indirizzi multicast 224.0.0.0–239.255.255.255) e 1111 per Classe E (240.0.0.0–255.255.255.255, riservata)."
      ],
      "wrongReasons": {
        "a": "Scambia i prefissi delle classi A, B e C: la Classe A inizia con 0, non con 10.",
        "b": "I prefissi 00 e 01 coprono entrambi metà dello spazio (0–127) che in realtà appartiene interamente alla Classe A (prefisso 0).",
        "c": "Nell'header IPv4 non è mai esistito un campo dedicato alla classe di indirizzamento."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 320,
      "title": "Numero di host utilizzabili in una subnet CIDR",
      "topic": "rete",
      "question": "Quanti indirizzi IPv4 unicast sono effettivamente assegnabili agli host all'interno di una sottorete con prefisso /27 (maschera 255.255.255.224)?",
      "options": [
        {
          "origKey": "a",
          "text": "32 host."
        },
        {
          "origKey": "b",
          "text": "30 host."
        },
        {
          "origKey": "c",
          "text": "62 host."
        },
        {
          "origKey": "d",
          "text": "27 host."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 4632 / Slide 2.1",
      "explanation": [
        "Un prefisso /27 lascia h = 32 − 27 = 5 bit per la parte hostID, generando 2^5 = 32 indirizzi totali nel blocco. Sottraendo i 2 indirizzi riservati (tutti i bit host a 0 per l'indirizzo di rete e tutti a 1 per il broadcast diretto), rimangono esattamente 2^5 − 2 = 30 indirizzi assegnabili agli host."
      ],
      "wrongReasons": {
        "a": "32 è il numero totale di indirizzi del blocco /27, ma non sottrae l'indirizzo di rete e l'indirizzo di broadcast.",
        "c": "62 è il numero di host utilizzabili di una subnet /26 (2^6 − 2), non di una /27.",
        "d": "27 indica il numero di bit del prefisso di rete, non il numero di host disponibili."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 321,
      "title": "Indirizzo di rete e broadcast per subnet /26",
      "topic": "rete",
      "question": "Dato un host configurato con indirizzo IPv4 192.168.45.140/26, quali sono rispettivamente l'indirizzo di rete, il range degli indirizzi host utilizzabili e l'indirizzo di broadcast diretto della sua sottorete?",
      "options": [
        {
          "origKey": "a",
          "text": "Rete: 192.168.45.0; Host: 192.168.45.1 – 192.168.45.254; Broadcast: 192.168.45.255."
        },
        {
          "origKey": "b",
          "text": "Rete: 192.168.45.128; Host: 192.168.45.129 – 192.168.45.158; Broadcast: 192.168.45.159."
        },
        {
          "origKey": "c",
          "text": "Rete: 192.168.45.128; Host: 192.168.45.129 – 192.168.45.190; Broadcast: 192.168.45.191."
        },
        {
          "origKey": "d",
          "text": "Rete: 192.168.45.64; Host: 192.168.45.65 – 192.168.45.190; Broadcast: 192.168.45.191."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 4632 / Slide 2.1",
      "explanation": [
        "La maschera /26 corrisponde a 255.255.255.192 (6 bit di host, blocchi di ampiezza 2^6 = 64 nell'ultimo ottetto: 0–63, 64–127, 128–191, 192–255). Poiché 140 ricade nel blocco 128–191, l'indirizzo di rete è 192.168.45.128, il broadcast diretto è 192.168.45.191 e gli host validi vanno da 192.168.45.129 a 192.168.45.190."
      ],
      "wrongReasons": {
        "a": "Corrisponde erroneamente a una maschera /24 anziché /26.",
        "b": "Calcola un blocco di ampiezza 32 (proprio di una /27) anziché 64 (proprio di una /26).",
        "d": "L'intervallo 64–191 coprirebbe 128 indirizzi (una /25 non allineata), non un blocco /26 da 64 indirizzi."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 322,
      "title": "Verifica di appartenenza alla stessa subnet /22",
      "topic": "rete",
      "question": "Un host A con indirizzo 172.20.4.15/22 deve inviare un datagramma IPv4 a un host B con indirizzo 172.20.7.200/22. Quale modalità di consegna viene adottata da A e perché?",
      "options": [
        {
          "origKey": "a",
          "text": "Consegna diretta, perché entrambi gli indirizzi appartengono alla stessa sottorete 172.20.4.0/22 (intervallo 172.20.4.0 – 172.20.7.255)."
        },
        {
          "origKey": "b",
          "text": "Consegna indiretta tramite default gateway, perché il terzo ottetto di A (4) differisce dal terzo ottetto di B (7)."
        },
        {
          "origKey": "c",
          "text": "Consegna indiretta, perché la sottorete 172.20.4.0/22 si estende solo da 172.20.4.0 a 172.20.5.255."
        },
        {
          "origKey": "d",
          "text": "Consegna diretta solo se un router intermedio abilita il Proxy ARP tra le due reti /24."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 4632 / Slide 2.1",
      "explanation": [
        "La maschera /22 (255.255.252.0) lascia 10 bit per l'hostID (2 bit nel terzo ottetto e 8 bit nel quarto), creando blocchi di 4 valori nel terzo ottetto (0–3, 4–7, 8–11, ...). Applicando l'AND con 255.255.252.0, sia 172.20.4.15 sia 172.20.7.200 producono lo stesso indirizzo di rete 172.20.4.0, pertanto A esegue una consegna diretta risolvendo via ARP il MAC di B."
      ],
      "wrongReasons": {
        "b": "Confrontare solo il terzo ottetto equivale a supporre erroneamente una maschera /24 invece di /22.",
        "c": "L'intervallo 172.20.4.0 – 172.20.5.255 corrisponde a un prefisso /23 (blocco di 2 nel terzo ottetto), non /22.",
        "d": "Non sono due reti /24 separate ma un'unica sottorete /22: l'host A non ha bisogno di alcun router né di Proxy ARP."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 323,
      "title": "Progettazione di sottoreti con VLSM",
      "topic": "rete",
      "question": "Un amministratore dispone del blocco 192.168.10.0/24 e deve allocare tre sottoreti non sovrapposte usando VLSM (Variable Length Subnet Mask) per ospitare rispettivamente 100 host (Rete A), 50 host (Rete B) e 20 host (Rete C). Quale allocazione è valida e minimizza lo spreco di indirizzi?",
      "options": [
        {
          "origKey": "a",
          "text": "Rete A: 192.168.10.0/25; Rete B: 192.168.10.128/26; Rete C: 192.168.10.192/28."
        },
        {
          "origKey": "b",
          "text": "Rete A: 192.168.10.0/25; Rete B: 192.168.10.100/26; Rete C: 192.168.10.192/27."
        },
        {
          "origKey": "c",
          "text": "Rete A: 192.168.10.0/26; Rete B: 192.168.10.64/26; Rete C: 192.168.10.128/27."
        },
        {
          "origKey": "d",
          "text": "Rete A: 192.168.10.0/25; Rete B: 192.168.10.128/26; Rete C: 192.168.10.192/27."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 4632 / Slide 2.1",
      "explanation": [
        "Con VLSM si assegnano i prefissi dalla rete più grande alla più piccola: per 100 host servono almeno 7 bit host (/25, 126 host) -> 192.168.10.0/25 (.0–.127); per 50 host servono 6 bit host (/26, 62 host) -> 192.168.10.128/26 (.128–.191); per 20 host servono 5 bit host (/27, 30 host) -> 192.168.10.192/27 (.192–.223). Tutte le sottoreti sono correttamente allineate e disgiunte, lasciando libero 192.168.10.224/27."
      ],
      "wrongReasons": {
        "a": "Una sottorete /28 offre solo 2^4 − 2 = 14 host utilizzabili, insufficienti per i 20 host richiesti dalla Rete C.",
        "b": "L'indirizzo 192.168.10.100 non è un confine valido per un blocco /26 e si sovrappone alla Rete A (.0–.127).",
        "c": "Una sottorete /26 supporta al massimo 62 host, insufficienti per i 100 host richiesti dalla Rete A."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 324,
      "title": "Longest Prefix Matching nella forwarding table",
      "topic": "rete",
      "question": "Un router possiede le seguenti voci nella propria tabella di inoltro: (1) 130.192.0.0/16 -> Int. A; (2) 130.192.16.0/20 -> Int. B; (3) 130.192.20.0/22 -> Int. C; (4) 130.192.24.0/22 -> Int. D; (5) 0.0.0.0/0 -> Int. E. Su quale interfaccia verrà inoltrato un datagramma destinato a 130.192.23.5?",
      "options": [
        {
          "origKey": "a",
          "text": "Interfaccia A, perché 130.192.0.0/16 è la prima voce della tabella che soddisfa la corrispondenza."
        },
        {
          "origKey": "b",
          "text": "Interfaccia C, perché 130.192.20.0/22 è il prefisso più lungo (più specifico) tra quelli che contengono 130.192.23.5."
        },
        {
          "origKey": "c",
          "text": "Interfaccia B, perché 130.192.23.5 non ricade nel prefisso 130.192.20.0/22."
        },
        {
          "origKey": "d",
          "text": "Interfaccia D, perché 23 è più vicino numericamente a 24 che a 20."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 4632 / Slide 2.1",
      "explanation": [
        "L'indirizzo 130.192.23.5 soddisfa la voce /0 (E), la voce /16 (A), la voce 130.192.16.0/20 (B, intervallo 16–31) e la voce 130.192.20.0/22 (C, intervallo 20–23), mentre non soddisfa 130.192.24.0/22 (intervallo 24–27). In base alla regola del Longest Prefix Matching (corrispondenza del prefisso più lungo), il router seleziona la voce più specifica, ovvero /22 -> Interfaccia C."
      ],
      "wrongReasons": {
        "a": "Il forwarding IP CIDR non si ferma alla prima voce in ordine di lista, ma sceglie sempre il prefisso più lungo tra tutti quelli che fanno match.",
        "c": "Il prefisso 130.192.20.0/22 copre il terzo ottetto da 20 a 23 (20 + 4 − 1 = 23), quindi include a pieno titolo 130.192.23.5.",
        "d": "La vicinanza decimale non conta: 23 (00010111) non condivide i primi 6 bit del terzo ottetto con 24 (00011000)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 325,
      "title": "Aggregazione di rotte (Supernetting) in CIDR",
      "topic": "rete",
      "question": "Un ISP gestisce quattro blocchi contigui assegnati a clienti diversi: 200.23.16.0/23, 200.23.18.0/23, 200.23.20.0/23 e 200.23.22.0/23. Quale singolo prefisso aggregato (supernet) deve annunciare verso il resto di Internet per riassumere esattamente questi quattro blocchi senza includere indirizzi esterni?",
      "options": [
        {
          "origKey": "a",
          "text": "200.23.16.0/21"
        },
        {
          "origKey": "b",
          "text": "200.23.16.0/22"
        },
        {
          "origKey": "c",
          "text": "200.23.16.0/20"
        },
        {
          "origKey": "d",
          "text": "200.23.0.0/16"
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 4632 / Slide 2.1",
      "explanation": [
        "I quattro blocchi /23 coprono il terzo ottetto da 16 a 23 (8 blocchi /24 consecutivi). In binario, 16 è 00010000 e 23 è 00010111: i primi 5 bit del terzo ottetto (00010) sono identici per tutto l'intervallo, mentre gli ultimi 3 bit assumono tutte le 8 combinazioni possibili. Il prefisso aggregato esatto è quindi 16 + 5 = 21 bit, ovvero 200.23.16.0/21."
      ],
      "wrongReasons": {
        "b": "Il prefisso 200.23.16.0/22 copre solo il terzo ottetto da 16 a 19, escludendo i blocchi 200.23.20.0/23 e 200.23.22.0/23.",
        "c": "Il prefisso 200.23.16.0/20 coprirebbe da 16 a 31, includendo indebitamente anche gli indirizzi 200.23.24.0 – 200.23.31.255.",
        "d": "Il prefisso /16 includerebbe l'intero spazio 200.23.0.0 – 200.23.255.255, ben oltre i quattro blocchi dell'ISP."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 326,
      "title": "Spazi di indirizzamento IPv4 privati (RFC 1918)",
      "topic": "rete",
      "question": "Quali sono esattamente i tre blocchi di indirizzi IPv4 riservati dalla RFC 1918 per l'uso esclusivo all'interno di reti private (non instradabili sulla Internet pubblica)?",
      "options": [
        {
          "origKey": "a",
          "text": "10.0.0.0/8, 172.16.0.0/16 e 192.168.0.0/24."
        },
        {
          "origKey": "b",
          "text": "10.0.0.0/8, 169.254.0.0/16 e 192.168.0.0/16."
        },
        {
          "origKey": "c",
          "text": "10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16."
        },
        {
          "origKey": "d",
          "text": "127.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 1918 / Slide 2.1",
      "explanation": [
        "La RFC 1918 definisce tre blocchi privati riutilizzabili liberamente in reti locali dietro NAT: 10.0.0.0/8 (10.0.0.0 – 10.255.255.255), 172.16.0.0/12 (172.16.0.0 – 172.31.255.255) e 192.168.0.0/16 (192.168.0.0 – 192.168.255.255)."
      ],
      "wrongReasons": {
        "a": "I prefissi /16 e /24 restringono erroneamente i blocchi: il secondo blocco è un /12 (fino a 172.31.x.x) e il terzo è un /16 (fino a 192.168.255.x).",
        "b": "169.254.0.0/16 è il blocco Link-Local (APIPA, RFC 3927), non uno dei tre blocchi privati RFC 1918.",
        "d": "127.0.0.0/8 è lo spazio riservato al loopback locale dell'host, non un blocco privato per reti aziendali."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 327,
      "title": "Indirizzi speciali Loopback e Link-Local (APIPA)",
      "topic": "rete",
      "question": "Qual è la funzione corretta degli spazi di indirizzi IPv4 speciali 127.0.0.0/8 e 169.254.0.0/16?",
      "options": [
        {
          "origKey": "a",
          "text": "127.0.0.0/8 identifica il default gateway della rete locale, mentre 169.254.0.0/16 è riservato al traffico multicast."
        },
        {
          "origKey": "b",
          "text": "127.0.0.0/8 è assegnato temporaneamente dal DHCP durante il rinnovo, mentre 169.254.0.0/16 identifica i server DNS pubblici."
        },
        {
          "origKey": "c",
          "text": "Entrambi gli spazi sono blocchi pubblici deprecati e oggi riassegnati ai grandi provider cloud."
        },
        {
          "origKey": "d",
          "text": "127.0.0.0/8 è riservato al loopback interno dell'host (traffico che non esce sulla rete fisica), mentre 169.254.0.0/16 è usato per l'autoconfigurazione link-local (APIPA) quando un host non riesce a contattare un server DHCP."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 1122 / RFC 3927 / Slide 2.1",
      "explanation": [
        "I datagrammi destinati a 127.0.0.0/8 (tipicamente 127.0.0.1) restano confinati nello stack TCP/IP locale dell'host e non vengono mai trasmessi sull'interfaccia fisica. Il blocco 169.254.0.0/16 (RFC 3927, APIPA) consente invece a un host di auto-assegnarsi un indirizzo valido solo sul collegamento locale in assenza di risposta da un server DHCP."
      ],
      "wrongReasons": {
        "a": "Il traffico multicast IPv4 usa 224.0.0.0/4 e il default gateway possiede un normale indirizzo unicast della sottorete.",
        "b": "Durante la richiesta DHCP iniziale l'host usa 0.0.0.0 come sorgente, non 127.0.0.0/8.",
        "c": "Entrambi gli spazi sono tuttora riservati da IANA a scopi speciali e non sono instradabili su Internet."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 328,
      "title": "Distinzione tra Routing e Forwarding",
      "topic": "rete",
      "question": "Nel livello di rete, quale differenza fondamentale intercorre tra la funzione di Routing (piano di controllo) e la funzione di Forwarding (piano dati)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il Routing avviene in hardware a velocità di linea su ogni singolo pacchetto, mentre il Forwarding è eseguito periodicamente via software dai protocolli OSPF e BGP."
        },
        {
          "origKey": "b",
          "text": "Il Routing è un processo di rete globale che calcola i percorsi migliori e popola la tabella di inoltro, mentre il Forwarding è l'operazione locale e ad alta velocità con cui il router sposta ciascun pacchetto dalla porta di ingresso alla porta di uscita consultando tale tabella."
        },
        {
          "origKey": "c",
          "text": "Il Routing riguarda esclusivamente la rete IPv6, mentre il Forwarding è il meccanismo utilizzato nelle reti IPv4."
        },
        {
          "origKey": "d",
          "text": "Il Routing traduce gli indirizzi IP in indirizzi MAC, mentre il Forwarding converte gli indirizzi privati in indirizzi pubblici."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 2.1 / Kurose-Ross Cap. 4",
      "explanation": [
        "Il Routing (Control Plane) opera su scala globale e su tempi relativamente lenti (secondi) tramite protocolli di instradamento (es. OSPF, BGP) per determinare i cammini ottimi e costruire la forwarding table. Il Forwarding (Data Plane) è invece l'azione locale svolta per ogni singolo datagramma in pochi nanosecondi (tipicamente in hardware) per trasferirlo dall'interfaccia di ingresso a quella di uscita appropriata."
      ],
      "wrongReasons": {
        "a": "Inverte esattamente i ruoli, i tempi e le implementazioni di Routing e Forwarding.",
        "c": "Sia IPv4 sia IPv6 separano nettamente il piano di controllo (routing) dal piano dati (forwarding).",
        "d": "La traduzione IP->MAC è svolta da ARP/NDP, mentre la traduzione privato->pubblico è svolta dal NAT."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 329,
      "title": "Incapsulamento di ICMP nel datagramma IPv4",
      "topic": "rete",
      "question": "A livello di struttura dei pacchetti, come viene trasportato in rete un messaggio del protocollo ICMP (Internet Control Message Protocol)?",
      "options": [
        {
          "origKey": "a",
          "text": "È incapsulato direttamente nel payload di un datagramma IPv4 (con campo Protocol = 1), senza alcun header di livello trasporto TCP o UDP."
        },
        {
          "origKey": "b",
          "text": "È incapsulato in un segmento UDP sulla porta well-known 7 per garantire bassa latenza."
        },
        {
          "origKey": "c",
          "text": "È incapsulato direttamente in una trama Ethernet con un proprio EtherType dedicato, bypassando completamente IP."
        },
        {
          "origKey": "d",
          "text": "È incapsulato in un segmento TCP per garantire la consegna affidabile delle segnalazioni di errore."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 792 / Slide 2.2",
      "explanation": [
        "Sebbene ICMP sia concettualmente parte integrante del livello di rete, i suoi messaggi vengono incapsulati direttamente nel campo dati di un datagramma IPv4 con il campo Protocol impostato a 1. Non utilizza né TCP né UDP e, come IP, non garantisce la consegna affidabile."
      ],
      "wrongReasons": {
        "b": "La porta UDP/TCP 7 è il vecchio servizio Echo di livello applicativo, non ICMP; ICMP non usa numeri di porta.",
        "c": "Quello descritto è il comportamento di ARP (EtherType 0x0806), mentre ICMP viaggia sempre dentro datagrammi IP (può attraversare router).",
        "d": "Usare TCP per segnalare errori di rete introdurrebbe una dipendenza circolare e un overhead incompatibile con le segnalazioni di livello 3."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 330,
      "title": "Classificazione dei messaggi ICMP: errore vs query",
      "topic": "rete",
      "question": "I messaggi ICMPv4 si suddividono in messaggi di segnalazione d'errore e messaggi di interrogazione (query). Quale tra le seguenti coppie elenca correttamente solo messaggi di errore ICMP?",
      "options": [
        {
          "origKey": "a",
          "text": "Echo Request (Type 8) e Echo Reply (Type 0)."
        },
        {
          "origKey": "b",
          "text": "Timestamp Request (Type 13) e Destination Unreachable (Type 3)."
        },
        {
          "origKey": "c",
          "text": "Destination Unreachable (Type 3), Time Exceeded (Type 11) e Parameter Problem (Type 12)."
        },
        {
          "origKey": "d",
          "text": "ARP Request e Time Exceeded (Type 11)."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 792 / Slide 2.2",
      "explanation": [
        "I messaggi ICMP di errore segnalano anomalie verificatesi durante l'elaborazione o l'inoltro di un datagramma IP: tra i principali figurano Destination Unreachable (Type 3), Time Exceeded (Type 11), Parameter Problem (Type 12) e Redirect (Type 5). I messaggi Echo Request/Reply e Timestamp appartengono invece alla categoria query (diagnostica)."
      ],
      "wrongReasons": {
        "a": "Echo Request (Type 8) ed Echo Reply (Type 0) sono messaggi di interrogazione (query), usati dal comando ping.",
        "b": "Timestamp Request (Type 13) è un messaggio di query, non di segnalazione d'errore.",
        "d": "ARP Request appartiene al protocollo ARP, non al protocollo ICMP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 331,
      "title": "Payload diagnostico nei messaggi di errore ICMP",
      "topic": "rete",
      "question": "Oltre ai campi Type, Code e Checksum, cosa include obbligatoriamente il payload di un messaggio ICMP di errore (RFC 792) e qual è lo scopo di tale inclusione?",
      "options": [
        {
          "origKey": "a",
          "text": "L'intera tabella di routing del router che ha rilevato l'errore, per consentire alla sorgente di ricalcolare il percorso."
        },
        {
          "origKey": "b",
          "text": "L'intestazione IP originale più almeno i primi 8 byte (64 bit) del payload del datagramma che ha causato l'errore, così che la sorgente possa risalire al protocollo e alle porte TCP/UDP coinvolte."
        },
        {
          "origKey": "c",
          "text": "L'intero datagramma IP originale completo di tutto il payload applicativo, per permettere all'host mittente di ritrasmetterlo senza bufferizzarlo."
        },
        {
          "origKey": "d",
          "text": "Esclusivamente l'indirizzo MAC del router guasto e il timestamp UTC dell'evento."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 792 / Slide 2.2",
      "explanation": [
        "Ogni messaggio di errore ICMP riporta nel proprio corpo l'header IP del pacchetto incriminato seguito dai primi 8 byte del suo payload. Poiché nei segmenti TCP e UDP i primi 4 byte contengono le porte sorgente e destinazione (e in TCP i successivi 4 il Sequence Number), l'host sorgente può identificare esattamente quale socket/processo ha generato il traffico fallito."
      ],
      "wrongReasons": {
        "a": "Un router non invia mai la propria tabella di routing nei messaggi ICMP per motivi di dimensione e sicurezza.",
        "c": "Includere l'intero datagramma originale potrebbe causare frammentazione del messaggio ICMP stesso e amplificazione di traffico; la RFC 792 limita il minimo obbligatorio a header IP + 8 byte.",
        "d": "Gli indirizzi MAC hanno rilevanza solo sul singolo link locale e non permetterebbero alla sorgente remota di identificare la sessione di trasporto."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 332,
      "title": "ICMP Time Exceeded: Code 0 vs Code 1",
      "topic": "rete",
      "question": "Il messaggio di errore ICMP Time Exceeded (Type 11) prevede due distinti codici (Code 0 e Code 1). Quali eventi segnalano rispettivamente?",
      "options": [
        {
          "origKey": "a",
          "text": "Code 0 indica la scadenza del lease DHCP; Code 1 indica la scadenza di una voce nella cache ARP."
        },
        {
          "origKey": "b",
          "text": "Code 0 indica la scadenza del timer RTO di TCP; Code 1 indica il timeout di una connessione HTTP persistente."
        },
        {
          "origKey": "c",
          "text": "Code 0 indica che il datagramma ha superato la MTU del link; Code 1 indica che la rete destinazione non è raggiungibile."
        },
        {
          "origKey": "d",
          "text": "Code 0 indica che il campo TTL del datagramma è sceso a 0 durante il transito in un router; Code 1 indica la scadenza del timer di riassemblaggio dei frammenti IP presso l'host destinatario."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 792 / Slide 2.2",
      "explanation": [
        "ICMP Type 11 copre due diverse scadenze a livello IP: Code 0 (TTL Exceeded in Transit) è generato da un router quando decrementa il TTL a 0 (meccanismo sfruttato da traceroute); Code 1 (Fragment Reassembly Time Exceeded) è generato dall'host destinatario quando scade il timeout di attesa per i frammenti mancanti di un datagramma frammentato."
      ],
      "wrongReasons": {
        "a": "Le scadenze di DHCP e ARP non generano messaggi ICMP Time Exceeded.",
        "b": "I timeout di TCP e HTTP sono gestiti rispettivamente ai livelli trasporto e applicazione, non tramite ICMP.",
        "c": "Il superamento della MTU con DF=1 (Code 4) e la rete irraggiungibile (Code 0) appartengono a ICMP Type 3 (Destination Unreachable), non a Type 11."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 333,
      "title": "Handshake DORA e porte UDP in DHCP",
      "topic": "rete",
      "question": "Qual è la sequenza corretta dei quattro messaggi scambiati durante l'acquisizione iniziale di un indirizzo IPv4 tramite DHCP e quali porte di livello trasporto vengono impiegate?",
      "options": [
        {
          "origKey": "a",
          "text": "DHCPDISCOVER -> DHCPOFFER -> DHCPREQUEST -> DHCPACK, utilizzando UDP con porta 68 lato client e porta 67 lato server."
        },
        {
          "origKey": "b",
          "text": "DHCPREQUEST -> DHCPOFFER -> DHCPDISCOVER -> DHCPACK, utilizzando TCP con porta 67 lato client e porta 68 lato server."
        },
        {
          "origKey": "c",
          "text": "DHCPDISCOVER -> DHCPACK -> DHCPREQUEST -> DHCPOFFER, utilizzando UDP con porta 53 lato server e porta effimera lato client."
        },
        {
          "origKey": "d",
          "text": "DHCPHELLO -> DHCPASSIGN -> DHCPCONFIRM -> DHCPDONE, incapsulati direttamente in IP senza UDP."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 2131 / Slide 2.2",
      "explanation": [
        "L'allocazione DHCP segue il ciclo a 4 messaggi noto come DORA: il client invia DHCPDISCOVER, uno o più server rispondono con DHCPOFFER, il client seleziona un'offerta con DHCPREQUEST e il server conferma con DHCPACK. DHCP opera su UDP (non potendo instaurare una connessione TCP prima di avere un IP), usando sempre porta 68 sul client e porta 67 sul server."
      ],
      "wrongReasons": {
        "b": "L'ordine dei messaggi è errato, DHCP usa UDP (non TCP) e le porte 67/68 sono invertite.",
        "c": "L'ordine ACK/OFFER è invertito e la porta UDP 53 appartiene al DNS, non al DHCP.",
        "d": "I nomi dei messaggi sono inventati e DHCP utilizza UDP (porte 67/68), non incapsulamento diretto in IP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 334,
      "title": "Perché DHCPREQUEST viene inviato in broadcast",
      "topic": "rete",
      "question": "Durante la fase di configurazione iniziale DHCP, dopo aver ricevuto una o più proposte DHCPOFFER, per quale ragione il client trasmette il messaggio DHCPREQUEST in broadcast (255.255.255.255) anziché in unicast al solo server prescelto?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il protocollo UDP non supporta l'invio di datagrammi unicast verso la porta 67."
        },
        {
          "origKey": "b",
          "text": "Perché il client vuole accettare contemporaneamente tutti gli indirizzi offerti da tutti i server DHCP per bilanciare il carico."
        },
        {
          "origKey": "c",
          "text": "Per informare il server prescelto dell'accettazione e contestualmente notificare in modo implicito agli altri server DHCP che avevano inviato un'offerta di annullarla e rilasciare gli indirizzi prenotati."
        },
        {
          "origKey": "d",
          "text": "Perché il messaggio DHCPOFFER non contiene l'indirizzo IP del server DHCP mittente."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 2131 / Slide 2.2",
      "explanation": [
        "In una rete locale possono coesistere più server DHCP per ridondanza, e tutti potrebbero rispondere al DHCPDISCOVER con un DHCPOFFER. Inviando DHCPREQUEST in broadcast (con l'opzione Server Identifier impostata sull'IP del server scelto), il client conferma la scelta al server vincitore e permette agli altri server di liberare immediatamente gli indirizzi proposti."
      ],
      "wrongReasons": {
        "a": "UDP supporta normalmente l'unicast su porta 67 (infatti il rinnovo al timer T1 avviene in unicast).",
        "b": "Un'interfaccia in fase DORA accetta una sola offerta alla volta, non tutte contemporaneamente.",
        "d": "Il DHCPOFFER include sempre l'opzione Server Identifier con l'indirizzo IP del server che ha formulato l'offerta."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 335,
      "title": "Rinnovo del lease DHCP: timer T1 e T2",
      "topic": "rete",
      "question": "Un client DHCP ottiene un indirizzo IPv4 con tempo di concessione (lease time) T. Cosa accade tipicamente allo scadere dei timer di rinnovo T1 (50% di T) e T2 (87,5% di T)?",
      "options": [
        {
          "origKey": "a",
          "text": "A T1 il client rilascia immediatamente l'indirizzo IP e resta disconnesso fino a T2, quando invia un nuovo DHCPDISCOVER."
        },
        {
          "origKey": "b",
          "text": "A T1 il client entra in stato Renewing e invia un DHCPREQUEST in unicast al server originale; se non ottiene risposta, a T2 entra in stato Rebinding e invia un DHCPREQUEST in broadcast verso qualsiasi server DHCP disponibile."
        },
        {
          "origKey": "c",
          "text": "A T1 il server DHCP invia un DHCPACK spontaneo; a T2 il client passa automaticamente a un indirizzo 169.254.0.0/16."
        },
        {
          "origKey": "d",
          "text": "A T1 il client invia un DHCPREQUEST in broadcast; a T2, se nessun server risponde, l'indirizzo viene prorogato automaticamente per altri T secondi."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 2131 / Slide 2.2",
      "explanation": [
        "Per mantenere la continuità dell'indirizzo senza traffico broadcast inutile, a T1 = 0,5·T (stato Renewing) il client contatta direttamente in unicast il server che gli ha concesso il lease. Se tale server non risponde entro T2 = 0,875·T (stato Rebinding), il client invia DHCPREQUEST in broadcast per provare a estendere il lease presso qualsiasi altro server DHCP della rete; solo allo scadere del 100% di T deve smettere di usare l'IP."
      ],
      "wrongReasons": {
        "a": "Il client continua a utilizzare regolarmente il proprio indirizzo IP durante gli stati Renewing e Rebinding fino alla scadenza effettiva del lease.",
        "c": "Il rinnovo è sempre iniziato dal client, non dal server, e APIPA subentra solo se il processo di acquisizione iniziale fallisce del tutto.",
        "d": "A T1 la richiesta è unicast (non broadcast) e alla scadenza del lease l'host non può mai prorogare autonomamente l'indirizzo senza autorizzazione del server."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 336,
      "title": "Ruolo dell'indirizzo 0.0.0.0 nel bootstrap DHCP",
      "topic": "rete",
      "question": "Durante la fase iniziale di configurazione tramite DHCP, perché l'host client inserisce l'indirizzo 0.0.0.0 come IP sorgente nel datagramma che trasporta il messaggio DHCPDISCOVER?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché 0.0.0.0 indica che il datagramma deve essere inoltrato attraverso la rotta di default verso Internet."
        },
        {
          "origKey": "b",
          "text": "Perché 0.0.0.0 è l'indirizzo di loopback riservato al demone DHCP locale."
        },
        {
          "origKey": "c",
          "text": "Perché il client richiede esplicitamente al server di assegnargli un indirizzo della sottorete 0.0.0.0/8."
        },
        {
          "origKey": "d",
          "text": "Perché l'host non dispone ancora di un indirizzo IPv4 assegnato, ma il campo Source IP dell'header IPv4 è obbligatorio e 0.0.0.0 rappresenta convenzionalmente \"questo host su questa rete\" (indirizzo non specificato)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 1122 / RFC 2131 / Slide 2.2",
      "explanation": [
        "L'header IPv4 richiede sempre un indirizzo sorgente a 32 bit. Un host appena connesso che non possiede ancora un IP utilizza l'indirizzo speciale 0.0.0.0 (\"unspecified\" / \"this host\") come sorgente e 255.255.255.255 come destinazione nel DHCPDISCOVER, inserendo invece il proprio indirizzo MAC nei campi DHCP per essere identificato dal server."
      ],
      "wrongReasons": {
        "a": "0.0.0.0/0 è la rotta di default nelle tabelle di routing, ma come indirizzo sorgente di un pacchetto non implica alcun inoltro verso Internet.",
        "b": "L'indirizzo di loopback è 127.0.0.1 (127.0.0.0/8), non 0.0.0.0.",
        "c": "Lo spazio 0.0.0.0/8 non è assegnabile agli host in rete."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 337,
      "title": "Impatto del NAPT sui checksum IP e TCP/UDP",
      "topic": "rete",
      "question": "Quando un router domestico che implementa NAPT (Network Address and Port Translation) riscrive l'indirizzo IP sorgente e la porta sorgente di un segmento TCP in uscita verso Internet, quale operazione aggiuntiva è obbligato a eseguire sui campi di controllo d'errore?",
      "options": [
        {
          "origKey": "a",
          "text": "Deve ricalcolare esclusivamente l'Header Checksum IPv4, poiché il checksum TCP copre solo i dati applicativi."
        },
        {
          "origKey": "b",
          "text": "Non deve ricalcolare alcun checksum, perché la modifica avviene prima del livello fisico."
        },
        {
          "origKey": "c",
          "text": "Deve aggiornare sia l'Header Checksum IPv4 (per la modifica dell'IP e del TTL) sia il checksum del segmento TCP/UDP (poiché include lo pseudo-header IP e il numero di porta)."
        },
        {
          "origKey": "d",
          "text": "Deve azzerare il checksum TCP affinché il server remoto disabiliti il controllo di integrità."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 3022 / Slide 2.2",
      "explanation": [
        "Il checksum TCP (e quello UDP se abilitato) viene calcolato includendo uno pseudo-header che contiene gli indirizzi IP sorgente e destinazione, oltre ai numeri di porta dell'header di trasporto. Poiché il NAPT modifica sia l'IP sia la porta, deve obbligatoriamente ricalcolare (o aggiornare incrementalmente) sia l'Header Checksum IPv4 sia il checksum TCP/UDP, altrimenti il pacchetto verrebbe scartato a destinazione."
      ],
      "wrongReasons": {
        "a": "Il checksum TCP copre header TCP (incluse le porte), payload e pseudo-header IP; senza aggiornarlo, il destinatario scarterebbe il segmento.",
        "b": "Qualunque alterazione dei bit coperti da un checksum invalida il valore calcolato dalla sorgente.",
        "d": "In TCP il checksum è obbligatorio e non può essere disabilitato azzerandolo."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 338,
      "title": "Collisione di porte sorgente in una tabella NAPT",
      "topic": "rete",
      "question": "Due host della stessa LAN privata, 192.168.1.10 e 192.168.1.20, aprono contemporaneamente una connessione TCP verso lo stesso server web (93.184.216.34:443) scegliendo casualmente la medesima porta sorgente locale 52000. Come gestisce la situazione un router NAPT con un solo IP pubblico 203.0.113.5?",
      "options": [
        {
          "origKey": "a",
          "text": "Assegna alle due connessioni due porte sorgente pubbliche distinte sull'IP 203.0.113.5 (es. 40001 e 40002), registrando entrambe le mappature nella tabella NAT per demultiplare correttamente i pacchetti di ritorno."
        },
        {
          "origKey": "b",
          "text": "Blocca la seconda connessione inviando un TCP RST a 192.168.1.20 fino alla chiusura della prima sessione."
        },
        {
          "origKey": "c",
          "text": "Lascia invariata la porta 52000 per entrambi e distingue le risposte leggendo l'indirizzo MAC destinazione contenuto nell'header IP restituito dal server."
        },
        {
          "origKey": "d",
          "text": "Richiede dinamicamente un secondo indirizzo IP pubblico al server DHCP dell'ISP per la durata della seconda connessione."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 3022 / Slide 2.2",
      "explanation": [
        "Il NAPT risolve le collisioni di porte locali traducendo ciascuna coppia (IP privato, porta privata) in una coppia (IP pubblico, porta pubblica) univoca nella tabella di traduzione. Così 192.168.1.10:52000 può diventare 203.0.113.5:40001 e 192.168.1.20:52000 diventare 203.0.113.5:40002: al rientro dei segmenti dal server, la porta di destinazione (40001 o 40002) identifica univocamente l'host interno destinatario."
      ],
      "wrongReasons": {
        "b": "Il vantaggio chiave del NAPT è proprio permettere migliaia di sessioni simultanee anche con porte locali identiche, senza bloccare gli host.",
        "c": "Gli indirizzi MAC non attraversano i router e non compaiono nell'header IP restituito da un server remoto.",
        "d": "Il NAPT nasce proprio per condividere un singolo IP pubblico senza richiedere indirizzi aggiuntivi all'ISP."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 339,
      "title": "NAT e violazione del principio End-to-End",
      "topic": "rete",
      "question": "Dal punto di vista architetturale, perché l'uso diffuso del NAPT viene tradizionalmente criticato rispetto ai principi progettuali originari di Internet?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché obbliga tutti gli host della rete privata a utilizzare indirizzi IPv6."
        },
        {
          "origKey": "b",
          "text": "Perché impedisce ai client interni di aprire connessioni HTTP/HTTPS verso server pubblici."
        },
        {
          "origKey": "c",
          "text": "Perché elimina completamente la necessità di tabelle di routing nei router dell'ISP."
        },
        {
          "origKey": "d",
          "text": "Perché viola la separazione a livelli (un nodo di livello 3 ispeziona e riscrive campi di livello 4 TCP/UDP), mantiene stato per-flusso nella rete e rompe la raggiungibilità diretta end-to-end verso nodi dietro NAT."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 3022 / Slide 2.2",
      "explanation": [
        "Secondo il principio end-to-end, i router di livello 3 dovrebbero solo inoltrare pacchetti senza mantenere stato delle connessioni né manipolare gli header di livello trasporto. Il NAPT invece modifica indirizzi IP e porte TCP/UDP, richiede stato in memoria per ogni flusso attivo e impedisce connessioni iniziate dall'esterno verso host interni a meno di configurare port forwarding statico o tecniche di NAT traversal (UPnP, STUN, TURN)."
      ],
      "wrongReasons": {
        "a": "Il NAPT è stato introdotto per prolungare la vita di IPv4, non per imporre IPv6.",
        "b": "Le connessioni client->server iniziate dall'interno (come HTTP/HTTPS) funzionano normalmente dietro NAPT.",
        "c": "I router dell'ISP continuano a gestire normalmente le tabelle di routing verso gli indirizzi pubblici dei NAT."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 340,
      "title": "Header base IPv6 da 40 byte e semplificazioni",
      "topic": "rete",
      "question": "Quale delle seguenti affermazioni descrive correttamente l'intestazione base (Base Header) di un pacchetto IPv6 secondo la RFC 8200?",
      "options": [
        {
          "origKey": "a",
          "text": "Ha lunghezza variabile da 40 a 120 byte e include un campo Header Checksum a 32 bit per compensare gli indirizzi più lunghi."
        },
        {
          "origKey": "b",
          "text": "Ha lunghezza fissa di 40 byte ed elimina sia il campo Header Checksum sia i campi di frammentazione per semplificare e velocizzare il forwarding nei router."
        },
        {
          "origKey": "c",
          "text": "Ha lunghezza fissa di 20 byte come IPv4, collocando gli indirizzi a 128 bit in un'estensione opzionale."
        },
        {
          "origKey": "d",
          "text": "Mantiene i campi IHL, Identification e Fragment Offset di IPv4, sostituendo solo il campo TTL con Hop Limit."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 8200 / Slide 2.3",
      "explanation": [
        "L'header base di IPv6 ha dimensione fissa di 40 byte (di cui 32 byte occupati dai due indirizzi sorgente e destinazione da 128 bit). Per massimizzare le prestazioni dei router, sono stati rimossi l'Header Checksum (già garantito da livello 2 e livello 4, evitando ricalcoli a ogni hop), i campi di frammentazione e il campo IHL (superfluo con lunghezza fissa)."
      ],
      "wrongReasons": {
        "a": "L'header base IPv6 ha lunghezza strettamente fissa di 40 byte ed è privo di Header Checksum.",
        "c": "Due indirizzi da 128 bit occupano da soli 32 byte, rendendo impossibile un header da 20 byte.",
        "d": "IHL, Identification e Fragment Offset sono stati tutti rimossi dall'header base IPv6 (la frammentazione, solo alla sorgente, usa un Extension Header dedicato)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 341,
      "title": "Regole di compressione degli indirizzi IPv6",
      "topic": "rete",
      "question": "Quale tra le seguenti forme compresse rappresenta correttamente e senza ambiguità l'indirizzo IPv6 completo 2001:0db8:0000:0000:0001:0000:0000:00a0?",
      "options": [
        {
          "origKey": "a",
          "text": "2001:db8::1::a0"
        },
        {
          "origKey": "b",
          "text": "2001:db8::1:0:0:a"
        },
        {
          "origKey": "c",
          "text": "2001:db8::1:0:0:a0"
        },
        {
          "origKey": "d",
          "text": "2001:0db8::1:0:a0"
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 4291 / RFC 5952 / Slide 2.3",
      "explanation": [
        "In IPv6 si possono omettere gli zeri iniziali (leading zeros) di ciascun gruppo da 16 bit (0db8 -> db8, 0001 -> 1, 00a0 -> a0, ma mai gli zeri finali) e si può sostituire una sola sequenza di gruppi tutti a zero con '::'. Comprimendo la prima sequenza di due gruppi a zero (come raccomandato dalla RFC 5952) si ottiene esattamente 2001:db8::1:0:0:a0."
      ],
      "wrongReasons": {
        "a": "Utilizza la notazione '::' due volte nello stesso indirizzo, il che è vietato perché renderebbe impossibile determinare quanti gruppi di zeri sostituisca ciascun '::'.",
        "b": "Rimuove lo zero finale di '00a0' trasformandolo erroneamente in 'a' (che equivale a 000a, un valore diverso).",
        "d": "Omette un gruppo di zeri nella parte destra (1:0:a0 invece di 1:0:0:a0), alterando il significato dell'indirizzo (espanderebbe a 3 gruppi di zeri prima dell'1 anziché 2)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 342,
      "title": "Frammentazione in IPv6 e Path MTU Discovery",
      "topic": "rete",
      "question": "Come viene gestita la frammentazione dei pacchetti nel protocollo IPv6 quando un datagramma supera la MTU di un collegamento intermedio?",
      "options": [
        {
          "origKey": "a",
          "text": "I router IPv6 non frammentano mai: scartano il pacchetto e inviano alla sorgente un messaggio ICMPv6 \"Packet Too Big\" con la MTU del link; solo l'host sorgente può frammentare (usando il Fragment Extension Header) o ridurre la dimensione dei pacchetti."
        },
        {
          "origKey": "b",
          "text": "Ogni router IPv6 frammenta il pacchetto al volo modificando i campi dell'header base da 40 byte, esattamente come in IPv4."
        },
        {
          "origKey": "c",
          "text": "I router IPv6 riducono la dimensione del pacchetto eliminando temporaneamente gli Extension Header fino a rientrare nella MTU."
        },
        {
          "origKey": "d",
          "text": "La frammentazione non esiste in alcun modo in IPv6 e qualsiasi pacchetto superiore a 576 byte viene scartato silenziosamente."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 8200 / RFC 8201 / Slide 2.3",
      "explanation": [
        "In IPv6 la frammentazione nei router intermedi è vietata: se un pacchetto eccede la MTU del link di uscita, il router lo scarta e risponde con ICMPv6 Packet Too Big (Type 2) indicando la MTU disponibile. L'host sorgente sfrutta tale segnalazione per il Path MTU Discovery (PMTUD) oppure frammenta all'origine inserendo il Fragment Extension Header. Inoltre IPv6 impone una MTU minima di 1280 byte su ogni link."
      ],
      "wrongReasons": {
        "b": "L'header base IPv6 non contiene campi di frammentazione e i router IPv6 non eseguono mai frammentazione.",
        "c": "I router non possono mai rimuovere arbitrariamente gli Extension Header di un pacchetto IPv6.",
        "d": "La frammentazione esiste in IPv6 ma solo alla sorgente (tramite Fragment Extension Header), e la MTU minima garantita di IPv6 è 1280 byte (non 576, che era il minimo di riassemblaggio IPv4)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 343,
      "title": "Campo Next Header ed Extension Header in IPv6",
      "topic": "rete",
      "question": "Qual è il ruolo del campo Next Header (8 bit) nell'intestazione IPv6 e come funziona la catena degli Extension Header?",
      "options": [
        {
          "origKey": "a",
          "text": "Indica l'indirizzo IPv6 del router successivo (next-hop) lungo il percorso."
        },
        {
          "origKey": "b",
          "text": "Contiene il numero di porta del protocollo applicativo destinatario."
        },
        {
          "origKey": "c",
          "text": "Obbliga ogni router attraversato a leggere e decodificare tutti gli Extension Header presenti prima di poter inoltrare il pacchetto."
        },
        {
          "origKey": "d",
          "text": "Identifica il tipo dell'intestazione immediatamente successiva (un Extension Header IPv6 oppure direttamente il protocollo di livello superiore come TCP, UDP o ICMPv6), formando una lista concatenata esaminata di norma solo dal nodo destinatario (salvo l'Hop-by-Hop Options header)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 8200 / Slide 2.3",
      "explanation": [
        "Il campo Next Header unifica le funzioni di Protocol e Options di IPv4: punta al primo Extension Header (es. Routing, Fragment, ESP/AH) oppure direttamente al protocollo di trasporto (TCP=6, UDP=17, ICMPv6=58). Ogni Extension Header contiene a sua volta un campo Next Header; tranne l'eventuale Hop-by-Hop Options header (che deve comparire per primo), gli Extension Header non vengono elaborati dai router intermedi ma solo dalla destinazione."
      ],
      "wrongReasons": {
        "a": "Il next-hop di instradamento è determinato dalla tabella di forwarding locale del router, non dal campo Next Header.",
        "b": "I numeri di porta restano nei rispettivi header TCP o UDP.",
        "c": "Uno dei principali vantaggi degli Extension Header IPv6 è proprio evitare che i router intermedi debbano esaminarli tutti."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 344,
      "title": "Unicast, Multicast, Anycast e assenza di Broadcast in IPv6",
      "topic": "rete",
      "question": "Quali categorie di indirizzi sono definite nell'architettura di indirizzamento IPv6 e quale meccanismo di IPv4 è stato eliminato?",
      "options": [
        {
          "origKey": "a",
          "text": "Unicast, Broadcast e Multicast; è stato eliminato l'Anycast perché incompatibile con CIDR."
        },
        {
          "origKey": "b",
          "text": "Unicast, Multicast e Anycast; il Broadcast è stato eliminato e le sue funzioni sono svolte da indirizzi Multicast dedicati (es. all-nodes ff02::1)."
        },
        {
          "origKey": "c",
          "text": "Esclusivamente Unicast e Anycast; sia il Broadcast sia il Multicast sono stati eliminati."
        },
        {
          "origKey": "d",
          "text": "Unicast, Broadcast, Multicast e Anycast; tutti e quattro sono presenti con prefissi dedicati."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 4291 / Slide 2.3",
      "explanation": [
        "IPv6 definisce tre tipi di indirizzi: Unicast (singola interfaccia), Multicast (gruppo di interfacce, tutti i membri ricevono il pacchetto) e Anycast (gruppo di interfacce, il pacchetto viene consegnato al solo membro topologicamente più vicino secondo la metrica di routing). Il Broadcast è stato rimosso e sostituito dal Multicast (come il gruppo all-nodes link-local ff02::1)."
      ],
      "wrongReasons": {
        "a": "È esattamente l'opposto: IPv6 introduce formalmente Anycast ed elimina il Broadcast.",
        "c": "Il Multicast è fondamentale in IPv6 (viene usato persino da Neighbor Discovery al posto del broadcast ARP).",
        "d": "Non esiste alcun indirizzo o concetto di Broadcast in IPv6."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 345,
      "title": "Prefissi fondamentali degli indirizzi IPv6",
      "topic": "rete",
      "question": "Quale tra le seguenti associazioni tra prefisso IPv6 e relativa tipologia di indirizzo è completamente corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Global Unicast: fe80::/10; Link-Local: 2000::/3; Multicast: ff00::/8; Loopback: ::1/128."
        },
        {
          "origKey": "b",
          "text": "Global Unicast: 2000::/3; Link-Local: fc00::/7; Multicast: fe80::/10; Loopback: ::/128."
        },
        {
          "origKey": "c",
          "text": "Global Unicast: 2000::/3; Link-Local: fe80::/10; Multicast: ff00::/8; Loopback: ::1/128."
        },
        {
          "origKey": "d",
          "text": "Global Unicast: 1000::/4; Link-Local: fe80::/10; Multicast: 224::/8; Loopback: 127::1/128."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 4291 / IANA IPv6 Address Space / Slide 2.3",
      "explanation": [
        "Nello spazio di indirizzamento IPv6: gli indirizzi Global Unicast instradabili su Internet iniziano con 2000::/3; gli indirizzi Link-Local (validi solo sul singolo link, non instradati dai router) appartengono a fe80::/10; gli indirizzi Multicast iniziano con ff00::/8; l'indirizzo di Loopback è ::1/128 (mentre ::/128 è l'indirizzo non specificato)."
      ],
      "wrongReasons": {
        "a": "Scambia i prefissi di Global Unicast (2000::/3) e Link-Local (fe80::/10).",
        "b": "fc00::/7 è il blocco Unique Local (ULA), fe80::/10 è Link-Local (non Multicast) e ::/128 è l'indirizzo non specificato (non il Loopback).",
        "d": "224::/8 e 127::1/128 sono trasposizioni errate di prefissi IPv4 (224.0.0.0/4 e 127.0.0.1), e Global Unicast usa 2000::/3."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 346,
      "title": "Neighbor Discovery Protocol (NDP) in IPv6",
      "topic": "rete",
      "question": "In una rete IPv6 su Ethernet, come fa un nodo a determinare l'indirizzo MAC corrispondente all'indirizzo IPv6 di un altro nodo sulla stessa sottorete locale?",
      "options": [
        {
          "origKey": "a",
          "text": "Utilizza il Neighbor Discovery Protocol (NDP) basato su messaggi ICMPv6 (Neighbor Solicitation e Neighbor Advertisement) inviati a uno specifico indirizzo multicast solicited-node, sostituendo il protocollo ARP di IPv4."
        },
        {
          "origKey": "b",
          "text": "Continua a utilizzare il protocollo ARP di livello 2 inviando trame ARP Request in broadcast Ethernet."
        },
        {
          "origKey": "c",
          "text": "Interroga un server DNS locale con una query di tipo AAAA per ottenere direttamente l'indirizzo MAC."
        },
        {
          "origKey": "d",
          "text": "Non esegue alcuna risoluzione perché IPv6 elimina gli indirizzi MAC a livello Data Link."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 4861 / Slide 2.3",
      "explanation": [
        "IPv6 sostituisce ARP con il Neighbor Discovery Protocol (NDP), implementato tramite messaggi ICMPv6. Per risolvere un indirizzo IPv6 locale nel relativo indirizzo MAC, il nodo invia un messaggio Neighbor Solicitation (ICMPv6 Type 135) all'indirizzo multicast solicited-node del destinatario (evitando di disturbare tutti gli host della LAN come faceva il broadcast ARP) e riceve in risposta un Neighbor Advertisement (Type 136)."
      ],
      "wrongReasons": {
        "b": "ARP non esiste in IPv6, anche perché IPv6 non utilizza il broadcast.",
        "c": "I record DNS AAAA risolvono nomi di dominio in indirizzi IPv6, non indirizzi IPv6 in indirizzi MAC.",
        "d": "Su reti Ethernet il livello Data Link continua a richiedere regolarmente gli indirizzi MAC a 48 bit."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 347,
      "title": "Autoconfigurazione Stateless (SLAAC) in IPv6",
      "topic": "rete",
      "question": "In cosa consiste la procedura SLAAC (Stateless Address Autoconfiguration) in IPv6?",
      "options": [
        {
          "origKey": "a",
          "text": "Un meccanismo in cui un server DHCPv6 centrale assegna e tiene traccia in database di ogni indirizzo IPv6 concesso ai client."
        },
        {
          "origKey": "b",
          "text": "Una procedura di configurazione manuale che richiede l'inserimento statico di prefisso e gateway su ogni host."
        },
        {
          "origKey": "c",
          "text": "Un algoritmo con cui due router negoziano automaticamente il prefisso BGP da annunciare su Internet."
        },
        {
          "origKey": "d",
          "text": "Un meccanismo mediante il quale un host ottiene il prefisso di rete /64 dai messaggi Router Advertisement (ICMPv6) inviati dal router locale e genera autonomamente i propri 64 bit di Interface ID (es. via EUI-64 o privacy extensions), verificandone l'unicità con DAD senza bisogno di un server DHCPv6."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 4862 / Slide 2.3",
      "explanation": [
        "Con SLAAC un host IPv6 può configurarsi autonomamente in modalità stateless (senza alcun server che mantenga stato sugli indirizzi assegnati): apprende il prefisso /64 e il default router dai messaggi ICMPv6 Router Advertisement (sollecitabili con Router Solicitation), genera il proprio Interface ID a 64 bit e verifica che non sia già in uso sulla LAN tramite Duplicate Address Detection (DAD)."
      ],
      "wrongReasons": {
        "a": "Quella descritta è la configurazione Stateful DHCPv6, non SLAAC (che è per definizione Stateless).",
        "b": "SLAAC è una procedura completamente automatica, non manuale.",
        "c": "SLAAC riguarda l'autoconfigurazione degli host sulla sottorete locale, non la negoziazione BGP tra router."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 348,
      "title": "Transizione IPv4-IPv6: Dual-Stack vs Tunneling",
      "topic": "rete",
      "question": "Nel contesto della migrazione da IPv4 a IPv6, qual è la differenza operativa fondamentale tra l'approccio Dual-Stack e l'approccio Tunneling?",
      "options": [
        {
          "origKey": "a",
          "text": "Nel Dual-Stack i router convertono l'header IPv6 in header IPv4 scartando i campi incompatibili, mentre nel Tunneling ogni host deve possedere due schede di rete fisiche."
        },
        {
          "origKey": "b",
          "text": "Nel Dual-Stack i nodi implementano entrambi gli stack IPv4 e IPv6 potendo inviare e ricevere pacchetti di entrambe le versioni, mentre nel Tunneling l'intero pacchetto IPv6 viene incapsulato come payload dentro un datagramma IPv4 per attraversare una rete intermedia solo-IPv4 preservando tutti i campi IPv6."
        },
        {
          "origKey": "c",
          "text": "Il Tunneling permette a un host solo-IPv6 di comunicare direttamente con un server solo-IPv4 senza traduzione, mentre il Dual-Stack funziona solo all'interno della stessa LAN."
        },
        {
          "origKey": "d",
          "text": "Il Dual-Stack incapsula pacchetti IPv4 dentro IPv6, mentre il Tunneling traduce gli indirizzi IPv6 a 128 bit in indirizzi IPv4 tramite NAPT."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 4213 / Slide 2.3",
      "explanation": [
        "I nodi Dual-Stack supportano nativamente sia IPv4 sia IPv6 e scelgono quale stack usare in base alle capacità del destinatario (es. record DNS A o AAAA). Il Tunneling (IPv6-over-IPv4) permette invece di collegare due isole IPv6 attraverso una dorsale IPv4 incapsulando l'intero datagramma IPv6 nel campo dati di un datagramma IPv4 (con Protocol = 41), evitando qualsiasi perdita di informazioni specifiche di IPv6 come Flow Label o Extension Header."
      ],
      "wrongReasons": {
        "a": "La traduzione diretta degli header (con possibile perdita di campi) è tipica di NAT64/SIIT, non del Dual-Stack; inoltre il Tunneling non richiede due schede fisiche.",
        "c": "Il Tunneling collega nodi IPv6 attraverso una rete IPv4 (entrambi gli endpoint devono capire IPv6), non fa comunicare un host solo-IPv6 con un server solo-IPv4.",
        "d": "Confonde Dual-Stack con tunneling e tunneling con traduzione (NAT64)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 349,
      "title": "Probabilità di collisione in ALOHA con due stazioni S1 e S2",
      "topic": "collegamento",
      "question": "Due sole stazioni S1 e S2 competono per accedere ad un canale condiviso usando protocolli di tipo Aloha. S1 ed S2 generano traffico di tipo Poisson con tassi pari rispettivamente a λ1, λ2; sia T il tempo di trama, allora i carichi offerti dalle 2 stazioni sono rispettivamente G1 = λ1·T e G2 = λ2·T. Quanto vale pc1, ovvero la probabilità di collisione per le trame generate da S1, quando le stazioni usano Aloha e quando invece usano Slotted Aloha?",
      "options": [
        {
          "origKey": "a",
          "text": "1 - e^(-2·λ2/T) per Aloha e 1 - e^(-λ2/T) per Slotted Aloha."
        },
        {
          "origKey": "b",
          "text": "1 - e^(-2·G2) per Aloha e 1 - e^(-G2) per Slotted Aloha."
        },
        {
          "origKey": "c",
          "text": "e^(-2·G2) per Aloha e e^(-G2) per Slotted Aloha."
        },
        {
          "origKey": "d",
          "text": "1 - e^(-2·G1) per Aloha e 1 - e^(-G1) per Slotted Aloha."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.2 (L2-MAC) / Esame Moodle",
      "explanation": [
        "Una trama generata da S1 collide se e solo se l'altra stazione S2 genera almeno una trama durante il periodo di vulnerabilità Tv (2T in ALOHA puro, T in Slotted ALOHA). Poiché gli arrivi di S2 seguono un processo di Poisson di tasso λ2, la probabilità che S2 non generi alcuna trama in un intervallo Tv è e^(-λ2·Tv), pari a e^(-2G2) in ALOHA e e^(-G2) in Slotted ALOHA; il complemento a 1 fornisce quindi la probabilità di collisione pc1."
      ],
      "wrongReasons": {
        "a": "Divide λ2 per T invece di moltiplicare: il carico offerto adimensionale è G2 = λ2·T, non λ2/T.",
        "c": "Esprime la probabilità di successo (nessuna trasmissione di S2 nel periodo vulnerabile) invece della probabilità di collisione.",
        "d": "Dipende erroneamente dal carico G1 della stessa stazione S1 anziché dal carico G2 della stazione interferente S2."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 350,
      "title": "Spaziature Interframe IEEE 802.11: SIFS vs DIFS",
      "topic": "collegamento",
      "question": "Nel meccanismo di accesso DCF (Distributed Coordination Function) di IEEE 802.11, perché la durata dell'intervallo SIFS (Short Interframe Space) è strettamente inferiore a quella di DIFS (Distributed Interframe Space)?",
      "options": [
        {
          "origKey": "a",
          "text": "Per consentire alle stazioni che hanno appena subito una collisione di ritrasmettere immediatamente la trama dati prima delle nuove stazioni in contesa."
        },
        {
          "origKey": "b",
          "text": "Perché DIFS viene impiegato solo nella banda a 2,4 GHz, mentre SIFS è stato introdotto esclusivamente nelle estensioni a 5 GHz per ridurre la latenza."
        },
        {
          "origKey": "c",
          "text": "Per garantire priorità assoluta alle trame di controllo appartenenti a uno scambio già avviato (come ACK e CTS), permettendo al destinatario di trasmetterle prima che altre stazioni in attesa di DIFS possano accedere al canale."
        },
        {
          "origKey": "d",
          "text": "Per forzare l'Access Point a interrompere la trasmissione dei pacchetti Beacon ogni volta che una stazione client desidera inviare dati."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.11 DCF · Slide 3.3 Wi-Fi Interframe Spacing",
      "explanation": [
        "Poiché SIFS < DIFS, una stazione destinataria che deve inviare un riscontro ACK (o un CTS in risposta a un RTS) trasmette dopo solo un SIFS, prendendo possesso del canale prima che qualsiasi altra stazione in contesa termini l'attesa di DIFS + backoff."
      ],
      "wrongReasons": {
        "a": "Dopo una mancata ricezione di ACK, la stazione mittente raddoppia la finestra di contesa (CW) e deve attendere DIFS più un nuovo backoff casuale, non SIFS.",
        "b": "SIFS e DIFS sono presenti in tutte le bande e versioni di IEEE 802.11 (2,4 GHz, 5 GHz, 6 GHz) come meccanismo base di priorità temporale.",
        "d": "Le trame Beacon usano comunque regole di accesso coordinate (spesso con PIFS/DCF) e SIFS non serve a interrompere i Beacon."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 351,
      "title": "Effetto della Deriva di Clock nello Slotted ALOHA",
      "topic": "collegamento",
      "question": "Nello Slotted ALOHA le stazioni devono iniziare la trasmissione esattamente all'inizio di uno slot temporale di durata T. Se due stazioni presentano una mancata sincronizzazione dei clock senza tempi di guardia, quale effetto strutturale si verifica sul protocollo?",
      "options": [
        {
          "origKey": "a",
          "text": "Il periodo di vulnerabilità si riduce ulteriormente da T a T/2, migliorando il throughput massimo oltre la soglia di 1/e."
        },
        {
          "origKey": "b",
          "text": "Il protocollo commuta automaticamente in modalità CSMA/CD rilevando la sovrapposizione tramite un segnale di Jam."
        },
        {
          "origKey": "c",
          "text": "Una trama trasmessa con sfasamento temporale può sovrapporsi sia allo slot corrente sia a quello adiacente, allargando il periodo di vulnerabilità oltre T e degradando il throughput verso quello del Pure ALOHA (1/(2e))."
        },
        {
          "origKey": "d",
          "text": "Non si verifica alcun degrado delle prestazioni perché le collisioni parziali di durata inferiore al 50% della trama vengono sempre corrette automaticamente dal CRC."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 3.2 · Protocolli MAC ad Accesso Casuale (Slotted vs Pure ALOHA)",
      "explanation": [
        "Il guadagno di un fattore 2 dello Slotted ALOHA (throughput max 1/e ≈ 36,8% contro 1/(2e) ≈ 18,4% del Pure ALOHA) deriva interamente dall'allineamento esatto agli slot, che confina ogni collisione in un singolo slot (periodo vulnerabile T). Senza sincronizzazione o guard time, una trama sfasata invade due slot contigui, riportando il periodo di vulnerabilità verso 2T."
      ],
      "wrongReasons": {
        "a": "La mancanza di sincronizzazione non riduce mai il periodo di vulnerabilità; al contrario lo aumenta verso il caso peggiore 2T del Pure ALOHA.",
        "b": "Slotted ALOHA non effettua carrier sensing né collision detection e non dispone di meccanismi di commutazione automatica a CSMA/CD.",
        "d": "Il CRC rileva gli errori ma non corregge collisioni di trame; qualsiasi sovrapposizione anche di pochi bit corrompe la trama e ne impone la ritrasmissione."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 352,
      "title": "Sequenza iniziale di una trama Ethernet (Preambolo e SFD)",
      "topic": "collegamento",
      "question": "Una trama Ethernet inizia con:",
      "options": [
        {
          "origKey": "a",
          "text": "Un preambolo di 10101010... usato per sincronizzare il ricevitore, terminato dal byte 10101011 che indica l'inizio della trama vera e propria."
        },
        {
          "origKey": "b",
          "text": "L'indirizzo MAC destinazione, che è il primo campo che devono leggere gli switch per inoltrare la trama."
        },
        {
          "origKey": "c",
          "text": "L'indirizzo MAC sorgente, per capire da chi proviene la trama e gestirla correttamente."
        },
        {
          "origKey": "d",
          "text": "Il campo CRC, per controllare la correttezza della trama e scartarla se contiene errori."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.3 / Slide 3.3 (ARP-Ethernet-WiFi) / Esame Moodle",
      "explanation": [
        "A livello fisico/MAC, ogni trama Ethernet IEEE 802.3 è preceduta da 7 byte di Preambolo (ciascuno pari a 10101010) che consentono al ricevitore di agganciare il clock del trasmettitore, seguiti da 1 byte di SFD (Start Frame Delimiter, 10101011) i cui due bit finali consecutivi a '1' segnalano l'inizio effettivo dell'intestazione MAC."
      ],
      "wrongReasons": {
        "b": "L'indirizzo MAC destinazione è il primo campo dell'header MAC, ma segue sempre gli 8 byte di Preambolo + SFD.",
        "c": "L'indirizzo MAC sorgente compare dopo Preambolo, SFD e MAC destinazione.",
        "d": "Il campo CRC (FCS, 4 byte) è posizionato alla fine della trama (trailer), non all'inizio."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 353,
      "title": "Collegamenti punto-punto vs canali broadcast a livello Data Link",
      "topic": "collegamento",
      "question": "A livello Data Link esistono due categorie fondamentali di collegamenti: i link punto-punto (point-to-point) e i link broadcast. Quale affermazione distingue correttamente le esigenze protocollari delle due tipologie?",
      "options": [
        {
          "origKey": "a",
          "text": "I link punto-punto richiedono sempre un protocollo MAC complesso per risolvere le collisioni, mentre i link broadcast non necessitano di indirizzamento MAC."
        },
        {
          "origKey": "b",
          "text": "Nei link broadcast ogni trama raggiunge fisicamente solo il nodo destinatario grazie al mezzo trasmissivo, evitando qualsiasi interferenza."
        },
        {
          "origKey": "c",
          "text": "I link punto-punto non supportano il framing né il rilevamento degli errori, funzioni esclusive dei canali broadcast come Ethernet e Wi-Fi."
        },
        {
          "origKey": "d",
          "text": "Nei link broadcast più nodi condividono lo stesso mezzo trasmissivo e necessitano di un protocollo di accesso multiplo (MAC) e di indirizzi L2 per identificare sorgente e destinazione, mentre nei link punto-punto dedicati il protocollo MAC non è necessario."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Kurose-Ross Cap. 6",
      "explanation": [
        "Un link punto-punto collega esclusivamente un singolo trasmettitore a un singolo ricevitore (es. PPP, HDLC su linea dedicata), per cui non esiste contesa per il mezzo. Al contrario, un canale broadcast connette più nodi allo stesso mezzo condiviso (es. Wi-Fi o Ethernet su bus), richiedendo sia un protocollo MAC per arbitrare l'accesso sia indirizzi MAC per distinguere i nodi."
      ],
      "wrongReasons": {
        "a": "Inverte esattamente i ruoli: sono i link broadcast a richiedere protocolli MAC e indirizzamento L2, non i link punto-punto.",
        "b": "In un canale broadcast ogni segnale trasmesso si propaga a tutti i nodi connessi al mezzo condiviso, generando potenziali collisioni.",
        "c": "Anche i protocolli punto-punto (come PPP e HDLC) implementano framing (es. bit/byte stuffing) e rilevamento errori (CRC)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 354,
      "title": "Esercizio di Bit Stuffing nel protocollo HDLC",
      "topic": "collegamento",
      "question": "Nel protocollo HDLC il delimitatore di trama è il flag 01111110 e il trasmettitore applica il bit stuffing inserendo uno '0' dopo ogni sequenza di cinque '1' consecutivi nel payload. Quale sequenza binaria viene trasmessa sul canale (esclusi i flag iniziale e finale) per il payload 01111110111110?",
      "options": [
        {
          "origKey": "a",
          "text": "0111110101111100"
        },
        {
          "origKey": "b",
          "text": "011111010111110"
        },
        {
          "origKey": "c",
          "text": "0111101101111010"
        },
        {
          "origKey": "d",
          "text": "0111111001111100"
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.1 (Data-Link) / ISO HDLC",
      "explanation": [
        "Scandendo il payload 01111110111110 da sinistra a destra: dopo lo '0' iniziale si incontrano cinque '1' consecutivi, quindi si inserisce uno '0' (ottenendo 0111110), seguito dal sesto '1' e dallo '0' del payload (011111010). Successivamente compaiono altri cinque '1' consecutivi, dopo i quali si inserisce un secondo '0' prima dello '0' finale del payload, ottenendo complessivamente 0111110101111100."
      ],
      "wrongReasons": {
        "b": "Omette l'inserimento dello '0' di stuffing dopo la seconda sequenza di cinque '1' consecutivi, sebbene il bit stuffing si applichi sempre dopo cinque '1' indipendentemente dal bit successivo.",
        "c": "Inserisce lo '0' dopo quattro '1' consecutivi anziché dopo cinque '1'.",
        "d": "Lascia intatti sei '1' consecutivi nella prima occorrenza, generando un falso flag 01111110 all'interno del payload."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 355,
      "title": "Esercizio di Bit Destuffing in ricezione HDLC",
      "topic": "collegamento",
      "question": "Un ricevitore HDLC riceve tra due flag validi la sequenza di bit 110111110111110010. Applicando correttamente l'algoritmo di bit destuffing, quale payload originale viene consegnato al livello superiore?",
      "options": [
        {
          "origKey": "a",
          "text": "11011111011111010"
        },
        {
          "origKey": "b",
          "text": "11011111111110010"
        },
        {
          "origKey": "c",
          "text": "110111111111010"
        },
        {
          "origKey": "d",
          "text": "1101111111111010"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / ISO HDLC",
      "explanation": [
        "In ricezione, ogni volta che il ricevitore conta cinque '1' consecutivi seguiti da uno '0', rimuove tale '0' (bit di stuffing). Nella sequenza 110-11111[0]-11111[0]-010 vengono eliminati entrambi gli '0' evidenziati tra parentesi quadre, ricostruendo il payload originale 1101111111111010 (16 bit)."
      ],
      "wrongReasons": {
        "a": "Rimuove solo il secondo bit di stuffing e lascia erroneamente il primo '0' inserito dopo i primi cinque '1'.",
        "b": "Rimuove solo il primo bit di stuffing e mantiene entrambi gli '0' dopo la seconda sequenza di cinque '1'.",
        "c": "Elimina erroneamente anche un bit '1' del payload riducendo la lunghezza a 15 bit."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 356,
      "title": "Overhead massimo nel Byte Stuffing (Character Stuffing)",
      "topic": "collegamento",
      "question": "In un protocollo Data Link che utilizza il Byte Stuffing (es. PPP asincrono) con un singolo byte di FLAG e un singolo byte di ESC, qual è l'overhead percentuale massimo introdotto dal meccanismo di stuffing sui byte di payload (esclusi i due flag di delimitazione)?",
      "options": [
        {
          "origKey": "a",
          "text": "20%, corrispondente all'inserimento di 1 byte ogni 5 byte di payload."
        },
        {
          "origKey": "b",
          "text": "50%, poiché al massimo metà dei byte del payload possono coincidere con il byte di FLAG."
        },
        {
          "origKey": "c",
          "text": "200%, perché sia i byte di FLAG sia i byte di ESC devono essere triplicati per evitare ambiguità."
        },
        {
          "origKey": "d",
          "text": "100%, poiché nel caso peggiore in cui ogni byte del payload coincide con FLAG o ESC la dimensione del payload raddoppia."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / RFC 1662",
      "explanation": [
        "Nel Byte Stuffing, ogni occorrenza del byte FLAG o del byte ESC all'interno del payload viene preceduta da un byte ESC aggiuntivo. Nel caso peggiore, in cui il payload è composto interamente da byte FLAG e/o ESC, ogni singolo byte genera 2 byte sul canale, determinando un raddoppio della lunghezza del payload (overhead del 100%)."
      ],
      "wrongReasons": {
        "a": "Il 20% (1 bit inserito ogni 5 bit uguali a '1') è il caso peggiore del bit stuffing HDLC, non del byte stuffing.",
        "b": "Non esiste alcun vincolo sui dati binari arbitrari del payload: anche il 100% dei byte può coincidere con FLAG o ESC.",
        "c": "Sia FLAG sia ESC vengono preceduti da un solo byte ESC (raddoppiando e non triplicando la dimensione)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 357,
      "title": "Sottolivelli LLC (IEEE 802.2) e MAC nello standard IEEE 802",
      "topic": "collegamento",
      "question": "Nell'architettura degli standard IEEE 802 per reti locali (LAN), il livello Data Link è suddiviso nei due sottolivelli LLC (Logical Link Control) e MAC (Medium Access Control). Quale affermazione descrive correttamente la loro separazione funzionale?",
      "options": [
        {
          "origKey": "a",
          "text": "Il sottolivello MAC gestisce l'accesso al mezzo trasmissivo fisico e l'indirizzamento hardware specifico della tecnologia (es. 802.3 o 802.11), mentre il sottolivello LLC fornisce un'interfaccia uniforme verso il livello Rete."
        },
        {
          "origKey": "b",
          "text": "Il sottolivello LLC è responsabile della modulazione fisica del segnale, mentre il sottolivello MAC gestisce l'instradamento IP tra sottoreti."
        },
        {
          "origKey": "c",
          "text": "Il sottolivello MAC è identico per tutte le tecnologie IEEE 802, mentre il sottolivello LLC varia tra Ethernet e Wi-Fi."
        },
        {
          "origKey": "d",
          "text": "Il sottolivello LLC sostituisce completamente il livello Trasporto offrendo sempre connessioni affidabili a finestra scorrevole su Ethernet."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.2 / Slide 3.1 (Data-Link)",
      "explanation": [
        "La suddivisione IEEE 802 separa le funzioni dipendenti dalla tecnologia di accesso al mezzo (sottolivello MAC, diverso tra Ethernet 802.3, Wi-Fi 802.11, ecc.) dalle funzioni comuni di interfacciamento e multiplexing verso i protocolli di livello Rete (sottolivello LLC, standardizzato da IEEE 802.2)."
      ],
      "wrongReasons": {
        "b": "La modulazione appartiene al livello Fisico (L1) e l'instradamento IP al livello Rete (L3).",
        "c": "È esattamente l'opposto: il sottolivello LLC è comune, mentre il sottolivello MAC è specifico di ciascuna tecnologia LAN.",
        "d": "Ethernet utilizza normalmente servizio LLC connectionless non riscontrato (Tipo 1) e non sostituisce il livello Trasporto end-to-end."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 358,
      "title": "Capacità di rilevamento del singolo bit di parità (1D)",
      "topic": "collegamento",
      "question": "Un trasmettitore aggiunge un singolo bit di parità pari (even parity) a una parola dati di d bit. Quali combinazioni di errori introdotti dal canale sono garantite essere rilevate dal ricevitore?",
      "options": [
        {
          "origKey": "a",
          "text": "Esclusivamente gli errori su un singolo bit; qualsiasi errore multiplo non è mai rilevabile."
        },
        {
          "origKey": "b",
          "text": "Tutti gli errori a raffica di lunghezza fino a d bit, oltre a permettere la correzione di un singolo bit errato."
        },
        {
          "origKey": "c",
          "text": "Qualsiasi numero pari di bit errati, mentre gli errori in numero dispari passano inosservati."
        },
        {
          "origKey": "d",
          "text": "Qualsiasi numero dispari di bit errati, mentre qualsiasi numero pari di bit errati passa inosservato."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Kurose-Ross Cap. 6.2",
      "explanation": [
        "Un singolo bit di parità garantisce che il numero totale di bit '1' nella parola trasmessa sia pari (in parità pari). Ogni inversione di bit cambia la parità: un numero dispari di inversioni (1, 3, 5, ...) rende il numero totale di '1' dispari e viene sempre rilevato, mentre un numero pari di errori (2, 4, ...) ripristina la parità pari e sfugge al controllo."
      ],
      "wrongReasons": {
        "a": "Anche 3, 5 o qualsiasi numero dispari di bit errati alterano la parità e vengono quindi rilevati.",
        "b": "Il singolo bit di parità ha distanza di Hamming d_min = 2: non può correggere alcun errore e fallisce già su una raffica di 2 bit errati.",
        "c": "Inverte il risultato: un numero pari di inversioni mantiene invariata la parità e non viene rilevato."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 359,
      "title": "Errori non rilevabili nella Parità Bidimensionale (2D)",
      "topic": "collegamento",
      "question": "In uno schema di parità bidimensionale (matrice di i righe e j colonne, con un bit di parità per ogni riga, uno per ogni colonna e un bit di parità complessivo), qual è il numero minimo di bit errati che può passare completamente inosservato al ricevitore e quale configurazione geometrica assume?",
      "options": [
        {
          "origKey": "a",
          "text": "2 bit errati collocati sulla stessa riga o sulla stessa colonna."
        },
        {
          "origKey": "b",
          "text": "3 bit errati disposti lungo una diagonale della matrice."
        },
        {
          "origKey": "c",
          "text": "Nessuna combinazione di errori può passare inosservata perché il bit di parità globale rileva sempre gli errori residui."
        },
        {
          "origKey": "d",
          "text": "4 bit errati disposti ai vertici di un rettangolo (due sulla stessa coppia di righe e due sulla stessa coppia di colonne)."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Kurose-Ross Cap. 6.2",
      "explanation": [
        "Il codice a parità bidimensionale ha distanza di Hamming minima d_min = 4: rileva quindi tutti gli errori di 1, 2 o 3 bit. Tuttavia, se si verificano 4 errori disposti ai vertici di un rettangolo nella matrice, ciascuna delle due righe coinvolte e ciascuna delle due colonne coinvolte subisce esattamente 2 inversioni, lasciando invariati tutti i bit di parità di riga, di colonna e globale."
      ],
      "wrongReasons": {
        "a": "Due errori sulla stessa riga mantengono la parità di riga ma violano la parità di entrambe le colonne coinvolte, venendo quindi rilevati.",
        "b": "Tre errori qualsiasi non possono lasciare pari sia tutte le righe sia tutte le colonne (d_min = 4 garantisce la rilevazione di ogni triplo errore).",
        "c": "Il bit di parità globale conta la parità complessiva dei bit e con 4 errori (numero pari) rimane inalterato."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 360,
      "title": "Calcolo numerico dell'Internet Checksum in complemento a 1",
      "topic": "collegamento",
      "question": "Si calcoli l'Internet Checksum a 16 bit (somma in aritmetica in complemento a 1 con riporto circolare / end-around carry, seguita da complemento a 1 bit a bit) delle due parole esadecimali 0xE666 e 0xD555. Qual è il valore risultante del checksum?",
      "options": [
        {
          "origKey": "a",
          "text": "0xBBBC"
        },
        {
          "origKey": "b",
          "text": "0x4444"
        },
        {
          "origKey": "c",
          "text": "0x4443"
        },
        {
          "origKey": "d",
          "text": "0xBBBB"
        }
      ],
      "correctKey": "c",
      "refs": "RFC 1071 / Slide 3.1 (Data-Link)",
      "explanation": [
        "Sommando 0xE666 + 0xD555 si ottiene 0x1BBBB, che presenta un bit di riporto (carry = 1) oltre i 16 bit. Nell'aritmetica in complemento a 1 il riporto viene sommato al bit meno significativo (end-around carry): 0xBBBB + 1 = 0xBBBC. Eseguendo infine il complemento a 1 bit a bit (NOT logico di 0xBBBC = 0xFFFF - 0xBBBC) si ottiene 0x4443."
      ],
      "wrongReasons": {
        "a": "0xBBBC è la somma in complemento a 1 prima di applicare l'inversione finale dei bit (NOT).",
        "b": "0x4444 è il complemento di 0xBBBB ottenuto dimenticando di sommare il riporto circolare (end-around carry).",
        "d": "0xBBBB è la somma troncata a 16 bit senza riporto circolare e senza complemento finale."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 361,
      "title": "Calcolo numerico del CRC in aritmetica modulo 2",
      "topic": "collegamento",
      "question": "Si voglia calcolare il codice CRC per la sequenza di dati D = 101100 utilizzando il polinomio generatore G = 1001 (grado r = 3). Quale sequenza di 3 bit di ridondanza R (resto della divisione in modulo 2 di D·2^r per G) viene accodata a D?",
      "options": [
        {
          "origKey": "a",
          "text": "R = 101"
        },
        {
          "origKey": "b",
          "text": "R = 011"
        },
        {
          "origKey": "c",
          "text": "R = 000"
        },
        {
          "origKey": "d",
          "text": "R = 001"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Kurose-Ross Cap. 6.2",
      "explanation": [
        "Accodando r = 3 zeri a D si ottiene 101100000. Eseguendo la divisione polinomiale in GF(2) (XOR senza riporti) per G = 1001: 1011 XOR 1001 = 0010; scendendo lo 0 successivo si ha 1000 XOR 1001 = 0001; scendendo gli ultimi tre 0 si ottiene 1000 XOR 1001 = 0001. Il resto finale su 3 bit è dunque R = 001 (infatti 101100001 è esattamente divisibile per 1001)."
      ],
      "wrongReasons": {
        "a": "Accodando R = 101 la sequenza 101100101 divisa in modulo 2 per 1001 lascia resto non nullo (100).",
        "b": "Accodando R = 011 la sequenza 101100011 divisa in modulo 2 per 1001 lascia resto non nullo (010).",
        "c": "Accodando R = 000 si otterrebbe resto 001 in ricezione, segnalando un errore."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 362,
      "title": "Capacità di rilevamento degli errori a raffica nel CRC",
      "topic": "collegamento",
      "question": "Un codice CRC utilizza un polinomio generatore G(x) di grado r (rappresentato da r+1 bit con bit più significativo e meno significativo pari a '1'). Quale garanzia deterministica offre tale codice rispetto agli errori a raffica (burst error)?",
      "options": [
        {
          "origKey": "a",
          "text": "Rileva con certezza (probabilità 100%) tutti gli errori a raffica di lunghezza minore o uguale a r bit."
        },
        {
          "origKey": "b",
          "text": "Rileva con certezza tutti gli errori a raffica di lunghezza fino a 2^r bit."
        },
        {
          "origKey": "c",
          "text": "Corregge automaticamente tutti gli errori a raffica di lunghezza minore o uguale a r bit."
        },
        {
          "origKey": "d",
          "text": "Rileva solo gli errori a raffica di lunghezza strettamente minore di r/2 bit."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.1 (Data-Link) / Kurose-Ross Cap. 6.2",
      "explanation": [
        "Un errore a raffica di lunghezza b <= r può essere espresso come E(x) = x^k · B(x), dove B(x) ha grado inferiore a r e termine noto pari a 1. Poiché G(x) ha grado r e non divide x^k (avendo termine noto 1), il prodotto x^k·B(x) non può mai essere divisibile per G(x), garantendo la rilevazione certa di ogni burst di lunghezza <= r."
      ],
      "wrongReasons": {
        "b": "Per burst di lunghezza superiore a r bit la rilevazione non è più certa al 100%, ma probabilistica.",
        "c": "Il CRC a livello Data Link è un codice a rilevamento d'errore (error detection), non di correzione automatica di burst fino a r bit.",
        "d": "La soglia garantita al 100% è r bit, non r/2 bit."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 363,
      "title": "Probabilità di mancato rilevamento CRC per raffiche lunghe",
      "topic": "collegamento",
      "question": "Dato un polinomio generatore CRC di grado r (con termine noto pari a 1), qual è la probabilità che un errore a raffica casuale di lunghezza esattamente pari a r+1 bit sfugga al rilevamento, e qual è invece tale probabilità per una raffica casuale di lunghezza maggiore di r+1 bit?",
      "options": [
        {
          "origKey": "a",
          "text": "0 per lunghezza r+1; 1/2^r per lunghezza > r+1."
        },
        {
          "origKey": "b",
          "text": "1/r per lunghezza r+1; 1/(2r) per lunghezza > r+1."
        },
        {
          "origKey": "c",
          "text": "1/2^r per lunghezza r+1; 1/2^(r-1) per lunghezza > r+1."
        },
        {
          "origKey": "d",
          "text": "1/2^(r-1) per lunghezza r+1; 1/2^r per lunghezza > r+1."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Tanenbaum Cap. 3",
      "explanation": [
        "Una raffica di lunghezza esattamente r+1 ha il primo e l'ultimo bit obbligatoriamente pari a '1', mentre gli r-1 bit intermedi sono arbitrari (2^(r-1) combinazioni equiprobabili): solo una di queste coincide con G(x), dando probabilità di mancato rilevamento 1/2^(r-1). Per raffiche di lunghezza > r+1, il resto della divisione assume uniformemente uno dei 2^r valori possibili, quindi la probabilità che il resto sia nullo è 1/2^r."
      ],
      "wrongReasons": {
        "a": "La probabilità nulla vale fino a lunghezza <= r, non per r+1 (in cui E(x) può coincidere esattamente con x^k·G(x)).",
        "b": "La probabilità decresce esponenzialmente con il grado r (potenze di 2), non inversamente in modo lineare.",
        "c": "Scambia le due formule: i bit liberi in una raffica di lunghezza r+1 sono r-1, non r."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 364,
      "title": "Calcolo della distanza di Hamming minima di un codice",
      "topic": "collegamento",
      "question": "Un codice a blocchi è costituito esattamente dalle seguenti 4 parole di codice (codeword): {000000, 001110, 110011, 111101}. Qual è la distanza di Hamming minima d_min di questo codice e quali sono le sue capacità massime di rilevamento e correzione di errori a singolo bit?",
      "options": [
        {
          "origKey": "a",
          "text": "d_min = 2; rileva fino a 1 errore, non corregge alcun errore."
        },
        {
          "origKey": "b",
          "text": "d_min = 4; rileva fino a 3 errori oppure corregge fino a 1 errore."
        },
        {
          "origKey": "c",
          "text": "d_min = 3; rileva fino a 2 errori oppure corregge fino a 1 errore."
        },
        {
          "origKey": "d",
          "text": "d_min = 5; rileva fino a 4 errori oppure corregge fino a 2 errori."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 3.1 (Data-Link) / Teoria dei Codici",
      "explanation": [
        "Calcolando il numero di posizioni in cui differiscono tutte le coppie di codeword (peso dell'XOR): d(000000, 001110) = 3, d(000000, 110011) = 4, d(000000, 111101) = 5, d(001110, 110011) = 5, d(001110, 111101) = 4, d(110011, 111101) = 3. Il minimo è d_min = 3, che consente di rilevare fino a d_min - 1 = 2 errori o correggere fino a floor((d_min - 1)/2) = 1 errore."
      ],
      "wrongReasons": {
        "a": "Nessuna coppia di codeword differisce in soli 2 bit; la distanza minima è 3.",
        "b": "La coppia (000000, 001110) e la coppia (110011, 111101) distano 3 bit, quindi d_min non può essere 4.",
        "d": "5 è la distanza massima tra coppie del codice, non la distanza minima."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 365,
      "title": "Distanza di Hamming minima per correggere e rilevare errori",
      "topic": "collegamento",
      "question": "Si desidera progettare un codice a blocchi in grado di correggere con certezza fino a t = 3 errori a singolo bit nella stessa codeword (oppure, se usato in sola modalità di rilevamento, rilevare fino a d = 6 errori). Quale distanza di Hamming minima d_min deve possedere il codice?",
      "options": [
        {
          "origKey": "a",
          "text": "d_min >= 4"
        },
        {
          "origKey": "b",
          "text": "d_min >= 6"
        },
        {
          "origKey": "c",
          "text": "d_min >= 8"
        },
        {
          "origKey": "d",
          "text": "d_min >= 7"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Teoria dei Codici",
      "explanation": [
        "Per correggere fino a t errori è necessario che le sfere di Hamming di raggio t attorno alle codeword siano disgiunte, imponendo d_min >= 2t + 1 = 2(3) + 1 = 7. Allo stesso modo, per rilevare fino a d = 6 errori in modalità solo rilevamento occorre d_min >= d + 1 = 7."
      ],
      "wrongReasons": {
        "a": "d_min = 4 permette di rilevare fino a 3 errori e correggere al più 1 solo errore.",
        "b": "d_min = 6 permette di correggere solo floor((6-1)/2) = 2 errori e rilevare fino a 5 errori.",
        "c": "d_min = 8 è sufficiente ma non è il valore minimo richiesto (7 è già sufficiente per entrambi i vincoli)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 366,
      "title": "Confronto tra FEC (Forward Error Correction) e ARQ a livello Data Link",
      "topic": "collegamento",
      "question": "Quale considerazione tecnica guida la scelta tra meccanismi di rilevamento errori con ritrasmissione (ARQ) e codici a correzione d'errore in avanti (FEC) a livello di collegamento?",
      "options": [
        {
          "origKey": "a",
          "text": "I codici FEC richiedono meno bit di ridondanza rispetto al rilevamento errori e per questo sono l'unico meccanismo usato in Ethernet cablata."
        },
        {
          "origKey": "b",
          "text": "I meccanismi ARQ possono funzionare solo su canali unidirezionali privi di canale di ritorno."
        },
        {
          "origKey": "c",
          "text": "Il FEC elimina completamente la necessità di qualsiasi controllo di integrità nei protocolli superiori perché garantisce probabilità d'errore residua esattamente nulla."
        },
        {
          "origKey": "d",
          "text": "Su canali cablati a basso tasso d'errore (es. fibra/Ethernet) conviene il rilevamento errori con eventuale ritrasmissione (minore overhead), mentre su canali rumorosi o ad alto ritardo di propagazione (wireless/satellitari) il FEC riduce drasticamente le ritrasmissioni."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.1 (Data-Link) / Kurose-Ross Cap. 6.2",
      "explanation": [
        "I codici FEC (Forward Error Correction) introducono una ridondanza significativa su ogni trama, che sarebbe sprecata su link cablati molto affidabili dove è più efficiente un CRC compatto con ritrasmissione solo nei rari casi d'errore. Su link wireless o satellitari (elevato BER e/o elevato RTT), il FEC evita continue e costose ritrasmissioni."
      ],
      "wrongReasons": {
        "a": "È vero l'opposto: i codici FEC richiedono molta più ridondanza rispetto ai codici a solo rilevamento come il CRC.",
        "b": "ARQ richiede necessariamente un canale di ritorno per ACK/NACK; è invece il FEC a funzionare anche su canali unidirezionali.",
        "c": "Nessun codice FEC reale annulla a zero la probabilità d'errore residua se il numero di bit corrotti supera la capacità di correzione del codice."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 367,
      "title": "Limiti del protocollo MAC a partizionamento TDMA",
      "topic": "collegamento",
      "question": "In un canale broadcast di capacità R bit/s condiviso da N nodi tramite TDMA (Time Division Multiple Access), qual è il principale svantaggio in presenza di traffico dati a raffica (bursty) quando un solo nodo ha trame da trasmettere?",
      "options": [
        {
          "origKey": "a",
          "text": "Il nodo attivo è comunque limitato a una velocità media di R/N bit/s e deve attendere il proprio turno anche se tutti gli altri N-1 slot rimangono vuoti."
        },
        {
          "origKey": "b",
          "text": "Si verificano numerose collisioni con gli altri nodi inattivi che occupano il canale con segnali di sincronizzazione."
        },
        {
          "origKey": "c",
          "text": "Il nodo attivo può saturare immediatamente l'intera capacità R, causando l'esclusione permanente (starvation) degli altri nodi."
        },
        {
          "origKey": "d",
          "text": "Il protocollo TDMA richiede bande di guardia in frequenza che sprecano oltre il 50% della capacità del canale."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Il TDMA assegna staticamente uno slot fisso per frame a ciascuno degli N nodi, eliminando le collisioni. Tuttavia, se un solo nodo è attivo mentre gli altri N-1 sono silenti, gli slot inutilizzati non possono essere sfruttati dal nodo attivo, limitando il suo throughput a R/N e introducendo un ritardo di attesa fino al proprio slot."
      ],
      "wrongReasons": {
        "b": "Il TDMA è completamente privo di collisioni (collision-free) grazie alla separazione temporale degli slot.",
        "c": "La capacità di sfruttare l'intera banda R quando un solo nodo è attivo è tipica dei protocolli ad accesso casuale o a turno, non del TDMA.",
        "d": "Le bande di guardia in frequenza sono caratteristiche dell'FDMA; il TDMA usa eventualmente brevi tempi di guardia."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 368,
      "title": "Caratteristiche del protocollo MAC FDMA rispetto a TDMA",
      "topic": "collegamento",
      "question": "Confrontando i protocolli a partizionamento di canale FDMA (Frequency Division Multiple Access) e TDMA (Time Division Multiple Access) su un mezzo condiviso di banda totale B e capacità R con N nodi, quale affermazione è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "FDMA permette a un singolo nodo attivo di trasmettere alla piena velocità R, superando il limite R/N di TDMA."
        },
        {
          "origKey": "b",
          "text": "FDMA è un protocollo ad accesso casuale che utilizza il carrier sensing su ciascuna sottobanda."
        },
        {
          "origKey": "c",
          "text": "FDMA richiede una sincronizzazione temporale a livello di microsecondi tra tutti i nodi, non necessaria in TDMA."
        },
        {
          "origKey": "d",
          "text": "FDMA suddivide lo spettro in N sottobande dedicate eliminando le collisioni, ma soffre dello stesso limite di velocità media R/N per singolo nodo attivo e richiede bande di guardia in frequenza."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "In FDMA ogni nodo riceve una sottobanda esclusiva (circa R/N bit/s), evitando completamente le collisioni ma sprecando lo spettro delle stazioni inattive; inoltre sono necessarie bande di guardia tra canali adiacenti per evitare interferenza tra sottobande."
      ],
      "wrongReasons": {
        "a": "Anche in FDMA un singolo nodo attivo resta confinato alla propria sottobanda (velocità massima R/N).",
        "b": "FDMA è un protocollo a partizionamento deterministico (channel partitioning), non ad accesso casuale.",
        "c": "È il TDMA a richiedere una stretta sincronizzazione temporale degli slot, non l'FDMA."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 369,
      "title": "Ortogonalità dei codici di chip nel protocollo CDMA",
      "topic": "collegamento",
      "question": "Nel protocollo MAC CDMA (Code Division Multiple Access), più stazioni trasmettono simultaneamente sulla stessa banda di frequenza. Quale proprietà matematica devono soddisfare le sequenze di chip (vettori bipolari di lunghezza M) assegnate a due stazioni distinte affinché il ricevitore possa separare senza interferenza i rispettivi bit?",
      "options": [
        {
          "origKey": "a",
          "text": "La somma elemento per elemento delle due sequenze deve essere identicamente nulla."
        },
        {
          "origKey": "b",
          "text": "Le due sequenze devono avere lunghezze M diverse e prime tra loro."
        },
        {
          "origKey": "c",
          "text": "Le due sequenze devono avere prodotto scalare normalizzato pari a +1."
        },
        {
          "origKey": "d",
          "text": "Le due sequenze devono essere tra loro ortogonali, ovvero il loro prodotto scalare normalizzato deve essere pari a 0."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "In CDMA ogni stazione moltiplica il proprio bit (+1 o -1) per la propria sequenza di chip c_i di lunghezza M. Se le sequenze di stazioni distinte sono ortogonali (c_i · c_j = 0 per i ≠ j, mentre c_i · c_i = M), il prodotto scalare normalizzato (1/M) tra il segnale somma sul canale e c_i annulla i contributi di tutte le altre stazioni e restituisce esattamente il bit di i."
      ],
      "wrongReasons": {
        "a": "Se c_i + c_j = 0 allora c_j = -c_i (sequenze antipodali, non ortogonali): il prodotto scalare sarebbe -M e i due segnali interferirebbero completamente.",
        "b": "Le sequenze di chip in un sistema CDMA sincrono condividono la stessa lunghezza M (tipicamente una potenza di 2, es. codici di Walsh).",
        "c": "Un prodotto scalare normalizzato pari a +1 implica che le due sequenze sono identiche, rendendo impossibile distinguere le due stazioni."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 370,
      "title": "Esercizio numerico di codifica e trasmissione CDMA",
      "topic": "collegamento",
      "question": "In un sistema CDMA sincrono a lunghezza di chip M = 4, la stazione A usa la sequenza di chip cA = (+1, +1, +1, +1) e trasmette il bit '1' (codificato come +1), mentre la stazione B usa la sequenza ortogonale cB = (+1, -1, +1, -1) e trasmette il bit '0' (codificato come -1). Quale segnale risultante viene osservato sul canale condiviso?",
      "options": [
        {
          "origKey": "a",
          "text": "(+2, 0, +2, 0)"
        },
        {
          "origKey": "b",
          "text": "(0, -2, 0, -2)"
        },
        {
          "origKey": "c",
          "text": "(+1, +1, +1, +1)"
        },
        {
          "origKey": "d",
          "text": "(0, +2, 0, +2)"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Il segnale generato da A è (+1)·(+1, +1, +1, +1) = (+1, +1, +1, +1). Il segnale generato da B è (-1)·(+1, -1, +1, -1) = (-1, +1, -1, +1). Poiché i segnali si sommano linearmente sul canale condiviso, il vettore risultante è (+1-1, +1+1, +1-1, +1+1) = (0, +2, 0, +2)."
      ],
      "wrongReasons": {
        "a": "Corrisponde al caso in cui anche la stazione B trasmetta il bit '1' (+1) invece del bit '0' (-1).",
        "b": "Corrisponde al caso in cui A trasmetta '0' (-1) e B trasmetta '1' (+1).",
        "c": "Ignora completamente il contributo del segnale trasmesso dalla stazione B."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 371,
      "title": "Esercizio numerico di decodifica (correlazione) CDMA",
      "topic": "collegamento",
      "question": "Un ricevitore CDMA con sequenze di chip di lunghezza M = 4 riceve dal canale condiviso il segnale somma S = (+2, 0, -2, 0). Sapendo che la stazione C utilizza la sequenza di chip cC = (+1, -1, -1, +1), quale valore restituisce il correlatore normalizzato (1/M)·(S · cC) e quale bit è stato trasmesso da C?",
      "options": [
        {
          "origKey": "a",
          "text": "Valore +1, corrispondente al bit '1'."
        },
        {
          "origKey": "b",
          "text": "Valore -1, corrispondente al bit '0'."
        },
        {
          "origKey": "c",
          "text": "Valore 0, indicante che la stazione C era silente durante tale intervallo."
        },
        {
          "origKey": "d",
          "text": "Valore +4, indicante una collisione irrecuperabile sul canale."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Calcolando il prodotto scalare S · cC = (+2)(+1) + (0)(-1) + (-2)(-1) + (0)(+1) = 2 + 0 + 2 + 0 = +4. Dividendo per la lunghezza del codice M = 4 si ottiene +4/4 = +1, che corrisponde al bit '1' trasmesso dalla stazione C."
      ],
      "wrongReasons": {
        "b": "Un errore di segno nel terzo termine (-2)·(-1) = +2 porta erroneamente a un valore negativo.",
        "c": "Il prodotto scalare vale +4 e non 0, quindi la stazione C stava attivamente trasmettendo.",
        "d": "+4 è il prodotto scalare non normalizzato prima della divisione per M = 4, non un segnale di collisione."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 372,
      "title": "Problema Near-Far e controllo di potenza in CDMA",
      "topic": "collegamento",
      "question": "Nei sistemi wireless CDMA reali (es. reti cellulari 3G), perché è indispensabile un controllo preciso e veloce della potenza trasmissiva delle stazioni mobili verso la stazione base?",
      "options": [
        {
          "origKey": "a",
          "text": "Per contrastare il 'near-far problem': un terminale molto vicino alla stazione base che trasmette ad alta potenza oscurerebbe i segnali molto più deboli dei terminali lontani a causa dell'imperfetta ortogonalità in canali reali."
        },
        {
          "origKey": "b",
          "text": "Per evitare che la stazione più lontana trasmetta a una frequenza portante diversa da quella della stazione base."
        },
        {
          "origKey": "c",
          "text": "Per garantire che le trame abbiano tutte la stessa lunghezza in byte e rispettino il vincolo CSMA/CD."
        },
        {
          "origKey": "d",
          "text": "Perché in CDMA il segnale di ogni stazione deve arrivare alla stazione base con potenza proporzionale alla propria distanza."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / Comunicazioni Wireless CDMA",
      "explanation": [
        "In un canale radio reale, propagazione multipath e lievi asincronie rendono i codici solo quasi-ortogonali. Se un nodo vicino trasmette a potenza elevata, la sua interferenza residua supera il segnale ricevuto da un nodo lontano (near-far problem); il controllo di potenza mira quindi a far giungere tutti i segnali alla stazione base con potenza pressoché uguale."
      ],
      "wrongReasons": {
        "b": "La potenza trasmissiva non modifica la frequenza portante del trasmettitore.",
        "c": "CDMA è un protocollo a partizionamento di codice e non utilizza CSMA/CD.",
        "d": "Al contrario, l'obiettivo del power control è ricevere potenze uguali alla stazione base, non proporzionali alla distanza."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 373,
      "title": "Protocollo MAC a turno: funzionamento e limiti del Polling",
      "topic": "collegamento",
      "question": "Nei protocolli MAC a turno di tipo Polling (es. Bluetooth), un nodo master interroga ciclicamente i nodi slave invitandoli a trasmettere. Quali sono i due principali svantaggi strutturali di questo approccio?",
      "options": [
        {
          "origKey": "a",
          "text": "Latenza e overhead di polling (notifiche inviate anche a nodi inattivi) e presenza di un single point of failure (se il master si guasta, l'intero canale si blocca)."
        },
        {
          "origKey": "b",
          "text": "Elevato numero di collisioni ad alto carico e impossibilità di garantire un limite superiore al ritardo d'accesso."
        },
        {
          "origKey": "c",
          "text": "Necessità di codici ortogonali lunghi e sensibilità al problema del terminale esposto."
        },
        {
          "origKey": "d",
          "text": "Incapacità di un singolo nodo attivo di utilizzare più di 1/N della banda disponibile."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Il Polling elimina le collisioni e permette a un nodo attivo di trasmettere a piena velocità R, ma introduce un ritardo di polling (tempo necessario a interrogare i nodi) e spreco di banda per messaggi di poll a nodi vuoti; inoltre la centralizzazione nel master crea un singolo punto di guasto critico."
      ],
      "wrongReasons": {
        "b": "Il Polling è privo di collisioni (collision-free) e garantisce un accesso ordinato con ritardo limitato se si impone un numero massimo di trame per turno.",
        "c": "I codici ortogonali riguardano il CDMA, mentre il terminale esposto riguarda il CSMA/CA wireless.",
        "d": "Il limite R/N è tipico di TDMA/FDMA; nel Polling i nodi inattivi cedono subito il turno."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 374,
      "title": "Funzionamento del protocollo Token Passing",
      "topic": "collegamento",
      "question": "In un protocollo MAC a turno di tipo Token Passing (come IEEE 802.5 Token Ring o FDDI), come viene arbitrato l'accesso al mezzo trasmissivo tra le stazioni?",
      "options": [
        {
          "origKey": "a",
          "text": "Un nodo master centrale invia esplicitamente un permesso di trasmissione a ciascuna stazione secondo una lista di priorità statica."
        },
        {
          "origKey": "b",
          "text": "Le stazioni trasmettono liberamente appena rilevano il mezzo libero e usano un segnale di Jam in caso di sovrapposizione."
        },
        {
          "origKey": "c",
          "text": "Una trama speciale di controllo (token) circola in ordine fisso tra i nodi; solo la stazione che detiene il token può trasmettere fino a un numero massimo di trame prima di inoltrarlo al nodo successivo."
        },
        {
          "origKey": "d",
          "text": "Ogni stazione trasmette esclusivamente nel proprio slot temporale fisso assegnato dal token all'avvio della rete."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Il Token Passing decentralizza il controllo rispetto al Polling facendo circolare una speciale trama di controllo (token) da un nodo al successivo in un anello fisico o logico. Il possesso del token conferisce il diritto esclusivo di trasmettere (entro un tempo o numero massimo di trame), garantendo assenza di collisioni ed equità."
      ],
      "wrongReasons": {
        "a": "Descrive il Polling centralizzato, non il Token Passing decentralizzato.",
        "b": "Descrive il CSMA/CD (accesso casuale), non un protocollo a turno.",
        "d": "Descrive il TDMA (partizionamento temporale statico), non il passaggio dinamico del token."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 375,
      "title": "Confronto tra classi di protocolli MAC al variare del carico",
      "topic": "collegamento",
      "question": "Considerando le tre grandi famiglie di protocolli MAC (a partizionamento di canale, ad accesso casuale, a turno), quale affermazione confronta correttamente le loro prestazioni rispetto ai requisiti ideali (efficienza R con un solo nodo attivo, efficienza R/M con M nodi attivi)?",
      "options": [
        {
          "origKey": "a",
          "text": "I protocolli a partizionamento sono efficienti ad alto carico ma inefficienti a basso carico; quelli ad accesso casuale sono efficienti a basso carico ma soffrono di collisioni ad alto carico; i protocolli a turno cercano di combinare entrambi i vantaggi."
        },
        {
          "origKey": "b",
          "text": "I protocolli ad accesso casuale garantiscono efficienza prossima al 100% ad alto carico, mentre TDMA e FDMA raggiungono la massima efficienza quando un solo nodo è attivo."
        },
        {
          "origKey": "c",
          "text": "I protocolli a turno offrono sempre ritardo di accesso inferiore a quelli ad accesso casuale quando la rete ha moltissimi nodi quasi tutti inattivi."
        },
        {
          "origKey": "d",
          "text": "I protocolli a partizionamento offrono sempre throughput superiore a CSMA/CD indipendentemente dal numero di stazioni attive."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "I protocolli a partizionamento (TDMA/FDMA) dividono equamente il canale ad alto carico ma sprecano banda quando pochi nodi trasmettono. I protocolli ad accesso casuale (ALOHA/CSMA) danno piena velocità R a un singolo nodo con ritardo minimo a basso carico, ma degradano per collisioni ad alto carico. I protocolli a turno (Polling/Token) mirano a preservare sia l'efficienza a basso carico sia l'equità senza collisioni ad alto carico."
      ],
      "wrongReasons": {
        "b": "Inverte completamente il comportamento di accesso casuale e partizionamento rispetto al carico.",
        "c": "Con molti nodi quasi tutti inattivi, il passaggio del token o il polling introduce latenza non nulla rispetto alla trasmissione immediata del CSMA.",
        "d": "Con un solo nodo attivo su N, il partizionamento è bloccato a R/N mentre CSMA/CD si avvicina alla piena velocità R."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 376,
      "title": "Gestione dei guasti e vulnerabilità nel Token Passing",
      "topic": "collegamento",
      "question": "Sebbene il protocollo Token Passing elimini il nodo master del Polling, quale criticità operativa richiede apposite procedure di ripristino (recovery) per evitare il blocco completo della rete?",
      "options": [
        {
          "origKey": "a",
          "text": "La saturazione della tabella ARP dovuta alle continue richieste broadcast del token."
        },
        {
          "origKey": "b",
          "text": "La perdita accidentale del token (per errore di trasmissione o guasto del nodo che lo detiene) oppure la duplicazione del token, che possono rispettivamente paralizzare l'anello o causare collisioni."
        },
        {
          "origKey": "c",
          "text": "L'impossibilità di trasmettere trame più corte di 64 byte a causa del vincolo T_tx >= 2T_p."
        },
        {
          "origKey": "d",
          "text": "Il problema del terminale nascosto causato dall'attenuazione del segnale sul cavo."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Nel Token Passing, se il nodo che detiene il token si guasta o il token viene corrotto dal rumore, nessuno può più trasmettere fino a quando una stazione di monitoraggio non rigenera un nuovo token dopo un timeout. Analogamente, se esistono due token duplicati, due stazioni possono trasmettere insieme corrompendo i dati."
      ],
      "wrongReasons": {
        "a": "Il token è una trama di controllo L2 e non genera richieste ARP.",
        "c": "Il vincolo T_tx >= 2T_p è specifico del CSMA/CD, non del Token Passing.",
        "d": "Il terminale nascosto è un fenomeno delle reti wireless (802.11), non degli anelli cablati Token Passing."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 377,
      "title": "Confronto quantitativo di throughput tra Pure ALOHA e Slotted ALOHA a G = 1",
      "topic": "collegamento",
      "question": "Sotto le ipotesi classiche di popolazione infinita con traffico offerto totale di Poisson pari a G = 1 trama per tempo di trama T, quali sono i valori approssimati del throughput S (trame trasmesse con successo per tempo di trama) in ALOHA puro e in Slotted ALOHA?",
      "options": [
        {
          "origKey": "a",
          "text": "S ≈ 0,184 (18,4%) in ALOHA puro e S ≈ 0,368 (36,8%) in Slotted ALOHA."
        },
        {
          "origKey": "b",
          "text": "S ≈ 0,368 (36,8%) in ALOHA puro e S ≈ 0,736 (73,6%) in Slotted ALOHA."
        },
        {
          "origKey": "c",
          "text": "S ≈ 0,135 (13,5%) in ALOHA puro e S ≈ 0,368 (36,8%) in Slotted ALOHA."
        },
        {
          "origKey": "d",
          "text": "S ≈ 0,500 (50%) in ALOHA puro e S ≈ 1,000 (100%) in Slotted ALOHA."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "In ALOHA puro il throughput è S = G·e^(-2G): per G = 1 si ottiene S = 1·e^(-2) ≈ 0,135 (inferiore al massimo 0,184 che si raggiunge invece a G = 0,5). In Slotted ALOHA il throughput è S = G·e^(-G): per G = 1 si raggiunge proprio il massimo S = 1·e^(-1) ≈ 0,368."
      ],
      "wrongReasons": {
        "a": "0,184 è il throughput massimo di ALOHA puro, ma si ottiene per G = 0,5, non per G = 1.",
        "b": "Sovrastima entrambi i protocolli: Slotted ALOHA non può mai superare 1/e ≈ 36,8%.",
        "d": "Ignora completamente le collisioni tra le trasmissioni di Poisson."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 378,
      "title": "Efficienza dello Slotted ALOHA con numero finito N di nodi",
      "topic": "collegamento",
      "question": "Si consideri una rete Slotted ALOHA con un numero finito di N nodi sempre attivi (ciascuno ha sempre una trama pronta) e ciascun nodo trasmette in ogni slot indipendentemente con probabilità p. Qual è la probabilità che uno qualsiasi degli N nodi trasmetta con successo in un dato slot, e quale valore di p la massimizza?",
      "options": [
        {
          "origKey": "a",
          "text": "Probabilità p·(1-p)^(N-1), massimizzata per p = 1/2."
        },
        {
          "origKey": "b",
          "text": "Probabilità N·p·(1-p)^(N-1), massimizzata per p = 1/N."
        },
        {
          "origKey": "c",
          "text": "Probabilità N·p·(1-p)^N, massimizzata per p = 1/(N+1)."
        },
        {
          "origKey": "d",
          "text": "Probabilità 1 - (1-p)^N, massimizzata per p = 1."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "La probabilità che un nodo specifico trasmetta con successo (cioè lui trasmette e gli altri N-1 tacciono) è p·(1-p)^(N-1). Poiché gli N eventi di successo dei singoli nodi sono mutuamente esclusivi, la probabilità complessiva di successo nello slot è N·p·(1-p)^(N-1). Derivando rispetto a p e annullando la derivata si trova il massimo esattamente per p = 1/N (che per N -> infinito tende a 1/e)."
      ],
      "wrongReasons": {
        "a": "p·(1-p)^(N-1) è la probabilità di successo di un singolo nodo fissato, non di uno qualsiasi degli N nodi; inoltre il massimo non è a p = 1/2 (salvo N = 2).",
        "c": "L'esponente dei nodi silenti è N-1 (tutti gli altri nodi), non N.",
        "d": "1 - (1-p)^N è la probabilità che trasmetta almeno un nodo (includendo quindi tutte le collisioni)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 379,
      "title": "Meccanismo fisico dell'instabilità nei protocolli ad accesso casuale",
      "topic": "collegamento",
      "question": "Nei protocolli ad accesso casuale come ALOHA e Slotted ALOHA, perché un aumento temporaneo del carico offerto G oltre il punto di massimo throughput innesca un fenomeno di instabilità (collasso del throughput)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché gli switch iniziano a scartare le trame per riempimento della tabella MAC."
        },
        {
          "origKey": "b",
          "text": "Perché le stazioni aumentano automaticamente la lunghezza delle trame riducendo la banda utile."
        },
        {
          "origKey": "c",
          "text": "Perché l'aumento delle collisioni genera nuove ritrasmissioni che incrementano ulteriormente il carico offerto G in un ciclo di retroazione positiva, spingendo S verso zero."
        },
        {
          "origKey": "d",
          "text": "Perché il ritardo di propagazione cresce linearmente con il numero di stazioni attive."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 3.2 (L2-MAC)",
      "explanation": [
        "Oltre il valore ottimo di G (0,5 per Pure ALOHA, 1 per Slotted ALOHA), la curva S(G) ha pendenza negativa: ogni incremento di traffico aumenta le collisioni, generando nuove ritrasmissioni che si sommano al nuovo traffico e fanno crescere ancora di più G. Senza meccanismi adattivi di backoff, questo feedback positivo fa collassare il throughput effettivo S verso zero."
      ],
      "wrongReasons": {
        "a": "L'instabilità MAC è una proprietà intrinseca del canale condiviso, indipendente dalla dimensione della tabella MAC degli switch.",
        "b": "I protocolli ALOHA non aumentano la lunghezza delle trame in caso di collisione.",
        "d": "Il ritardo di propagazione dipende solo dalla distanza fisica e dalla velocità di propagazione del mezzo, non dal numero di stazioni."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 380,
      "title": "Effetto del ritardo di propagazione sul Carrier Sense in CSMA",
      "topic": "collegamento",
      "question": "Nei protocolli CSMA (Carrier Sense Multiple Access), ogni stazione ascolta il canale prima di trasmettere. Perché le collisioni non vengono comunque azzerate del tutto?",
      "options": [
        {
          "origKey": "a",
          "text": "A causa del ritardo di propagazione Tp: una stazione può rilevare erroneamente il canale libero mentre una trama trasmessa da un'altra stazione remota è già in viaggio ma non l'ha ancora raggiunta."
        },
        {
          "origKey": "b",
          "text": "Perché il ricevitore non riesce a decodificare l'indirizzo MAC destinazione prima della fine della trama."
        },
        {
          "origKey": "c",
          "text": "Perché il carrier sense viene effettuato soltanto dopo aver terminato la trasmissione della trama."
        },
        {
          "origKey": "d",
          "text": "Perché i protocolli CSMA impongono sempre un'attesa casuale anche quando il canale è libero."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Anche ascoltando il canale prima di trasmettere, la propagazione del segnale elettromagnetico avviene a velocità finita v. Se la stazione A inizia a trasmettere all'istante t0, una stazione B posta a distanza d continuerà a percepire il canale libero fino a t0 + Tp (dove Tp = d/v): se B inizia a trasmettere in questo intervallo di vulnerabilità Tp, si produce una collisione."
      ],
      "wrongReasons": {
        "b": "Il carrier sense opera a livello fisico rilevando la presenza di segnale (energia/portante), senza bisogno di leggere indirizzi MAC.",
        "c": "Il carrier sense ('listen before talk') viene eseguito prima di iniziare la trasmissione.",
        "d": "Nel CSMA 1-persistente e non-persistente, se il canale è rilevato libero la stazione trasmette immediatamente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 381,
      "title": "Comportamento di CSMA non-persistente, 1-persistente e p-persistente",
      "topic": "collegamento",
      "question": "Quale delle seguenti affermazioni descrive correttamente il comportamento del CSMA non-persistente rispetto al CSMA 1-persistente quando una stazione pronta a trasmettere rileva il canale occupato?",
      "options": [
        {
          "origKey": "a",
          "text": "Il CSMA non-persistente continua ad ascoltare il canale ininterrottamente e trasmette subito appena si libera, mentre l'1-persistente si addormenta per un tempo casuale."
        },
        {
          "origKey": "b",
          "text": "Il CSMA non-persistente sospende l'ascolto e attende un tempo casuale prima di riascoltare il canale, riducendo la probabilità di collisione al termine della trasmissione corrente a costo di un maggiore ritardo medio."
        },
        {
          "origKey": "c",
          "text": "Entrambi trasmettono immediatamente ignorando il segnale sul canale e affidandosi al Collision Detection."
        },
        {
          "origKey": "d",
          "text": "Il CSMA non-persistente trasmette con probabilità p nello slot successivo non appena il canale diventa libero."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.2 (L2-MAC)",
      "explanation": [
        "Nel CSMA non-persistente, se il canale è occupato, la stazione non resta 'incollata' al canale ma attende un intervallo casuale prima di effettuare un nuovo carrier sense. Ciò evita che più stazioni in attesa scattino tutte insieme al termine della trama corrente (difetto tipico dell'1-persistente), migliorando il throughput ad alto carico a scapito di una maggiore latenza a basso carico."
      ],
      "wrongReasons": {
        "a": "Inverte esattamente i due comportamenti: è l'1-persistente a rimanere in ascolto continuo e trasmettere con probabilità 1 appena il canale si libera.",
        "c": "Trasmettere ignorando lo stato del canale è il comportamento di ALOHA, non di CSMA.",
        "d": "Descrive il CSMA p-persistente (su canale slottizzato), non il CSMA non-persistente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 382,
      "title": "Ruolo del Jam Signal in Ethernet CSMA/CD",
      "topic": "collegamento",
      "question": "In Ethernet CSMA/CD, non appena una stazione in trasmissione rileva una collisione sul mezzo condiviso, interrompe l'invio dei dati e trasmette un breve segnale speciale chiamato Jam Signal (32-48 bit). Qual è la sua funzione?",
      "options": [
        {
          "origKey": "a",
          "text": "Sincronizzare il clock delle stazioni prima della procedura di Binary Exponential Backoff."
        },
        {
          "origKey": "b",
          "text": "Prenotare il canale per la ritrasmissione immediata impedendo alle altre stazioni di accedere al mezzo."
        },
        {
          "origKey": "c",
          "text": "Rinforzare e prolungare l'energia della collisione sul canale per assicurarsi che tutte le altre stazioni (in particolare l'altra stazione in collisione) rilevino con certezza l'evento di collisione."
        },
        {
          "origKey": "d",
          "text": "Trasportare il valore di checksum CRC-32 parziale affinché il ricevitore possa correggere i bit corrotti."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.3 / Slide 3.2 (L2-MAC)",
      "explanation": [
        "Quando una stazione rileva una collisione, potrebbe aver appena iniziato a trasmettere e spegnere subito il trasmettitore rischierebbe di produrre un impulso troppo breve perché le altre stazioni sul bus lo riconoscano come collisione. L'invio del Jam Signal garantisce che tutte le stazioni in ascolto e in trasmissione percepiscano in modo inequivocabile la collisione e scartino il frammento."
      ],
      "wrongReasons": {
        "a": "La sincronizzazione del clock è svolta dal Preambolo di 7 byte, non dal Jam Signal.",
        "b": "Dopo il Jam Signal la stazione entra in backoff casuale e non prenota affatto il canale.",
        "d": "Il Jam Signal è una sequenza fittizia di rinforzo collisione e non contiene alcun codice di correzione."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 383,
      "title": "Calcolo della lunghezza minima della trama in CSMA/CD",
      "topic": "collegamento",
      "question": "Una rete locale CSMA/CD opera a una velocità di trasmissione R = 100 Mbit/s su un cavo coassiale di lunghezza massima d = 2000 m, con velocità di propagazione v = 2·10^8 m/s. Trascurando i ritardi dei dispositivi attivi, quale deve essere la lunghezza minima della trama L_min (in byte) affinché ogni stazione possa rilevare qualsiasi collisione prima di terminare la trasmissione?",
      "options": [
        {
          "origKey": "a",
          "text": "64 byte"
        },
        {
          "origKey": "b",
          "text": "125 byte"
        },
        {
          "origKey": "c",
          "text": "500 byte"
        },
        {
          "origKey": "d",
          "text": "250 byte"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 3.2 (L2-MAC) / IEEE 802.3",
      "explanation": [
        "Il ritardo di propagazione massimo è Tp = d / v = 2000 / (2·10^8) = 10 µs, quindi il tempo di andata e ritorno (RTT) sul bus è 2·Tp = 20 µs. Imponendo T_tx = L_min / R >= 2·Tp si ricava L_min = R · 2·Tp = 10^8 bit/s · 20·10^-6 s = 2000 bit = 250 byte."
      ],
      "wrongReasons": {
        "a": "64 byte (512 bit) corrisponde a una distanza massima di 512 m a 100 Mbit/s, insufficiente per 2000 m.",
        "b": "125 byte (1000 bit) corrisponde a un solo tempo di propagazione Tp invece di 2·Tp.",
        "c": "500 byte (4000 bit) corrisponde erroneamente a 4·Tp invece di 2·Tp."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 384,
      "title": "Calcolo della distanza massima in Ethernet 100 Mbps CSMA/CD",
      "topic": "collegamento",
      "question": "In una rete Ethernet half-duplex con CSMA/CD operante a R = 100 Mbit/s, la lunghezza minima della trama standard è L_min = 64 byte (512 bit) e la velocità di propagazione sul mezzo è v = 2·10^8 m/s. Trascurando i ritardi introdotti da ripetitori e transceiver, qual è la massima estensione fisica teorica d_max del dominio di collisione?",
      "options": [
        {
          "origKey": "a",
          "text": "512 m"
        },
        {
          "origKey": "b",
          "text": "1024 m"
        },
        {
          "origKey": "c",
          "text": "256 m"
        },
        {
          "origKey": "d",
          "text": "2500 m"
        }
      ],
      "correctKey": "a",
      "refs": "Slide 3.2 (L2-MAC) / IEEE 802.3u",
      "explanation": [
        "Il tempo di trasmissione di una trama minima è T_tx = L_min / R = 512 bit / (10^8 bit/s) = 5,12 µs. Per rispettare la condizione fondamentale del CSMA/CD (2·d_max / v <= T_tx) si ricava d_max = (v · T_tx) / 2 = (2·10^8 · 5,12·10^-6) / 2 = 512 m."
      ],
      "wrongReasons": {
        "b": "1024 m dimentica il fattore 2 del percorso di andata e ritorno (2·Tp).",
        "c": "256 m divide erroneamente per 4 anziché per 2.",
        "d": "2500 m è l'ordine di grandezza del dominio di collisione a 10 Mbit/s (con L_min = 64 byte), dieci volte più lungo rispetto a 100 Mbit/s."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 385,
      "title": "Limiti della finestra nel Binary Exponential Backoff di Ethernet",
      "topic": "collegamento",
      "question": "Nell'algoritmo di Binary Exponential Backoff (BEB) di Ethernet IEEE 802.3, dopo la k-esima collisione consecutiva della stessa trama la scheda estrae uniformemente un intero K in {0, 1, ..., 2^m - 1} e attende K slot time (512 bit time). Cosa accade all'esponente m al crescere di k e dopo quanti tentativi falliti la trama viene scartata?",
      "options": [
        {
          "origKey": "a",
          "text": "m cresce illimitatamente come m = k finché la trama non viene trasmessa con successo, senza mai scartarla."
        },
        {
          "origKey": "b",
          "text": "m = min(k, 10), bloccando l'ampiezza massima dell'intervallo a [0, 1023]; dopo 16 collisioni consecutive la scheda abbandona la trasmissione e segnala errore al livello superiore."
        },
        {
          "origKey": "c",
          "text": "m = min(k, 16), portando l'intervallo fino a [0, 65535]; dopo 32 collisioni la scheda riavvia l'interfaccia."
        },
        {
          "origKey": "d",
          "text": "m rimane fisso a 5 (intervallo [0, 31]) per tutte le collisioni e la trama viene scartata dopo 10 tentativi."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.3 / Slide 3.2 (L2-MAC)",
      "explanation": [
        "Per evitare attese esponenzialmente enormi, lo standard Ethernet 802.3 impone il tetto m = min(k, 10), fissando la finestra massima di estrazione a [0, 2^10 - 1] = [0, 1023] slot time. Se la stessa trama subisce 16 collisioni consecutive, la NIC interrompe i tentativi (abort) e notifica l'errore di eccesso di collisioni."
      ],
      "wrongReasons": {
        "a": "Una crescita illimitata causerebbe ritardi inaccettabili e un blocco permanente in caso di guasto fisico del mezzo.",
        "c": "Il tetto dell'esponente è 10 (non 16) e il limite di tentativi è 16 (non 32).",
        "d": "Una finestra fissa a [0, 31] non sarebbe un backoff esponenziale e non si adatterebbe al numero di stazioni in contesa."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 386,
      "title": "Efficienza asintotica del CSMA/CD in funzione di a = Tp / Ttx",
      "topic": "collegamento",
      "question": "Nel protocollo Ethernet CSMA/CD, l'efficienza massima teorica del canale può essere approssimata dalla relazione η ≈ 1 / (1 + 5·a), dove a = Tp / T_tx è il rapporto tra ritardo di propagazione massimo e durata di trasmissione della trama. Come varia l'efficienza η al raddoppiare della velocità di trasmissione R (a parità di lunghezza della trama L e distanza d)?",
      "options": [
        {
          "origKey": "a",
          "text": "Aumenta, perché T_tx si dimezza e quindi il parametro a si dimezza."
        },
        {
          "origKey": "b",
          "text": "Rimane invariata, perché sia Tp sia T_tx si dimezzano proporzionalmente a R."
        },
        {
          "origKey": "c",
          "text": "Diminuisce, perché T_tx = L/R si dimezza mentre Tp = d/v resta costante, raddoppiando il parametro a e quindi il peso relativo dei tempi di contesa."
        },
        {
          "origKey": "d",
          "text": "Tende immediatamente a 1 indipendentemente da d e L."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 3.2 (L2-MAC) / Kurose-Ross Cap. 6.3",
      "explanation": [
        "Poiché Tp = d/v non dipende dal bit rate R mentre T_tx = L/R è inversamente proporzionale a R, raddoppiando R il parametro a = Tp/T_tx = (d·R)/(v·L) raddoppia. Di conseguenza il denominatore 1 + 5·a cresce e l'efficienza η di CSMA/CD diminuisce: è questo il motivo per cui Ethernet ad alta velocità (1 Gbps e oltre) abbandona CSMA/CD in favore di switch full-duplex."
      ],
      "wrongReasons": {
        "a": "Se T_tx si dimezza, a = Tp/T_tx raddoppia (non si dimezza), riducendo l'efficienza.",
        "b": "Il ritardo di propagazione Tp = d/v dipende solo dalle proprietà fisiche del mezzo e non dalla velocità di trasmissione R.",
        "d": "L'efficienza tende a 1 solo quando a -> 0 (cioè per trame molto lunghe o distanze/velocità molto ridotte)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 387,
      "title": "Il problema del Terminale Esposto in IEEE 802.11",
      "topic": "collegamento",
      "question": "Nelle reti wireless IEEE 802.11, si considerino quattro stazioni allineate A, B, C, D in cui ciascuna stazione è nel raggio radio solo delle stazioni immediatamente adiacenti. In cosa consiste il 'Problema del Terminale Esposto' (Exposed Terminal Problem)?",
      "options": [
        {
          "origKey": "a",
          "text": "A e C non si sentono reciprocamente e trasmettono entrambe verso B causando una collisione su B."
        },
        {
          "origKey": "b",
          "text": "Mentre B trasmette verso A, C ascolta il segnale di B e ritiene erroneamente occupato il canale, rinunciando a trasmettere verso D anche se le due comunicazioni (B->A e C->D) non interferirebbero ai rispettivi ricevitori."
        },
        {
          "origKey": "c",
          "text": "Una stazione esposta fuori dal raggio dell'Access Point non riesce a ricevere i frame Beacon."
        },
        {
          "origKey": "d",
          "text": "Due stazioni adiacenti B e C scambiano RTS/CTS e collidono sistematicamente sull'ACK finale."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.3 (ARP-Ethernet-WiFi) / IEEE 802.11",
      "explanation": [
        "Nel problema del terminale esposto, C è nel raggio trasmissivo di B (che sta trasmettendo ad A), quindi il carrier sense di C rileva il canale occupato e blocca la trasmissione di C verso D. Tuttavia A è fuori dal raggio di C e D è fuori dal raggio di B: le due trasmissioni potrebbero avvenire in parallelo senza collisioni ai ricevitori, causando quindi una perdita di efficienza spaziale."
      ],
      "wrongReasons": {
        "a": "Descrive il problema del terminale nascosto (Hidden Terminal Problem), non del terminale esposto.",
        "c": "Una stazione fuori copertura dell'AP è semplicemente scollegata dal BSS, non è un terminale esposto.",
        "d": "Il terminale esposto riguarda il blocco conservativo di trasmissioni compatibili, non una collisione sugli ACK."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 388,
      "title": "Meccanismo del NAV (Network Allocation Vector) in 802.11",
      "topic": "collegamento",
      "question": "Nello standard Wi-Fi IEEE 802.11, che cos'è il NAV (Network Allocation Vector) e come contribuisce al meccanismo di Virtual Carrier Sense?",
      "options": [
        {
          "origKey": "a",
          "text": "È un vettore di instradamento L3 usato dall'Access Point per scegliere il percorso ottimo verso il default gateway."
        },
        {
          "origKey": "b",
          "text": "È un timer interno mantenuto da ciascuna stazione e aggiornato leggendo il campo Duration presente nelle trame 802.11 (in particolare RTS/CTS), che indica per quanto tempo il canale va considerato virtualmente occupato."
        },
        {
          "origKey": "c",
          "text": "È un elenco degli indirizzi MAC bloccati dall'Access Point per prevenire attacchi di spoofing."
        },
        {
          "origKey": "d",
          "text": "È il contatore degli slot di backoff casuale estratto dalla finestra di contesa CW."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.11 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Oltre al rilevamento fisico della portante (Physical Carrier Sense), ogni stazione 802.11 implementa il Virtual Carrier Sense tramite il NAV. Quando una stazione riceve un frame RTS, CTS o dati destinato ad altri, legge il campo Duration (che copre il tempo residuo della transazione incluso l'ACK) e imposta il proprio NAV, astenendosi dal trasmettere finché il timer non si azzera."
      ],
      "wrongReasons": {
        "a": "Il NAV opera a livello MAC (L2) e non svolge funzioni di routing IP.",
        "c": "Non è una lista di controllo accessi (ACL), ma un meccanismo temporale di prenotazione del mezzo.",
        "d": "Il contatore di backoff è separato dal NAV e viene addirittura congelato mentre il NAV è maggiore di zero."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 389,
      "title": "Congelamento (freeze) del contatore di backoff in 802.11 DCF",
      "topic": "collegamento",
      "question": "In IEEE 802.11 DCF, una stazione A ha estratto un contatore di backoff pari a 12 slot. Dopo 4 slot di canale libero (contatore sceso a 8), un'altra stazione B inizia a trasmettere occupando il canale. Cosa fa la stazione A al termine della trasmissione di B?",
      "options": [
        {
          "origKey": "a",
          "text": "Azzera il contatore e trasmette immediatamente allo scadere di un SIFS."
        },
        {
          "origKey": "b",
          "text": "Scarta il vecchio valore, raddoppia la finestra di contesa CW ed estrae un nuovo contatore di backoff."
        },
        {
          "origKey": "c",
          "text": "Congela il contatore al valore 8 mentre il canale è occupato; quando il canale torna libero per un DIFS, riprende il conteggio alla rovescia da 8."
        },
        {
          "origKey": "d",
          "text": "Riparte dal valore iniziale 12 senza raddoppiare la finestra di contesa."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.11 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "In 802.11 DCF il contatore di backoff viene decrementato di 1 per ogni slot in cui il canale è libero e congelato (frozen) non appena il canale diventa occupato. Quando il mezzo torna libero per almeno un intervallo DIFS, la stazione riprende il decremento dal valore residuo (8): ciò migliora l'equità garantendo priorità a chi ha già atteso più a lungo, senza raddoppiare CW (poiché non c'è stata alcuna collisione per A)."
      ],
      "wrongReasons": {
        "a": "SIFS è riservato a frame di controllo ad alta priorità come ACK e CTS, non all'accesso di una nuova trama dati.",
        "b": "La finestra CW raddoppia solo in caso di trasmissione fallita (mancato ACK), non quando il canale viene occupato da un'altra stazione durante il backoff.",
        "d": "Ripartire da 12 penalizzerebbe ingiustamente la stazione A (causando potenziale starvation) e non corrisponde allo standard 802.11."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 390,
      "title": "Obbligatorietà dell'ACK a livello Data Link in IEEE 802.11",
      "topic": "collegamento",
      "question": "A differenza di Ethernet cablata (dove il livello MAC non prevede riscontri), lo standard Wi-Fi IEEE 802.11 prevede un frame ACK esplicito a livello Data Link dopo ogni trama dati unicast ricevuta correttamente. Perché tale meccanismo è essenziale e dopo quale intervallo temporale viene inviato l'ACK?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché in radio il trasmettitore non può rilevare le collisioni né le interferenze sul ricevitore; l'ACK viene inviato dopo un SIFS (più breve del DIFS) per garantirgli precedenza sulle altre stazioni."
        },
        {
          "origKey": "b",
          "text": "Perché il protocollo TCP non funziona su reti wireless e richiede che il livello MAC sostituisca completamente i riscontri end-to-end; l'ACK viene inviato dopo un DIFS."
        },
        {
          "origKey": "c",
          "text": "Per misurare il Round Trip Time tra client e server applicativo; l'ACK viene inviato dopo un backoff casuale."
        },
        {
          "origKey": "d",
          "text": "Solo per le trame broadcast, mentre le trame unicast non richiedono riscontro; l'ACK viene inviato dopo un SIFS."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.11 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Su canale wireless il trasmettitore non può usare CSMA/CD e il mezzo è soggetto a fading e interferenze: l'unico modo per sapere che la trama è arrivata integra al destinatario è ricevere un ACK L2. Inviandolo dopo un intervallo SIFS (< DIFS), il ricevitore accede al canale prima che qualunque altra stazione possa terminare l'attesa DIFS e contendere il mezzo."
      ],
      "wrongReasons": {
        "b": "TCP continua a operare normalmente su Wi-Fi; l'ACK L2 serve a recuperare rapidamente gli errori sul singolo hop radio, e utilizza SIFS (non DIFS).",
        "c": "L'ACK 802.11 è locale al singolo collegamento wireless e non usa backoff casuale.",
        "d": "È esattamente l'opposto: le trame unicast richiedono ACK, mentre le trame broadcast/multicast in 802.11 non vengono riscontrate con ACK per evitare tempeste di riscontri."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 391,
      "title": "Scansione passiva vs scansione attiva in Wi-Fi 802.11",
      "topic": "collegamento",
      "question": "Prima di associarsi a un Access Point (AP) in una rete IEEE 802.11, un host wireless esegue la scansione dei canali radio. Qual è la differenza tra scansione passiva (passive scanning) e scansione attiva (active scanning)?",
      "options": [
        {
          "origKey": "a",
          "text": "Nella scansione passiva l'host invia frame Probe Request su tutti i canali; in quella attiva rimane in silenzio ascoltando i frame Beacon inviati periodicamente dagli AP."
        },
        {
          "origKey": "b",
          "text": "Nella scansione passiva l'host rimane in ascolto sui vari canali per ricevere i frame Beacon periodici trasmessi dagli AP; nella scansione attiva l'host trasmette in broadcast frame Probe Request e attende i Probe Response dagli AP."
        },
        {
          "origKey": "c",
          "text": "La scansione passiva funziona solo con reti crittografate WPA3, mentre la scansione attiva è riservata alle reti aperte prive di SSID."
        },
        {
          "origKey": "d",
          "text": "La scansione attiva utilizza richieste ARP per scoprire l'indirizzo IP dell'Access Point prima dell'associazione."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.11 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Nella scansione passiva la stazione scorre i canali ascoltando i frame Beacon emessi periodicamente dagli AP (contenenti SSID e indirizzo MAC dell'AP), risparmiando energia di trasmissione ma impiegando più tempo. Nella scansione attiva la stazione invia attivamente frame Probe Request sui canali e riceve rapidamente i Probe Response dagli AP in copertura."
      ],
      "wrongReasons": {
        "a": "Inverte esattamente le definizioni di scansione passiva e attiva.",
        "c": "Entrambe le modalità sono indipendenti dallo schema di cifratura; la scansione attiva è utile anche per reti con SSID nascosto.",
        "d": "ARP opera solo dopo che l'associazione a livello L2 con l'AP è già stata completata."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 392,
      "title": "Architettura IEEE 802.11: BSS, IBSS (Ad-Hoc) ed ESS",
      "topic": "collegamento",
      "question": "Nell'architettura delle reti wireless IEEE 802.11, quale delle seguenti descrizioni distingue correttamente le configurazioni IBSS (Independent BSS), BSS infrastrutturato ed ESS (Extended Service Set)?",
      "options": [
        {
          "origKey": "a",
          "text": "Un IBSS è formato da più Access Point interconnessi da uno switch Ethernet, mentre un ESS è una rete peer-to-peer priva di Access Point."
        },
        {
          "origKey": "b",
          "text": "Un BSS infrastrutturato comprende un singolo Access Point e le stazioni ad esso associate; un IBSS (ad-hoc) consente la comunicazione diretta tra stazioni senza AP; un ESS interconnette più BSS tramite un Distribution System (es. LAN Ethernet) sotto lo stesso SSID."
        },
        {
          "origKey": "c",
          "text": "Un ESS richiede obbligatoriamente che tutti gli Access Point trasmettano esattamente sullo stesso canale radio per consentire il roaming."
        },
        {
          "origKey": "d",
          "text": "Un BSS può contenere al massimo due stazioni wireless collegate in modalità punto-punto."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.11 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "L'unità base di 802.11 è il BSS: in modalità infrastrutturata include un AP e le stazioni associate, mentre in modalità ad-hoc (IBSS) le stazioni comunicano direttamente senza AP. Più BSS collegati da un Distribution System (tipicamente switch/router Ethernet) che condividono lo stesso SSID formano un ESS, permettendo la copertura di aree estese e il roaming."
      ],
      "wrongReasons": {
        "a": "Inverte esattamente le definizioni di IBSS ed ESS.",
        "c": "Al contrario, in un ESS gli AP adiacenti usano preferibilmente canali non sovrapposti (es. 1, 6, 11 a 2,4 GHz) per evitare interferenze co-canale.",
        "d": "Un BSS infrastrutturato supporta decine o centinaia di stazioni wireless associate allo stesso AP."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 393,
      "title": "Campi indirizzo MAC nella trama dati 802.11 (Address 1, 2, 3)",
      "topic": "collegamento",
      "question": "Una stazione wireless H1 associata all'Access Point AP1 invia un datagramma IP verso un host remoto passando attraverso il router R1 collegato via Ethernet ad AP1 (trama in uplink da H1 ad AP1, con ToDS=1, FromDS=0). Cosa contengono rispettivamente i campi Address 1, Address 2 e Address 3 dell'header 802.11?",
      "options": [
        {
          "origKey": "a",
          "text": "Address 1 = MAC di R1, Address 2 = MAC di H1, Address 3 = MAC di AP1."
        },
        {
          "origKey": "b",
          "text": "Address 1 = MAC di H1, Address 2 = MAC di AP1, Address 3 = MAC di R1."
        },
        {
          "origKey": "c",
          "text": "Address 1 = MAC di AP1 (ricevitore radio), Address 2 = MAC di H1 (trasmettitore radio), Address 3 = MAC dell'interfaccia di R1 (destinazione finale sulla LAN Ethernet)."
        },
        {
          "origKey": "d",
          "text": "Address 1 = indirizzo IP di R1, Address 2 = MAC di H1, Address 3 = MAC di AP1."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.11 / Kurose-Ross Cap. 7.3 / Slide 3.3",
      "explanation": [
        "In IEEE 802.11, Address 1 indica sempre il ricevitore wireless immediato (in uplink è il BSSID/MAC di AP1) e Address 2 indica sempre il trasmettitore wireless immediato (H1). Poiché l'AP opera come bridge trasparente verso la LAN Ethernet, Address 3 trasporta il MAC di destinazione finale nella subnet (l'interfaccia del router R1) affinché AP1 possa costruire la trama Ethernet 802.3 con MAC Dest = R1 e MAC Src = H1."
      ],
      "wrongReasons": {
        "a": "Address 1 deve essere il destinatario dell'hop radio (AP1), non il router R1 sulla rete cablata.",
        "b": "Scambia trasmettitore e ricevitore radio (Address 1 e Address 2).",
        "d": "Tutti i campi Address nell'header 802.11 contengono indirizzi MAC a 48 bit, mai indirizzi IP."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 394,
      "title": "Indirizzamento MAC di ARP Request e ARP Reply",
      "topic": "collegamento",
      "question": "Un host A deve risolvere l'indirizzo MAC dell'host B, appartenente alla sua stessa sottorete Ethernet, non presente nella propria ARP cache. Con quali indirizzi MAC di destinazione vengono incapsulate rispettivamente la richiesta ARP (ARP Request) e la risposta ARP (ARP Reply)?",
      "options": [
        {
          "origKey": "a",
          "text": "Entrambe vengono inviate all'indirizzo MAC di broadcast FF:FF:FF:FF:FF:FF affinché tutti gli host aggiornino la cache."
        },
        {
          "origKey": "b",
          "text": "La richiesta ARP viene inviata in unicast al default gateway, mentre la risposta ARP viene inviata in broadcast."
        },
        {
          "origKey": "c",
          "text": "La richiesta ARP viene inviata all'indirizzo MAC di broadcast FF:FF:FF:FF:FF:FF, mentre la risposta ARP viene inviata in unicast direttamente al MAC sorgente dell'host A."
        },
        {
          "origKey": "d",
          "text": "La richiesta ARP usa un indirizzo MAC multicast riservato (01:00:5E:00:00:01) e la risposta usa l'indirizzo 00:00:00:00:00:00."
        }
      ],
      "correctKey": "c",
      "refs": "RFC 826 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Poiché A non conosce ancora il MAC di B, incapsula l'ARP Request in una trama Ethernet con MAC destinazione di broadcast FF:FF:FF:FF:FF:FF, raggiungendo tutti i nodi della LAN. Solo B riconosce il proprio IP target e, conoscendo già il MAC di A contenuto nella richiesta, risponde con un'ARP Reply standard in unicast destinata al MAC di A."
      ],
      "wrongReasons": {
        "a": "La risposta ARP è normalmente unicast, non broadcast (a differenza del Gratuitous ARP).",
        "b": "Inverte i ruoli e coinvolge erroneamente il default gateway per una comunicazione intra-LAN.",
        "d": "ARP utilizza il broadcast Ethernet FF:FF:FF:FF:FF:FF; 01:00:5E:... è usato per il multicast IPv4."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 395,
      "title": "Indirizzi IP e MAC nella comunicazione inter-LAN attraverso un router",
      "topic": "collegamento",
      "question": "Un host A (IP_A, MAC_A) vuole inviare un datagramma IP a un host B (IP_B, MAC_B) situato in una sottorete diversa, raggiungibile tramite il router R (interfaccia lato A: IP_R1, MAC_R1; interfaccia lato B: IP_R2, MAC_R2). Quali indirizzi compaiono nella trama Ethernet trasmessa da A verso R, e quali nella trama ritrasmessa da R verso B (in assenza di NAT)?",
      "options": [
        {
          "origKey": "a",
          "text": "Da A a R: IP_src=IP_A, IP_dst=IP_R1, MAC_src=MAC_A, MAC_dst=MAC_R1; da R a B: IP_src=IP_R2, IP_dst=IP_B, MAC_src=MAC_R2, MAC_dst=MAC_B."
        },
        {
          "origKey": "b",
          "text": "Da A a R: IP_src=IP_A, IP_dst=IP_B, MAC_src=MAC_A, MAC_dst=MAC_B; da R a B: gli indirizzi restano identici perché il router opera in modo trasparente."
        },
        {
          "origKey": "c",
          "text": "Da A a R: IP_src=IP_A, IP_dst=IP_B, MAC_src=MAC_A, MAC_dst=MAC_R1; da R a B: IP_src=IP_A, IP_dst=IP_B, MAC_src=MAC_R2, MAC_dst=MAC_B."
        },
        {
          "origKey": "d",
          "text": "Da A a R: IP_src=IP_A, IP_dst=IP_B, MAC_src=MAC_A, MAC_dst=MAC_R1; da R a B: IP_src=IP_A, IP_dst=IP_B, MAC_src=MAC_A, MAC_dst=MAC_B."
        }
      ],
      "correctKey": "c",
      "refs": "RFC 826 / Slide 3.3 (ARP-Ethernet-WiFi) / Kurose-Ross Cap. 6.4",
      "explanation": [
        "Gli indirizzi IP hanno portata end-to-end e restano invariati (IP_A -> IP_B) in assenza di NAT. Gli indirizzi MAC hanno invece portata locale al singolo link: A incapsula il datagramma verso il MAC del default gateway (MAC_A -> MAC_R1); il router R decapsula il pacchetto IP, consulta la tabella di inoltro e crea una nuova trama Ethernet sulla seconda LAN con MAC_src = MAC_R2 e MAC_dst = MAC_B."
      ],
      "wrongReasons": {
        "a": "Gli indirizzi IP sorgente e destinazione non vengono riscritti con quelli del router a ogni hop (in assenza di NAT).",
        "b": "Un host non può risolvere né raggiungere direttamente via L2 il MAC_B di un host su un'altra sottorete, e il router riscrive sempre l'header L2.",
        "d": "Sul secondo collegamento il router inserisce come MAC sorgente il proprio MAC_R2, non MAC_A."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 396,
      "title": "Scopo e funzionamento del Gratuitous ARP",
      "topic": "collegamento",
      "question": "Che cos'è un pacchetto di 'Gratuitous ARP' (ARP gratuito) e per quale scopo pratico viene utilizzato nelle reti IP/Ethernet?",
      "options": [
        {
          "origKey": "a",
          "text": "È una richiesta ARP inviata in broadcast in cui l'IP sorgente e l'IP target coincidono con l'IP dell'host stesso, usata per rilevare indirizzi IP duplicati nella LAN o aggiornare le cache ARP altrui dopo un cambio di scheda/failover."
        },
        {
          "origKey": "b",
          "text": "È una risposta ARP generata automaticamente da uno switch per rispondere a richieste destinate a host spenti."
        },
        {
          "origKey": "c",
          "text": "È un pacchetto ARP privo di payload usato dai router per misurare il ritardo verso il server DNS."
        },
        {
          "origKey": "d",
          "text": "È una richiesta ARP inviata con TTL infinito affinché attraversi i router verso altre sottoreti."
        }
      ],
      "correctKey": "a",
      "refs": "RFC 5227 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Nel Gratuitous ARP un host trasmette una richiesta ARP broadcast ponendo il proprio indirizzo IP sia come Sender IP sia come Target IP. Se un altro host risponde, viene rilevato un conflitto di indirizzi IP (Duplicate Address Detection); inoltre tutti gli host e switch della LAN aggiornano immediatamente la propria cache/tabella MAC in caso di failover o sostituzione della NIC."
      ],
      "wrongReasons": {
        "b": "Descrive impropriamente una variante di Proxy ARP, non il Gratuitous ARP.",
        "c": "ARP non ha alcuna relazione con il DNS né con la misura del ritardo.",
        "d": "I pacchetti ARP sono incapsulati direttamente in Ethernet (senza header IP né TTL) e non attraversano mai i router."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 397,
      "title": "Dimensione minima, padding e MTU nella trama Ethernet 802.3",
      "topic": "collegamento",
      "question": "Considerando una trama Ethernet standard (esclusi gli 8 byte di Preambolo + SFD e senza tag VLAN 802.1Q), quali sono gli intervalli ammessi per la dimensione del campo Payload e per la dimensione complessiva della trama?",
      "options": [
        {
          "origKey": "a",
          "text": "Payload da 0 a 1500 byte; trama complessiva da 18 a 1518 byte."
        },
        {
          "origKey": "b",
          "text": "Payload da 46 a 1500 byte (con inserimento di byte di padding se il pacchetto IP è inferiore a 46 byte); trama complessiva da 64 a 1518 byte."
        },
        {
          "origKey": "c",
          "text": "Payload da 64 a 1518 byte; trama complessiva da 82 a 1536 byte."
        },
        {
          "origKey": "d",
          "text": "Payload fisso di 512 byte; trama complessiva fissa di 530 byte."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.3 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "L'intestazione + trailer Ethernet occupa 18 byte (6B MAC Dest + 6B MAC Src + 2B EtherType + 4B FCS). Poiché la trama minima storica per CSMA/CD è 64 byte, il payload deve essere di almeno 64 - 18 = 46 byte (aggiungendo byte di padding se necessario). Il payload massimo (MTU standard Ethernet) è 1500 byte, portando la trama massima a 1518 byte."
      ],
      "wrongReasons": {
        "a": "Un payload inferiore a 46 byte viene sempre esteso con padding per raggiungere il minimo di 64 byte di trama.",
        "c": "Confonde le dimensioni complessive della trama (64-1518 byte) con quelle del solo payload (46-1500 byte).",
        "d": "Ethernet utilizza trame di lunghezza variabile, non fissa."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 398,
      "title": "Bit I/G (Unicast/Multicast) e U/L negli indirizzi MAC IEEE 802",
      "topic": "collegamento",
      "question": "In un indirizzo MAC Ethernet a 48 bit (6 ottetti), come viene distinto a livello di bit un indirizzo unicast da un indirizzo multicast/broadcast?",
      "options": [
        {
          "origKey": "a",
          "text": "Dal bit più significativo dell'ultimo ottetto: 0 per unicast, 1 per multicast."
        },
        {
          "origKey": "b",
          "text": "Dal bit meno significativo del primo ottetto (bit I/G, Individual/Group): 0 indica un indirizzo unicast, 1 indica un indirizzo multicast (e il caso speciale con tutti i 48 bit a 1 è il broadcast)."
        },
        {
          "origKey": "c",
          "text": "Dai primi 4 bit del primo ottetto: se valgono 1110 (come la classe D IPv4) l'indirizzo MAC è multicast."
        },
        {
          "origKey": "d",
          "text": "Non esiste distinzione a livello di bit nell'indirizzo MAC: lo switch lo deduce leggendo l'indirizzo IP destinazione."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802 / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Nel primo byte dell'indirizzo MAC (parte dell'OUI), il bit meno significativo (il primo bit trasmesso sul filo in ordine canonico Ethernet) è il bit I/G (Individual/Group): se vale 0 l'indirizzo è unicast, se vale 1 è multicast/gruppo (incluso il broadcast FF:FF:FF:FF:FF:FF). Il secondo bit meno significativo (U/L) distingue invece indirizzi amministrati universalmente (0) da quelli localmente amministrati (1)."
      ],
      "wrongReasons": {
        "a": "Il bit I/G si trova nel primo ottetto (all'interno dell'OUI), non nell'ultimo.",
        "c": "Il prefisso binario 1110 identifica il multicast IPv4 (224.0.0.0/4), non il formato generico dei bit MAC.",
        "d": "Uno switch L2 puro non ispeziona l'header IP; la distinzione unicast/multicast è codificata direttamente nel bit I/G dell'indirizzo MAC."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 399,
      "title": "Confronto tra Hub (Livello 1) e Switch (Livello 2) in Ethernet",
      "topic": "collegamento",
      "question": "Quale delle seguenti affermazioni confronta correttamente un Hub Ethernet (ripetitore multiporta) e uno Switch Ethernet in termini di domini di collisione, domini di broadcast e capacità aggregata?",
      "options": [
        {
          "origKey": "a",
          "text": "Sia l'Hub sia lo Switch separano i domini di collisione, ma solo lo Switch separa i domini di broadcast."
        },
        {
          "origKey": "b",
          "text": "L'Hub opera a livello Fisico creando un unico dominio di collisione condiviso (banda condivisa tra tutte le porte); lo Switch opera a livello Data Link isolando ogni porta in un dominio di collisione separato (consentendo trasmissioni simultanee full-duplex senza collisioni), pur mantenendo un unico dominio di broadcast (senza VLAN)."
        },
        {
          "origKey": "c",
          "text": "Lo Switch isola sia i domini di collisione sia i domini di broadcast su ogni singola porta per impostazione predefinita, esattamente come un router."
        },
        {
          "origKey": "d",
          "text": "L'Hub utilizza una tabella di forwarding MAC per inoltrare le trame solo verso la porta corretta, mentre lo Switch ripete il segnale elettrico su tutte le porte."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.3 (ARP-Ethernet-WiFi) / Kurose-Ross Cap. 6.4",
      "explanation": [
        "Un Hub è un dispositivo di livello 1 che ripete elettricamente ogni bit in ingresso su tutte le altre porte, formando un unico dominio di collisione half-duplex. Uno Switch di livello 2 esamina gli indirizzi MAC e isola ciascuna porta in un dominio di collisione dedicato (eliminando le collisioni in full-duplex e moltiplicando il throughput aggregato), ma inoltra comunque le trame broadcast su tutte le porte della stessa VLAN."
      ],
      "wrongReasons": {
        "a": "L'Hub non separa i domini di collisione, e uno Switch senza VLAN non separa i domini di broadcast.",
        "c": "La separazione dei domini di broadcast è svolta dai router (livello 3) o dalla configurazione di VLAN logiche, non automaticamente da ogni porta di uno switch.",
        "d": "Inverte completamente il funzionamento di Hub e Switch."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 400,
      "title": "Algoritmo di Self-Learning e Forwarding di uno Switch Ethernet",
      "topic": "collegamento",
      "question": "Uno switch Ethernet con tabella di inoltro inizialmente vuota riceve sulla porta 1 una trama con MAC sorgente A e MAC destinazione B. Quale sequenza di azioni esegue lo switch?",
      "options": [
        {
          "origKey": "a",
          "text": "Registra nella tabella l'associazione (B -> porta 1) e scarta la trama perché non conosce A."
        },
        {
          "origKey": "b",
          "text": "Invia una richiesta ARP su tutte le porte per scoprire dove si trova B prima di inoltrare la trama."
        },
        {
          "origKey": "c",
          "text": "Registra nella tabella l'associazione (A -> porta 1) con un timer di invecchiamento (aging time) e, non trovando B in tabella, inoltra la trama in flooding su tutte le porte eccetto la porta 1."
        },
        {
          "origKey": "d",
          "text": "Registra (A -> porta 1) e inoltra la trama in flooding su tutte le porte, inclusa la porta 1 di provenienza."
        }
      ],
      "correctKey": "c",
      "refs": "IEEE 802.1D / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "L'auto-apprendimento (self-learning) dello switch ispeziona sempre il campo MAC sorgente della trama in arrivo associandolo alla porta d'ingresso (A -> porta 1) con un TTL (aging time). Poi cerca il MAC destinazione B in tabella: essendo sconosciuto (unknown unicast), esegue il flooding copiando la trama su tutte le altre porte tranne quella da cui è arrivata."
      ],
      "wrongReasons": {
        "a": "Lo switch apprende sempre dall'indirizzo MAC sorgente, mai dal MAC destinazione.",
        "b": "Uno switch Ethernet è trasparente e non genera richieste ARP per costruire la propria tabella di inoltro L2.",
        "d": "Lo switch non ritrasmette mai una trama sulla stessa porta da cui l'ha ricevuta."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 401,
      "title": "Switch Store-and-Forward vs Switch Cut-Through",
      "topic": "collegamento",
      "question": "Nel confronto tra uno switch Ethernet di tipo Store-and-Forward e uno switch di tipo Cut-Through, quale affermazione evidenzia correttamente il compromesso tecnico tra le due architetture?",
      "options": [
        {
          "origKey": "a",
          "text": "Lo switch Cut-Through attende l'intera trama e verifica il CRC-32 prima di inoltrarla, garantendo latenza maggiore ma zero errori propagati."
        },
        {
          "origKey": "b",
          "text": "Lo switch Store-and-Forward memorizza l'intera trama e verifica l'FCS (CRC-32) scartando le trame corrotte, a costo di una latenza maggiore; lo switch Cut-Through inizia l'inoltro appena letto il MAC destinazione, riducendo la latenza ma potendo propagare trame con errori di CRC."
        },
        {
          "origKey": "c",
          "text": "Lo switch Cut-Through funziona solo su collegamenti a velocità diverse (es. da 100 Mbps a 1 Gbps), mentre lo Store-and-Forward richiede velocità identiche su tutte le porte."
        },
        {
          "origKey": "d",
          "text": "Lo switch Store-and-Forward non utilizza una tabella MAC ma instrada i pacchetti in base all'indirizzo IP."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 3.3 (ARP-Ethernet-WiFi) / Kurose-Ross Cap. 6.4",
      "explanation": [
        "Lo switch Store-and-Forward riceve completamente la trama in buffer e controlla il campo FCS alla fine della trama prima di trasmetterla, evitando di propagare errori e gestendo facilmente porte a velocità diverse. Lo switch Cut-Through avvia l'inoltro dopo i primi 6 byte dell'header (MAC Dest), minimizzando la latenza di attraversamento ma senza poter verificare l'FCS prima della trasmissione."
      ],
      "wrongReasons": {
        "a": "Inverte le due modalità: è lo Store-and-Forward a verificare il CRC-32 sull'intera trama.",
        "c": "È vero l'opposto: il Cut-Through diretto richiede porte alla stessa velocità (o bufferizzazione), mentre lo Store-and-Forward gestisce naturalmente velocità eterogenee.",
        "d": "Entrambi sono switch di livello 2 basati su indirizzi MAC."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 402,
      "title": "VLAN (IEEE 802.1Q): tag da 4 byte e collegamenti Trunk",
      "topic": "collegamento",
      "question": "Nello standard IEEE 802.1Q per le Virtual LAN (VLAN), come viene modificata la trama Ethernet quando attraversa un collegamento trunk tra due switch e qual è l'effetto principale delle VLAN sui domini di broadcast?",
      "options": [
        {
          "origKey": "a",
          "text": "Viene inserito un tag 802.1Q di 4 byte (contenente TPID 0x8100 e un VLAN ID a 12 bit) tra MAC sorgente ed EtherType, con ricalcolo dell'FCS; ogni VLAN definisce un dominio di broadcast logico isolato."
        },
        {
          "origKey": "b",
          "text": "Il VLAN ID viene scritto dentro il campo TTL dell'header IPv4 e non altera in alcun modo la trama Ethernet."
        },
        {
          "origKey": "c",
          "text": "Le VLAN unificano più sottoreti IP in un unico dominio di broadcast globale senza bisogno di routing."
        },
        {
          "origKey": "d",
          "text": "Il tag 802.1Q sostituisce i 6 byte del MAC sorgente, riducendo la dimensione della trama Ethernet."
        }
      ],
      "correctKey": "a",
      "refs": "IEEE 802.1Q / Kurose-Ross Cap. 6.4 / Slide 3.3",
      "explanation": [
        "Lo standard 802.1Q inserisce 4 byte aggiuntivi nell'header Ethernet (2 byte TPID = 0x8100 e 2 byte TCI contenenti priorità PCP, DEI e il VLAN ID a 12 bit, fino a 4094 VLAN utilizzabili), richiedendo il ricalcolo del CRC-32 (FCS). Le VLAN partizionano logicamente uno o più switch fisici in domini di broadcast distinti e isolati a livello 2."
      ],
      "wrongReasons": {
        "b": "Le VLAN operano a livello Data Link (L2) e modificano esplicitamente l'header Ethernet sui trunk.",
        "c": "Al contrario, le VLAN segmentano una rete locale in più domini di broadcast separati, richiedendo un router (o switch L3) per comunicare tra VLAN diverse.",
        "d": "Il tag 802.1Q si aggiunge all'header (portando la trama massima da 1518 a 1522 byte) e non sostituisce il MAC sorgente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 403,
      "title": "Elezione del Root Bridge e stati delle porte nello Spanning Tree Protocol",
      "topic": "collegamento",
      "question": "In una LAN Ethernet ridondata con cicli fisici tra switch, lo Spanning Tree Protocol (STP, IEEE 802.1D) costruisce un albero logico privo di loop. Come viene eletto il Root Bridge e quale ruolo svolgono le porte poste in stato di Blocking?",
      "options": [
        {
          "origKey": "a",
          "text": "Viene eletto Root Bridge lo switch con il Bridge ID numericamente più alto; le porte in Blocking scartano sia le trame dati sia i messaggi BPDU."
        },
        {
          "origKey": "b",
          "text": "Viene eletto Root Bridge lo switch con il Bridge ID numericamente più basso (priorità + indirizzo MAC); le porte in Blocking non inoltrano trame dati utente ma continuano ad ascoltare i BPDU per reagire a eventuali guasti dei link attivi."
        },
        {
          "origKey": "c",
          "text": "Il Root Bridge è scelto casualmente ogni 30 secondi per bilanciare il traffico su tutti i percorsi ridondanti contemporaneamente."
        },
        {
          "origKey": "d",
          "text": "STP assegna un TTL a livello Ethernet per eliminare le trame che girano in loop senza disabilitare alcuna porta."
        }
      ],
      "correctKey": "b",
      "refs": "IEEE 802.1D / Slide 3.3 (ARP-Ethernet-WiFi)",
      "explanation": [
        "Nello STP tutti gli switch scambiano messaggi BPDU (Bridge Protocol Data Unit) ed eleggono come Root Bridge lo switch con il Bridge ID più basso (composto da priorità configurabile + indirizzo MAC). Per interrompere i cicli, le porte ridondanti non scelte come Root Port o Designated Port vengono messe in stato Blocking: bloccano il traffico dati per evitare broadcast storm, ma continuano a ricevere BPDU per riattivarsi automaticamente in caso di guasto."
      ],
      "wrongReasons": {
        "a": "Vince il Bridge ID più basso (non più alto) e le porte in Blocking continuano sempre a ricevere BPDU per monitorare la topologia.",
        "c": "Il Root Bridge è deterministico e stabile finché non cambia la topologia o la priorità; STP non fa bilanciamento di carico sui cicli.",
        "d": "Le trame Ethernet non possiedono alcun campo TTL: proprio per questo i cicli L2 vanno prevenuti strutturalmente con STP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 404,
      "title": "Funzione della porta (16 bit) e associazione ai processi",
      "topic": "trasporto",
      "question": "Qual è la funzione della porta (campo 'port'), rappresentata da un numero di 16 bit?",
      "options": [
        {
          "origKey": "a",
          "text": "Identifica il processo di livello applicativo che ha invocato l'entità di trasporto. L'identificazione tra processo e porta deve essere uno-a-uno."
        },
        {
          "origKey": "b",
          "text": "Identifica il protocollo di livello applicativo utilizzato da un processo. Ogni porta è associata ad un particolare protocollo."
        },
        {
          "origKey": "c",
          "text": "Identifica il processo di livello applicativo che ha invocato l'entità di trasporto. Un processo può essere associato a più porte."
        },
        {
          "origKey": "d",
          "text": "Identifica l'entità di trasporto invocata da un processo di livello applicativo. Ogni porta è sempre associata ad un particolare protocollo di livello applicativo."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.1 — Trasporto introduzione e UDP; IETF RFC 768 / RFC 9293",
      "explanation": [
        "Il numero di porta a 16 bit consente al livello trasporto di effettuare multiplexing e demultiplexing consegnando i segmenti al processo applicativo corretto sull'host. Un singolo processo può aprire contemporaneamente più socket e risultare quindi associato a più porte diverse (ad esempio un browser con più schede o un server multi-servizio)."
      ],
      "wrongReasons": {
        "a": "Il vincolo uno-a-uno è falso: un singolo processo applicativo può aprire e gestire simultaneamente più socket associati a porte differenti.",
        "b": "Le porte well-known sono convenzioni IANA per facilitare il contatto iniziale dei server, ma il campo porta identifica il socket/processo locale, non il protocollo applicativo in senso stretto.",
        "d": "L'entità di trasporto (TCP o UDP) è identificata dal campo Protocol dell'header IP (6 per TCP, 17 per UDP), non dal numero di porta."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 405,
      "title": "Differenza strutturale tra livello Trasporto e livello Rete",
      "topic": "trasporto",
      "question": "Quale affermazione descrive correttamente la relazione architetturale tra il livello Trasporto e il livello Rete nella pila protocollare di Internet?",
      "options": [
        {
          "origKey": "a",
          "text": "Il livello Rete fornisce comunicazione logica tra host, mentre il livello Trasporto fornisce comunicazione logica end-to-end tra processi applicativi ed è implementato esclusivamente nei sistemi terminali (end-system)."
        },
        {
          "origKey": "b",
          "text": "Il livello Trasporto opera hop-by-hop in ogni router intermedio per garantire l'integrità dei segmenti, mentre il livello Rete opera solo nei sistemi terminali."
        },
        {
          "origKey": "c",
          "text": "Entrambi i livelli operano esclusivamente tra processi applicativi, ma il livello Rete gestisce il traffico locale nella LAN e il livello Trasporto l'instradamento inter-dominio."
        },
        {
          "origKey": "d",
          "text": "Il livello Trasporto sostituisce l'indirizzamento IP quando la connessione è orientata alla connessione (TCP), rendendo opzionale l'header di rete nei router."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.1 — Trasporto introduzione e UDP; Kurose-Ross Cap. 3.1",
      "explanation": [
        "Il livello Rete (IP) si occupa della consegna logica dei datagrammi tra host attraversando i router della rete, mentre il livello Trasporto estende tale servizio alla comunicazione logica tra processi in esecuzione su host diversi. I protocolli di trasporto (TCP, UDP) girano soltanto sugli end-system e sono trasparenti ai router intermedi."
      ],
      "wrongReasons": {
        "b": "I ruoli sono invertiti: i router operano fino al livello Rete (IP) e non implementano la macchina a stati dei protocolli di trasporto.",
        "c": "Il livello Rete non conosce i processi applicativi e gestisce proprio l'instradamento globale fra sottoreti, non il solo traffico locale LAN.",
        "d": "Ogni segmento TCP viene sempre incapsulato in un datagramma IP: i router utilizzano l'header IP per l'inoltro e non possono farne a meno."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 406,
      "title": "Servizi che il livello Trasporto non può garantire su IP",
      "topic": "trasporto",
      "question": "Considerando che il livello Rete sottostante (IP) offre un servizio best-effort senza garanzie, quale delle seguenti prestazioni NON può essere garantita da un protocollo di livello Trasporto come TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "La consegna affidabile e ordinata dei byte trasmessi in presenza di perdite e riordini nella rete."
        },
        {
          "origKey": "b",
          "text": "La protezione del buffer del processo ricevente da eventuali saturazioni dovute a un mittente troppo veloce."
        },
        {
          "origKey": "c",
          "text": "Il multiplexing e demultiplexing dei flussi verso più processi applicativi sullo stesso host."
        },
        {
          "origKey": "d",
          "text": "Un limite massimo garantito al ritardo di consegna end-to-end e una banda minima garantita."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.1 — Trasporto introduzione e UDP; Kurose-Ross Cap. 3.1",
      "explanation": [
        "Un protocollo di trasporto può aggiungere affidabilità, consegna ordinata, controllo di flusso e di congestione sopra IP best-effort tramite ritrasmissioni e finestre. Tuttavia, operando solo agli estremi senza prenotazione di risorse nei router, non può mai garantire una banda minima né un ritardo massimo deterministico."
      ],
      "wrongReasons": {
        "a": "L'affidabilità e la consegna ordinata sono esattamente i servizi aggiunti da TCP mediante numeri di sequenza, ACK e ritrasmissioni.",
        "b": "Il controllo di flusso end-to-end tramite Receive Window (rwnd) è una funzione pienamente garantita da TCP.",
        "c": "Il multiplexing/demultiplexing mediante numeri di porta è la funzione di base offerta da tutti i protocolli di trasporto (sia TCP sia UDP)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 407,
      "title": "Demultiplexing UDP (2-tupla) vs Demultiplexing TCP (4-tupla)",
      "topic": "trasporto",
      "question": "Qual è la differenza fondamentale nel criterio di demultiplexing utilizzato da un host destinatario per indirizzare un segmento in ingresso al socket corretto in UDP rispetto a TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "UDP identifica il socket tramite la 4-tupla completa (IP sorgente, porta sorgente, IP destinazione, porta destinazione), mentre TCP utilizza solo la porta di destinazione."
        },
        {
          "origKey": "b",
          "text": "UDP identifica il socket tramite la 2-tupla (IP destinazione, porta destinazione), mentre TCP utilizza la 4-tupla (IP sorgente, porta sorgente, IP destinazione, porta destinazione)."
        },
        {
          "origKey": "c",
          "text": "Sia UDP sia TCP utilizzano esclusivamente il numero di porta di destinazione a 16 bit, ignorando gli indirizzi IP."
        },
        {
          "origKey": "d",
          "text": "UDP utilizza l'indirizzo MAC sorgente e la porta destinazione, mentre TCP utilizza l'indirizzo IP sorgente e il Sequence Number iniziale."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.1 — Multiplexing e Demultiplexing; RFC 768 / RFC 9293",
      "explanation": [
        "Un socket UDP è connectionless ed è identificato dalla sola coppia (IP destinazione, porta destinazione): segmenti provenienti da mittenti diversi diretti alla stessa porta finiscono nello stesso socket. Un socket TCP connesso è invece identificato univocamente dalla 4-tupla completa, permettendo al server di mantenere canali separati per ogni client sulla stessa porta di servizio."
      ],
      "wrongReasons": {
        "a": "I ruoli sono esattamente invertiti: è TCP a richiedere la 4-tupla per distinguere le singole connessioni, non UDP.",
        "c": "In TCP l'uso della sola porta di destinazione impedirebbe di separare i flussi di client diversi connessi alla stessa porta (es. porta 80).",
        "d": "Il livello trasporto non usa indirizzi MAC (livello 2) né l'ISN come chiave primaria di demultiplexing del socket."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 408,
      "title": "Gestione di client concorrenti su un Web Server TCP",
      "topic": "trasporto",
      "question": "Un Web Server con indirizzo IP 198.51.100.10 ascolta sulla porta TCP 80 e serve simultaneamente due client distinti: Client A (203.0.113.5, porta effimera 51200) e Client B (203.0.113.9, porta effimera 51200). Come gestisce lo stack TCP del server i segmenti provenienti dai due client?",
      "options": [
        {
          "origKey": "a",
          "text": "Si verifica un conflitto di porte perché entrambi i client usano la porta sorgente 51200 e la porta destinazione 80, costringendo il server a rifiutare Client B con RST."
        },
        {
          "origKey": "b",
          "text": "Il server convoglia entrambi i flussi nello stesso socket TCP di ascolto sulla porta 80, lasciando ad HTTP il compito di separare i byte dei due client."
        },
        {
          "origKey": "c",
          "text": "Il server assegna automaticamente a Client B una porta server libera diversa dalla 80 (es. 8080) durante il 3-way handshake."
        },
        {
          "origKey": "d",
          "text": "Il server crea due socket TCP di connessione distinti, entrambi con porta locale 80, che il livello trasporto distingue grazie al diverso IP sorgente nella 4-tupla."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.1 — Demultiplexing orientato alla connessione; RFC 9293",
      "explanation": [
        "In TCP ogni connessione accettata dal socket di ascolto genera un nuovo socket dedicato identificato dalla 4-tupla completa. Anche se la porta sorgente (51200) e la porta destinazione (80) coincidono, le due 4-tuple differiscono nell'indirizzo IP sorgente (203.0.113.5 vs 203.0.113.9), evitando qualunque conflitto."
      ],
      "wrongReasons": {
        "a": "Non esiste alcun conflitto: la 4-tupla comprende l'IP sorgente, quindi due host diversi possono usare tranquillamente la stessa porta effimera verso la stessa porta 80.",
        "b": "TCP non mescola mai i byte-stream di connessioni diverse nello stesso socket: il socket di ascolto accetta i SYN e crea socket dedicati per ogni connessione.",
        "c": "La porta lato server resta 80 per tutte le connessioni HTTP accettate; il server non rinegozia una nuova porta locale."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 409,
      "title": "Ricezione multi-client su un singolo socket UDP",
      "topic": "trasporto",
      "question": "Due client distinti, Host A (IP_A, porta 41000) e Host B (IP_B, porta 42000), inviano ciascuno un datagramma UDP allo stesso server DNS (IP_S, porta 53). Come vengono recapitati i due datagrammi al processo server e come fa quest'ultimo a rispondere al mittente corretto?",
      "options": [
        {
          "origKey": "a",
          "text": "Entrambi i datagrammi vengono consegnati allo stesso socket UDP legato a (IP_S, 53); il server legge indirizzo IP sorgente e porta sorgente allegati a ciascun datagramma ricevuto per indirizzare la rispettiva risposta."
        },
        {
          "origKey": "b",
          "text": "Lo stack UDP del server crea automaticamente due socket separati, uno per la 4-tupla di Host A e uno per la 4-tupla di Host B."
        },
        {
          "origKey": "c",
          "text": "Il server invia sempre la risposta in broadcast sulla sottorete, poiché i datagrammi UDP non includono la porta sorgente nell'header."
        },
        {
          "origKey": "d",
          "text": "Il secondo datagramma viene scartato finché il server non chiude formalmente la sessione UDP con il primo client."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.1 — Demultiplexing connectionless (UDP); RFC 768",
      "explanation": [
        "Poiché il demultiplexing UDP si basa sulla sola 2-tupla di destinazione (IP_S, 53), entrambi i datagrammi convergono sul medesimo socket. Il livello trasporto consegna però all'applicazione (tramite chiamate come recvfrom) anche IP sorgente e porta sorgente estratti dagli header IP/UDP, consentendo al server di indirizzare correttamente ogni risposta."
      ],
      "wrongReasons": {
        "b": "La creazione di socket dedicati per ogni 4-tupla è propria di TCP, non di UDP che è privo di connessione.",
        "c": "L'header UDP contiene esplicitamente il campo Source Port a 16 bit proprio per consentire l'invio delle risposte unicast al mittente.",
        "d": "UDP è stateless e non prevede alcuna apertura o chiusura di sessione; i datagrammi vengono accodati e serviti indipendentemente."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 410,
      "title": "Struttura dell'header UDP e valore minimo di Length",
      "topic": "trasporto",
      "question": "Qual è la composizione esatta dell'intestazione (header) di un segmento UDP secondo la RFC 768 e qual è il valore minimo valido del campo Length?",
      "options": [
        {
          "origKey": "a",
          "text": "20 byte composti da porte, numeri di sequenza, finestra e checksum; valore minimo di Length pari a 20 byte."
        },
        {
          "origKey": "b",
          "text": "8 byte composti da Source Port (16 bit), Destination Port (16 bit), Length (16 bit) e Checksum (16 bit); valore minimo di Length pari a 8 byte."
        },
        {
          "origKey": "c",
          "text": "8 byte composti dagli stessi quattro campi da 16 bit, ma il campo Length misura esclusivamente il payload applicativo, quindi ha valore minimo 0 byte."
        },
        {
          "origKey": "d",
          "text": "12 byte fissi comprendenti porte, lunghezza, checksum e TTL di trasporto; valore minimo di Length pari a 12 byte."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 768; Slide 4.1 — Struttura del segmento UDP",
      "explanation": [
        "L'header UDP ha dimensione fissa di 8 byte suddivisi in quattro campi da 16 bit: Source Port, Destination Port, Length e Checksum. Il campo Length esprime la lunghezza totale in byte dell'intero segmento UDP (header + payload), per cui anche con payload vuoto vale almeno 8 byte."
      ],
      "wrongReasons": {
        "a": "20 byte è la dimensione base dell'header TCP (e IPv4), non dell'header UDP che non ha numeri di sequenza né finestra.",
        "c": "Il campo Length di UDP include sempre gli 8 byte dell'header UDP oltre ai dati applicativi, quindi non può mai valere 0.",
        "d": "Non esiste alcun campo TTL nell'header UDP (il TTL appartiene all'header IP) e la dimensione dell'header UDP è 8 byte, non 12."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 411,
      "title": "Calcolo numerico della lunghezza UDP e IPv4",
      "topic": "trasporto",
      "question": "Un'applicazione invia un messaggio di 1200 byte tramite un socket UDP su rete IPv4 (header IPv4 standard senza opzioni). Quali saranno rispettivamente i valori del campo Length nell'header UDP e del campo Total Length nell'header IPv4?",
      "options": [
        {
          "origKey": "a",
          "text": "UDP Length = 1200 byte; IPv4 Total Length = 1220 byte."
        },
        {
          "origKey": "b",
          "text": "UDP Length = 1208 byte; IPv4 Total Length = 1228 byte."
        },
        {
          "origKey": "c",
          "text": "UDP Length = 1220 byte; IPv4 Total Length = 1240 byte."
        },
        {
          "origKey": "d",
          "text": "UDP Length = 1208 byte; IPv4 Total Length = 1242 byte."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 768; IETF RFC 791; Slide 4.1",
      "explanation": [
        "Il segmento UDP somma gli 8 byte del proprio header ai 1200 byte di payload applicativo, ottenendo UDP Length = 1208 byte. L'incapsulamento in IPv4 aggiunge i 20 byte dell'header IPv4 standard, portando il campo IPv4 Total Length a 1208 + 20 = 1228 byte."
      ],
      "wrongReasons": {
        "a": "Dimentica di includere gli 8 byte dell'header UDP sia nel campo UDP Length sia nel calcolo del datagramma IPv4.",
        "c": "Somma erroneamente 20 byte di header (tipici di TCP) al livello trasporto invece degli 8 byte di UDP.",
        "d": "Include erroneamente i 14 byte dell'header Ethernet all'interno del campo IPv4 Total Length, che invece non conteggia gli header di livello 2."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 412,
      "title": "Calcolo del Checksum UDP in complemento a uno",
      "topic": "trasporto",
      "question": "Si debba calcolare il checksum Internet a 16 bit (usato in UDP e TCP) sulle seguenti tre parole esadecimali da 16 bit: 0x6660, 0x5555 e 0x8F0C. Applicando la somma in complemento a uno (con riporto ciclico end-around carry) e l'inversione finale bit a bit, qual è il valore esadecimale del checksum?",
      "options": [
        {
          "origKey": "a",
          "text": "0x4AC2"
        },
        {
          "origKey": "b",
          "text": "0xB53E"
        },
        {
          "origKey": "c",
          "text": "0xB53D"
        },
        {
          "origKey": "d",
          "text": "0x4AC1"
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 1071; Slide 4.1 — Calcolo del Checksum UDP",
      "explanation": [
        "Sommando le prime due parole si ottiene 0x6660 + 0x5555 = 0xBBB5. Aggiungendo la terza parola si ha 0xBBB5 + 0x8F0C = 0x14AC1: il bit di riporto (carry = 1) va sommato al bit meno significativo (end-around carry), ottenendo 0x4AC1 + 1 = 0x4AC2. Eseguendo infine il complemento a uno bit a bit (0xFFFF - 0x4AC2), il checksum risultante è 0xB53D."
      ],
      "wrongReasons": {
        "a": "0x4AC2 è la somma finale prima dell'inversione bit a bit (complemento a uno): manca il passaggio finale di negazione.",
        "b": "0xB53E è il complemento a uno di 0x4AC1, ossia il risultato errato che si ottiene dimenticando di sommare il riporto ciclico (end-around carry).",
        "d": "0x4AC1 è la somma troncata a 16 bit senza riporto ciclico e senza inversione finale."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 413,
      "title": "Valore 0x0000 del Checksum UDP in IPv4 vs IPv6",
      "topic": "trasporto",
      "question": "Nel protocollo UDP su IPv4 il campo Checksum è opzionale e il valore 0x0000 indica che il mittente non lo ha calcolato. Cosa accade se il calcolo effettivo del checksum produce tutti zeri (0x0000), e come cambia questa regola su IPv6?",
      "options": [
        {
          "origKey": "a",
          "text": "Il risultato 0x0000 viene trasmesso come 0xFFFF (rappresentazione equivalente dello zero in complemento a uno); su IPv6 il checksum UDP è invece obbligatorio perché l'header IPv6 non possiede un proprio checksum."
        },
        {
          "origKey": "b",
          "text": "Il risultato 0x0000 viene trasmesso tale e quale e il ricevitore deduce dal bit DF dell'header IP se verificarlo o meno; su IPv6 resta ugualmente opzionale."
        },
        {
          "origKey": "c",
          "text": "Il mittente aggiunge un byte di padding al payload per cambiare il checksum; su IPv6 il checksum UDP è disabilitato perché sostituito dal CRC del livello rete."
        },
        {
          "origKey": "d",
          "text": "Il segmento viene scartato prima della trasmissione perché 0x0000 è riservato ai pacchetti di errore ICMP; su IPv6 vale la stessa regola."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 768; IETF RFC 8200 (IPv6); Slide 4.1",
      "explanation": [
        "In aritmetica in complemento a uno esistono due rappresentazioni dello zero (0x0000 e 0xFFFF): per evitare che un checksum calcolato pari a zero venga scambiato per 'checksum assente', la RFC 768 impone di trasmettere 0xFFFF. In IPv6 l'header di rete è stato snellito rimuovendo il checksum IP, quindi la RFC 8200 rende il checksum UDP obbligatorio (salvo eccezioni di tunneling esplicitamente autorizzate)."
      ],
      "wrongReasons": {
        "b": "Il bit DF (Don't Fragment) di IPv4 riguarda la frammentazione IP e non ha alcun legame con il checksum UDP; inoltre su IPv6 il checksum UDP non è opzionale.",
        "c": "Non si altera mai il payload applicativo con padding arbitrario, e IPv6 non possiede alcun CRC a livello rete.",
        "d": "Il valore 0x0000 non ha alcuna relazione con ICMP e nessun segmento valido viene scartato per via del valore del suo checksum."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 414,
      "title": "Motivazioni della scelta di UDP per applicazioni real-time",
      "topic": "trasporto",
      "question": "Perché molte applicazioni interattive in tempo reale (come telefonia VoIP, videoconferenza o query DNS) preferiscono utilizzare UDP rispetto a TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché UDP garantisce per specifica una priorità più alta nei router di Internet rispetto ai pacchetti TCP."
        },
        {
          "origKey": "b",
          "text": "Perché UDP elimina il ritardo del 3-way handshake, non mantiene stato di connessione, ha header ridotto (8 byte) e non subisce i rallentamenti o le ritrasmissioni tardive imposti dal controllo di congestione TCP."
        },
        {
          "origKey": "c",
          "text": "Perché UDP implementa una correzione automatica degli errori (FEC) che evita completamente la perdita di pacchetti."
        },
        {
          "origKey": "d",
          "text": "Perché UDP consente di trasmettere pacchetti di dimensione illimitata senza mai incorrere nella frammentazione IP."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.1 — Vantaggi di UDP; Kurose-Ross Cap. 3.3",
      "explanation": [
        "UDP offre un controllo fine a livello applicativo su quali dati inviare e quando inviarli: evita la latenza iniziale dell'handshake, riduce l'overhead per segmento a soli 8 byte, scala facilmente su server con moltissimi client (es. DNS) non allocando stato di connessione e impedisce al congestion control TCP di strozzare flussi real-time sensibili al ritardo."
      ],
      "wrongReasons": {
        "a": "I router IP standard trattano i datagrammi IP contenenti UDP e TCP con la stessa politica best-effort, senza priorità intrinseche per UDP.",
        "c": "UDP offre solo un checksum di rilevamento errori (opzionale in IPv4) e nessuna correzione automatica FEC né recupero di perdite.",
        "d": "Il campo Length di UDP è di 16 bit (max 65535 byte) e segmenti più grandi dell'MTU subiscono normalmente frammentazione IP (o vengono scartati se DF=1)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 415,
      "title": "Trasferimento affidabile costruito sopra UDP",
      "topic": "trasporto",
      "question": "Un'applicazione necessita di trasferimento dati affidabile e controllo di congestione, ma sceglie comunque di poggiarsi su UDP anziché su TCP (come nel caso di HTTP/3 con QUIC). Questa scelta è architetturalmente possibile?",
      "options": [
        {
          "origKey": "a",
          "text": "No, perché il livello applicativo non può in alcun modo numerare i messaggi o gestire timer di ritrasmissione."
        },
        {
          "origKey": "b",
          "text": "Sì, ma solo all'interno di reti locali LAN prive di router intermedi."
        },
        {
          "origKey": "c",
          "text": "Sì, implementando numeri di sequenza, riscontri, ritrasmissioni e controllo di congestione direttamente a livello applicativo (spazio utente) sopra il servizio base di UDP."
        },
        {
          "origKey": "d",
          "text": "No, perché UDP scarta automaticamente qualsiasi pacchetto che contenga header aggiuntivi definiti dall'applicazione."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.1 — UDP e affidabilità applicativa; IETF RFC 9000 (QUIC)",
      "explanation": [
        "UDP trasporta in modo trasparente il payload applicativo: nulla vieta a un protocollo superiore (come QUIC per HTTP/3) di implementare nello spazio utente affidabilità, stream multipli indipendenti, crittografia e controllo di congestione personalizzato, beneficiando della flessibilità e dell'evolvibilità svincolata dal kernel del sistema operativo."
      ],
      "wrongReasons": {
        "a": "L'applicazione ha pieno controllo sul proprio payload e può introdurre liberamente numeri di sequenza, ACK e timer.",
        "b": "I protocolli affidabili sopra UDP (come QUIC) operano normalmente sull'intera Internet globale attraverso router e NAT.",
        "d": "UDP non ispeziona il contenuto del proprio payload e non può distinguere né scartare header di protocolli superiori."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 416,
      "title": "Assegnazione delle porte effimere lato client",
      "topic": "trasporto",
      "question": "Quando un utente apre sullo stesso PC due schede del browser che si collegano contemporaneamente allo stesso server Web HTTPS (porta 443), in che modo il sistema operativo del client garantisce che le risposte del server vengano consegnate alla scheda corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Assegnando a ciascun socket client una diversa porta sorgente effimera (tipicamente nell'intervallo 49152–65535), così da creare due 4-tuple distinte."
        },
        {
          "origKey": "b",
          "text": "Richiedendo al server Web di rispondere su due indirizzi IP diversi dello stesso PC."
        },
        {
          "origKey": "c",
          "text": "Usando la stessa porta sorgente 443 per entrambe le schede e distinguendole tramite il campo TTL dell'header IP."
        },
        {
          "origKey": "d",
          "text": "Alternando le connessioni in mutua esclusione: la seconda scheda può inviare richieste solo dopo la chiusura della prima connessione."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.1 — Multiplexing e porte; IANA Port Registry (RFC 6335)",
      "explanation": [
        "Per ogni nuova connessione in uscita il sistema operativo assegna automaticamente una porta sorgente effimera libera (intervallo IANA Dynamic/Private 49152–65535). In questo modo i due socket locali hanno porte diverse e, quando tornano i segmenti dal server (porta sorgente 443), il campo porta destinazione identifica univocamente il socket della rispettiva scheda."
      ],
      "wrongReasons": {
        "b": "Un client ha normalmente un solo indirizzo IP per interfaccia; non occorrono più indirizzi IP per gestire connessioni parallele.",
        "c": "I client non usano la porta well-known 443 come porta sorgente e il TTL è un contatore di hop IP, non un identificatore di flusso.",
        "d": "I browser aprono abitualmente molte connessioni TCP concorrenti verso lo stesso server senza mutua esclusione."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 417,
      "title": "Pseudo-header IP, stratificazione e impatto dei NAT",
      "topic": "trasporto",
      "question": "Il calcolo del checksum UDP e TCP include uno pseudo-header contenente gli indirizzi IP sorgente e destinazione. Quale conseguenza operativa diretta ha questa scelta architetturale quando un segmento attraversa un dispositivo NAT?",
      "options": [
        {
          "origKey": "a",
          "text": "Nessuna conseguenza, poiché lo pseudo-header viene trasmesso separatamente in un pacchetto di controllo."
        },
        {
          "origKey": "b",
          "text": "Poiché il NAT riscrive l'indirizzo IP (e spesso il numero di porta), esso è costretto a ricalcolare e aggiornare anche il checksum TCP/UDP nell'header di trasporto, altrimenti il destinatario scarterebbe il segmento."
        },
        {
          "origKey": "c",
          "text": "Il NAT deve disabilitare permanentemente il checksum TCP azzerandolo a 0x0000 per tutti i pacchetti tradotti."
        },
        {
          "origKey": "d",
          "text": "Lo pseudo-header impedisce tecnicamente il funzionamento del NAT con qualsiasi protocollo basato su TCP."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 768 / RFC 9293 / RFC 3022 (NAT); Slide 4.1",
      "explanation": [
        "Sebbene lo pseudo-header non venga trasmesso in rete, i suoi campi (IP sorgente, IP destinazione, protocollo e lunghezza) entrano nel calcolo del checksum di trasporto. Di conseguenza, quando un router NAT modifica l'IP o la porta sorgente/destinazione, deve aggiornare anche il checksum IP e il checksum TCP/UDP (eventualmente in modo incrementale), altrimenti la verifica al destinatario fallirebbe."
      ],
      "wrongReasons": {
        "a": "Lo pseudo-header non è un pacchetto separato, ma una struttura virtuale usata localmente al mittente e al ricevitore durante il calcolo del checksum.",
        "c": "In TCP il checksum è obbligatorio e non può essere disabilitato azzerandolo; un checksum errato provoca lo scarto silenzioso del segmento.",
        "d": "Il NAT funziona normalmente con TCP proprio perché i dispositivi NAT sono progettati per aggiornare porte e checksum di livello 4."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 418,
      "title": "Meccanismi ARQ introdotti nel passaggio da rdt1.0 a rdt2.0",
      "topic": "trasporto",
      "question": "Nel modello incrementale dei protocolli di trasferimento dati affidabile (RDT), quale insieme minimo di meccanismi viene introdotto nel passaggio da rdt1.0 (canale perfettamente affidabile) a rdt2.0 (canale con possibili errori sui bit, ma senza perdite)?",
      "options": [
        {
          "origKey": "a",
          "text": "Timer di ritrasmissione, finestre scorrevoli e controllo di congestione."
        },
        {
          "origKey": "b",
          "text": "Rilevamento degli errori (checksum), feedback esplicito dal ricevitore (ACK/NAK) e ritrasmissione da parte del mittente."
        },
        {
          "origKey": "c",
          "text": "Numeri di sequenza a 32 bit, bufferizzazione fuori ordine e ACK selettivi."
        },
        {
          "origKey": "d",
          "text": "Esclusivamente il rilevamento degli errori tramite CRC senza necessità di canali di ritorno."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — Principi di trasporto affidabile (rdt1.0 -> rdt2.0); Kurose-Ross Cap. 3.4",
      "explanation": [
        "Quando il canale sottostante può corrompere i bit ma non perde pacchetti, rdt2.0 introduce i tre pilastri dei protocolli ARQ (Automatic Repeat reQuest): codici di rilevamento errori (checksum), messaggi di riscontro positivo/negativo (ACK/NAK) dal ricevitore al mittente e ritrasmissione del pacchetto corrotto."
      ],
      "wrongReasons": {
        "a": "I timer servono per gestire le perdite (introdotti in rdt3.0), mentre finestre e congestion control riguardano pipelining e rete condivisa.",
        "c": "I numeri di sequenza vengono introdotti solo in rdt2.1 per gestire la corruzione degli ACK/NAK; la bufferizzazione fuori ordine non serve in Stop-and-Wait.",
        "d": "Senza un canale di feedback (ACK/NAK), il mittente non saprebbe mai se un pacchetto è arrivato corrotto e non potrebbe ritrasmetterlo."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 419,
      "title": "Il difetto fatale di rdt2.0 su ACK/NAK corrotti",
      "topic": "trasporto",
      "question": "Qual è il limite strutturale che rende il protocollo rdt2.0 non corretto in un canale reale soggetto a errori sui bit, e come viene risolto in rdt2.1?",
      "options": [
        {
          "origKey": "a",
          "text": "In rdt2.0 non esiste gestione della corruzione dei pacchetti ACK/NAK: se il mittente ritrasmette nel dubbio, il ricevitore non può distinguere se il pacchetto arrivato sia un duplicato o un nuovo pacchetto; rdt2.1 risolve il problema aggiungendo numeri di sequenza."
        },
        {
          "origKey": "b",
          "text": "In rdt2.0 il checksum rileva solo errori singoli; rdt2.1 risolve il problema sostituendo il checksum con il CRC-32."
        },
        {
          "origKey": "c",
          "text": "In rdt2.0 il mittente invia più pacchetti in parallelo saturando il ricevitore; rdt2.1 introduce la finestra di ricezione rwnd."
        },
        {
          "origKey": "d",
          "text": "In rdt2.0 i pacchetti possono arrivare fuori ordine; rdt2.1 introduce un buffer di riordinamento al ricevitore."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.2 — Da rdt2.0 a rdt2.1; Kurose-Ross Cap. 3.4.1",
      "explanation": [
        "Se anche gli ACK/NAK possono corrompersi, il mittente di rdt2.0 non sa se il ricevitore ha ricevuto correttamente il pacchetto precedente. Ritrasmettendo il pacchetto corrente senza un numero di sequenza, il ricevitore non ha modo di capire se si tratti di una ritrasmissione (da scartare) o di dati nuovi (da consegnare); rdt2.1 elimina questa ambiguità numerando i pacchetti."
      ],
      "wrongReasons": {
        "b": "Il difetto di rdt2.0 è logico (ambiguità dei duplicati su ACK/NAK corrotti), non legato alla forza del codice di rilevamento errori.",
        "c": "rdt2.0 e rdt2.1 sono entrambi protocolli Stop-and-Wait: inviano un solo pacchetto alla volta.",
        "d": "Il modello di canale di rdt2.0/2.1 è FIFO e con un solo pacchetto in volo non può verificarsi alcun riordino."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 420,
      "title": "Sufficienza di 1 bit di sequenza in rdt2.1",
      "topic": "trasporto",
      "question": "Nel protocollo Stop-and-Wait affidabile rdt2.1, perché è sufficiente un solo bit per il campo del numero di sequenza (valori alternati 0 e 1)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il canale può corrompere al massimo un bit per ogni pacchetto trasmesso."
        },
        {
          "origKey": "b",
          "text": "Perché essendoci al massimo un pacchetto non riscontrato alla volta, il ricevitore deve soltanto distinguere se il pacchetto ricevuto è una ritrasmissione del precedente oppure il nuovo pacchetto successivo."
        },
        {
          "origKey": "c",
          "text": "Perché i numeri di sequenza servono solo per i pacchetti NAK e non vengono mai inseriti nei pacchetti dati."
        },
        {
          "origKey": "d",
          "text": "Perché un bit permette di numerare fino a 4 pacchetti contemporaneamente in pipelining."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — rdt2.1 (Alternating-Bit); Kurose-Ross Cap. 3.4.1",
      "explanation": [
        "In uno schema Stop-and-Wait il mittente non trasmette il pacchetto k+1 finché non ha ricevuto conferma del pacchetto k. Di conseguenza, al ricevitore può giungere soltanto una copia del pacchetto appena consegnato oppure il pacchetto immediatamente successivo: due soli valori (0 e 1) bastano a distinguerli senza ambiguità."
      ],
      "wrongReasons": {
        "a": "Il numero di bit del numero di sequenza dipende dalla dimensione della finestra di trasmissione, non dal numero di errori sul canale.",
        "c": "I numeri di sequenza 0 e 1 sono inseriti proprio nei pacchetti dati in rdt2.1 (e anche negli ACK a partire da rdt2.2).",
        "d": "Con 1 bit si rappresentano solo 2^1 = 2 valori distinti, sufficienti per W = 1 (Stop-and-Wait), mai per 4 pacchetti in pipelining."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 421,
      "title": "Eliminazione dei NAK in rdt2.2 tramite ACK duplicati",
      "topic": "trasporto",
      "question": "In che modo il protocollo rdt2.2 riesce a garantire la stessa affidabilità di rdt2.1 eliminando completamente i messaggi di riscontro negativo (NAK)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il ricevitore inserisce in ogni ACK il numero di sequenza dell'ultimo pacchetto ricevuto correttamente: la ricezione da parte del mittente di un ACK duplicato per il pacchetto precedente ha lo stesso significato operativo di un NAK."
        },
        {
          "origKey": "b",
          "text": "Il ricevitore non invia alcun riscontro per i pacchetti corrotti, affidandosi esclusivamente a un timer di ritrasmissione lato mittente."
        },
        {
          "origKey": "c",
          "text": "Il mittente invia sempre due copie identiche di ogni pacchetto così da eliminare la necessità di segnalare errori."
        },
        {
          "origKey": "d",
          "text": "Il ricevitore corregge autonomamente i bit errati usando il checksum, rendendo superfluo qualsiasi messaggio di errore."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.2 — rdt2.2 (protocollo NAK-free); Kurose-Ross Cap. 3.4.1",
      "explanation": [
        "In rdt2.2 il ricevitore risponde sempre con un ACK recante il numero di sequenza dell'ultimo pacchetto ricevuto integro. Se il mittente sta attendendo ACK(1) ma riceve nuovamente ACK(0) (ACK duplicato), deduce che il pacchetto 1 è arrivato corrotto (o fuori sequenza) e lo ritrasmette, esattamente come farebbe ricevendo un NAK."
      ],
      "wrongReasons": {
        "b": "L'uso del countdown timer per gestire l'assenza di riscontro viene introdotto nel passo successivo (rdt3.0) per gestire le perdite di pacchetti.",
        "c": "La trasmissione cieca di copie duplicate raddoppierebbe l'overhead senza comunque garantire l'assenza di errori su entrambe le copie.",
        "d": "Il checksum permette di rilevare gli errori, non di correggerli."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 422,
      "title": "Gestione delle perdite in rdt3.0 e taratura del timer",
      "topic": "trasporto",
      "question": "Nel protocollo rdt3.0 (canale soggetto sia a errori sui bit sia a perdite di pacchetti), viene introdotto un countdown timer al mittente. Qual è la conseguenza di scegliere un valore di timeout eccessivamente breve rispetto al vero RTT?",
      "options": [
        {
          "origKey": "a",
          "text": "Il protocollo perde la correttezza funzionale e consegna inevitabilmente dati duplicati all'applicazione ricevente."
        },
        {
          "origKey": "b",
          "text": "Il mittente effettua ritrasmissioni premature di pacchetti non persi generando duplicati in rete e sprecando banda, ma i numeri di sequenza 0/1 consentono al ricevitore di scartare i duplicati preservando la correttezza."
        },
        {
          "origKey": "c",
          "text": "La connessione va immediatamente in deadlock perché il ricevitore rifiuta di inviare ACK per i pacchetti ritrasmessi."
        },
        {
          "origKey": "d",
          "text": "L'efficienza del canale aumenta perché vengono inviati più pacchetti nell'unità di tempo."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — rdt3.0 (Alternating-Bit Protocol); Kurose-Ross Cap. 3.4.1",
      "explanation": [
        "Se il timeout è troppo breve rispetto all'RTT effettivo, scade prima che l'ACK ritorni al mittente, innescando ritrasmissioni non necessarie che sprecano capacità di rete. Tuttavia, su un canale che non riordina arbitrariamente i pacchetti, i numeri di sequenza alternati (0 e 1) permettono al ricevitore di riconoscere e filtrare i duplicati, mantenendo intatta la correttezza."
      ],
      "wrongReasons": {
        "a": "I duplicati non vengono consegnati all'applicazione: il ricevitore controlla il numero di sequenza atteso, scarta il payload duplicato e reinvia l'ACK.",
        "c": "Il ricevitore rdt3.0 riscontra sempre anche i pacchetti duplicati proprio per evitare deadlock nel caso in cui l'ACK originale sia andato perso.",
        "d": "Inviare copie duplicate dello stesso pacchetto consuma banda utile senza aumentare il goodput, riducendo l'efficienza effettiva."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 423,
      "title": "Tracciamento di rdt3.0 con ACK ritardato (timeout prematuro)",
      "topic": "trasporto",
      "question": "In rdt3.0 il mittente invia pkt0; pkt0 arriva correttamente al ricevitore che consegna i dati e invia ACK0. A causa di congestione, ACK0 subisce un forte ritardo e il timer del mittente scade prima del suo arrivo, provocando la ritrasmissione di pkt0. Cosa accade quando arrivano in sequenza al mittente prima il vecchio ACK0 e poi il secondo ACK0 (generato dal duplicato)?",
      "options": [
        {
          "origKey": "a",
          "text": "Al ricevimento del primo ACK0 il mittente invia pkt1; al ricevimento del secondo ACK0 (mentre attende ACK1) il mittente interpreta l'ACK0 duplicato come un segnale di errore e ritrasmette subito pkt1, oppure (nella FSM standard di rdt3.0) lo ignora attendendo ACK1 o timeout."
        },
        {
          "origKey": "b",
          "text": "Al ricevimento del secondo ACK0 il mittente scambia ACK0 per ACK1 e passa erroneamente a inviare pkt2 senza che pkt1 sia stato riscontrato."
        },
        {
          "origKey": "c",
          "text": "Il ricevitore consegna due volte il contenuto di pkt0 all'applicazione perché il timer del mittente è scaduto."
        },
        {
          "origKey": "d",
          "text": "Il protocollo entra in uno stato di errore irreversibile e richiede il riavvio della connessione."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.2 — Comportamento di rdt3.0 con timeout prematuro; Kurose-Ross Fig. 3.16(d)",
      "explanation": [
        "Nella macchina a stati di rdt3.0, quando il mittente riceve il primo ACK0 avanza allo stato 'Attesa ACK1' e trasmette pkt1. Quando giunge il secondo ACK0 (prodotto dal ricevitore in risposta al duplicato di pkt0), il mittente si trova in attesa di ACK1: nella FSM standard di rdt3.0 gli ACK con numero di sequenza errato (o corrotti) vengono semplicemente ignorati (do nothing), lasciando che sia ACK1 o il timer a completare lo stato, evitando comunque qualsiasi errore di consegna."
      ],
      "wrongReasons": {
        "b": "Ogni ACK porta esplicitamente il numero di sequenza (0 o 1), quindi ACK0 non può mai essere confuso con ACK1.",
        "c": "Quando il duplicato di pkt0 arriva al ricevitore, quest'ultimo attende pkt1: riconosce pkt0 come duplicato, non lo consegna all'applicazione e si limita a reinviare ACK0.",
        "d": "rdt3.0 gestisce fisiologicamente i timeout prematuri senza mai bloccarsi né richiedere riavvii."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 424,
      "title": "Formula dell'efficienza di Stop-and-Wait",
      "topic": "trasporto",
      "question": "In un protocollo Stop-and-Wait che trasmette pacchetti di lunghezza L bit su un collegamento di capacità R bit/s con Round-Trip Time pari a RTT (trascurando il tempo di trasmissione degli ACK e di elaborazione), qual è l'espressione dell'utilizzazione del mittente U_sender?",
      "options": [
        {
          "origKey": "a",
          "text": "U_sender = RTT / (RTT + L/R)"
        },
        {
          "origKey": "b",
          "text": "U_sender = (L/R) / (RTT + L/R)"
        },
        {
          "origKey": "c",
          "text": "U_sender = (L * R) / RTT"
        },
        {
          "origKey": "d",
          "text": "U_sender = (L/R) / (2 * RTT)"
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — Prestazioni di rdt3.0 (Stop-and-Wait); Kurose-Ross Cap. 3.4.2",
      "explanation": [
        "L'utilizzazione del mittente è la frazione di tempo in cui esso è effettivamente impegnato a immettere bit sul canale. Per ogni pacchetto il mittente trasmette per un tempo d_trans = L/R e poi resta inattivo per un intero RTT in attesa dell'ACK: il ciclo totale dura RTT + L/R, da cui U_sender = (L/R) / (RTT + L/R)."
      ],
      "wrongReasons": {
        "a": "Questa espressione rappresenta la frazione di tempo in cui il mittente rimane inattivo (in attesa), cioè 1 - U_sender.",
        "c": "Dimensionamento errato: il prodotto L*R non è un tempo e non fornisce una grandezza adimensionale compresa tra 0 e 1.",
        "d": "L'attesa per l'ACK è pari a un singolo RTT (andata + ritorno), non a 2*RTT, e manca il termine L/R al denominatore."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 425,
      "title": "Calcolo efficienza Stop-and-Wait su link a 1 Gbps",
      "topic": "trasporto",
      "question": "Un protocollo Stop-and-Wait opera su un collegamento ad alta velocità con capacità R = 1 Gbit/s e RTT = 30 ms, inviando pacchetti di dimensione L = 1000 byte (8000 bit). Quanto valgono approssimativamente l'utilizzazione del mittente U_sender e il throughput effettivo ottenuto?",
      "options": [
        {
          "origKey": "a",
          "text": "U_sender ≈ 2,7% e throughput ≈ 26,7 Mbit/s."
        },
        {
          "origKey": "b",
          "text": "U_sender ≈ 26,7% e throughput ≈ 267 Mbit/s."
        },
        {
          "origKey": "c",
          "text": "U_sender ≈ 0,027% e throughput ≈ 267 kbit/s."
        },
        {
          "origKey": "d",
          "text": "U_sender ≈ 0,27% e throughput ≈ 2,67 Mbit/s."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.2 — Esempio numerico Stop-and-Wait; Kurose-Ross Cap. 3.4.2",
      "explanation": [
        "Il tempo di trasmissione di un pacchetto è d_trans = L/R = 8000 bit / 10^9 bit/s = 8 µs = 0,008 ms. L'utilizzazione vale U_sender = 0,008 / (30 + 0,008) ≈ 0,000267, ovvero circa lo 0,027%. Moltiplicando per R = 1 Gbit/s (o dividendo 8000 bit per 30,008 ms), il throughput effettivo è appena ~267 kbit/s, dimostrando il crollo di Stop-and-Wait su link ad alto BDP."
      ],
      "wrongReasons": {
        "a": "Sovrastima il risultato di due ordini di grandezza (errore di conversione tra ms e µs o tra byte e bit).",
        "b": "Sovrastima il risultato di tre ordini di grandezza, come se d_trans fosse 10 ms anziché 8 µs.",
        "d": "Sovrastima il risultato di un fattore 10 (come se RTT fosse 3 ms invece di 30 ms)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 426,
      "title": "Dimensionamento della finestra minima di pipelining",
      "topic": "trasporto",
      "question": "Un collegamento punto-punto ha capacità R = 100 Mbit/s e Round-Trip Time RTT = 40 ms. Si trasmettono pacchetti di lunghezza fissa L = 1250 byte (10.000 bit) tramite un protocollo a finestra (pipelining) senza errori né perdite. Qual è il numero minimo W di pacchetti nella finestra di trasmissione necessario per raggiungere il 100% di utilizzazione del canale?",
      "options": [
        {
          "origKey": "a",
          "text": "W = 41 pacchetti"
        },
        {
          "origKey": "b",
          "text": "W = 201 pacchetti"
        },
        {
          "origKey": "c",
          "text": "W = 4000 pacchetti"
        },
        {
          "origKey": "d",
          "text": "W = 401 pacchetti"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.2 — Pipelining e Prodotto Banda-Ritardo (BDP)",
      "explanation": [
        "Il tempo di trasmissione di ciascun pacchetto è L/R = 10.000 bit / 10^8 bit/s = 0,1 ms. L'utilizzazione con finestra W è U = min(1, W·(L/R) / (RTT + L/R)): per ottenere U = 1 occorre W >= (RTT + L/R) / (L/R) = (40 + 0,1) / 0,1 = 401 pacchetti (400 pacchetti pari al BDP più 1 pacchetto per coprire il tempo di trasmissione del primo pacchetto)."
      ],
      "wrongReasons": {
        "a": "Corrisponde a un errore di un fattore 10 nel calcolo di L/R (1 ms invece di 0,1 ms).",
        "b": "Usa il tempo di propagazione one-way (20 ms) anziché l'intero RTT (40 ms) in cui il mittente attende il rientro dell'ACK.",
        "c": "Corrisponde a un errore di conversione da byte a bit (dividendo il BDP in bit per 1250 byte invece di 10.000 bit, oppure sbagliando un fattore 10)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 427,
      "title": "Impatto del raddoppio della banda su Stop-and-Wait vs Pipelining",
      "topic": "trasporto",
      "question": "Si consideri un collegamento a lunga distanza dove RTT >> L/R. Cosa accade al throughput effettivo se si raddoppia la capacità fisica R del collegamento (mantenendo invariati L e RTT) usando Stop-and-Wait rispetto a un protocollo con pipelining dimensionato al BDP?",
      "options": [
        {
          "origKey": "a",
          "text": "In entrambi i casi il throughput raddoppia esattamente perché la velocità di trasmissione L/R si dimezza."
        },
        {
          "origKey": "b",
          "text": "In Stop-and-Wait il throughput resta pressoché invariato (≈ L/RTT) mentre l'utilizzazione U si dimezza; con pipelining dimensionato al nuovo BDP il throughput raddoppia."
        },
        {
          "origKey": "c",
          "text": "In Stop-and-Wait il throughput raddoppia, mentre con pipelining resta bloccato dal tempo di propagazione."
        },
        {
          "origKey": "d",
          "text": "In entrambi i casi il throughput resta invariato perché l'RTT non cambia."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — Motivazione del Pipelining; Kurose-Ross Cap. 3.4.2",
      "explanation": [
        "Quando RTT >> L/R, il throughput di Stop-and-Wait è L / (RTT + L/R) ≈ L / RTT, praticamente indipendente dalla capacità R: raddoppiare R dimezza quasi l'efficienza U senza migliorare sensibilmente la velocità reale. Con il pipelining, raddoppiando la finestra W in proporzione al nuovo BDP, il mittente mantiene il canale pieno e il throughput raddoppia."
      ],
      "wrongReasons": {
        "a": "In Stop-and-Wait il tempo di ciclo è dominato da RTT, non da L/R, quindi dimezzare L/R produce un beneficio trascurabile sul throughput.",
        "c": "È esattamente il contrario: Stop-and-Wait è intrappolato dal limite L/RTT, mentre il pipelining sfrutta l'aumento di R.",
        "d": "Il pipelining consente proprio di superare il vincolo dell'RTT mantenendo più pacchetti in volo contemporaneamente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 428,
      "title": "Requisiti architetturali introdotti dal Pipelining",
      "topic": "trasporto",
      "question": "Passando da un protocollo affidabile Stop-and-Wait (rdt3.0) a un protocollo con Pipelining (Go-Back-N o Selective Repeat), quali due modifiche strutturali diventano strettamente necessarie?",
      "options": [
        {
          "origKey": "a",
          "text": "L'eliminazione del checksum di trasporto e l'adozione di pacchetti di dimensione fissa pari a 64 byte."
        },
        {
          "origKey": "b",
          "text": "L'ampliamento dello spazio dei numeri di sequenza oltre il singolo bit e l'introduzione di buffer di memorizzazione al mittente (e al ricevitore nel caso di Selective Repeat)."
        },
        {
          "origKey": "c",
          "text": "La sostituzione degli ACK con soli NAK e la rimozione di tutti i timer di ritrasmissione."
        },
        {
          "origKey": "d",
          "text": "L'introduzione di router stateful che memorizzano i pacchetti in volo lungo il percorso di rete."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — Protocolli con Pipelining; Kurose-Ross Cap. 3.4.2",
      "explanation": [
        "Consentendo più pacchetti in volo contemporaneamente senza attendere l'ACK di ciascuno, 1 solo bit di sequenza non basta più a distinguerli: serve un intervallo di numeri di sequenza più ampio. Inoltre il mittente deve bufferizzare tutti i pacchetti trasmessi ma non ancora riscontrati per poterli ritrasmettere in caso di perdita (e in Selective Repeat anche il ricevitore deve bufferizzare quelli ricevuti fuori ordine)."
      ],
      "wrongReasons": {
        "a": "Il checksum resta indispensabile per rilevare errori sui bit e non esiste alcun vincolo di pacchetti da 64 byte.",
        "c": "Sia GBN sia SR utilizzano ACK e timer di ritrasmissione per recuperare le perdite di pacchetti.",
        "d": "La bufferizzazione per l'affidabilità end-to-end avviene negli end-system, mai nei router intermedi."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 429,
      "title": "Tempo totale di trasferimento Stop-and-Wait con perdita",
      "topic": "trasporto",
      "question": "Un mittente trasmette 3 pacchetti consecutivi tramite un protocollo Stop-and-Wait (rdt3.0) su un canale con tempo di trasmissione L/R = 1 ms, RTT = 20 ms (tempo di trasmissione degli ACK trascurabile) e timeout fisso pari a 30 ms avviato al termine della trasmissione di ciascun pacchetto. Supponendo che il 1° e il 3° pacchetto vadano a buon fine al primo tentativo, mentre il 2° pacchetto vada perso al primo invio e giunga integro alla prima ritrasmissione, a quale istante il mittente riceve l'ACK del 3° pacchetto (con inizio trasmissione a t = 0 ms)?",
      "options": [
        {
          "origKey": "a",
          "text": "t = 63 ms"
        },
        {
          "origKey": "b",
          "text": "t = 84 ms"
        },
        {
          "origKey": "c",
          "text": "t = 94 ms"
        },
        {
          "origKey": "d",
          "text": "t = 104 ms"
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.2 — Esercizi numerici su rdt3.0 / Stop-and-Wait",
      "explanation": [
        "Il 1° pacchetto viene trasmesso in [0, 1] ms e il suo ACK arriva a t = 1 + 20 = 21 ms. Il 2° pacchetto viene trasmesso in [21, 22] ms ma va perso: il timer di 30 ms scade a t = 22 + 30 = 52 ms. La ritrasmissione del 2° pacchetto avviene in [52, 53] ms con ACK a t = 53 + 20 = 73 ms. Infine il 3° pacchetto viene trasmesso in [73, 74] ms e il suo ACK giunge al mittente a t = 74 + 20 = 94 ms."
      ],
      "wrongReasons": {
        "a": "63 ms è il tempo totale in assenza di perdite (3 × 21 ms), ignorando lo smarrimento del 2° pacchetto.",
        "b": "84 ms corrisponde all'istante di arrivo del 3° pacchetto al ricevitore (74 + 10 ms), non all'arrivo del suo ACK al mittente.",
        "d": "104 ms aggiunge erroneamente un extra ritardo di mezzo RTT (10 ms) al conteggio corretto."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 430,
      "title": "Correttezza vs efficienza del timer in rdt3.0",
      "topic": "trasporto",
      "question": "Quale affermazione sintetizza correttamente l'influenza della scelta del valore di timeout nel protocollo rdt3.0 su un canale soggetto a perdite e ritardi variabili (ma senza riordino arbitrario)?",
      "options": [
        {
          "origKey": "a",
          "text": "Un timeout troppo lungo compromette la correttezza perché i pacchetti scaduti vengono scartati dal ricevitore."
        },
        {
          "origKey": "b",
          "text": "Esiste un unico valore esatto di timeout pari a RTT/2 sotto il quale il protocollo funziona senza duplicati."
        },
        {
          "origKey": "c",
          "text": "La scelta del timeout determina la correttezza del protocollo ma non ha alcun impatto sul throughput."
        },
        {
          "origKey": "d",
          "text": "La scelta del timeout influisce sulle prestazioni (troppo breve causa duplicati e spreco di banda, troppo lungo rallenta il recupero delle perdite), ma non compromette la correttezza logica garantita dai numeri di sequenza."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.2 — rdt3.0; Kurose-Ross Cap. 3.4.1",
      "explanation": [
        "In rdt3.0 il timer è un meccanismo di liveness e prestazioni: un timeout troppo piccolo genera traffico superfluo di ritrasmissioni premature, mentre uno troppo grande introduce lunghe pause inattive dopo ogni perdita. In entrambi i casi i numeri di sequenza alternati preservano la correttezza della consegna (assenza di duplicati e integrità dei dati)."
      ],
      "wrongReasons": {
        "a": "Un timeout lungo rallenta semplicemente la reazione alle perdite, ma non provoca scarti di pacchetti validi né viola la correttezza.",
        "b": "Un timeout pari a RTT/2 scadrebbe sistematicamente prima del rientro di ogni ACK, provocando duplicati su ogni singolo pacchetto.",
        "c": "È vero l'opposto: il timeout incide pesantemente sul throughput e sulla latenza di recupero, non sulla correttezza logica."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 431,
      "title": "Gestione dei pacchetti fuori ordine nel ricevitore Go-Back-N",
      "topic": "trasporto",
      "question": "Nel protocollo a finestra scorrevole Go-Back-N (GBN), il ricevitore attende il pacchetto con numero di sequenza n = 5, ma riceve integro il pacchetto n = 6 (poiché il 5 è andato perso). Quale azione compie il ricevitore GBN?",
      "options": [
        {
          "origKey": "a",
          "text": "Bufferizza il pacchetto 6, invia un ACK selettivo per 6 e attende il pacchetto 5."
        },
        {
          "origKey": "b",
          "text": "Consegna immediatamente il pacchetto 6 all'applicazione e richiede il 5 tramite un messaggio NAK."
        },
        {
          "origKey": "c",
          "text": "Scarta il pacchetto 6 senza bufferizzarlo e reinvia un ACK cumulativo per il pacchetto 4 (l'ultimo ricevuto correttamente in sequenza)."
        },
        {
          "origKey": "d",
          "text": "Azzera la propria finestra di ricezione e chiude il canale fino alla scadenza del timer del mittente."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.2 — Go-Back-N (GBN); Kurose-Ross Cap. 3.4.3",
      "explanation": [
        "Il ricevitore Go-Back-N è progettato per essere estremamente semplice (finestra di ricezione W_R = 1): accetta soltanto il pacchetto atteso `expectedseqnum`. Ogni pacchetto ricevuto fuori ordine (come il 6 quando si attende il 5) viene scartato e il ricevitore invia nuovamente l'ACK cumulativo dell'ultimo pacchetto ricevuto in sequenza (ACK 4)."
      ],
      "wrongReasons": {
        "a": "La bufferizzazione dei pacchetti fuori ordine e l'invio di ACK selettivi caratterizzano Selective Repeat, non Go-Back-N.",
        "b": "Consegnare il pacchetto 6 prima del 5 violerebbe la consegna ordinata richiesta dal servizio di trasporto affidabile.",
        "d": "GBN non chiude mai il canale su una perdita: continua a rispondere con ACK(4) fino a quando il mittente non ritrasmette da 5 in poi."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 432,
      "title": "Gestione del singolo timer nel mittente Go-Back-N",
      "topic": "trasporto",
      "question": "Come viene gestito il timer di ritrasmissione dal mittente nel protocollo Go-Back-N (GBN) e cosa succede al suo scadere?",
      "options": [
        {
          "origKey": "a",
          "text": "Il mittente mantiene un unico timer associato al pacchetto più vecchio trasmesso e non ancora riscontrato (base); allo scadere ritrasmette tutti i pacchetti attualmente nella finestra da base fino a nextseqnum - 1."
        },
        {
          "origKey": "b",
          "text": "Il mittente avvia un timer separato per ogni pacchetto trasmesso e allo scadere di uno di essi ritrasmette esclusivamente quel singolo pacchetto."
        },
        {
          "origKey": "c",
          "text": "Il mittente mantiene un unico timer associato all'ultimo pacchetto inviato (nextseqnum - 1) e allo scadere ritrasmette solo il pacchetto più vecchio."
        },
        {
          "origKey": "d",
          "text": "Il mittente non utilizza alcun timer ma si affida esclusivamente alla ricezione di NAK da parte del ricevitore."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.2 — Go-Back-N (mittente); Kurose-Ross Cap. 3.4.3",
      "explanation": [
        "In GBN esiste un solo timer logico riferito al pacchetto più vecchio non riscontrato (`base`): quando arriva un ACK cumulativo che fa avanzare `base`, il timer viene fermato se non restano pacchetti in volo oppure riavviato per il nuovo `base`. Se il timer scade, il mittente torna indietro a `base` e ritrasmette l'intera coda di pacchetti non riscontrati (`base` .. `nextseqnum - 1`)."
      ],
      "wrongReasons": {
        "b": "Mantenere un timer individuale per ogni pacchetto e ritrasmettere solo quello scaduto è il meccanismo di Selective Repeat, non di GBN.",
        "c": "Il timer di GBN traccia sempre il pacchetto più vecchio (`base`), non l'ultimo inviato, e allo scadere ritrasmette tutti i pacchetti non riscontrati.",
        "d": "GBN standard non usa NAK e richiede obbligatoriamente un timer per rilevare la perdita di pacchetti o di ACK."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 433,
      "title": "Bufferizzazione e consegna in blocco nel ricevitore Selective Repeat",
      "topic": "trasporto",
      "question": "In Selective Repeat (SR) con finestra di ricezione W = 4 e rcv_base = 10, il ricevitore riceve correttamente i pacchetti 11, 12 e 13 mentre il pacchetto 10 è andato perso. Cosa accade nel momento in cui finalmente arriva integro il pacchetto 10 ritrasmesso?",
      "options": [
        {
          "origKey": "a",
          "text": "Il ricevitore consegna solo il pacchetto 10 all'applicazione e scarta 11, 12 e 13 chiedendone la ritrasmissione."
        },
        {
          "origKey": "b",
          "text": "Il ricevitore invia un unico ACK cumulativo pari a 13 e lascia rcv_base fermo a 10."
        },
        {
          "origKey": "c",
          "text": "Il ricevitore consegna i pacchetti in ordine inverso (13, 12, 11, 10) per svuotare rapidamente il buffer."
        },
        {
          "origKey": "d",
          "text": "Il ricevitore invia ACK(10), consegna in blocco e in ordine i pacchetti 10, 11, 12 e 13 all'applicazione e fa avanzare rcv_base a 14."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.2 — Selective Repeat (SR); Kurose-Ross Cap. 3.4.4",
      "explanation": [
        "In Selective Repeat i pacchetti fuori ordine compresi nella finestra `[rcv_base, rcv_base + W - 1]` (cioè 11, 12 e 13) vengono singolarmente riscontrati e memorizzati nel buffer del ricevitore. Appena arriva il pacchetto mancante `rcv_base` (10), il ricevitore lo riscontra con ACK(10), consegna consecutivamente l'intera sequenza contigua (10, 11, 12, 13) al livello superiore e sposta `rcv_base` al primo pacchetto non ancora ricevuto (14)."
      ],
      "wrongReasons": {
        "a": "Scartare 11, 12 e 13 è il comportamento di Go-Back-N; SR li aveva già bufferizzati proprio per evitare ritrasmissioni.",
        "b": "SR puro usa ACK selettivi individuali e soprattutto fa avanzare immediatamente `rcv_base` a 14 dopo la consegna.",
        "c": "Un protocollo di trasporto affidabile deve sempre preservare l'ordine originale (10, 11, 12, 13), mai consegnare in ordine inverso."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 434,
      "title": "Riscontro di pacchetti già consegnati in Selective Repeat",
      "topic": "trasporto",
      "question": "Nel protocollo Selective Repeat con dimensione della finestra W, perché il ricevitore deve inviare comunque un ACK quando riceve un pacchetto con numero di sequenza compreso nella finestra precedente [rcv_base - W, rcv_base - 1] (cioè un pacchetto già ricevuto e consegnato)?",
      "options": [
        {
          "origKey": "a",
          "text": "Per segnalare al mittente che il pacchetto è stato consegnato una seconda volta all'applicazione."
        },
        {
          "origKey": "b",
          "text": "Per costringere il mittente a riavviare il numero di sequenza da zero."
        },
        {
          "origKey": "c",
          "text": "Perché l'ACK precedente potrebbe essere andato perso: senza questo nuovo ACK il mittente non potrebbe mai far avanzare send_base, provocando un blocco permanente (deadlock) della finestra."
        },
        {
          "origKey": "d",
          "text": "Non deve farlo: in Selective Repeat i pacchetti con numero di sequenza inferiore a rcv_base vengono sempre ignorati silenziosamente senza inviare ACK."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.2 — Selective Repeat (regole del ricevitore); Kurose-Ross Cap. 3.4.4",
      "explanation": [
        "Se il ricevitore ha già ricevuto il pacchetto `k` (facendo avanzare `rcv_base` oltre `k`), ma l'ACK(k) è andato perso in rete, il mittente mantiene ancora `k` nella propria finestra e continua a ritrasmetterlo allo scadere del timer. Se il ricevitore non rigenerasse ACK(k) per i pacchetti in `[rcv_base - W, rcv_base - 1]`, `send_base` non avanzerebbe mai bloccando il trasferimento."
      ],
      "wrongReasons": {
        "a": "Il pacchetto duplicato NON viene riconsegnato all'applicazione, ma deve comunque essere riscontrato per sbloccare il mittente.",
        "b": "L'invio di un ACK conferma semplicemente la ricezione di quel pacchetto, senza resettare lo spazio di numerazione.",
        "d": "Ignorare silenziosamente i pacchetti nella finestra precedente è un errore classico di implementazione che conduce al deadlock in caso di perdita di ACK."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 435,
      "title": "Scenario di ambiguità in Go-Back-N con W = 2^k",
      "topic": "trasporto",
      "question": "Si consideri Go-Back-N con numeri di sequenza su k = 2 bit (spazio di 4 numeri: 0, 1, 2, 3) e si violi il vincolo standard impostando la finestra W = 4 (= 2^k). Il mittente invia i pacchetti 0, 1, 2, 3 che arrivano tutti integri al ricevitore, ma tutti e quattro gli ACK vanno persi. Cosa accade quando scade il timer del mittente?",
      "options": [
        {
          "origKey": "a",
          "text": "Il ricevitore riconosce che il pacchetto 0 ritrasmesso è un duplicato, lo scarta e reinvia ACK(3)."
        },
        {
          "origKey": "b",
          "text": "Il mittente rileva automaticamente la violazione di W e riduce la finestra a W = 3 prima di ritrasmettere."
        },
        {
          "origKey": "c",
          "text": "Il protocollo entra in deadlock perché il ricevitore attende il pacchetto 4 che non esiste."
        },
        {
          "origKey": "d",
          "text": "Il ricevitore sta ora attendendo il nuovo pacchetto 0 (dopo aver consegnato 0, 1, 2, 3): scambia quindi il vecchio pacchetto 0 ritrasmesso dal mittente per un nuovo pacchetto, consegnando dati duplicati all'applicazione."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.2 — Limite sulla finestra GBN (W <= 2^k - 1); Kurose-Ross Cap. 3.4.3",
      "explanation": [
        "Dopo aver ricevuto 0, 1, 2 e 3, `expectedseqnum` al ricevitore passa a (3 + 1) mod 4 = 0. Se tutti gli ACK vengono persi, il mittente ritrasmette il vecchio pacchetto 0; poiché il ricevitore si aspetta proprio il numero di sequenza 0, lo accetta come nuovo pacchetto e consegna dati duplicati! Per questo in GBN occorre rigorosamente W <= 2^k - 1 (qui al massimo W = 3)."
      ],
      "wrongReasons": {
        "a": "Il ricevitore non ha alcun modo di distinguere il vecchio 0 dal nuovo 0 perché lo spazio modulo 4 ha completato un giro esatto.",
        "b": "GBN non dispone di alcun meccanismo per rilevare a runtime un errato dimensionamento della finestra rispetto a 2^k.",
        "c": "Lo spazio di numerazione è modulo 4, quindi dopo 3 il ricevitore attende 0, non 4: non c'è deadlock, ma corruzione silenziosa del flusso con duplicati."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 436,
      "title": "Scenario di ambiguità in Selective Repeat con W > 2^(k-1)",
      "topic": "trasporto",
      "question": "Si consideri Selective Repeat con numeri di sequenza su k = 2 bit (numeri 0, 1, 2, 3) e finestra W = 3 (violando il vincolo W <= 2^(k-1) = 2). Il mittente invia i pacchetti 0, 1 e 2 che giungono tutti integri al ricevitore, ma tutti gli ACK (0, 1, 2) vanno persi. Quale guasto critico si verifica allo scadere del timer di pkt0?",
      "options": [
        {
          "origKey": "a",
          "text": "Il ricevitore scarta pkt0 perché la sua finestra è ora [3, 0, 1] e 0 appartiene alla finestra precedente."
        },
        {
          "origKey": "b",
          "text": "Il mittente ritrasmette pkt0, pkt1 e pkt2 contemporaneamente violando la logica selettiva di SR."
        },
        {
          "origKey": "c",
          "text": "Avendo già consegnato 0, 1 e 2, la finestra del ricevitore è avanzata a [3, 0, 1]: quando arriva il vecchio pkt0 ritrasmesso, il ricevitore lo trova dentro la propria finestra attiva e lo bufferizza erroneamente come NUOVO pacchetto 0."
        },
        {
          "origKey": "d",
          "text": "Il protocollo funziona comunque correttamente finché almeno uno tra pkt1 e pkt2 non viene ritrasmesso."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.2 — Dilemma di Selective Repeat (W <= 2^(k-1)); Kurose-Ross Fig. 3.27",
      "explanation": [
        "Dopo aver ricevuto 0, 1 e 2, il ricevitore SR fa avanzare la propria finestra di ampiezza W = 3 a `[3, 0, 1]`. Poiché tutti gli ACK sono andati persi, il mittente è ancora fermo su `[0, 1, 2]` e ritrasmette il vecchio pacchetto 0. Il ricevitore, vedendo il numero di sequenza 0 all'interno della sua finestra attiva `[3, 0, 1]`, non può distinguerlo dal nuovo 0 e lo accetta come dati freschi, corrompendo il flusso."
      ],
      "wrongReasons": {
        "a": "Il problema è proprio che 0 appartiene SIA alla vecchia finestra del mittente `[0, 1, 2]` SIA alla nuova finestra del ricevitore `[3, 0, 1]` (sovrapposizione non nulla).",
        "b": "Allo scadere del timer di pkt0 il mittente SR ritrasmette solo pkt0, e questo singolo pacchetto è già sufficiente a provocare l'errore di ambiguità.",
        "d": "L'errore si verifica immediatamente già alla ritrasmissione del solo pkt0, indipendentemente da pkt1 e pkt2."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 437,
      "title": "Numero minimo di bit di sequenza in GBN vs SR per W = 10",
      "topic": "trasporto",
      "question": "Si vuole progettare un protocollo a finestra scorrevole con dimensione della finestra di trasmissione W = 10 pacchetti. Qual è il numero minimo di bit k necessari per il campo Sequence Number rispettivamente nel caso di Go-Back-N (GBN) e nel caso di Selective Repeat (SR)?",
      "options": [
        {
          "origKey": "a",
          "text": "k = 4 bit per Go-Back-N; k = 5 bit per Selective Repeat."
        },
        {
          "origKey": "b",
          "text": "k = 4 bit per Go-Back-N; k = 4 bit per Selective Repeat."
        },
        {
          "origKey": "c",
          "text": "k = 5 bit per Go-Back-N; k = 5 bit per Selective Repeat."
        },
        {
          "origKey": "d",
          "text": "k = 5 bit per Go-Back-N; k = 6 bit per Selective Repeat."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.2 — Dimensionamento spazio di numerazione GBN vs SR",
      "explanation": [
        "Per Go-Back-N il vincolo è W &lt;= 2^k - 1: con k = 4 si ottiene 2^4 - 1 = 15 &gt;= 10 (mentre k = 3 darebbe solo 7), quindi bastano k = 4 bit. Per Selective Repeat il vincolo è W &lt;= 2^(k-1) (cioè 2^k &gt;= 2W = 20): con k = 4 si avrebbe 2^3 = 8 &lt; 10 (insufficiente), mentre con k = 5 si ottiene 2^4 = 16 &gt;= 10, quindi servono k = 5 bit."
      ],
      "wrongReasons": {
        "b": "Con k = 4 bit Selective Repeat supporta al massimo una finestra W = 2^(4-1) = 8 pacchetti, insufficiente per W = 10.",
        "c": "Per GBN 4 bit bastano già fino a W = 15; usarne 5 non è il valore minimo richiesto.",
        "d": "Sovrastima entrambi i requisiti di 1 bit rispetto ai vincoli matematici esatti."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 438,
      "title": "Confronto pacchetti ritrasmessi tra GBN e SR su singola perdita",
      "topic": "trasporto",
      "question": "Un mittente trasmette in pipelining 8 pacchetti consecutivi (numerati da 0 a 7) con finestra W = 8. Il pacchetto 2 va perso in rete, mentre i pacchetti 0, 1, 3, 4, 5, 6 e 7 arrivano tutti integri al ricevitore e nessun ACK va perso. Quanti pacchetti verranno ritrasmessi allo scadere del timeout rispettivamente in Go-Back-N e in Selective Repeat?",
      "options": [
        {
          "origKey": "a",
          "text": "8 pacchetti in Go-Back-N; 1 pacchetto in Selective Repeat."
        },
        {
          "origKey": "b",
          "text": "6 pacchetti in Go-Back-N (dal 2 al 7); 1 pacchetto in Selective Repeat (solo il 2)."
        },
        {
          "origKey": "c",
          "text": "6 pacchetti in Go-Back-N; 6 pacchetti in Selective Repeat."
        },
        {
          "origKey": "d",
          "text": "5 pacchetti in Go-Back-N (dal 3 al 7); 2 pacchetti in Selective Repeat (il 2 e il 3)."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.2 — Confronto efficienza GBN vs SR; Kurose-Ross Cap. 3.4",
      "explanation": [
        "I pacchetti 0 e 1 sono già stati riscontrati regolarmente, quindi `base` avanza a 2. In Go-Back-N il ricevitore ha scartato 3, 4, 5, 6 e 7 perché fuori ordine, quindi allo scadere del timer di `base = 2` il mittente ritrasmette tutti e 6 i pacchetti da 2 a 7. In Selective Repeat il ricevitore ha già bufferizzato e riscontrato 3..7, quindi scade solo il timer del pacchetto 2 e viene ritrasmesso unicamente 1 pacchetto."
      ],
      "wrongReasons": {
        "a": "I pacchetti 0 e 1 hanno già ricevuto ACK e sono usciti dalla finestra del mittente, quindi non vengono ritrasmessi neppure in GBN.",
        "c": "Il vantaggio principale di Selective Repeat è proprio evitare la ritrasmissione dei pacchetti 3..7 già ricevuti correttamente.",
        "d": "In GBN occorre ritrasmettere anche il pacchetto 2 perduto (6 in totale), mentre in SR il pacchetto 3 è già stato ricevuto e riscontrato."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 439,
      "title": "Resilienza degli ACK cumulativi di GBN alla perdita di un ACK",
      "topic": "trasporto",
      "question": "In un trasferimento pipelining senza perdite sul canale dati (tutti i pacchetti 0, 1, 2, 3 arrivano correttamente al ricevitore), va perso unicamente il pacchetto di riscontro ACK(1), mentre ACK(0), ACK(2) e ACK(3) arrivano regolarmente prima di qualsiasi timeout. Cosa accade in Go-Back-N rispetto a Selective Repeat puro?",
      "options": [
        {
          "origKey": "a",
          "text": "In entrambi i protocolli il pacchetto 1 viene ritrasmesso allo scadere del proprio timer."
        },
        {
          "origKey": "b",
          "text": "In entrambi i protocolli non avviene alcuna ritrasmissione perché ACK(2) conferma automaticamente anche il pacchetto 1."
        },
        {
          "origKey": "c",
          "text": "In Go-Back-N vengono ritrasmessi i pacchetti 1, 2 e 3, mentre in Selective Repeat non avviene alcuna ritrasmissione."
        },
        {
          "origKey": "d",
          "text": "In Go-Back-N non avviene alcuna ritrasmissione perché ACK(2) è cumulativo e conferma implicitamente anche il pacchetto 1; in Selective Repeat puro, essendo gli ACK individuali, scade il timer del pacchetto 1 provocandone la ritrasmissione."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.2 — ACK cumulativi (GBN) vs ACK selettivi (SR)",
      "explanation": [
        "In Go-Back-N gli ACK sono cumulativi: ricevere ACK(2) garantisce che tutti i pacchetti fino a 2 incluso (quindi anche 1) sono stati ricevuti in sequenza, facendo avanzare `base` a 3 senza alcuna ritrasmissione. In Selective Repeat puro ogni ACK riscontra soltanto il singolo pacchetto nominato, per cui la perdita di ACK(1) lascia attivo il timer del pacchetto 1 fino alla sua ritrasmissione."
      ],
      "wrongReasons": {
        "a": "In GBN l'arrivo di ACK(2) fa avanzare `base` oltre 1 e riavvia/ferma il timer, evitando la ritrasmissione del pacchetto 1.",
        "b": "In Selective Repeat puro ACK(2) non è cumulativo e non fornisce alcuna informazione sullo stato del pacchetto 1.",
        "c": "Il comportamento dei due protocolli in caso di perdita di un singolo ACK è esattamente l'opposto di quanto affermato."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 440,
      "title": "Relazione tra send_base e rcv_base in Selective Repeat",
      "topic": "trasporto",
      "question": "Durante il funzionamento corretto di Selective Repeat con finestra di ampiezza W sia al mittente sia al ricevitore (senza considerare il wrap-around modulo 2^k), quale invariante lega sempre la base della finestra del mittente (send_base) e quella del ricevitore (rcv_base)?",
      "options": [
        {
          "origKey": "a",
          "text": "rcv_base == send_base in ogni istante di tempo."
        },
        {
          "origKey": "b",
          "text": "send_base - W <= rcv_base <= send_base."
        },
        {
          "origKey": "c",
          "text": "send_base <= rcv_base <= send_base + W."
        },
        {
          "origKey": "d",
          "text": "rcv_base può precedere o superare send_base di un numero arbitrario di pacchetti."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.2 — Mancata sincronizzazione delle finestre in SR; Kurose-Ross Cap. 3.4.4",
      "explanation": [
        "Il mittente non può avanzare `send_base` oltre un pacchetto finché il ricevitore non lo ha ricevuto e riscontrato (quindi `send_base <= rcv_base`). D'altro canto, il mittente può trasmettere al massimo W pacchetti a partire da `send_base` (da `send_base` a `send_base + W - 1`), quindi il ricevitore può ricevere e far avanzare `rcv_base` al massimo fino a `send_base + W` prima che gli ACK raggiungano il mittente."
      ],
      "wrongReasons": {
        "a": "A causa dei ritardi di propagazione e delle perdite di ACK, le due finestre non sono quasi mai sincronizzate istante per istante.",
        "b": "Implica che `send_base` possa superare `rcv_base`, cosa impossibile perché il mittente non riceve ACK per pacchetti non ancora arrivati al ricevitore.",
        "d": "Lo scostamento massimo è strettamente limitato superiormente da W (proprio da questa disuguaglianza nasce il requisito 2^k >= 2W)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 441,
      "title": "Necessità del limite di vita dei pacchetti (MSL) su reti con riordino",
      "topic": "trasporto",
      "question": "In una rete a commutazione di pacchetto come Internet, dove i pacchetti possono essere ritardati arbitrariamente e consegnati fuori ordine, perché il solo vincolo W <= 2^(k-1) di Selective Repeat non è teoricamente sufficiente a impedire il riutilizzo ambiguo di un numero di sequenza?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché un vecchio pacchetto rimasto intrappolato in rete molto a lungo potrebbe riemergere quando lo spazio dei numeri di sequenza ha già compiuto un intero giro (wrap-around), risultando indistinguibile da un nuovo pacchetto con lo stesso numero; occorre quindi un tempo massimo di vita del pacchetto (MSL)."
        },
        {
          "origKey": "b",
          "text": "Perché il riordino dei pacchetti trasforma automaticamente Selective Repeat in Go-Back-N."
        },
        {
          "origKey": "c",
          "text": "Perché i numeri di sequenza vengono decrementati dai router a ogni hop esattamente come il campo TTL."
        },
        {
          "origKey": "d",
          "text": "Perché la finestra W deve essere sempre uguale a 1 su qualsiasi rete con più di un router."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.2 — Riordino e tempo di vita massimo dei pacchetti; Kurose-Ross Cap. 3.4.4",
      "explanation": [
        "Il vincolo W <= 2^(k-1) protegge solo dall'ambiguità tra finestre adiacenti su un canale FIFO. Se un pacchetto antico può riapparire dopo che sono stati inviati più di 2^k pacchetti, esso ricadrà nella finestra attiva del ricevitore come se fosse nuovo: per evitarlo si assume che i pacchetti non vivano in rete oltre un tempo massimo (Maximum Segment Lifetime, es. 2-3 minuti in TCP) e si dimensiona lo spazio di sequenza affinché non si ricicli entro quel tempo."
      ],
      "wrongReasons": {
        "b": "Il riordino dei pacchetti non modifica la logica interna di SR, che anzi è progettato per gestire arrivi fuori ordine dentro la finestra.",
        "c": "I router non toccano i numeri di sequenza di livello trasporto; decrementano solo il TTL/Hop Limit nell'header IP.",
        "d": "Su Internet si usano finestre di centinaia o migliaia di segmenti, purché protette da uno spazio di numerazione ampio (32 bit in TCP) e da limiti di vita."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 442,
      "title": "Dimensionamento dei bit di sequenza SR su canale a 10 Mbps",
      "topic": "trasporto",
      "question": "Un collegamento punto-punto ha capacità R = 10 Mbit/s e RTT = 100 ms. Si trasmettono pacchetti di lunghezza L = 1250 byte (10.000 bit) utilizzando il protocollo Selective Repeat. Qual è il numero minimo di bit k per il campo Sequence Number affinché sia possibile scegliere una finestra W grande abbastanza da saturare al 100% il collegamento senza violare la correttezza di SR?",
      "options": [
        {
          "origKey": "a",
          "text": "k = 6 bit"
        },
        {
          "origKey": "b",
          "text": "k = 7 bit"
        },
        {
          "origKey": "c",
          "text": "k = 9 bit"
        },
        {
          "origKey": "d",
          "text": "k = 8 bit"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.2 — Esercizi integrati BDP + Selective Repeat",
      "explanation": [
        "Il tempo di trasmissione di un pacchetto è L/R = 10.000 / 10^7 = 1 ms. Per saturare il collegamento occorre W >= (RTT + L/R) / (L/R) = (100 + 1) / 1 = 101 pacchetti (o BDP = 100 pacchetti). In Selective Repeat lo spazio dei numeri di sequenza deve soddisfare 2^k >= 2W >= 202 (oppure 200): poiché 2^7 = 128 &lt; 200 mentre 2^8 = 256 &gt;= 202, il numero minimo di bit è k = 8."
      ],
      "wrongReasons": {
        "a": "Con 6 bit si hanno solo 64 numeri di sequenza (W_max = 32), circa un terzo della finestra necessaria a riempire il canale.",
        "b": "7 bit bastano per rappresentare 101 pacchetti in Go-Back-N (2^7 - 1 = 127), ma in Selective Repeat limitano la finestra a W_max = 64.",
        "c": "9 bit (512 numeri) sono sufficienti ma non rappresentano il minimo necessario, poiché 8 bit coprono già fino a W = 128."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 443,
      "title": "Natura ibrida di TCP rispetto a Go-Back-N e Selective Repeat",
      "topic": "trasporto",
      "question": "Confrontando il meccanismo di recupero errori di TCP con i protocolli teorici Go-Back-N (GBN) e Selective Repeat (SR), quale descrizione caratterizza più fedelmente il funzionamento reale di TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "TCP è un'implementazione pura di Go-Back-N: scarta sempre tutti i segmenti fuori ordine e non utilizza mai buffer al ricevitore."
        },
        {
          "origKey": "b",
          "text": "TCP è un'implementazione pura di Selective Repeat: mantiene un timer separato per ogni singolo byte trasmesso e usa solo ACK non cumulativi."
        },
        {
          "origKey": "c",
          "text": "TCP è un ibrido tra GBN e SR: impiega ACK cumulativi e un solo timer sul segmento più vecchio non riscontrato (come GBN), ma bufferizza i segmenti fuori ordine al ricevitore e ritrasmette in genere il solo segmento mancante (come SR)."
        },
        {
          "origKey": "d",
          "text": "TCP è un protocollo Stop-and-Wait che invia un solo segmento per volta per evitare qualsiasi problema di riordino."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.3 — TCP affidabilità; Kurose-Ross Cap. 3.5.4",
      "explanation": [
        "TCP combina gli aspetti più vantaggiosi di entrambi i modelli: utilizza ACK cumulativi e un singolo timer di ritrasmissione associato al segmento più vecchio non riscontrato (basso overhead gestionale come GBN), ma le implementazioni TCP bufferizzano i segmenti ricevuti fuori ordine e ritrasmettono solo il segmento mancante (specialmente con Fast Retransmit e l'opzione SACK), evitando gli sprechi di banda di GBN puro."
      ],
      "wrongReasons": {
        "a": "I ricevitori TCP reali bufferizzano i segmenti fuori ordine (entro rwnd) e non li scartano come farebbe un GBN puro.",
        "b": "TCP usa ACK cumulativi (il campo Acknowledgment Number indica il prossimo byte atteso) e un unico timer RTO per connessione, non un timer per byte.",
        "d": "TCP utilizza finestre scorrevoli con pipelining di decine o migliaia di segmenti in volo."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 444,
      "title": "Proprietà fondamentali del servizio TCP (RFC 9293)",
      "topic": "trasporto",
      "question": "Quale combinazione di caratteristiche definisce esattamente il modello di servizio offerto dal protocollo TCP alle applicazioni secondo la RFC 9293?",
      "options": [
        {
          "origKey": "a",
          "text": "Connectionless, multicast, orientato ai messaggi, non affidabile."
        },
        {
          "origKey": "b",
          "text": "Orientato alla connessione, multicast, half-duplex, con garanzia di banda minima."
        },
        {
          "origKey": "c",
          "text": "Orientato alla connessione, point-to-point, orientato ai datagrammi (preserva i confini dei messaggi applicativi), half-duplex."
        },
        {
          "origKey": "d",
          "text": "Orientato alla connessione, point-to-point (un mittente e un destinatario), full-duplex, affidabile e orientato al flusso di byte (byte-stream)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293; Slide 4.3 — Panoramica su TCP",
      "explanation": [
        "TCP stabilisce una connessione punto-punto (non supporta multicast né broadcast) tramite handshake, permette lo scambio simultaneo bidirezionale di dati (full-duplex) e presenta all'applicazione un flusso continuo, ordinato e affidabile di byte privo di delimitatori di messaggio (byte-stream)."
      ],
      "wrongReasons": {
        "a": "Descrive un servizio di tipo UDP/IP multicast, non TCP.",
        "b": "TCP non supporta il multicast, è full-duplex (non half-duplex) e non garantisce mai una banda minima.",
        "c": "TCP è full-duplex e NON preserva i confini delle singole scritture applicative (è byte-stream, non message-oriented)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 445,
      "title": "Semantica byte-stream di TCP e framing applicativo",
      "topic": "trasporto",
      "question": "Un processo client invoca due volte di seguito la primitiva write()/send() su un socket TCP connesso, scrivendo prima 300 byte e subito dopo 500 byte. Cosa è garantito che legga il processo server sul proprio socket TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "Riceverà esattamente gli 800 byte nello stesso ordine in cui sono stati scritti, ma potrebbe leggerli in un'unica read() da 800 byte oppure in un numero arbitrario di blocchi parziali (es. 100 + 700 byte), poiché TCP non preserva i confini dei messaggi."
        },
        {
          "origKey": "b",
          "text": "Riceverà obbligatoriamente esattamente due blocchi distinti: prima una read() da 300 byte e poi una read() da 500 byte."
        },
        {
          "origKey": "c",
          "text": "Potrebbe ricevere i 500 byte prima dei 300 byte se il secondo segmento IP percorre una rotta più veloce."
        },
        {
          "origKey": "d",
          "text": "TCP inserisce automaticamente un byte delimitatore di fine messaggio tra i 300 e i 500 byte per consentire al server di separarli."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9293; Slide 4.3 — TCP come servizio byte-stream",
      "explanation": [
        "TCP tratta i dati come un flusso continuo e non strutturato di byte: i buffer di invio e ricezione possono aggregare più scritture in un unico segmento o suddividere una scrittura in più segmenti. Per questo motivo i protocolli applicativi su TCP (come HTTP) devono definire un proprio meccanismo di framing (delimitatori o campo Content-Length)."
      ],
      "wrongReasons": {
        "b": "La preservazione dei confini dei messaggi è tipica dei protocolli datagram-oriented (come UDP), non di TCP.",
        "c": "TCP garantisce sempre la consegna ordinata: anche se i pacchetti IP arrivano fuori ordine, lo stack TCP li riordina prima di consegnarli all'applicazione.",
        "d": "TCP non altera mai il contenuto del flusso di byte né inserisce delimitatori invisibili tra le chiamate write()."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 446,
      "title": "Relazione numerica tra MTU Ethernet e MSS TCP",
      "topic": "trasporto",
      "question": "Su una rete Ethernet con MTU (Maximum Transmission Unit) standard pari a 1500 byte, utilizzando IPv4 senza opzioni (header 20 byte) e TCP senza opzioni (header 20 byte), qual è il valore massimo del parametro MSS (Maximum Segment Size) negoziabile e cosa rappresenta esattamente?",
      "options": [
        {
          "origKey": "a",
          "text": "MSS = 1500 byte, che rappresenta la dimensione massima del datagramma IP comprensivo di header IP e TCP."
        },
        {
          "origKey": "b",
          "text": "MSS = 1460 byte, che rappresenta la quantità massima di dati applicativi (payload) trasportabili in un singolo segmento TCP, esclusi gli header TCP e IP."
        },
        {
          "origKey": "c",
          "text": "MSS = 1480 byte, che rappresenta la dimensione massima del segmento TCP comprensivo dei 20 byte dell'header TCP ma escluso l'header IP."
        },
        {
          "origKey": "d",
          "text": "MSS = 1446 byte, poiché dall'MTU Ethernet di 1500 byte occorre sottrarre anche i 14 byte dell'header Ethernet."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9293 / RFC 6691; Slide 4.3 — MSS e MTU",
      "explanation": [
        "L'MTU Ethernet di 1500 byte corrisponde al payload massimo della trama Ethernet (escluso l'header Ethernet di 14 byte e l'FCS di 4 byte), ovvero alla dimensione massima del datagramma IP. Sottraendo 20 byte di header IPv4 e 20 byte di header TCP si ottiene MSS = 1500 - 20 - 20 = 1460 byte di puro payload applicativo TCP."
      ],
      "wrongReasons": {
        "a": "1500 byte è l'MTU (dimensione massima del datagramma IP), non l'MSS TCP.",
        "c": "1480 byte è lo spazio disponibile per l'intero segmento TCP (header + dati), mentre l'MSS per definizione esclude l'header TCP.",
        "d": "L'header Ethernet (14 byte) non è conteggiato dentro l'MTU di 1500 byte, quindi sottrarlo nuovamente è un errore."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 447,
      "title": "Tracciamento di Sequence Number e Acknowledgment Number TCP",
      "topic": "trasporto",
      "question": "Durante una connessione TCP già stabilita tra Host A e Host B, Host A invia un segmento con Seq = 42, Ack = 79 contenente 10 byte di payload applicativo. Host B riceve correttamente il segmento e risponde immediatamente inviando un segmento contenente 25 byte di dati applicativi (piggybacking). Infine Host A riscontra i dati di B con un puro ACK (0 byte di dati). Quali saranno i valori (Seq, Ack) rispettivamente nel segmento di B e nel successivo ACK di A?",
      "options": [
        {
          "origKey": "a",
          "text": "Segmento di B: Seq = 79, Ack = 51; ACK di A: Seq = 51, Ack = 103."
        },
        {
          "origKey": "b",
          "text": "Segmento di B: Seq = 80, Ack = 52; ACK di A: Seq = 52, Ack = 105."
        },
        {
          "origKey": "c",
          "text": "Segmento di B: Seq = 79, Ack = 52; ACK di A: Seq = 52, Ack = 104."
        },
        {
          "origKey": "d",
          "text": "Segmento di B: Seq = 52, Ack = 79; ACK di A: Seq = 104, Ack = 52."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.3 — Numeri di sequenza e riscontro TCP; Kurose-Ross Fig. 3.31",
      "explanation": [
        "Il segmento di A trasporta 10 byte numerati da 42 a 51 inclusi: il prossimo byte che B attende da A è quindi 42 + 10 = 52 (Ack = 52). Il prossimo byte che B deve inviare era indicato dall'Ack di A (79), quindi B trasmette con Seq = 79 i 25 byte numerati da 79 a 103 inclusi. Infine A riscontra indicando il prossimo byte atteso da B (79 + 25 = 104) e il proprio prossimo numero di sequenza (Seq = 52)."
      ],
      "wrongReasons": {
        "a": "Commette un errore off-by-one: in TCP l'Ack indica il PROSSIMO byte atteso (ultimo ricevuto + 1), non l'ultimo byte ricevuto (51 e 103).",
        "b": "Sbaglia il primo byte inviato da B (parte da 80 anziché 79, saltando il byte 79 atteso da A).",
        "d": "Scambia tra loro i campi Sequence Number e Acknowledgment Number nei segmenti di B e A."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 448,
      "title": "Scelta pseudo-casuale dell'Initial Sequence Number (ISN)",
      "topic": "trasporto",
      "question": "Nel 3-way handshake di TCP, perché client e server non inizializzano sistematicamente il proprio Initial Sequence Number (ISN) al valore fisso 0, ma lo scelgono mediante una funzione pseudo-casuale/crittografica?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il valore 0 nel campo Sequence Number è riservato per indicare un segmento UDP incapsulato."
        },
        {
          "origKey": "b",
          "text": "Perché i router IP scartano qualsiasi pacchetto TCP con Sequence Number inferiore a 1024."
        },
        {
          "origKey": "c",
          "text": "Per ridurre la dimensione dell'header TCP da 20 byte a 16 byte durante l'handshake."
        },
        {
          "origKey": "d",
          "text": "Per evitare che vecchi segmenti ritardati di una precedente connessione sulla stessa 4-tupla vengano accettati erroneamente nella nuova connessione e per difendersi da attacchi di TCP spoofing / sequence prediction."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9293 / RFC 6528; Slide 4.3 — Gestione della connessione TCP",
      "explanation": [
        "L'uso di un ISN variabile e imprevedibile (basato su un orologio monotono e un hash crittografico secondo RFC 6528) risponde a due esigenze: impedisce che segmenti ritardati di una connessione chiusa da poco ricadano nella finestra valida di una nuova connessione con la stessa 4-tupla, e rende impraticabili gli attacchi di blind spoofing/hijacking in cui un attaccante indovina l'ISN del server."
      ],
      "wrongReasons": {
        "a": "Il valore 0 è un numero di sequenza sintatticamente lecito (ad esempio dopo wrap-around) e non ha alcun legame con UDP.",
        "b": "I router IP non ispezionano né filtrano i Sequence Number TCP (1024 è il confine delle porte well-known, non dei numeri di sequenza).",
        "c": "Il campo Sequence Number ha sempre lunghezza fissa di 32 bit indipendentemente dal suo valore."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 449,
      "title": "Consumo di numeri di sequenza da parte dei flag SYN e FIN",
      "topic": "trasporto",
      "question": "Durante l'apertura di una connessione TCP, il client invia un segmento SYN (0 byte di dati) con Seq = 1000. Il server risponde con un segmento SYN-ACK (0 byte di dati) con Seq = 5000. Quale valore di Acknowledgment Number contiene il SYN-ACK del server e quali (Seq, Ack) avrà il terzo segmento (puro ACK) inviato dal client?",
      "options": [
        {
          "origKey": "a",
          "text": "SYN-ACK del server: Ack = 1001; terzo segmento del client: Seq = 1001, Ack = 5001 (e il puro ACK non consuma ulteriori numeri di sequenza)."
        },
        {
          "origKey": "b",
          "text": "SYN-ACK del server: Ack = 1000; terzo segmento del client: Seq = 1000, Ack = 5000, poiché nessuno dei segmenti trasporta dati applicativi."
        },
        {
          "origKey": "c",
          "text": "SYN-ACK del server: Ack = 1020; terzo segmento del client: Seq = 1020, Ack = 5020, perché vengono conteggiati i 20 byte dell'header TCP."
        },
        {
          "origKey": "d",
          "text": "SYN-ACK del server: Ack = 1001; terzo segmento del client: Seq = 1002, Ack = 5002, perché anche il flag ACK consuma un numero di sequenza."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9293; Slide 4.3 — Three-Way Handshake TCP",
      "explanation": [
        "In TCP i flag di controllo SYN e FIN consumano ciascuno 1 unità nello spazio dei numeri di sequenza anche in assenza di payload, così da poter essere riscontrati esplicitamente e affidabilmente. Perciò il server riscontra il SYN (1000) con Ack = 1001, e il client riscontra il SYN-ACK (5000) con Ack = 5001 inviando Seq = 1001; il puro ACK non consuma alcun numero di sequenza, quindi il primo byte di dati del client avrà ancora Seq = 1001."
      ],
      "wrongReasons": {
        "b": "Ignora il consumo di 1 numero di sequenza virtuale da parte dei flag SYN (e FIN), che è necessario per confermare l'handshake.",
        "c": "I numeri di sequenza TCP numerano i byte del flusso dati (più i flag SYN/FIN), mai i byte dell'header TCP.",
        "d": "I segmenti di puro ACK senza dati né SYN/FIN non consumano numeri di sequenza: Seq del client resta 1001."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 450,
      "title": "Chiusura unidirezionale (Half-Close) in TCP",
      "topic": "trasporto",
      "question": "In una connessione TCP full-duplex tra Client A e Server B, Client A invoca la chiusura del proprio canale di invio trasmettendo un segmento con flag FIN = 1 e riceve l'ACK corrispondente da Server B (mentre B non ha ancora inviato il proprio FIN). Cosa è consentito fare in questa fase (half-close)?",
      "options": [
        {
          "origKey": "a",
          "text": "La connessione è immediatamente terminata in entrambe le direzioni e qualsiasi dato inviato da Server B verrà rifiutato con RST."
        },
        {
          "origKey": "b",
          "text": "Client A non può più inviare dati applicativi verso B (stato FIN_WAIT_2), ma può continuare a ricevere dati applicativi da Server B (stato CLOSE_WAIT) e inviare i relativi ACK finché anche B non invia il proprio FIN."
        },
        {
          "origKey": "c",
          "text": "Client A può continuare a inviare dati verso B, mentre Server B non può più trasmettere verso A."
        },
        {
          "origKey": "d",
          "text": "Entrambi gli host restano bloccati senza poter inviare né dati né ACK finché non scade il timer 2*MSL."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9293; Slide 4.3 — Chiusura della connessione TCP",
      "explanation": [
        "Poiché TCP è full-duplex, le due direzioni del flusso di byte si chiudono in modo indipendente tramite due coppie FIN/ACK (4-way teardown). Dopo che A ha inviato FIN e ricevuto ACK, A entra in FIN_WAIT_2 (chiusura in uscita) mentre B è in CLOSE_WAIT e può continuare a trasmettere tutti i dati residui verso A (che li riscontra normalmente) prima di inviare a sua volta il proprio FIN."
      ],
      "wrongReasons": {
        "a": "L'invio di un singolo FIN chiude soltanto il flusso dati del mittente del FIN, non l'intera connessione bidirezionale.",
        "c": "Inverte i ruoli delle due direzioni: è chi invia il FIN (Client A) a smettere di inviare dati, non chi lo riceve (Server B).",
        "d": "Lo stato TIME_WAIT (2*MSL) viene raggiunto solo dopo che ENTRAMBI i FIN sono stati scambiati e riscontrati."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 451,
      "title": "Doppia motivazione dello stato TIME_WAIT (2*MSL)",
      "topic": "trasporto",
      "question": "Al termine della chiusura di una connessione TCP, l'host che ha inviato il primo FIN entra nello stato TIME_WAIT per una durata pari a 2*MSL (Maximum Segment Lifetime) dopo aver inviato l'ultimo ACK. Quali sono le DUE ragioni tecniche fondamentali di questa attesa?",
      "options": [
        {
          "origKey": "a",
          "text": "Ricalcolare il valore di RTTVAR per la connessione successiva e svuotare la cache ARP della LAN."
        },
        {
          "origKey": "b",
          "text": "Attendere che i router intermedi eliminino le rotte della connessione e rilasciare l'indirizzo IP al server DHCP."
        },
        {
          "origKey": "c",
          "text": "(1) Consentire la ritrasmissione dell'ultimo ACK nel caso questo vada perso e il peer ritrasmetta il proprio FIN; (2) garantire che tutti i segmenti duplicati ritardati della connessione appena conclusa spirino in rete prima che la stessa 4-tupla venga riutilizzata."
        },
        {
          "origKey": "d",
          "text": "Impedire al peer di entrare nello stato CLOSED prima che sia trascorso almeno un intervallo RTO."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 9293; Slide 4.3 — Macchina a stati TCP e TIME_WAIT",
      "explanation": [
        "Lo stato TIME_WAIT ha una duplice funzione essenziale: in primo luogo, se l'ultimo ACK va perso, il peer ritrasmetterà il proprio FIN entro un RTT e l'host in TIME_WAIT potrà riscontrarlo nuovamente anziché rispondere con RST; in secondo luogo, attendere 2*MSL assicura che eventuali segmenti vecchi ancora vaganti nella rete vengano eliminati prima che una nuova connessione riutilizzi la medesima 4-tupla."
      ],
      "wrongReasons": {
        "a": "TIME_WAIT non serve né a stimare RTTVAR né a gestire la cache ARP di livello 2.",
        "b": "I router IP non mantengono stato sulle singole connessioni TCP e DHCP non è coinvolto nella chiusura di un socket.",
        "d": "Al contrario, se l'ultimo ACK arriva correttamente, il peer entra immediatamente in CLOSED senza attendere 2*MSL."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 452,
      "title": "Calcolo numerico di SRTT, RTTVAR e RTO in TCP",
      "topic": "trasporto",
      "question": "In una connessione TCP lo stato corrente dello stimatore RTT è SRTT = 100 ms e RTTVAR = 10 ms. Arriva un nuovo campione misurato SampleRTT = 140 ms. Utilizzando i pesi standard α = 1/8 = 0,125 e β = 1/4 = 0,25, aggiornando nell'ordine prima SRTT = (1-α)·SRTT + α·SampleRTT, poi RTTVAR = (1-β)·RTTVAR + β·|SRTT - SampleRTT|, e calcolando infine RTO = SRTT + 4·RTTVAR, quanto vale il nuovo RTO?",
      "options": [
        {
          "origKey": "a",
          "text": "SRTT = 105 ms; RTTVAR = 16,25 ms; RTO = 170 ms."
        },
        {
          "origKey": "b",
          "text": "SRTT = 105 ms; RTTVAR = 17,5 ms; RTO = 175 ms."
        },
        {
          "origKey": "c",
          "text": "SRTT = 120 ms; RTTVAR = 15 ms; RTO = 180 ms."
        },
        {
          "origKey": "d",
          "text": "SRTT = 105 ms; RTTVAR = 16,25 ms; RTO = 121,25 ms."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 6298; Slide 4.3 — Stima di RTT e calcolo di RTO",
      "explanation": [
        "Applicando le formule nell'ordine indicato: SRTT_new = 0,875 × 100 + 0,125 × 140 = 87,5 + 17,5 = 105 ms. Quindi |105 - 140| = 35 ms e RTTVAR_new = 0,75 × 10 + 0,25 × 35 = 7,5 + 8,75 = 16,25 ms. Infine RTO = 105 + 4 × 16,25 = 105 + 65 = 170 ms."
      ],
      "wrongReasons": {
        "b": "Calcola |SampleRTT - SRTT_old| = 40 ms (ottenendo RTTVAR = 17,5 ms e RTO = 175 ms) invece di usare il nuovo SRTT appena aggiornato come richiesto esplicitamente dalla traccia.",
        "c": "Usa una semplice media aritmetica (100+140)/2 = 120 ms anziché la media mobile esponenziale EWMA con α = 0,125.",
        "d": "Calcola RTO = SRTT + RTTVAR dimenticando il fattore moltiplicativo 4 davanti a RTTVAR."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 453,
      "title": "Backoff esponenziale del Timeout TCP su ritrasmissioni consecutive",
      "topic": "trasporto",
      "question": "In TCP, quando il timer di ritrasmissione (RTO) scade per un segmento senza che sia arrivato alcun ACK e il mittente lo ritrasmette, come viene impostato il nuovo intervallo di timeout per il segmento appena ritrasmesso secondo la RFC 6298?",
      "options": [
        {
          "origKey": "a",
          "text": "Viene ridotto alla metà (RTO / 2) per accelerare il recupero della perdita."
        },
        {
          "origKey": "b",
          "text": "Viene raddoppiato (2 × RTO, exponential backoff) senza ricalcolarlo da SRTT e RTTVAR, per evitare di aggravare una probabile congestione di rete."
        },
        {
          "origKey": "c",
          "text": "Viene mantenuto identico al valore precedente finché non arrivano almeno 3 ACK duplicati."
        },
        {
          "origKey": "d",
          "text": "Viene impostato automaticamente a 2 × MSL (circa 4 minuti) per qualsiasi ritrasmissione."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 6298 (Sez. 5.5); Slide 4.3 — Ritrasmissioni TCP",
      "explanation": [
        "La scadenza di un RTO è un forte segnale di congestione severa o perdita di connettività: secondo l'algoritmo di Karn/RFC 6298, TCP non campiona l'RTT sui segmenti ritrasmessi e raddoppia l'intervallo di timeout (es. 0,75 s → 1,5 s → 3 s, fino a un tetto massimo) a ogni timeout consecutivo. Solo quando verrà ricevuto un ACK per un segmento non ritrasmesso, l'RTO tornerà a essere calcolato da SRTT e RTTVAR."
      ],
      "wrongReasons": {
        "a": "Dimezzare l'RTO durante una congestione scatenerebbe una tempesta di ritrasmissioni peggiorando il collasso congestivo.",
        "c": "Mantenere l'RTO costante non attua il backoff esponenziale richiesto dalla RFC 6298 per stabilizzare la rete sotto congestione.",
        "d": "2*MSL è la durata dello stato TIME_WAIT alla chiusura della connessione, non il valore dell'RTO di ritrasmissione."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 454,
      "title": "Ruolo del margine di sicurezza 4*DevRTT nell'RTO",
      "topic": "trasporto",
      "question": "Nella formula TCP TimeoutInterval = EstimatedRTT + 4 · DevRTT (RFC 6298), qual è la funzione specifica del termine additivo 4 · DevRTT?",
      "options": [
        {
          "origKey": "a",
          "text": "Compensare il tempo di elaborazione dell'applicazione sul server web, assunto costante e pari a 4 ms."
        },
        {
          "origKey": "b",
          "text": "Sottrarre la componente di ritardo di accodamento così da mantenere l'RTO inferiore al ritardo di propagazione."
        },
        {
          "origKey": "c",
          "text": "Imporre che l'RTO sia sempre esattamente uguale a 4 volte l'ultimo SampleRTT misurato."
        },
        {
          "origKey": "d",
          "text": "Aggiungere un margine di sicurezza proporzionale alla variabilità (fluttuazione/jitter) dell'RTT: piccolo quando l'RTT è stabile, ampio quando l'RTT oscilla fortemente, per evitare ritrasmissioni premature."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 6298; Slide 4.3 — Stima dell'RTT e margine di sicurezza",
      "explanation": [
        "Se l'RTO coincidesse con il solo EstimatedRTT (la media), circa metà dei segmenti subirebbe un timeout prematuro a causa delle naturali oscillazioni del ritardo in rete. Il termine 4·DevRTT (dove DevRTT stima la deviazione media di SampleRTT da EstimatedRTT) adatta dinamicamente il margine di sicurezza alla varianza effettiva del percorso."
      ],
      "wrongReasons": {
        "a": "DevRTT non è una costante di 4 ms né misura il tempo applicativo, bensì la variabilità dinamica dell'RTT di rete.",
        "b": "Il termine è positivo e viene SOMMATO (non sottratto) per mantenere l'RTO sempre superiore a EstimatedRTT.",
        "c": "Il fattore 4 moltiplica DevRTT (la deviazione), non SampleRTT né EstimatedRTT."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 455,
      "title": "Motivazione della soglia dei 3 ACK duplicati nel Fast Retransmit",
      "topic": "trasporto",
      "question": "Nel meccanismo di Fast Retransmit di TCP, perché il mittente attende la ricezione di 3 ACK duplicati (cioè 4 ACK complessivi recanti lo stesso Acknowledgment Number) prima di ritrasmettere il segmento mancante, invece di ritrasmettere già al primo ACK duplicato?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il primo e il secondo ACK duplicato non contengono il campo Acknowledgment Number nell'header TCP."
        },
        {
          "origKey": "b",
          "text": "Perché il ricevitore TCP invia sempre automaticamente due copie di ogni ACK anche in assenza di errori."
        },
        {
          "origKey": "c",
          "text": "Perché 1 o 2 ACK duplicati possono essere causati da un lieve riordino dei pacchetti IP su percorsi diversi, mentre 3 ACK duplicati segnalano con elevata probabilità una reale perdita, consentendo un recupero rapido prima dello scadere dell'RTO."
        },
        {
          "origKey": "d",
          "text": "Perché il protocollo IPv4 non consente di ritrasmettere un segmento TCP prima che siano stati ricevuti almeno 3 pacchetti ICMP."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 5681; Slide 4.3 — Fast Retransmit",
      "explanation": [
        "In una rete IP a commutazione di pacchetto è fisiologico che due segmenti consecutivi vengano leggermente riordinati generando 1 o 2 ACK duplicati pur senza alcuna perdita. Fissare la soglia a 3 ACK duplicati (detta DupThresh = 3) offre un compromesso ottimale: evita false ritrasmissioni da lieve riordino ma consente di ritrasmettere il segmento perso molto prima dello scadere del timer RTO."
      ],
      "wrongReasons": {
        "a": "Tutti i segmenti TCP con flag ACK=1 includono sempre il campo Acknowledgment Number a 32 bit.",
        "b": "Il ricevitore TCP non duplica mai gli ACK in condizioni normali (anzi, usa Delayed ACK per ridurli).",
        "d": "Fast Retransmit è un meccanismo puramente TCP end-to-end che non coinvolge messaggi ICMP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 456,
      "title": "Scenario numerico di ACK duplicati e Fast Retransmit",
      "topic": "trasporto",
      "question": "Un mittente TCP trasmette in sequenza 5 segmenti da 100 byte ciascuno con numeri di sequenza iniziali Seq = 100, 200, 300, 400 e 500. Il segmento Seq = 200 viene perso in rete, mentre gli altri 4 arrivano integri e in ordine al ricevitore (che adotta riscontro immediato per semplicità). Quale sequenza di Acknowledgment Number restituirà il ricevitore e quale evento scatterà al mittente?",
      "options": [
        {
          "origKey": "a",
          "text": "ACK = 200, 400, 500, 600; il mittente non attiva Fast Retransmit e attende l'RTO."
        },
        {
          "origKey": "b",
          "text": "ACK = 100, 100, 100, 100; il mittente attiva Fast Retransmit sul segmento Seq = 100."
        },
        {
          "origKey": "c",
          "text": "ACK = 200, 200, 200; il mittente riceve solo 2 ACK duplicati, quindi non attiva Fast Retransmit."
        },
        {
          "origKey": "d",
          "text": "ACK = 200 (per Seq=100), seguito da tre ACK duplicati pari a 200 (per Seq=300, 400 e 500); al terzo ACK duplicato il mittente esegue Fast Retransmit del segmento Seq = 200."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 5681; Slide 4.3 — Generazione di ACK e Fast Retransmit",
      "explanation": [
        "Alla ricezione di Seq=100 (byte 100..199) il ricevitore risponde con ACK=200 (prossimo byte atteso). Poiché Seq=200 è perso, ciascuno dei tre segmenti fuori ordine Seq=300, Seq=400 e Seq=500 trova un 'buco' a partire dal byte 200: il ricevitore li bufferizza e per ognuno invia immediatamente un ACK duplicato con Ack=200. Il mittente riceve così 1 ACK originale + 3 ACK duplicati per 200 e innesca Fast Retransmit sul segmento Seq=200."
      ],
      "wrongReasons": {
        "a": "Gli ACK TCP sono cumulativi: non possono avanzare a 400, 500 o 600 finché non è stato colmato il buco al byte 200.",
        "b": "Seq=100 è stato ricevuto correttamente (byte 100..199), quindi il primo ACK vale 200, non 100.",
        "c": "I segmenti ricevuti dopo il buco sono tre (300, 400, 500), quindi gli ACK con valore 200 sono in totale quattro (1 originale + 3 duplicati), sufficienti per Fast Retransmit."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 457,
      "title": "Comportamento del Delayed ACK su segmenti fuori ordine",
      "topic": "trasporto",
      "question": "Un ricevitore TCP implementa l'algoritmo di Delayed ACK (attesa fino a 500 ms prima di riscontrare un singolo segmento in sequenza). Come deve comportarsi invece quando riceve un segmento fuori ordine (con Sequence Number maggiore di quello atteso, creando un gap) oppure quando riceve un segmento che colma un gap esistente?",
      "options": [
        {
          "origKey": "a",
          "text": "Deve disabilitare il ritardo e inviare immediatamente un ACK (ACK duplicato nel caso del gap; ACK cumulativo aggiornato nel caso in cui il gap venga colmato)."
        },
        {
          "origKey": "b",
          "text": "Deve raddoppiare il timer di Delayed ACK a 1000 ms per dare tempo ai segmenti mancanti di arrivare."
        },
        {
          "origKey": "c",
          "text": "Non deve inviare alcun ACK finché tutti i segmenti fuori ordine non sono stati completati."
        },
        {
          "origKey": "d",
          "text": "Deve attendere comunque i 500 ms standard del Delayed ACK per ridurre il traffico di rete."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 5681 (Sez. 4.2); Slide 4.3 — Regole di generazione ACK TCP (Tabella RFC 5681)",
      "explanation": [
        "La RFC 5681 prescrive espressamente che il Delayed ACK si applica solo agli arrivi in sequenza: alla ricezione di un segmento fuori ordine il ricevitore DEVE inviare immediatamente un ACK duplicato per permettere al mittente di attivare rapidamente il Fast Retransmit. Analogamente, quando arriva un segmento che riempie parzialmente o totalmente un gap, l'ACK va inviato subito per sbloccare la finestra del mittente."
      ],
      "wrongReasons": {
        "b": "Ritardare gli ACK duplicati impedirebbe o ritarderebbe gravemente il Fast Retransmit, provocando inutili scadenze dell'RTO.",
        "c": "Senza ACK duplicati il mittente non potrebbe mai rilevare la perdita tramite Fast Retransmit.",
        "d": "Attendere 500 ms su ogni segmento fuori ordine o di recupero introdurrebbe latenze artificiali gravissime."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 458,
      "title": "Campo Header Length (Data Offset) nell'header TCP",
      "topic": "trasporto",
      "question": "Nell'header TCP il campo Header Length (Data Offset) occupa 4 bit ed esprime la lunghezza dell'header TCP in parole da 32 bit (4 byte). Quali sono rispettivamente la lunghezza minima e la lunghezza massima in byte di un header TCP valido?",
      "options": [
        {
          "origKey": "a",
          "text": "Minimo 8 byte (valore 2); massimo 64 byte (valore 16)."
        },
        {
          "origKey": "b",
          "text": "Minimo 20 byte (valore 20); massimo 40 byte (valore 40)."
        },
        {
          "origKey": "c",
          "text": "Minimo 20 byte (valore 5, senza opzioni); massimo 60 byte (valore 15, con fino a 40 byte di opzioni TCP)."
        },
        {
          "origKey": "d",
          "text": "Lunghezza fissa e invariabile di 20 byte, perché le opzioni TCP vengono inserite nel payload applicativo."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 9293; Slide 4.3 — Struttura del segmento TCP",
      "explanation": [
        "Poiché il campo Data Offset è su 4 bit (valori 0..15) e conta parole da 4 byte, il valore minimo valido è 5 (5 × 4 = 20 byte, corrispondenti all'header TCP base senza opzioni) e il valore massimo è 15 (15 × 4 = 60 byte), il che lascia fino a 60 - 20 = 40 byte per le opzioni TCP (come MSS, Window Scale, SACK e Timestamps)."
      ],
      "wrongReasons": {
        "a": "8 byte è la lunghezza dell'header UDP; inoltre su 4 bit il valore massimo rappresentabile è 15 (non 16), pari a 60 byte.",
        "b": "Su 4 bit non è possibile codificare i numeri 20 o 40; il campo è espresso in parole da 4 byte, non in singoli byte.",
        "d": "L'header TCP ha lunghezza variabile (da 20 a 60 byte) proprio per ospitare il campo Options prima del payload applicativo."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 459,
      "title": "Distinzione tra Controllo di Flusso e Controllo di Congestione",
      "topic": "trasporto",
      "question": "Qual è la differenza concettuale fondamentale tra il Controllo di Flusso (Flow Control) e il Controllo di Congestione (Congestion Control) nel protocollo TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "Il controllo di flusso opera solo su reti Wi-Fi, mentre il controllo di congestione opera solo su reti cablate in fibra ottica."
        },
        {
          "origKey": "b",
          "text": "Il controllo di flusso protegge il buffer di ricezione del singolo destinatario da un mittente troppo veloce (mediante rwnd), mentre il controllo di congestione protegge i router e i link condivisi della rete dal sovraccarico (mediante cwnd)."
        },
        {
          "origKey": "c",
          "text": "Il controllo di flusso agisce sulla finestra cwnd stimata dal mittente, mentre il controllo di congestione agisce sulla finestra rwnd annunciata dal ricevitore."
        },
        {
          "origKey": "d",
          "text": "Sono due sinonimi che indicano lo stesso meccanismo di limitazione della velocità basato sull'algoritmo AIMD."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.3 — Controllo di flusso vs Controllo di congestione; Kurose-Ross Cap. 3.5–3.6",
      "explanation": [
        "Il controllo di flusso è un meccanismo punto-punto fra mittente e ricevitore: impedisce al mittente di riempire e far traboccare il buffer del processo applicativo ricevente tramite il campo esplicito rwnd nell'header TCP. Il controllo di congestione riguarda invece la rete condivisa nel suo complesso: regola la finestra cwnd per evitare la saturazione delle code nei router intermedi."
      ],
      "wrongReasons": {
        "a": "Entrambi i meccanismi appartengono al livello trasporto end-to-end e operano indipendentemente dalla tecnologia di livello fisico/MAC.",
        "c": "I ruoli delle due variabili sono invertiti: rwnd appartiene al controllo di flusso, cwnd al controllo di congestione.",
        "d": "Hanno obiettivi, segnali di controllo e meccanismi completamente distinti, sebbene entrambi vincolino la finestra effettiva di trasmissione."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 460,
      "title": "Calcolo numerico della finestra di ricezione rwnd",
      "topic": "trasporto",
      "question": "Un ricevitore TCP ha allocato un buffer di ricezione RcvBuffer = 64.000 byte. In un determinato istante l'ultimo byte ricevuto e memorizzato nel buffer è LastByteRcvd = 120.000, mentre l'ultimo byte già letto e rimosso dal buffer dal processo applicativo è LastByteRead = 96.000. Quale valore di Receive Window (rwnd) annuncerà il ricevitore al mittente?",
      "options": [
        {
          "origKey": "a",
          "text": "rwnd = 24.000 byte"
        },
        {
          "origKey": "b",
          "text": "rwnd = 64.000 byte"
        },
        {
          "origKey": "c",
          "text": "rwnd = 32.000 byte"
        },
        {
          "origKey": "d",
          "text": "rwnd = 40.000 byte"
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.3 — Controllo di flusso TCP; Kurose-Ross Cap. 3.5.5",
      "explanation": [
        "Lo spazio attualmente occupato nel buffer di ricezione da byte già arrivati ma non ancora letti dall'applicazione è pari a LastByteRcvd - LastByteRead = 120.000 - 96.000 = 24.000 byte. Lo spazio libero residuo da annunciare nel campo rwnd è quindi rwnd = RcvBuffer - (LastByteRcvd - LastByteRead) = 64.000 - 24.000 = 40.000 byte."
      ],
      "wrongReasons": {
        "a": "24.000 byte rappresenta lo spazio già OCCUPATO nel buffer, non lo spazio libero residuo (rwnd).",
        "b": "64.000 byte è la capacità totale del buffer (RcvBuffer), valida solo se il buffer fosse completamente vuoto.",
        "c": "32.000 byte non corrisponde alla sottrazione corretta 64.000 - 24.000."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 461,
      "title": "Risoluzione del deadlock con rwnd = 0 (Zero-Window Probe)",
      "topic": "trasporto",
      "question": "Supponiamo che il buffer del ricevitore TCP si riempia completamente e il ricevitore invii un ACK con rwnd = 0 bloccando il mittente. Successivamente l'applicazione ricevente svuota il buffer e il ricevitore invia un ACK di aggiornamento con rwnd > 0, ma questo ACK va perso in rete (e il ricevitore non ha dati propri da inviare). Come evita TCP un deadlock permanente?",
      "options": [
        {
          "origKey": "a",
          "text": "Quando rwnd = 0 il mittente avvia un Persist Timer e invia periodicamente segmenti di sonda (Zero-Window Probe) contenenti 1 byte di dati: il ricevitore è costretto a riscontrarli con un ACK aggiornato che riporta il nuovo valore di rwnd."
        },
        {
          "origKey": "b",
          "text": "Il ricevitore attiva un timer RTO sull'ACK di aggiornamento e lo ritrasmette finché il mittente non conferma l'ACK con un secondo ACK."
        },
        {
          "origKey": "c",
          "text": "Il mittente ignora il valore rwnd = 0 dopo 1 secondo e invia comunque un'intera finestra cwnd."
        },
        {
          "origKey": "d",
          "text": "TCP chiude la connessione con un segmento RST e la riapre tramite un nuovo 3-way handshake."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9293 (Sez. 3.8.6.1); Slide 4.3 — Controllo di flusso (caso rwnd = 0)",
      "explanation": [
        "In TCP i puri ACK non vengono riscontrati né protetti da ritrasmissioni affidabili: se l'ACK di riapertura finestra si perde, il ricevitore attenderebbe dati e il mittente attenderebbe un ACK (deadlock). Per evitarlo, la specifica TCP impone al mittente di inviare periodicamente (tramite Persist Timer) segmenti probe da 1 byte quando rwnd = 0, costringendo il ricevitore a rispondere con lo stato aggiornato della finestra."
      ],
      "wrongReasons": {
        "b": "I segmenti di puro ACK non vengono mai riscontrati da altri ACK e non sono protetti da timer RTO al ricevitore.",
        "c": "Inviare una finestra piena quando rwnd = 0 violerebbe il controllo di flusso provocando scarti massicci al ricevitore.",
        "d": "Una temporanea saturazione del buffer applicativo è un evento normale e non comporta la chiusura della connessione con RST."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 462,
      "title": "Calcolo dei byte trasmissibili con vincolo min(cwnd, rwnd)",
      "topic": "trasporto",
      "question": "Una connessione TCP con MSS = 1000 byte ha attualmente cwnd = 20 MSS, rwnd = 14.000 byte, LastByteSent = 50.000 e LastByteAcked = 41.000. Quanti ulteriori byte (e al massimo quanti segmenti interi da 1 MSS) può trasmettere immediatamente il mittente prima di dover attendere un nuovo ACK?",
      "options": [
        {
          "origKey": "a",
          "text": "11.000 byte (11 MSS), poiché la finestra di congestione cwnd è 20.000 byte e i byte in volo sono 9.000."
        },
        {
          "origKey": "b",
          "text": "14.000 byte (14 MSS), pari all'intera finestra di ricezione rwnd annunciata dal destinatario."
        },
        {
          "origKey": "c",
          "text": "5.000 byte (5 MSS), poiché la finestra effettiva è min(20.000, 14.000) = 14.000 byte e ci sono già 9.000 byte in volo non ancora riscontrati."
        },
        {
          "origKey": "d",
          "text": "0 byte, poiché LastByteSent supera sia cwnd sia rwnd."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 5681; Slide 4.3 — Finestra effettiva di trasmissione TCP",
      "explanation": [
        "Il vincolo di trasmissione TCP è LastByteSent - LastByteAcked <= min(cwnd, rwnd). Qui i byte già in volo sono 50.000 - 41.000 = 9.000 byte, mentre la finestra effettiva è min(20 × 1000, 14.000) = 14.000 byte (limitata dal controllo di flusso). Il mittente può dunque inviare subito al massimo 14.000 - 9.000 = 5.000 byte, pari a 5 segmenti da 1 MSS."
      ],
      "wrongReasons": {
        "a": "Ignora il limite più restrittivo imposto dal controllo di flusso (rwnd = 14.000 byte < cwnd = 20.000 byte).",
        "b": "Dimentica di sottrarre i 9.000 byte già trasmessi e non ancora riscontrati (in volo).",
        "d": "Il vincolo si applica alla DIFFERENZA (LastByteSent - LastByteAcked = 9.000), non al valore assoluto di LastByteSent (50.000)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 463,
      "title": "Legge di crescita di cwnd nella fase di Slow Start",
      "topic": "trasporto",
      "question": "Durante la fase di Slow Start del controllo di congestione TCP (assumendo assenza di perdite e di Delayed ACK), in che modo il mittente aggiorna la finestra di congestione cwnd alla ricezione di ogni nuovo ACK che conferma 1 MSS di dati?",
      "options": [
        {
          "origKey": "a",
          "text": "Aumenta cwnd di 1 MSS al termine di ogni intero RTT (crescita lineare)."
        },
        {
          "origKey": "b",
          "text": "Raddoppia cwnd a ogni singolo ACK ricevuto (crescita doppiamente esponenziale)."
        },
        {
          "origKey": "c",
          "text": "Mantiene cwnd costante pari a ssthresh fino alla prima perdita di pacchetto."
        },
        {
          "origKey": "d",
          "text": "Aumenta cwnd di 1 MSS per ogni nuovo ACK ricevuto, ottenendo così il raddoppio di cwnd a ogni RTT (crescita esponenziale in funzione degli RTT)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 5681; Slide 4.3 — TCP Slow Start",
      "explanation": [
        "In Slow Start, per ogni ACK che riscontra nuovi dati (1 MSS), il mittente incrementa cwnd di 1 MSS. Poiché in un RTT vengono inviati e riscontrati cwnd/MSS segmenti, al termine di quell'RTT la finestra cwnd è aumentata di un valore pari a sé stessa, raddoppiando a ogni RTT (1 → 2 → 4 → 8 → ... MSS) finché non raggiunge ssthresh."
      ],
      "wrongReasons": {
        "a": "L'incremento di 1 MSS per intero RTT è la legge della fase di Congestion Avoidance (AIMD), non di Slow Start.",
        "b": "Raddoppiare cwnd per ogni singolo ACK porterebbe a una crescita esplosiva (2^(cwnd) per RTT) anziché al raddoppio per RTT.",
        "c": "Slow Start parte da un valore basso (tipicamente 1 MSS o Initial Window) e cresce verso ssthresh, non parte da ssthresh."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 464,
      "title": "Origine del nome Slow Start nonostante la crescita esponenziale",
      "topic": "trasporto",
      "question": "Per quale motivo la fase iniziale del controllo di congestione TCP viene chiamata 'Slow Start' (partenza lenta) pur avendo una legge di crescita esponenziale di cwnd?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché nei primi RTT il protocollo disabilita il pipelining e rallenta intenzionalmente il clock della scheda di rete."
        },
        {
          "origKey": "b",
          "text": "Perché inizia trasmettendo a un tasso molto basso (tipicamente cwnd = 1 MSS, lento rispetto alla banda del collegamento) per sondare con cautela una rete di capacità ignota, ma poi raddoppia a ogni RTT per raggiungere rapidamente il punto operativo."
        },
        {
          "origKey": "c",
          "text": "Perché impiega una crescita logaritmica molto più lenta della crescita lineare della fase di Congestion Avoidance."
        },
        {
          "origKey": "d",
          "text": "Perché attende sempre la scadenza di un RTO prima di inviare il secondo segmento."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.3 — TCP Slow Start; Kurose-Ross Cap. 3.7",
      "explanation": [
        "Storicamente, prima dell'introduzione del controllo di congestione di Jacobson (1988), TCP poteva immettere fin da subito un'intera finestra `rwnd` in rete causando collasso congestivo. 'Slow Start' indica il fatto di partire da un valore iniziale molto conservativo (1 MSS), pur compensando la partenza cauta con un raddoppio a ogni RTT fino a `ssthresh`."
      ],
      "wrongReasons": {
        "a": "Slow Start non modifica il clock hardware della NIC e attiva il pipelining già dal secondo RTT (2 segmenti in volo).",
        "c": "La crescita di Slow Start è esponenziale rispetto agli RTT, quindi molto più RAPIDA della crescita lineare di Congestion Avoidance.",
        "d": "Il secondo segmento (e i successivi) vengono inviati non appena arriva l'ACK del primo, dopo un solo RTT e non dopo un RTO."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 465,
      "title": "Aggiornamento di cwnd in Congestion Avoidance (AIMD)",
      "topic": "trasporto",
      "question": "Quando in TCP la finestra di congestione raggiunge o supera la soglia ssthresh (cwnd >= ssthresh), il mittente entra nella fase di Congestion Avoidance. Come viene aggiornata cwnd alla ricezione di ciascun nuovo ACK (che conferma 1 MSS)?",
      "options": [
        {
          "origKey": "a",
          "text": "cwnd viene incrementata di circa MSS · (MSS / cwnd) per ogni ACK ricevuto, in modo da ottenere un incremento additivo complessivo di circa 1 MSS per ogni intero RTT."
        },
        {
          "origKey": "b",
          "text": "cwnd viene incrementata di 1 MSS per ogni singolo ACK ricevuto, raddoppiando a ogni RTT."
        },
        {
          "origKey": "c",
          "text": "cwnd viene dimezzata a ogni RTT per prevenire preventivamente qualsiasi perdita di pacchetti."
        },
        {
          "origKey": "d",
          "text": "cwnd rimane bloccata esattamente uguale a ssthresh fino alla chiusura della connessione."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 5681; Slide 4.3 — Congestion Avoidance (AIMD)",
      "explanation": [
        "In Congestion Avoidance TCP adotta un sondaggio prudente della banda residua (Additive Increase): poiché in un RTT completo arrivano circa `cwnd / MSS` ACK, incrementando `cwnd` di `MSS * (MSS / cwnd)` (cioè `1 / cwnd_in_MSS` segmenti) a ogni ACK, l'aumento totale dopo un intero RTT è esattamente +1 MSS."
      ],
      "wrongReasons": {
        "b": "L'incremento di +1 MSS per ogni ACK è la regola di Slow Start, non di Congestion Avoidance.",
        "c": "Il dimezzamento (Multiplicative Decrease) avviene solo in risposta a un evento di congestione (perdita/ECN), non a ogni RTT.",
        "d": "In Congestion Avoidance `cwnd` continua a crescere linearmente oltre `ssthresh` fino a rilevare la congestione."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 466,
      "title": "Tracciamento numerico di TCP Reno fino a 3 ACK duplicati",
      "topic": "trasporto",
      "question": "Una connessione TCP Reno inizia al round 1 con cwnd = 1 MSS e ssthresh = 8 MSS (assumendo rwnd non limitante e assenza di Delayed ACK). Nessun segmento va perso fino al round 8, in cui il mittente rileva una perdita tramite 3 ACK duplicati. Quali sono i valori di cwnd al round 8 (appena prima della perdita) e i valori di ssthresh e cwnd immediatamente dopo il completamento del Fast Recovery (al rientro in Congestion Avoidance)?",
      "options": [
        {
          "origKey": "a",
          "text": "Al round 8: cwnd = 128 MSS; dopo Fast Recovery: ssthresh = 64 MSS, cwnd = 64 MSS."
        },
        {
          "origKey": "b",
          "text": "Al round 8: cwnd = 12 MSS; dopo Fast Recovery: ssthresh = 6 MSS, cwnd = 1 MSS."
        },
        {
          "origKey": "c",
          "text": "Al round 8: cwnd = 12 MSS; dopo Fast Recovery: ssthresh = 6 MSS, cwnd = 6 MSS (dopo l'inflazione temporanea a 9 MSS durante Fast Recovery)."
        },
        {
          "origKey": "d",
          "text": "Al round 8: cwnd = 16 MSS; dopo Fast Recovery: ssthresh = 8 MSS, cwnd = 8 MSS."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 5681; Slide 4.3 — Esercizio di tracciamento TCP Reno",
      "explanation": [
        "In Slow Start `cwnd` raddoppia fino a `ssthresh = 8`: Round 1 → 1, Round 2 → 2, Round 3 → 4, Round 4 → 8. Dal round 4 entra in Congestion Avoidance (+1 MSS/RTT): Round 5 → 9, Round 6 → 10, Round 7 → 11, Round 8 → 12 MSS. Alla ricezione dei 3 ACK duplicati, TCP Reno imposta `ssthresh = cwnd/2 = 6 MSS`, entra in Fast Recovery (`cwnd = ssthresh + 3 = 9 MSS`) e all'arrivo dell'ACK per il segmento ritrasmesso esce in Congestion Avoidance con `cwnd = ssthresh = 6 MSS`."
      ],
      "wrongReasons": {
        "a": "Continua erroneamente a raddoppiare in Slow Start anche dopo aver superato `ssthresh = 8` (1, 2, 4, 8, 16, 32, 64, 128).",
        "b": "Riportare `cwnd = 1 MSS` dopo 3 ACK duplicati è il comportamento di TCP Tahoe (o di un Timeout), non di TCP Reno.",
        "d": "Sbaglia il conteggio dei round lineari dopo aver raggiunto 8 MSS al round 4 (da 4 a 8 ci sono 4 round di +1, quindi 8 + 4 = 12, non 16)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 467,
      "title": "Confronto numerico TCP Tahoe vs TCP Reno su Timeout e 3 Dup ACK",
      "topic": "trasporto",
      "question": "Nel momento in cui cwnd = 16 MSS, si verifica una perdita di pacchetto. Quali saranno i nuovi valori di (ssthresh, cwnd) e la fase successiva rispettivamente in TCP Tahoe e TCP Reno nei due casi distinti: (Caso 1) perdita rilevata da scadenza Timeout; (Caso 2) perdita rilevata da 3 ACK duplicati (al termine del Fast Recovery per Reno)?",
      "options": [
        {
          "origKey": "a",
          "text": "Caso 1 (Timeout): Tahoe (8, 1) Slow Start, Reno (8, 8) Congestion Avoidance; Caso 2 (3 Dup ACK): Tahoe (8, 8) Congestion Avoidance, Reno (8, 8) Congestion Avoidance."
        },
        {
          "origKey": "b",
          "text": "Caso 1 (Timeout): entrambi (16, 1) Slow Start; Caso 2 (3 Dup ACK): entrambi (8, 1) Slow Start."
        },
        {
          "origKey": "c",
          "text": "Caso 1 (Timeout): Tahoe (8, 1) Slow Start, Reno (8, 1) Slow Start; Caso 2 (3 Dup ACK): Tahoe (8, 8) Congestion Avoidance, Reno (8, 1) Slow Start."
        },
        {
          "origKey": "d",
          "text": "Caso 1 (Timeout): entrambi pongono ssthresh = 8 MSS, cwnd = 1 MSS (Slow Start); Caso 2 (3 Dup ACK): Tahoe pone ssthresh = 8, cwnd = 1 (Slow Start), mentre Reno pone ssthresh = 8 e riparte in Congestion Avoidance da cwnd = 8 MSS."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 5681; Slide 4.3 — TCP Tahoe vs TCP Reno",
      "explanation": [
        "Sia TCP Tahoe sia TCP Reno considerano lo scadere del Timeout (Caso 1) un segnale di congestione grave e reagiscono allo stesso modo: `ssthresh = cwnd/2 = 8 MSS` e `cwnd = 1 MSS` rientrando in Slow Start. Su 3 ACK duplicati (Caso 2, congestione moderata perché altri pacchetti stanno ancora arrivando), TCP Tahoe crolla comunque a `cwnd = 1` (Slow Start), mentre TCP Reno dimezza soltanto la finestra (`ssthresh = 8`, `cwnd = 8` in Congestion Avoidance dopo Fast Recovery)."
      ],
      "wrongReasons": {
        "a": "Attribuisce erroneamente a Reno il dimezzamento senza crollo anche su Timeout e a Tahoe il Fast Recovery su 3 ACK duplicati.",
        "b": "Sbaglia il calcolo di `ssthresh` su Timeout (deve essere dimezzato a 8, non mantenuto a 16) e ignora il Fast Recovery di Reno.",
        "c": "Inverte esattamente i comportamenti di Tahoe e Reno nel Caso 2 (3 ACK duplicati)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 468,
      "title": "Calcolo dei round di Slow Start e dei segmenti trasmessi",
      "topic": "trasporto",
      "question": "Una connessione TCP parte in Slow Start con cwnd = 1 MSS e ssthresh = 64 MSS (senza perdite, rwnd illimitata e senza Delayed ACK). Quanti RTT completi occorrono affinché cwnd raggiunga esattamente 64 MSS, e quanti segmenti (MSS) complessivi sono stati trasmessi e riscontrati durante questi RTT?",
      "options": [
        {
          "origKey": "a",
          "text": "6 RTT; 63 segmenti trasmessi e riscontrati."
        },
        {
          "origKey": "b",
          "text": "6 RTT; 64 segmenti trasmessi e riscontrati."
        },
        {
          "origKey": "c",
          "text": "63 RTT; 63 segmenti trasmessi e riscontrati."
        },
        {
          "origKey": "d",
          "text": "7 RTT; 127 segmenti trasmessi e riscontrati."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 4.3 — Analisi quantitativa di Slow Start",
      "explanation": [
        "Poiché `cwnd` raddoppia a ogni RTT in Slow Start (1 → 2 → 4 → 8 → 16 → 32 → 64), servono log2(64) = 6 RTT completi per portare `cwnd` da 1 a 64 MSS. I segmenti inviati e riscontrati in ciascuno dei 6 RTT formano la serie geometrica 1 + 2 + 4 + 8 + 16 + 32 = 2^6 - 1 = 63 segmenti (il 64° burst da 64 segmenti inizia al 7° RTT)."
      ],
      "wrongReasons": {
        "b": "Confonde il valore finale di `cwnd` (64 MSS) con la somma dei segmenti trasmessi nei primi 6 RTT (che è 2^6 - 1 = 63).",
        "c": "63 RTT corrisponderebbe a una crescita lineare (+1 MSS/RTT) anziché esponenziale.",
        "d": "Dopo 7 RTT completi `cwnd` avrebbe raggiunto 128 MSS (con 127 segmenti trasmessi), superando il target di 64 MSS."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 469,
      "title": "Calcolo del throughput medio a regime di TCP Reno (dente di sega)",
      "topic": "trasporto",
      "question": "Una connessione TCP Reno a regime (con perdite rilevate esclusivamente tramite 3 ACK duplicati) oscilla periodicamente tra W_max/2 e W_max con W_max = 40 MSS. Sapendo che MSS = 1500 byte e RTT = 60 ms (costante), quanto vale il throughput medio a regime della connessione?",
      "options": [
        {
          "origKey": "a",
          "text": "4 Mbit/s"
        },
        {
          "origKey": "b",
          "text": "8 Mbit/s"
        },
        {
          "origKey": "c",
          "text": "6 Mbit/s"
        },
        {
          "origKey": "d",
          "text": "750 kbit/s"
        }
      ],
      "correctKey": "c",
      "refs": "Slide 4.3 — Throughput medio di TCP; Kurose-Ross Cap. 3.7.1",
      "explanation": [
        "Nel modello a dente di sega di TCP Reno, la finestra varia linearmente tra W_max/2 e W_max con valore medio W_avg = 0,75 · W_max = 0,75 × 40 = 30 MSS. In byte ciò corrisponde a 30 × 1500 = 45.000 byte = 360.000 bit per RTT. Dividendo per RTT = 0,06 s si ottiene Throughput = 360.000 / 0,06 = 6.000.000 bit/s = 6 Mbit/s."
      ],
      "wrongReasons": {
        "a": "4 Mbit/s è il throughput minimo (ottenuto con W_max/2 = 20 MSS), non il throughput medio.",
        "b": "8 Mbit/s è il throughput di picco (ottenuto con W_max = 40 MSS), non il throughput medio.",
        "d": "750 kbit/s commette un errore di conversione da byte/s a bit/s (45.000 / 0,06 = 750.000 byte/s = 750 kB/s, non kbit/s)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 470,
      "title": "Legge di scala del throughput TCP rispetto al tasso di perdita L",
      "topic": "trasporto",
      "question": "Secondo il modello analitico macroscopico di TCP Reno in stato stazionario, il throughput medio segue la relazione approssimata Throughput ≈ (1,22 · MSS) / (RTT · √L), dove L è il tasso di perdita dei segmenti. Se su una connessione TCP il tasso di perdita L aumenta di un fattore 4 (ad esempio passando da 10^-4 a 4·10^-4) a parità di MSS e RTT, come varia il throughput medio?",
      "options": [
        {
          "origKey": "a",
          "text": "Si riduce di un fattore 4 (diventa un quarto del valore iniziale)."
        },
        {
          "origKey": "b",
          "text": "Si riduce di un fattore 16 (scala come 1 / L^2)."
        },
        {
          "origKey": "c",
          "text": "Resta invariato perché il controllo di congestione compensa la perdita raddoppiando la frequenza degli ACK."
        },
        {
          "origKey": "d",
          "text": "Si dimezza (si riduce di un fattore √4 = 2), poiché il throughput medio scala inversamente alla radice quadrata del tasso di perdita L."
        }
      ],
      "correctKey": "d",
      "refs": "Mathis et al. (1997); Slide 4.3 — Modello di throughput TCP",
      "explanation": [
        "Dalla formula di Mathis Throughput ≈ (1,22 · MSS) / (RTT · √L) segue che il throughput è inversamente proporzionale a √L. Quadruplicando il tasso di perdita L (L' = 4L), il denominatore cresce di un fattore √4 = 2, dimezzando quindi il throughput medio della connessione."
      ],
      "wrongReasons": {
        "a": "Confonde la dipendenza 1/√L con una proporzionalità inversa lineare 1/L.",
        "b": "Applica il quadrato anziché la radice quadrata al fattore di variazione di L.",
        "c": "Un aumento delle perdite innesca dimezzamenti più frequenti di `cwnd`, riducendo drasticamente il throughput medio."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 471,
      "title": "Limite di TCP Reno su reti ad altissima velocità (10 Gbps)",
      "topic": "trasporto",
      "question": "Si consideri una connessione TCP Reno su un collegamento ad altissima velocità a 10 Gbit/s con MSS = 1500 byte (12.000 bit) e RTT = 100 ms. Applicando la formula macroscopica Throughput ≈ (1,22 · MSS) / (RTT · √L), quale ordine di grandezza del tasso di perdita L è necessario non superare per sostenere 10 Gbit/s, e quale implicazione architetturale ne deriva?",
      "options": [
        {
          "origKey": "a",
          "text": "L ≈ 10^-2 (1% di perdite); TCP Reno satura senza difficoltà i collegamenti a 10 Gbit/s."
        },
        {
          "origKey": "b",
          "text": "L ≈ 2 · 10^-10 (circa 1 pacchetto perso ogni 5 miliardi di pacchetti, valore irrealistico sulle reti reali); questo dimostra l'inadeguatezza della crescita lineare +1 MSS/RTT di TCP Reno sulle reti LFN e motiva algoritmi moderni come TCP CUBIC."
        },
        {
          "origKey": "c",
          "text": "L ≈ 10^-4 (1 pacchetto perso ogni 10.000); sufficiente per saturare 10 Gbit/s con l'AIMD classico."
        },
        {
          "origKey": "d",
          "text": "Il tasso di perdita L non influisce sul raggiungimento dei 10 Gbit/s se l'opzione Window Scale è attiva."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 4.3 — TCP su percorsi ad alto BDP (LFN); Kurose-Ross Cap. 3.7.1",
      "explanation": [
        "Invertendo la formula di Mathis: √L = (1,22 × 12.000) / (0,1 × 10^10) = 1,464 × 10^-5, da cui L ≈ 2,14 × 10^-10 (circa una perdita ogni 5 miliardi di segmenti, ossia quasi 100 minuti di trasmissione ininterrotta senza una singola perdita!). Questo risultato evidenzia il limite strutturale dell'AIMD classico (+1 MSS/RTT) su reti ad alto BDP, superato da algoritmi non lineari come TCP CUBIC."
      ],
      "wrongReasons": {
        "a": "Con L = 10^-2 (1%) su RTT = 100 ms, il throughput di TCP Reno crolla a circa 1,46 Mbit/s, quasi quattro ordini di grandezza sotto 10 Gbit/s.",
        "c": "Con L = 10^-4 il throughput di TCP Reno con RTT = 100 ms è di soli ~14,6 Mbit/s.",
        "d": "Window Scale rimuove il limite di 64 KB del campo rwnd, ma non cambia la lentezza di recupero di `cwnd` (+1 MSS/RTT) di TCP Reno dopo una perdita."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 472,
      "title": "Controllo di congestione assistito dalla rete: ECN",
      "topic": "trasporto",
      "question": "In che modo il meccanismo ECN (Explicit Congestion Notification, RFC 3168) migliora il controllo di congestione di TCP rispetto all'approccio puramente end-to-end basato sul rilevamento delle perdite?",
      "options": [
        {
          "origKey": "a",
          "text": "I router congruamente caricati marcano due bit nell'header IP (CE, Congestion Experienced) prima di scartare pacchetti; il ricevitore TCP notifica il mittente tramite il flag ECE nell'header TCP, permettendo al mittente di ridurre cwnd senza subire perdite né ritrasmissioni."
        },
        {
          "origKey": "b",
          "text": "I router inviano direttamente un segmento TCP RST al mittente ogni volta che la propria coda supera il 50% di riempimento."
        },
        {
          "origKey": "c",
          "text": "I router modificano direttamente il campo Sequence Number dell'header TCP per avvisare il ricevitore della congestione."
        },
        {
          "origKey": "d",
          "text": "ECN elimina completamente la necessità della finestra cwnd affidando il controllo della velocità ai soli switch Ethernet."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 3168; Slide 4.3 — Approccio end-to-end vs network-assisted (ECN)",
      "explanation": [
        "Con ECN i router segnalano l'incipiente congestione impostando il codice CE nei 2 bit ECN dell'header IP invece di attendere l'overflow del buffer e scartare pacchetti. Il ricevitore TCP legge il segnale CE e imposta il flag ECE (ECN-Echo) negli ACK di ritorno verso il mittente, il quale dimezza `cwnd` (e conferma con il flag CWR) evitando perdite di pacchetti e ritrasmissioni."
      ],
      "wrongReasons": {
        "b": "I router non generano segmenti TCP RST per segnalare congestione (un RST abbatterebbe la connessione).",
        "c": "I router operano a livello IP e non manipolano i numeri di sequenza TCP; marcano soltanto i bit ECN nell'header IP.",
        "d": "ECN lavora in sinergia con `cwnd` (fornendo un segnale anticipato per ridurla), non la sostituisce."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 473,
      "title": "Convergenza grafica dell'AIMD alla retta di equità (TCP Fairness)",
      "topic": "trasporto",
      "question": "Due connessioni TCP con lo stesso RTT condividono un singolo collegamento collo di bottiglia di capacità R, partendo da quote di banda iniziali molto sbilanciate (es. connessione 1 a 0,8R e connessione 2 a 0,1R). Perché la dinamica AIMD (Additive Increase, Multiplicative Decrease) fa convergere il sistema verso l'equa spartizione (R/2, R/2)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il router misura il throughput di ciascuna connessione TCP e scarta pacchetti solo dalla connessione più veloce."
        },
        {
          "origKey": "b",
          "text": "Perché durante la fase di incremento additivo la connessione più lenta aumenta la finestra il doppio più velocemente della connessione più veloce."
        },
        {
          "origKey": "c",
          "text": "Perché l'incremento additivo (+1, +1) sposta lo stato lungo una retta di pendenza 1 (parallela alla bisettrice di equità), mentre il decremento moltiplicativo (/2, /2) lo sposta verso l'origine riducendo maggiormente in valore assoluto la quota della connessione più grande, avvicinando progressivamente il punto alla bisettrice."
        },
        {
          "origKey": "d",
          "text": "Perché il decremento additivo (-1, -1) annulla la connessione più veloce mentre l'incremento moltiplicativo favorisce quella più lenta."
        }
      ],
      "correctKey": "c",
      "refs": "Chiu & Jain (1989); Slide 4.3 — TCP Fairness; Kurose-Ross Fig. 3.56",
      "explanation": [
        "Nel piano (R1, R2), ogni incremento additivo (+1, +1) muove il punto parallelamente alla bisettrice R1 = R2 senza variare la differenza |R1 - R2|, finché R1 + R2 supera la capacità R. Al verificarsi della perdita, il dimezzamento moltiplicativo (R1/2, R2/2) dimezza anche la distanza dalla bisettrice (|R1 - R2| / 2): iterando i cicli AIMD, il sistema converge quindi al punto di massima efficienza ed equità (R/2, R/2)."
      ],
      "wrongReasons": {
        "a": "I router FIFO standard (Drop-Tail) non tracciano lo stato né le quote delle singole connessioni TCP.",
        "b": "Con lo stesso RTT, durante l'incremento additivo entrambe le connessioni crescono esattamente dello stesso passo (+1 MSS/RTT).",
        "d": "AIMD usa incremento additivo e decremento moltiplicativo; uno schema MIAD (incremento moltiplicativo, decremento additivo) divergerebbe invece dall'equità."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 474,
      "title": "Fattori che violano la TCP Fairness (RTT diversi, flussi paralleli, UDP)",
      "topic": "trasporto",
      "question": "In quali condizioni reali la proprietà di equità (Fairness) del controllo di congestione TCP viene sistematicamente violata su un collegamento collo di bottiglia condiviso?",
      "options": [
        {
          "origKey": "a",
          "text": "Solo quando le due connessioni TCP utilizzano numeri di porta sorgente appartenenti a intervalli diversi."
        },
        {
          "origKey": "b",
          "text": "Solo quando una connessione trasferisce dati binari e l'altra testo ASCII."
        },
        {
          "origKey": "c",
          "text": "Mai: l'algoritmo AIMD di TCP garantisce matematicamente la stessa quota di banda a ogni applicazione su Internet indipendentemente da RTT, numero di socket o protocollo di trasporto."
        },
        {
          "origKey": "d",
          "text": "Quando le connessioni hanno RTT diversi (quella con RTT minore cresce più in fretta e ottiene più banda), quando un'applicazione apre più connessioni TCP parallele (ottenendo una quota proporzionale al numero di connessioni) o quando flussi UDP privi di congestion control competono con TCP."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 4.3 — Equità di TCP e limiti pratici; Kurose-Ross Cap. 3.7.2",
      "explanation": [
        "L'equità TCP vale solo per singole connessioni TCP con RTT comparabile. In pratica: (1) una connessione con RTT più breve riceve ACK più spesso e conquista più banda (bias RTT); (2) un'applicazione che apre k connessioni TCP parallele ottiene circa k volte la quota di una singola connessione; (3) i flussi UDP a tasso costante non riducono la velocità in congestione e possono schiacciare i flussi TCP concorrenti."
      ],
      "wrongReasons": {
        "a": "I numeri di porta sono usati solo per il demultiplexing e non hanno alcun effetto sul controllo di congestione.",
        "b": "TCP è agnostico rispetto al contenuto del flusso di byte (testo o binario).",
        "c": "AIMD garantisce equità solo tra singole connessioni TCP omogenee con uguale RTT, non a livello di applicazione né in presenza di UDP."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 475,
      "title": "Vantaggi di TCP CUBIC rispetto a TCP Reno sulle reti moderne",
      "topic": "trasporto",
      "question": "I moderni sistemi operativi (Linux, Windows, macOS) adottano TCP CUBIC come algoritmo di controllo di congestione predefinito al posto del classico TCP Reno. Come modifica TCP CUBIC la crescita della finestra cwnd in Congestion Avoidance?",
      "options": [
        {
          "origKey": "a",
          "text": "Disabilita completamente il controllo di congestione e trasmette sempre alla velocità massima dell'interfaccia di rete."
        },
        {
          "origKey": "b",
          "text": "Sostituisce la crescita lineare dipendente dall'RTT con una funzione cubica del tempo reale trascorso dall'ultima perdita: cresce rapidamente quando è lontana da W_max, si appiattisce con cautela vicino a W_max e torna a sondare velocemente se non avvengono perdite, migliorando sia l'utilizzo su link ad alto BDP sia l'equità tra RTT diversi."
        },
        {
          "origKey": "c",
          "text": "Aumenta cwnd di 3 MSS per ogni singolo ACK ricevuto anche dopo aver superato ssthresh."
        },
        {
          "origKey": "d",
          "text": "Richiede obbligatoriamente che ogni router di Internet implementi ECN e prenotazione RSVP."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9438 (CUBIC); Slide 4.3 — Evoluzione del controllo di congestione TCP",
      "explanation": [
        "TCP CUBIC memorizza il valore di finestra `W_max` raggiunto prima dell'ultima perdita e modella `cwnd(t)` come funzione cubica del tempo reale `t` trascorso dall'evento di congestione (non del numero di RTT). Così recupera velocemente la banda su collegamenti ad alto BDP, sonda delicatamente attorno al punto di flesso `W_max` per stabilità e riduce fortemente il bias a sfavore delle connessioni con RTT elevato."
      ],
      "wrongReasons": {
        "a": "TCP CUBIC esegue pienamente il controllo di congestione riducendo la finestra (tipicamente di un fattore β = 0,7) a ogni perdita.",
        "c": "Una crescita di +3 MSS per ACK sarebbe addirittura più aggressiva di Slow Start e provocherebbe collasso congestivo.",
        "d": "TCP CUBIC è un algoritmo puramente end-to-end lato mittente e non richiede alcuna modifica ai router intermedi."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 476,
      "title": "Limite di throughput TCP senza Window Scale su rete LFN",
      "topic": "trasporto",
      "question": "Una connessione TCP standard opera su un collegamento in fibra ottica con capacità R = 1 Gbit/s e RTT = 100 ms, ma uno degli host NON supporta l'opzione TCP Window Scale (RFC 7323), limitando il campo Receive Window dell'header TCP ai 16 bit standard (valore massimo 65.535 byte). Qual è il throughput massimo teorico raggiungibile da questa connessione TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "1 Gbit/s, perché il campo Window Scale influisce solo sulle connessioni UDP."
        },
        {
          "origKey": "b",
          "text": "Circa 52,4 Mbit/s."
        },
        {
          "origKey": "c",
          "text": "Circa 5,24 Mbit/s, poiché si possono mantenere in volo al massimo 65.535 byte (524.280 bit) per ogni RTT di 0,1 s."
        },
        {
          "origKey": "d",
          "text": "Circa 655 kbit/s."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 7323; Slide 4.3 — TCP su Long Fat Networks (LFN)",
      "explanation": [
        "Senza l'opzione Window Scale il ricevitore può annunciare al massimo rwnd = 2^16 - 1 = 65.535 byte, ovvero 65.535 × 8 = 524.280 bit in volo per ogni RTT. Con RTT = 100 ms = 0,1 s, il throughput è strettamente limitato superiormente da rwnd / RTT = 524.280 bit / 0,1 s ≈ 5,24 Mbit/s, sfruttando appena lo 0,5% del collegamento da 1 Gbit/s."
      ],
      "wrongReasons": {
        "a": "Window Scale è un'opzione specifica di TCP (UDP non ha campo finestra) ed è indispensabile per superare il limite di 64 KB in volo.",
        "b": "52,4 Mbit/s corrisponde a un errore di un fattore 10 (come se RTT fosse 10 ms invece di 100 ms).",
        "d": "655 kbit/s dimentica di convertire i 65.535 byte in bit (65.535 / 0,1 = 655 kB/s, non kbit/s)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 477,
      "title": "Wrap-around dei numeri di sequenza TCP a 32 bit su link a 10 Gbps",
      "topic": "trasporto",
      "question": "Lo spazio dei numeri di sequenza di TCP è di 32 bit (2^32 byte ≈ 4,29 GB). Su un collegamento ad altissima velocità che trasmette in continuo a 10 Gbit/s (1,25 GB/s), dopo quanto tempo circa si verifica il wrap-around completo dei numeri di sequenza, e quale meccanismo RFC 7323 risolve l'ambiguità con vecchi segmenti ancora in rete (MSL ≈ 120 s)?",
      "options": [
        {
          "origKey": "a",
          "text": "Circa 3,4 secondi (molto inferiore all'MSL di 120 s); il problema viene risolto dall'opzione TCP Timestamps tramite l'algoritmo PAWS (Protection Against Wrapped Sequences)."
        },
        {
          "origKey": "b",
          "text": "Circa 34 minuti (molto superiore all'MSL); quindi non si verifica mai alcun problema di wrap-around a 10 Gbit/s."
        },
        {
          "origKey": "c",
          "text": "Circa 3,4 secondi; il problema viene risolto aumentando il campo Sequence Number a 64 bit nell'header TCP base."
        },
        {
          "origKey": "d",
          "text": "Circa 27 secondi; il problema viene risolto imponendo la chiusura e riapertura della connessione TCP ogni 20 secondi."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 7323 (PAWS); Slide 4.3 — TCP ad alte velocità",
      "explanation": [
        "A 10 Gbit/s = 1,25 × 10^9 byte/s, lo spazio a 32 bit (4.294.967.296 byte) viene percorso interamente in 4,295 × 10^9 / 1,25 × 10^9 ≈ 3,44 secondi. Poiché questo tempo è molto inferiore all'MSL (~120 s), un vecchio segmento ritardato potrebbe ripresentarsi con un Sequence Number valido: l'opzione TCP Timestamps (PAWS, RFC 7323) affianca un timestamp monotono a 32 bit al Sequence Number, consentendo al ricevitore di scartare i segmenti obsoleti."
      ],
      "wrongReasons": {
        "b": "34 minuti corrisponde grossolanamente a un link da ~16 Mbit/s, non da 10 Gbit/s.",
        "c": "Il campo Sequence Number nell'header TCP base è rimasto fisso a 32 bit per retrocompatibilità; PAWS usa invece l'opzione TCP Timestamps.",
        "d": "Sbaglia il calcolo (confonde bit e byte per un fattore 8: 2^32 / 10^9 ≈ 4,3 o simile) e non esiste alcuna chiusura periodica forzata."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 478,
      "title": "Scelta del Window Scale Shift Count per saturare un link ad alto BDP",
      "topic": "trasporto",
      "question": "Si desidera saturare un collegamento punto-punto con capacità R = 1 Gbit/s e RTT = 80 ms tramite una singola connessione TCP utilizzando l'opzione Window Scale (RFC 7323), che moltiplica il campo Receive Window a 16 bit (valore massimo 65.535 byte) per un fattore 2^S (dove S è lo shift count negoziato nel 3-way handshake). Qual è il valore intero minimo dello shift count S necessario?",
      "options": [
        {
          "origKey": "a",
          "text": "S = 4 (fattore 16)"
        },
        {
          "origKey": "b",
          "text": "S = 6 (fattore 64)"
        },
        {
          "origKey": "c",
          "text": "S = 7 (fattore 128)"
        },
        {
          "origKey": "d",
          "text": "S = 8 (fattore 256)"
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 7323; Slide 4.3 — Dimensionamento TCP Window Scale",
      "explanation": [
        "Il Prodotto Banda-Ritardo (BDP) del collegamento è BDP = R × RTT = 10^9 bit/s × 0,08 s = 80.000.000 bit = 10.000.000 byte (10 MB). Con shift count S = 7, la finestra massima annunciabile è 65.535 × 2^7 = 65.535 × 128 = 8.388.480 byte (&lt; 10 MB, insufficiente). Con S = 8 si raggiunge 65.535 × 2^8 = 65.535 × 256 = 16.776.960 byte (&gt;= 10 MB), quindi il minimo shift count richiesto è S = 8."
      ],
      "wrongReasons": {
        "a": "Con S = 4 la finestra massima è appena ~1,05 MB, circa un decimo del BDP di 10 MB.",
        "b": "Con S = 6 la finestra massima è ~4,19 MB, meno della metà del BDP necessario.",
        "c": "Con S = 7 la finestra massima è ~8,39 MB, ancora inferiore ai 10 MB richiesti per saturare il collegamento."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 479,
      "title": "Auto-scalabilità nell'architettura Peer-to-Peer (P2P)",
      "topic": "applicazione",
      "question": "Qual è la proprietà fondamentale che rende un'architettura applicativa Peer-to-Peer (P2P) pura intrinsecamente auto-scalabile (self-scaling) rispetto a un'architettura Client/Server?",
      "options": [
        {
          "origKey": "a",
          "text": "I peer comunicano tramite indirizzi IP statici sempre attivi, eliminando la necessità di protocolli di instradamento dinamico nella rete di trasporto."
        },
        {
          "origKey": "b",
          "text": "Ogni nuovo peer che entra nel sistema non genera solo domanda di servizio (download), ma contribuisce anche con la propria capacità di upload a distribuire i contenuti agli altri peer."
        },
        {
          "origKey": "c",
          "text": "Il protocollo P2P comprime automaticamente i pacchetti IP nei router intermedi, riducendo il traffico complessivo sulla dorsale di Internet."
        },
        {
          "origKey": "d",
          "text": "Un server centrale ad altissima capacità replica il file su tutti i router di bordo prima che i peer richiedano la risorsa."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2",
      "explanation": [
        "Nell'architettura P2P ogni host (peer) funge sia da client sia da server: quando aumenta il numero N di partecipanti, cresce sì il volume totale di dati da distribuire, ma aumenta proporzionalmente anche la capacità aggregata di upload disponibile nella rete, garantendo l'auto-scalabilità."
      ],
      "wrongReasons": {
        "a": "Al contrario, una caratteristica tipica dei peer è la connessione intermittente e l'uso di indirizzi IP dinamici (spesso dietro NAT).",
        "c": "Il P2P opera esclusivamente a livello applicativo sugli end-system e non modifica il funzionamento o la compressione nei router intermedi.",
        "d": "Questa descrizione si avvicina semmai a una CDN (Content Delivery Network), non a un'architettura P2P pura priva di server sempre attivi."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 480,
      "title": "Tempo minimo di distribuzione Client/Server",
      "topic": "applicazione",
      "question": "Un server deve distribuire un file di dimensione F = 10 Gbit a N = 50 client in architettura Client/Server. La capacità di upload del server è u_s = 100 Mbit/s e la capacità minima di download tra tutti i client è d_min = 5 Mbit/s. Trascurando latenze di propagazione e overhead protocollari, qual è il tempo minimo teorico D_CS di distribuzione?",
      "options": [
        {
          "origKey": "a",
          "text": "2000 secondi, poiché il collo di bottiglia è sempre il client con la velocità di download minima."
        },
        {
          "origKey": "b",
          "text": "5000 secondi, determinati da max(N*F/u_s, F/d_min) = max(5000 s, 2000 s)."
        },
        {
          "origKey": "c",
          "text": "7000 secondi, pari alla somma tra il tempo di invio del server e il tempo di ricezione del client più lento."
        },
        {
          "origKey": "d",
          "text": "100 secondi, poiché il server trasmette il file una sola volta in broadcast a tutti i 50 client."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.6",
      "explanation": [
        "In architettura Client/Server il server deve trasmettere N copie complete del file (tempo minimo N*F/u_s = 50 * 10000 Mbit / 100 Mbit/s = 5000 s) e il client più lento non può ricevere il file in meno di F/d_min = 10000 / 5 = 2000 s. Il tempo minimo complessivo è il massimo tra i due vincoli: D_CS = max(5000, 2000) = 5000 s."
      ],
      "wrongReasons": {
        "a": "2000 s è solo il vincolo del client più lento (F/d_min), ma il server impiega 5000 s per caricare tutte le 50 copie.",
        "c": "I due vincoli agiscono in parallelo (pipelining tra invio e ricezione), quindi si prende il massimo e non la somma.",
        "d": "100 s è il tempo per inviare una sola copia (F/u_s); in unicast Client/Server il server deve trasmettere N copie distinte."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 481,
      "title": "Calcolo del tempo minimo di distribuzione P2P",
      "topic": "applicazione",
      "question": "Si consideri la distribuzione di un file di dimensione F = 10 Gbit a N = 50 peer in architettura P2P. Il server iniziale ha capacità di upload u_s = 100 Mbit/s, mentre ciascuno dei 50 peer ha download d_i = 5 Mbit/s e upload u_i = 2 Mbit/s. Qual è il tempo minimo teorico D_P2P per completare la distribuzione a tutti i peer?",
      "options": [
        {
          "origKey": "a",
          "text": "100 secondi, perché dopo l'invio della prima copia da parte del server i peer scambiano i blocchi istantaneamente."
        },
        {
          "origKey": "b",
          "text": "2000 secondi, poiché la banda aggregata di upload supera sempre il vincolo di download del singolo peer."
        },
        {
          "origKey": "c",
          "text": "5000 secondi, esattamente identico al caso Client/Server perché la velocità di upload del singolo peer è inferiore a quella del server."
        },
        {
          "origKey": "d",
          "text": "2500 secondi, pari a max(F/u_s, F/d_min, N*F/(u_s + somma u_i)) = max(100 s, 2000 s, 2500 s)."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.6",
      "explanation": [
        "In P2P valgono tre limiti inferiori: il server deve inviare almeno una copia (F/u_s = 10000/100 = 100 s), il peer più lento deve scaricare F bit (F/d_min = 10000/5 = 2000 s) e l'intera rete deve caricare N*F bit usando la capacità aggregata u_s + somma(u_i) = 100 + 50*2 = 200 Mbit/s, richiedendo 500000/200 = 2500 s. Il massimo dei tre è 2500 s."
      ],
      "wrongReasons": {
        "a": "100 s considera solo il primo termine F/u_s ignorando sia il download minimo dei peer sia la capacità di upload aggregata.",
        "b": "La capacità aggregata di upload è 200 Mbit/s, che impone un limite di 2500 s, superiore al limite di download F/d_min = 2000 s.",
        "c": "Anche se ogni singolo peer ha u_i = 2 Mbit/s, la somma dei 50 peer aggiunge 100 Mbit/s di upload, dimezzando il tempo rispetto ai 5000 s del Client/Server."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 482,
      "title": "Comportamento asintotico Client/Server vs P2P",
      "topic": "applicazione",
      "question": "Si confronti il tempo minimo di distribuzione di un file di dimensione F a N client identici (ciascuno con upload u e download d) al tendere di N all'infinito tra architettura Client/Server e architettura P2P. Quale affermazione è matematicamente corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "In entrambi i modelli il tempo minimo cresce linearmente con N, differendo solo per un fattore costante moltiplicativo."
        },
        {
          "origKey": "b",
          "text": "In entrambi i modelli il tempo minimo tende asintoticamente a F/d, indipendentemente dal numero di client N."
        },
        {
          "origKey": "c",
          "text": "In Client/Server il tempo cresce in modo logaritmico O(log N), mentre in P2P rimane costante pari a F/u_s."
        },
        {
          "origKey": "d",
          "text": "In Client/Server il tempo cresce linearmente senza limite superiore (O(N)), mentre in P2P rimane limitato superiormente da max(F/u_s, F/d, F/u) anche per N che tende all'infinito."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.6",
      "explanation": [
        "In Client/Server il termine N*F/u_s diverge linearmente al crescere di N. In P2P il terzo termine è N*F/(u_s + N*u), che per N tendente a infinito converge al valore finito F/u; di conseguenza il tempo minimo P2P è sempre superiormente limitato da max(F/u_s, F/d, F/u)."
      ],
      "wrongReasons": {
        "a": "Nel P2P il fattore N appare sia al numeratore sia al denominatore (N*F / (u_s + N*u)), quindi il tempo non cresce linearmente con N.",
        "b": "In Client/Server, appena N*F/u_s supera F/d, il tempo cresce linearmente con N e non converge a F/d.",
        "c": "In Client/Server la crescita è lineare (N*F/u_s), non logaritmica; inoltre in P2P il limite asintotico coinvolge anche F/d e F/u."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 483,
      "title": "Identificazione dei processi tramite Socket",
      "topic": "applicazione",
      "question": "Nell'architettura di Internet, in che modo un processo applicativo in esecuzione su un host invia e riceve messaggi attraverso la rete e come viene identificato univocamente?",
      "options": [
        {
          "origKey": "a",
          "text": "Attraverso un'interfaccia software chiamata socket, identificata a livello di rete dall'indirizzo IP dell'host e dal numero di porta a 16 bit associato al processo."
        },
        {
          "origKey": "b",
          "text": "Attraverso il PID (Process Identifier) del sistema operativo, che viene inserito direttamente nell'intestazione IPv4 di ogni datagramma."
        },
        {
          "origKey": "c",
          "text": "Attraverso l'indirizzo MAC della scheda di rete associato al nome simbolico DNS del processo applicativo."
        },
        {
          "origKey": "d",
          "text": "Attraverso un circuito virtuale di livello fisico dedicato esclusivamente a ciascun processo per l'intera durata della sessione."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.1",
      "explanation": [
        "Il socket rappresenta la porta software tra il livello applicativo e il livello di trasporto sottostante. Per indirizzare univocamente un processo su Internet sono necessari due identificatori: l'indirizzo IP dell'host e il numero di porta associato al processo di destinazione."
      ],
      "wrongReasons": {
        "b": "Il PID è un identificatore locale al sistema operativo e non viene mai trasmesso negli header di rete o di trasporto.",
        "c": "L'indirizzo MAC ha validità solo sul singolo collegamento locale (LAN) e non identifica processi applicativi end-to-end.",
        "d": "Internet è una rete a commutazione di pacchetto e non alloca circuiti virtuali fisici per i singoli processi."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 484,
      "title": "Applicazioni elastiche e tolleranti alle perdite",
      "topic": "applicazione",
      "question": "Classificando i requisiti di trasporto delle applicazioni di rete, quale coppia descrive correttamente un'applicazione 'elastica' rispetto alla banda e una 'tollerante alle perdite' (loss-tolerant) ma sensibile al ritardo?",
      "options": [
        {
          "origKey": "a",
          "text": "Telefonia VoIP (elastica, tollera zero perdite) e trasferimento file FTP (tollerante alle perdite, richiede latenza inferiore a 50 ms)."
        },
        {
          "origKey": "b",
          "text": "Gaming interattivo in tempo reale (elastico e insensibile alla latenza) e transazioni bancarie (loss-tolerant)."
        },
        {
          "origKey": "c",
          "text": "Posta elettronica / Web browsing (elastiche, richiedono trasferimento dati affidabile senza perdite) e audio/video conversazionale in tempo reale (loss-tolerant, sensibile al ritardo)."
        },
        {
          "origKey": "d",
          "text": "DNS (elastico su TCP) e Telnet/SSH (loss-tolerant su UDP)."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.1.3",
      "explanation": [
        "Le applicazioni elastiche (Web, email, trasferimento file) sfruttano qualunque throughput disponibile senza un minimo rigido ma richiedono zero perdite di dati (affidabilità TCP). Al contrario, applicazioni multimediali interattive (VoIP, videoconferenza) tollerano piccole perdite di pacchetti ma hanno vincoli stringenti su ritardo e jitter."
      ],
      "wrongReasons": {
        "a": "I ruoli sono invertiti: il VoIP è sensibile al ritardo e tollera lievi perdite, mentre FTP è elastico e non tollera perdite.",
        "b": "Il gaming interattivo è fortemente sensibile alla latenza, mentre le transazioni bancarie richiedono integrità assoluta (zero perdite).",
        "d": "Telnet e SSH non tollerano la perdita di caratteri/comandi e usano TCP; DNS non è un'applicazione di trasferimento massivo elastico."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 485,
      "title": "Collocazione e servizi di TLS nello stack Internet",
      "topic": "applicazione",
      "question": "Poiché né TCP né UDP offrono nativamente cifratura o autenticazione, come si integra TLS (Transport Layer Security) nell'architettura protocollare di Internet?",
      "options": [
        {
          "origKey": "a",
          "text": "TLS sostituisce completamente il protocollo IP nei router di dorsale, cifrando anche gli indirizzi sorgente e destinazione."
        },
        {
          "origKey": "b",
          "text": "TLS è implementato direttamente dentro l'hardware delle schede Ethernet al posto del CRC-32."
        },
        {
          "origKey": "c",
          "text": "TLS opera a livello applicativo sopra TCP (fornito tramite librerie come OpenSSL), offrendo confidenzialità (cifratura), integrità dei dati e autenticazione degli endpoint."
        },
        {
          "origKey": "d",
          "text": "TLS è una modalità opzionale del protocollo ARP usata esclusivamente per proteggere le tabelle degli switch locali."
        }
      ],
      "correctKey": "c",
      "refs": "RFC 8446 / Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.1.4",
      "explanation": [
        "TLS arricchisce il servizio affidabile di TCP aggiungendo cifratura end-to-end, integrità dei messaggi e autenticazione tramite certificati digitali. Dal punto di vista dello stack operativo, TLS risiede nello spazio applicativo (sopra i socket TCP), incapsulando protocolli come HTTP (diventando HTTPS)."
      ],
      "wrongReasons": {
        "a": "TLS non sostituisce IP e non cifra gli indirizzi IP nei pacchetti, altrimenti i router non potrebbero instradarli.",
        "b": "TLS è un protocollo software end-to-end e non ha nulla a che vedere con il controllo d'errore Ethernet di livello 2.",
        "d": "ARP opera a livello 2 nella LAN locale e non utilizza TLS."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 486,
      "title": "Architetture applicative ibride Client/Server e P2P",
      "topic": "applicazione",
      "question": "Molti sistemi reali (come sistemi di file sharing con tracker o servizi di messaggistica/chiamata vocale) adottano un'architettura ibrida Client/Server + P2P. Qual è tipicamente la divisione dei compiti tra i due paradigmi?",
      "options": [
        {
          "origKey": "a",
          "text": "I server centralizzati gestiscono il trasferimento massivo dei file multimediali, mentre i peer gestiscono l'autenticazione degli utenti."
        },
        {
          "origKey": "b",
          "text": "Il paradigma Client/Server si usa solo su IPv4, mentre il paradigma P2P si attiva automaticamente solo su reti IPv6."
        },
        {
          "origKey": "c",
          "text": "I server centralizzati gestiscono funzioni leggere di controllo (ricerca, autenticazione, tracciamento degli indirizzi IP correnti dei peer), mentre il trasferimento pesante dei dati avviene direttamente tra peer."
        },
        {
          "origKey": "d",
          "text": "I peer si occupano di risolvere i nomi DNS, mentre i server centralizzati si limitano a inoltrare frame Ethernet."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 5.1 (Livello Applicazione) / Slide 5.3 / Kurose-Ross Cap. 2.1",
      "explanation": [
        "Le architetture ibride combinano l'affidabilità di server always-on per le operazioni di segnalazione, directory e discovery (che richiedono poca banda ma disponibilità costante) con la scalabilità del P2P per lo scambio diretto di flussi dati voluminosi tra gli utenti."
      ],
      "wrongReasons": {
        "a": "È l'esatto opposto: scaricare i dati pesanti sul server centrale annullerebbe il vantaggio di scalabilità del P2P.",
        "b": "I paradigmi Client/Server e P2P sono indipendenti dalla versione del protocollo di rete (IPv4 o IPv6).",
        "d": "La risoluzione DNS e l'inoltro di frame Ethernet non definiscono la ripartizione funzionale di un'architettura applicativa ibrida."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 487,
      "title": "Resource Record DNS di tipo CNAME",
      "topic": "applicazione",
      "question": "I Resource Record DNS (Domain Name System) hanno la forma RR(name, value, type, ttl). In un record di tipo CNAME, cosa rappresentano i campi name e value?",
      "options": [
        {
          "origKey": "a",
          "text": "Il campo name è un nome alias dell'host; il campo value è il nome canonico (autentico) dell'host a cui l'alias punta."
        },
        {
          "origKey": "b",
          "text": "Il campo name è il nome del dominio; il campo value è il nome del server DNS autoritativo per quel dominio."
        },
        {
          "origKey": "c",
          "text": "Il campo name è il nome del dominio; il campo value è il nome dell'host che ospita il server di posta elettronica per quel dominio."
        },
        {
          "origKey": "d",
          "text": "Il campo name è un indirizzo IPv4; il campo value è il nome simbolico corrispondente per la risoluzione inversa."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1034 / RFC 1035 / Slide 5.1 (Livello Applicazione)",
      "explanation": [
        "Un record CNAME (Canonical Name) mappa un nome simbolico alias (campo name, es. www.azienda.com) al nome canonico reale dell'host (campo value, es. server12.cdn-provider.net). Per ottenere l'indirizzo IP finale il resolver dovrà poi risolvere il record A/AAAA del nome canonico."
      ],
      "wrongReasons": {
        "b": "Questa è la definizione del record di tipo NS (Name Server), non CNAME.",
        "c": "Questa è la definizione del record di tipo MX (Mail Exchanger), non CNAME.",
        "d": "Questa è la definizione del record di tipo PTR (Pointer) usato nel reverse DNS lookup."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 488,
      "title": "Record DNS di tipo AAAA e PTR",
      "topic": "applicazione",
      "question": "Nel Domain Name System (DNS), a cosa servono rispettivamente i Resource Record di tipo AAAA e di tipo PTR?",
      "options": [
        {
          "origKey": "a",
          "text": "AAAA associa un hostname a un indirizzo IPv6 (128 bit); PTR associa un indirizzo IP (in formato inverso, es. in-addr.arpa) a un nome di dominio canonico (reverse DNS)."
        },
        {
          "origKey": "b",
          "text": "AAAA contiene quattro indirizzi IPv4 per il bilanciamento del carico; PTR indica il percorso (path) dei router verso l'host."
        },
        {
          "origKey": "c",
          "text": "AAAA autentica i certificati TLS del server Web; PTR specifica la priorità dei server di posta elettronica."
        },
        {
          "origKey": "d",
          "text": "AAAA identifica un Root Name Server autoritativo; PTR definisce il Time-To-Live massimo consentito nella cache."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 3596 / RFC 1035 / Slide 5.1 (Livello Applicazione)",
      "explanation": [
        "Il record AAAA (quad-A) svolge per IPv6 (128 bit, quattro volte i 32 bit di IPv4) la stessa funzione del record A per IPv4. Il record PTR (Pointer) consente invece la risoluzione inversa (Reverse DNS), traducendo un indirizzo IP nel nome di dominio associato tramite i domini speciali in-addr.arpa (IPv4) o ip6.arpa (IPv6)."
      ],
      "wrongReasons": {
        "b": "AAAA non memorizza quattro indirizzi IPv4 ma un singolo indirizzo IPv6 a 128 bit; PTR non ha nulla a che fare con il routing dei pacchetti.",
        "c": "I certificati TLS non sono gestiti da AAAA, e la priorità dei server di posta è gestita dal campo preference dei record MX.",
        "d": "I Root Server sono individuati tramite record NS/A/AAAA (root hints) e il TTL è un campo comune a tutti i Resource Record."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 489,
      "title": "Risoluzione completa di un record DNS di tipo MX",
      "topic": "applicazione",
      "question": "Un mail server mittente deve consegnare un messaggio a un destinatario del dominio esempio.it e interroga il DNS per il record MX. Perché il solo record MX non è sufficiente per aprire la connessione TCP verso il server di posta destinatario?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il campo value di un record MX contiene il nome canonico (hostname) del mail server (e una priorità), non il suo indirizzo IP; occorre quindi anche il corrispondente record A/AAAA (spesso allegato nella sezione Additional)."
        },
        {
          "origKey": "b",
          "text": "Perché il record MX restituisce solo la porta TCP del server di posta e non il suo nome simbolico."
        },
        {
          "origKey": "c",
          "text": "Perché il record MX è cifrato con la chiave pubblica del destinatario e richiede una query TXT per essere decifrato."
        },
        {
          "origKey": "d",
          "text": "Perché il record MX contiene sempre e solo un indirizzo MAC locale che va convertito tramite ARP."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1035 / RFC 5321 / Slide 5.1 (Livello Applicazione)",
      "explanation": [
        "Il record MX associa un dominio (es. esempio.it) al nome simbolico dell'host che ospita il mail server (es. mail.esempio.it) accompagnato da un valore numerico di preferenza. Per stabilire la connessione TCP sulla porta 25, il mittente necessita dell'indirizzo IP di mail.esempio.it, ottenuto tramite un record A/AAAA (che il server DNS spesso include direttamente nella sezione Additional)."
      ],
      "wrongReasons": {
        "b": "Il record MX non specifica la porta TCP (SMTP usa per default la porta 25), bensì il nome simbolico del mail exchanger e la sua preferenza.",
        "c": "I record MX sono trasmessi in chiaro nel DNS e non sono cifrati tramite record TXT.",
        "d": "Il DNS non memorizza indirizzi MAC di livello 2."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 490,
      "title": "Root Name Server e impiego di IP Anycast",
      "topic": "applicazione",
      "question": "La radice della gerarchia DNS è identificata da soli 13 nomi logici (da a.root-servers.net a m.root-servers.net), eppure gestisce miliardi di richieste globali con altissima affidabilità e bassa latenza. Quale meccanismo rende possibile questa scalabilità?",
      "options": [
        {
          "origKey": "a",
          "text": "Ciascuno dei 13 Root Server è un singolo supercomputer centralizzato negli Stati Uniti collegato direttamente a ogni ISP tramite fibra dedicata."
        },
        {
          "origKey": "b",
          "text": "Ogni browser memorizza permanentemente in locale l'intera tabella dei domini di Internet, evitando di interrogare i Root Server."
        },
        {
          "origKey": "c",
          "text": "I 13 indirizzi IP logici sono replicati fisicamente in centinaia di istanze distribuite nel mondo tramite routing IP Anycast, instradando ogni query verso l'istanza topologicamente più vicina."
        },
        {
          "origKey": "d",
          "text": "I Root Server vengono interrogati solo una volta all'anno durante la registrazione dei nuovi domini e non partecipano mai alla risoluzione delle query."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 4786 / Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.4",
      "explanation": [
        "I 13 identificatori logici dei Root Server (limitati storicamente a 13 per far rientrare la risposta root-hints nei 512 byte di un pacchetto UDP DNS standard) corrispondono in realtà a oltre mille server fisici distribuiti globalmente che annunciano gli stessi indirizzi IP via BGP Anycast, garantendo ridondanza, difesa da DDoS e bassa latenza."
      ],
      "wrongReasons": {
        "a": "Non esistono solo 13 macchine fisiche: sarebbero un single point of failure catastrofico e avrebbero latenze proibitive a livello globale.",
        "b": "I browser non possiedono la tabella globale di Internet (che contiene centinaia di milioni di domini); si appoggiano alla cache del resolver DNS.",
        "d": "Ogni volta che un resolver locale ha un cache miss sul TLD, interroga effettivamente un Root Server per ottenere i record NS del TLD."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 491,
      "title": "Ruolo del Local DNS Server (Resolver) nella risoluzione",
      "topic": "applicazione",
      "question": "Nella pratica operativa di Internet, quando un host richiede la risoluzione di un nome di dominio non presente in cache, come combinano risoluzione ricorsiva e iterativa l'host e il suo Local DNS Server (dell'ISP o aziendale)?",
      "options": [
        {
          "origKey": "a",
          "text": "L'host esegue direttamente query iterative verso Root, TLD e Authoritative, mentre il Local DNS Server si limita a loggare il traffico."
        },
        {
          "origKey": "b",
          "text": "L'host invia una query ricorsiva al Local DNS Server; quest'ultimo esegue tipicamente una sequenza di query iterative verso Root, TLD e Authoritative Server per conto dell'host."
        },
        {
          "origKey": "c",
          "text": "L'host invia una query iterativa al Local DNS Server, che poi invia una query ricorsiva al Root Server delegandogli l'intera risoluzione."
        },
        {
          "origKey": "d",
          "text": "Sia l'host sia i Root Server operano esclusivamente in modalità ricorsiva per minimizzare il numero di pacchetti UDP scambiati."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 1034 / Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.4",
      "explanation": [
        "In Internet il modello standard è ibrido: il stub resolver sull'host delega completamente il lavoro al Local DNS Server tramite una richiesta ricorsiva. Il Local DNS Server, invece, interroga iterativamente Root, TLD e Authoritative Server per non sovraccaricare i server di livello superiore con richieste ricorsive."
      ],
      "wrongReasons": {
        "a": "Gli end-host implementano stub resolver minimali e non interrogano direttamente Root e TLD.",
        "c": "I Root Server e i TLD Server non accettano query ricorsive (sarebbero facilmente saturabili); restituiscono invece referral iterativi.",
        "d": "I Root Server rispondono solo in modo iterativo fornendo i riferimenti ai TLD Server."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 492,
      "title": "Calcolo del ritardo combinato DNS e HTTP/1.0",
      "topic": "applicazione",
      "question": "Un client apre una pagina HTML piccola su un server Web il cui IP non è presente in alcuna cache DNS. Il Round-Trip Time tra client e Local DNS Server è RTT_0 = 5 ms. Il Local DNS esegue 3 query iterative sequenziali con RTT pari a 30 ms (Root), 40 ms (TLD) e 50 ms (Authoritative). Infine, l'RTT tra client e server Web è RTT_w = 60 ms. Trascurando i tempi di trasmissione e elaborazione, qual è il tempo totale per ricevere l'oggetto HTML con HTTP/1.0?",
      "options": [
        {
          "origKey": "a",
          "text": "185 ms (125 ms per la risoluzione DNS + 60 ms per il trasferimento HTTP)."
        },
        {
          "origKey": "b",
          "text": "245 ms (5 + 30 + 40 + 50 = 125 ms per il DNS + 2 * 60 = 120 ms per handshake TCP e richiesta/risposta HTTP)."
        },
        {
          "origKey": "c",
          "text": "240 ms (trascurando RTT_0 poiché il Local DNS è nella stessa rete del client)."
        },
        {
          "origKey": "d",
          "text": "305 ms (125 ms per il DNS + 3 * 60 ms per il 3-way handshake TCP e la chiusura FIN)."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 5.1-5.2 / Kurose-Ross Cap. 2.2-2.4",
      "explanation": [
        "La risoluzione DNS richiede RTT_0 (client &lt;-&gt; Local DNS) più la somma dei 3 RTT iterativi: 5 + 30 + 40 + 50 = 125 ms. Ottenuto l'IP, il trasferimento del singolo oggetto piccolo via HTTP/1.0 richiede 2 RTT_w (1 RTT per SYN/SYN-ACK e 1 RTT per ACK+HTTP GET/Risposta HTTP): 2 * 60 = 120 ms. Il tempo totale è 125 + 120 = 245 ms."
      ],
      "wrongReasons": {
        "a": "Considera un solo RTT_w (60 ms) verso il server Web, dimenticando l'RTT necessario per l'handshake TCP iniziale.",
        "c": "Anche se RTT_0 = 5 ms è piccolo, il testo fornisce esplicitamente il suo valore e va sommato al ritardo DNS.",
        "d": "L'HTTP GET viene inviato in piggybacking sul terzo segmento (ACK) del 3-way handshake, quindi servono 2 RTT_w (non 3) per ricevere l'oggetto."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 493,
      "title": "Formato e sezioni del messaggio DNS (RFC 1035)",
      "topic": "applicazione",
      "question": "Nel protocollo DNS (RFC 1035), sia le query sia le risposte condividono lo stesso formato di messaggio. Quale affermazione descrive correttamente l'intestazione a 12 byte e le sezioni del messaggio DNS?",
      "options": [
        {
          "origKey": "a",
          "text": "Le query DNS hanno un formato binario compatto, mentre le risposte DNS utilizzano sempre documenti XML incapsulati in TCP."
        },
        {
          "origKey": "b",
          "text": "I messaggi DNS sono interamente testuali in formato ASCII simile a HTTP, con righe separate da CRLF e senza campi binari a lunghezza fissa."
        },
        {
          "origKey": "c",
          "text": "L'intestazione contiene solo l'indirizzo IP sorgente e il TTL del record richiesto, mentre il tipo di record è codificato nel numero di porta UDP."
        },
        {
          "origKey": "d",
          "text": "L'intestazione contiene un campo Identification (16 bit) per abbinare risposte e richieste, vari flag (Query/Reply, Authoritative, Recursion Desired/Available) e 4 contatori per le sezioni Questions, Answers, Authority e Additional."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 1035 Sec. 4.1 / Slide 5.1 (Livello Applicazione)",
      "explanation": [
        "Ogni messaggio DNS inizia con un header binario fisso di 12 byte: Identification (16 bit), Flags (16 bit, tra cui QR, AA, RD, RA), e quattro contatori a 16 bit (QDCOUNT, ANCOUNT, NSCOUNT, ARCOUNT) che indicano il numero di voci presenti nelle sezioni Questions, Answers, Authority e Additional."
      ],
      "wrongReasons": {
        "a": "Query e risposte DNS usano esattamente lo stesso formato binario definito dalla RFC 1035, non XML.",
        "b": "A differenza di HTTP e SMTP, il DNS utilizza messaggi binari compatti per minimizzare l'overhead e rientrare in un singolo datagramma UDP.",
        "c": "Gli indirizzi IP appartengono all'header IP e il tipo di record (A, MX, NS, ecc.) è codificato nel campo QTYPE/TYPE dentro il messaggio DNS, non nella porta UDP (sempre 53)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 494,
      "title": "Ruolo dei Glue Record nella sezione Additional DNS",
      "topic": "applicazione",
      "question": "Quando un server TLD (es. per il dominio .it) risponde a una query per www.unipd.it indicando che il server autoritativo è dns1.unipd.it (record NS nella sezione Authority), perché è indispensabile includere anche un 'Glue Record' (record A) nella sezione Additional?",
      "options": [
        {
          "origKey": "a",
          "text": "Per evitare una dipendenza circolare (deadlock): poiché dns1.unipd.it appartiene allo stesso dominio unipd.it, il resolver non potrebbe risolverne l'IP senza già conoscere l'IP di dns1.unipd.it."
        },
        {
          "origKey": "b",
          "text": "Per cifrare la comunicazione successiva tra il Local DNS Server e il server autoritativo."
        },
        {
          "origKey": "c",
          "text": "Perché lo standard DNS vieta di inviare record NS senza allegare l'intero contenuto della zona del dominio."
        },
        {
          "origKey": "d",
          "text": "Per indicare al browser del client l'indirizzo IP della pagina Web www.unipd.it evitando di contattare il server autoritativo."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1034 / RFC 1035 / Kurose-Ross Cap. 2.4",
      "explanation": [
        "Se il nameserver autoritativo di un dominio risiede all'interno del dominio stesso (in-bailiwick, es. dns1.unipd.it per unipd.it), il resolver entrerebbe in un ciclo infinito tentando di risolvere dns1.unipd.it. Il server padre (TLD) rompe la circolarità fornendo l'indirizzo IP di dns1.unipd.it come Glue Record nella sezione Additional."
      ],
      "wrongReasons": {
        "b": "Il Glue Record è un normale record A/AAAA in chiaro e non svolge funzioni crittografiche.",
        "c": "Un referral non invia mai l'intera zona del dominio, ma solo i record NS delegati e gli eventuali Glue Record necessari.",
        "d": "Il Glue Record fornisce l'IP del nameserver autoritativo (dns1.unipd.it), non dell'host finale www.unipd.it."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 495,
      "title": "Bilanciamento del carico tramite DNS (Round-Robin)",
      "topic": "applicazione",
      "question": "Oltre alla traduzione hostname-IP, il DNS viene comunemente utilizzato per la distribuzione del carico (Load Distribution) tra server Web replicati. Come funziona questa tecnica?",
      "options": [
        {
          "origKey": "a",
          "text": "A un singolo nome canonico vengono associati più record A con indirizzi IP diversi; il server DNS risponde con l'insieme degli IP ruotandone l'ordine (round-robin) a ogni query, e i client contattano tipicamente il primo indirizzo della lista."
        },
        {
          "origKey": "b",
          "text": "Il server DNS autoritativo misura in tempo reale l'utilizzo della CPU di ciascun server Web e riscrive gli indirizzi IP nei pacchetti TCP già attivi."
        },
        {
          "origKey": "c",
          "text": "Il DNS divide ogni file richiesto in più frammenti e li invia contemporaneamente da server diversi al client tramite porta 53."
        },
        {
          "origKey": "d",
          "text": "Il client invia la richiesta HTTP a tutti gli indirizzi IP elencati nei record NS e tiene solo la risposta più veloce."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 1794 / Slide 5.1 (Livello Applicazione) / Kurose-Ross Cap. 2.4",
      "explanation": [
        "Per distribuire il traffico tra più repliche di un sito ad alto traffico, il DNS associa più record A (indirizzi IP distinti) allo stesso hostname. Ad ogni risposta il server DNS permuta ciclicamente l'ordine dei record: poiché i client usano normalmente il primo IP restituito, le nuove connessioni si ripartiscono equamente tra le repliche."
      ],
      "wrongReasons": {
        "b": "Il DNS non interviene mai su connessioni TCP già instaurate né riscrive i pacchetti in transito.",
        "c": "Il DNS gestisce solo la risoluzione dei nomi, non il trasferimento o la frammentazione dei contenuti applicativi.",
        "d": "I record NS identificano i server DNS del dominio, non i server Web, e i client HTTP non aprono connessioni a tutti gli IP simultaneamente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 496,
      "title": "Attacco DNS Amplification (DRDoS) su UDP",
      "topic": "applicazione",
      "question": "Perché il protocollo DNS su UDP è particolarmente vulnerabile agli attacchi di tipo Reflected/Amplified DDoS (DNS Amplification)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché UDP richiede un 3-way handshake che satura la memoria dei router di dorsale."
        },
        {
          "origKey": "b",
          "text": "Perché UDP non verifica l'indirizzo IP sorgente tramite handshake: un attaccante può inviare brevi query (es. ANY/DNSSEC) con IP sorgente falsificato (spoofed) pari a quello della vittima verso open resolver, che inviano alla vittima risposte molto più grandi della richiesta."
        },
        {
          "origKey": "c",
          "text": "Perché i server DNS ritrasmettono automaticamente ogni pacchetto UDP in broadcast su tutta Internet se non ricevono un ACK HTTP."
        },
        {
          "origKey": "d",
          "text": "Perché il campo TTL del DNS permette all'attaccante di far ciclare all'infinito un singolo pacchetto IP tra due server autoritativi."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 5358 / Sicurezza DNS",
      "explanation": [
        "In UDP non esiste alcun handshake che confermi l'identità del mittente. Un attaccante può quindi falsificare l'IP sorgente impostando quello della vittima e inviare piccole query DNS (60-70 byte) a molti open resolver: le risposte (spesso > 3000 byte con EDNS0/DNSSEC) vengono riflesse e amplificate verso la vittima, saturandone la banda."
      ],
      "wrongReasons": {
        "a": "UDP è un protocollo connectionless e non esegue alcun 3-way handshake (caratteristica di TCP).",
        "c": "I server DNS non usano broadcast su Internet né attendono ACK HTTP.",
        "d": "Il TTL di un record DNS indica il tempo di permanenza in cache (in secondi), distinto dal TTL del pacchetto IP che invece previene i loop di routing."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 497,
      "title": "Sicurezza e idempotenza dei metodi HTTP",
      "topic": "applicazione",
      "question": "Secondo la specifica HTTP (RFC 9110), qual è la differenza tra un metodo 'sicuro' (safe) e un metodo 'idempotente', e quale classificazione è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Un metodo sicuro (es. GET, HEAD) non modifica lo stato delle risorse sul server; un metodo idempotente (es. GET, PUT, DELETE) produce lo stesso stato finale sul server sia se eseguito una volta sia se ripetuto più volte; POST non è né sicuro né idempotente."
        },
        {
          "origKey": "b",
          "text": "POST è sia sicuro sia idempotente, mentre GET non è idempotente perché aggiorna i contatori di accesso sul server."
        },
        {
          "origKey": "c",
          "text": "Un metodo sicuro usa sempre HTTPS (TLS); un metodo idempotente usa sempre HTTP/2."
        },
        {
          "origKey": "d",
          "text": "Tutti i metodi HTTP sono idempotenti per definizione, poiché HTTP è un protocollo stateless."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9110 Sec. 9.2 / Slide 5.2 (HTTP)",
      "explanation": [
        "Un metodo è 'safe' se è di sola lettura (GET, HEAD). È 'idempotente' se l'invio ripetuto della stessa richiesta ha lo stesso effetto sullo stato del server di una singola esecuzione (GET, HEAD, PUT, DELETE). POST invece può creare una nuova risorsa o eseguire una nuova transazione a ogni invio, quindi non è né sicuro né idempotente."
      ],
      "wrongReasons": {
        "b": "È l'opposto: GET è sicuro e idempotente, mentre POST non è né sicuro né idempotente.",
        "c": "La sicurezza semantica di un metodo HTTP riguarda l'assenza di effetti collaterali sullo stato delle risorse, non la cifratura TLS.",
        "d": "Essere stateless significa che il protocollo non conserva stato di sessione tra richieste, ma le richieste possono comunque modificare lo stato delle risorse sul server (es. POST)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 498,
      "title": "Funzionamento e casi d'uso del metodo HTTP HEAD",
      "topic": "applicazione",
      "question": "Nel protocollo HTTP, come risponde un server Web quando riceve una richiesta con metodo HEAD anziché GET?",
      "options": [
        {
          "origKey": "a",
          "text": "Restituisce esclusivamente i primi 1024 byte del file richiesto per permetterne l'anteprima rapida."
        },
        {
          "origKey": "b",
          "text": "Restituisce la Status Line e tutti gli header HTTP che restituirebbe a una GET equivalente, ma omette completamente il corpo del messaggio (message body)."
        },
        {
          "origKey": "c",
          "text": "Invia solo il codice di stato 200 OK senza alcuno header HTTP e chiude immediatamente la connessione TCP."
        },
        {
          "origKey": "d",
          "text": "Modifica gli header della risorsa memorizzata sul server sostituendoli con quelli inviati dal client."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9110 Sec. 9.3.2 / Slide 5.2 (HTTP)",
      "explanation": [
        "Il metodo HEAD richiede i soli metadati di una risorsa: il server genera la stessa Status Line e gli stessi header (es. Content-Length, Content-Type, Last-Modified, ETag) di una richiesta GET, ma non trasmette il body. È ideale per debugging, verifica di link o controllo della dimensione e freschezza di una risorsa."
      ],
      "wrongReasons": {
        "a": "HEAD non restituisce una porzione del body (per quello esiste l'header Range con GET), ma zero byte di body.",
        "c": "Lo scopo di HEAD è proprio ricevere gli header di risposta; inoltre su HTTP/1.1 persistente non obbliga a chiudere la connessione TCP.",
        "d": "HEAD è un metodo di sola lettura (safe) e non modifica mai la risorsa sul server."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 499,
      "title": "Differenza tra codici HTTP 301, 302 e 304",
      "topic": "applicazione",
      "question": "All'interno della classe 3xx dei codici di stato HTTP, quale affermazione distingue correttamente 301 Moved Permanently, 302 Found e 304 Not Modified?",
      "options": [
        {
          "origKey": "a",
          "text": "301 e 302 indicano errori di sintassi nell'URL, mentre 304 indica che il server è temporaneamente sovraccarico."
        },
        {
          "origKey": "b",
          "text": "304 obbliga il browser a svuotare completamente la propria cache locale e riscaricare tutti gli oggetti della pagina."
        },
        {
          "origKey": "c",
          "text": "301 reindirizza solo su HTTP/1.1, 302 solo su HTTP/2 e 304 solo quando si utilizza un server Proxy trasparente."
        },
        {
          "origKey": "d",
          "text": "301 indica un reindirizzamento permanente verso il nuovo URL nell'header Location (cacheabile), 302 indica un reindirizzamento temporaneo, mentre 304 conferma a un Conditional GET che la copia in cache è ancora valida e omette il body."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9110 Sec. 15.4 / Slide 5.2 (HTTP)",
      "explanation": [
        "I codici 301 e 302 istruiscono il client a recuperare la risorsa dall'URI indicato nell'header Location (rispettivamente in modo permanente o temporaneo). Il codice 304 Not Modified viene invece restituito in risposta a un Conditional GET quando la risorsa non è cambiata, consentendo al client/cache di riusare la copia locale senza ritrasmettere il body."
      ],
      "wrongReasons": {
        "a": "Gli errori di sintassi sono 400 Bad Request e il sovraccarico del server è 503 Service Unavailable.",
        "b": "È l'esatto opposto: 304 conferma che la copia in cache è ancora aggiornata e utilizzabile.",
        "c": "Tutti e tre i codici sono indipendenti dalla versione di HTTP e funzionano sia con cache del browser sia con proxy."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 500,
      "title": "Distinzione tra errori HTTP 401, 403, 404 e 503",
      "topic": "applicazione",
      "question": "Un client HTTP riceve dal server una risposta con codice di stato 403 Forbidden invece di 401 Unauthorized. Qual è la differenza semantica precisa tra i due codici secondo RFC 9110?",
      "options": [
        {
          "origKey": "a",
          "text": "401 indica che il server è in manutenzione, mentre 403 indica che la risorsa richiesta non esiste sul filesystem del server."
        },
        {
          "origKey": "b",
          "text": "401 indica che mancano (o non sono valide) le credenziali di autenticazione per accedere alla risorsa; 403 indica che il server ha compreso la richiesta ma rifiuta di autorizzarla (permessi insufficienti), indipendentemente dall'autenticazione."
        },
        {
          "origKey": "c",
          "text": "401 e 403 sono sinonimi perfetti introdotti rispettivamente in HTTP/1.0 e HTTP/1.1."
        },
        {
          "origKey": "d",
          "text": "403 significa che la versione di HTTP usata dal client non è supportata, mentre 401 segnala un timeout del gateway."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9110 Sec. 15.5 / Slide 5.2 (HTTP)",
      "explanation": [
        "Nonostante il nome storico 'Unauthorized', il codice 401 segnala un fallimento di autenticazione (identità sconosciuta o credenziali mancanti, accompagnato dall'header WWW-Authenticate). Il codice 403 Forbidden segnala invece un diniego di autorizzazione: anche autenticandosi nuovamente, il client non ha il permesso di accedere alla risorsa."
      ],
      "wrongReasons": {
        "a": "La manutenzione/sovraccarico corrisponde a 503 Service Unavailable e la risorsa inesistente a 404 Not Found.",
        "c": "Hanno significati distinti (autenticazione vs autorizzazione) e coesistono in tutte le versioni di HTTP.",
        "d": "La versione HTTP non supportata è 505 HTTP Version Not Supported e il timeout del gateway è 504 Gateway Timeout."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 501,
      "title": "Obbligatorietà dell'header Host in HTTP/1.1",
      "topic": "applicazione",
      "question": "Perché nel protocollo HTTP/1.1 l'header 'Host:' è l'unico campo d'intestazione strettamente obbligatorio in ogni richiesta inviata dal client (pena risposta 400 Bad Request)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché HTTP/1.1 non utilizza il protocollo IP sottostante e necessita del nome host per instradare il pacchetto nei router."
        },
        {
          "origKey": "b",
          "text": "Per negoziare automaticamente l'aggiornamento della connessione TCP a TLS 1.3."
        },
        {
          "origKey": "c",
          "text": "Per comunicare al server l'indirizzo IP privato del client dietro NAT."
        },
        {
          "origKey": "d",
          "text": "Per consentire il Virtual Hosting basato su nome: un singolo server con un solo indirizzo IP può ospitare più siti Web con domini diversi e distinguere a quale dominio è destinata la richiesta."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9112 Sec. 3.2 / Slide 5.2 (HTTP)",
      "explanation": [
        "Nella Request Line HTTP viene tipicamente indicato solo il percorso relativo (es. GET /index.html HTTP/1.1). Quando più domini condividono lo stesso indirizzo IP pubblico (Name-based Virtual Hosting), l'header Host: www.dominio.it permette al Web server (o al reverse proxy) di selezionare il sito corretto."
      ],
      "wrongReasons": {
        "a": "HTTP/1.1 opera sempre sopra TCP/IP; i router instradano i pacchetti usando l'header IP, non l'header HTTP Host.",
        "b": "L'header Host non esegue alcuna negoziazione crittografica TLS.",
        "c": "L'header Host contiene il nome di dominio (e opzionalmente la porta) del server destinatario, non l'IP del client."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 502,
      "title": "Pipelining HTTP/1.1 e Head-of-Line Blocking applicativo",
      "topic": "applicazione",
      "question": "In HTTP/1.1 con connessione persistente e pipelining attivo, un client può inviare più richieste consecutive senza attendere le risposte precedenti. Quale problema architetturale ne ha tuttavia limitato drasticamente l'adozione nei browser moderni?",
      "options": [
        {
          "origKey": "a",
          "text": "Il pipelining richiede una connessione TCP separata per ogni richiesta, annullando i benefici della persistenza."
        },
        {
          "origKey": "b",
          "text": "Il pipelining funziona esclusivamente con il protocollo UDP e non è compatibile con TCP."
        },
        {
          "origKey": "c",
          "text": "Il pipelining impedisce l'utilizzo dei Cookie e del metodo Conditional GET."
        },
        {
          "origKey": "d",
          "text": "Le risposte devono essere restituite dal server rigorosamente nello stesso ordine FIFO delle richieste: una singola richiesta lenta o un oggetto molto grande blocca tutte le risposte successive già pronte (HTTP Head-of-Line Blocking)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9112 Sec. 9.3.2 / Slide 5.2 (HTTP)",
      "explanation": [
        "Poiché HTTP/1.1 non dispone di identificatori di stream per associare in modo disordinato risposte e richieste su una stessa connessione TCP, il server deve inviare le risposte in stretto ordine FIFO. Se la prima richiesta richiede un'elaborazione lunga o trasferisce un file enorme, tutte le risposte successive restano accodate (Head-of-Line Blocking applicativo)."
      ],
      "wrongReasons": {
        "a": "Al contrario, il pipelining invia più richieste sulla stessa singola connessione TCP persistente.",
        "b": "HTTP/1.1 opera esclusivamente su TCP, non su UDP.",
        "c": "Cookie e Conditional GET sono del tutto compatibili con il pipelining."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 503,
      "title": "Calcolo RTT totale in HTTP/1.0 non persistente sequenziale",
      "topic": "applicazione",
      "question": "Un browser scarica una pagina Web composta da un file HTML base e 10 immagini referenziate, tutte ospitate sullo stesso server. Utilizzando HTTP/1.0 non persistente senza connessioni parallele e trascurando i tempi di trasmissione e la risoluzione DNS, quanti RTT sono necessari per scaricare l'intera pagina?",
      "options": [
        {
          "origKey": "a",
          "text": "11 RTT (1 RTT per ciascun oggetto)."
        },
        {
          "origKey": "b",
          "text": "12 RTT (1 RTT per TCP + 11 RTT per gli oggetti)."
        },
        {
          "origKey": "c",
          "text": "20 RTT (2 RTT per ciascuna delle 10 immagini, poiché l'HTML viaggia nel SYN-ACK)."
        },
        {
          "origKey": "d",
          "text": "22 RTT (2 RTT per l'HTML base + 10 * 2 RTT per le 10 immagini, aprendo una nuova connessione TCP per ogni oggetto)."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 5.2 (HTTP) / Kurose-Ross Cap. 2.2.2",
      "explanation": [
        "In HTTP/1.0 non persistente senza parallelismo, ogni singolo oggetto (l'HTML base più ciascuna delle 10 immagini, per un totale di 11 oggetti) richiede una connessione TCP dedicata: 1 RTT per l'handshake TCP + 1 RTT per la richiesta/risposta HTTP = 2 RTT per oggetto. Quindi 11 * 2 = 22 RTT."
      ],
      "wrongReasons": {
        "a": "Dimentica 1 RTT per ogni handshake TCP necessario a stabilire le 11 connessioni distinte.",
        "b": "12 RTT corrisponde invece al caso HTTP/1.1 persistente senza pipelining (una sola connessione TCP per tutti gli 11 oggetti).",
        "c": "Il file HTML non viaggia mai nel segmento SYN-ACK; richiede anch'esso 2 RTT (1 per TCP + 1 per GET/risposta)."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 504,
      "title": "Calcolo RTT in HTTP/1.0 con connessioni TCP parallele",
      "topic": "applicazione",
      "question": "Si consideri nuovamente una pagina Web composta da un file HTML base e 10 immagini sullo stesso server. Il browser utilizza HTTP/1.0 non persistente ma può aprire al massimo M = 5 connessioni TCP parallele contemporaneamente. Trascurando i tempi di trasmissione e il DNS, quanti RTT servono in totale?",
      "options": [
        {
          "origKey": "a",
          "text": "12 RTT (2 RTT per l'HTML base + 10 RTT per le immagini)."
        },
        {
          "origKey": "b",
          "text": "4 RTT (2 RTT per l'HTML base + 2 RTT per tutte e 10 le immagini contemporaneamente)."
        },
        {
          "origKey": "c",
          "text": "6 RTT (2 RTT per scaricare l'HTML base + 2 batch da 5 connessioni parallele da 2 RTT ciascuno)."
        },
        {
          "origKey": "d",
          "text": "5 RTT (1 RTT per l'HTML + 4 RTT per le immagini)."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 5.2 (HTTP) / Kurose-Ross Cap. 2.2.2",
      "explanation": [
        "Prima il browser deve scaricare il file HTML base per scoprire gli URL delle 10 immagini (2 RTT). Successivamente può aprire M = 5 connessioni TCP parallele per scaricare le prime 5 immagini (2 RTT) e poi un secondo batch di 5 connessioni parallele per le restanti 5 immagini (altri 2 RTT). In totale: 2 + 2 + 2 = 6 RTT."
      ],
      "wrongReasons": {
        "a": "12 RTT ignora il parallelismo e corrisponde invece a HTTP/1.1 persistente sequenziale.",
        "b": "Con M = 5 connessioni parallele non è possibile scaricare 10 immagini in un unico batch: occorrono ceil(10/5) = 2 batch.",
        "d": "L'HTML base in HTTP/1.0 richiede 2 RTT (handshake TCP + GET/risposta), non 1 RTT."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 505,
      "title": "Confronto RTT in HTTP/1.1 persistente con e senza pipelining",
      "topic": "applicazione",
      "question": "Una pagina Web è composta da un file HTML base e 10 immagini ospitate sullo stesso server. Usando una singola connessione TCP persistente HTTP/1.1 e trascurando i tempi di trasmissione e il DNS, quanti RTT occorrono rispettivamente SENZA pipelining e CON pipelining?",
      "options": [
        {
          "origKey": "a",
          "text": "22 RTT senza pipelining e 12 RTT con pipelining."
        },
        {
          "origKey": "b",
          "text": "12 RTT senza pipelining (1 TCP + 1 HTML + 10 immagini in serie) e 3 RTT con pipelining (1 TCP + 1 HTML + 1 RTT per le 10 richieste inviate in blocco)."
        },
        {
          "origKey": "c",
          "text": "11 RTT senza pipelining e 2 RTT con pipelining (poiché HTTP/1.1 elimina l'handshake TCP)."
        },
        {
          "origKey": "d",
          "text": "12 RTT in entrambi i casi, poiché la singola connessione TCP serializza comunque gli RTT."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 5.2 (HTTP) / Kurose-Ross Cap. 2.2.2",
      "explanation": [
        "Con una singola connessione TCP persistente l'handshake costa 1 RTT una sola volta, seguito da 1 RTT per scaricare l'HTML base. Senza pipelining le 10 immagini vengono richieste una dopo l'altra (10 RTT), totalizzando 1 + 1 + 10 = 12 RTT. Con pipelining tutte le 10 GET vengono spedite subito dopo aver parsato l'HTML, aggiungendo 1 solo RTT: 1 + 1 + 1 = 3 RTT."
      ],
      "wrongReasons": {
        "a": "22 RTT è il caso HTTP/1.0 non persistente senza connessioni parallele.",
        "c": "HTTP/1.1 opera sempre su TCP, quindi il primo RTT per il 3-way handshake è sempre presente.",
        "d": "Il pipelining consente di inviare le 10 richieste back-to-back senza attendere le risposte intermedie, riducendo da 10 RTT a 1 RTT l'attesa di rete."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 506,
      "title": "Impatto di una Web Cache sull'intensità di traffico",
      "topic": "applicazione",
      "question": "Una rete universitaria accede a Internet tramite un link di accesso da R = 15 Mbit/s. I client generano in media 15 richieste HTTP al secondo per oggetti di dimensione media L = 1 Mbit. Installando una Web Cache (Proxy HTTP) nella rete locale con un tasso di successo (hit rate) del 40%, come varia l'intensità di traffico I sul link di accesso verso Internet?",
      "options": [
        {
          "origKey": "a",
          "text": "Senza cache I = 1,0 (link saturo con ritardi divergenti); con la cache solo il 60% delle richieste attraversa il link di accesso, riducendo l'intensità di traffico a I = 0,6 e stabilizzando il ritardo di accodamento."
        },
        {
          "origKey": "b",
          "text": "Senza cache I = 0,4; con la cache I sale a 1,0 perché il proxy duplica tutte le richieste HTTP verso il server d'origine."
        },
        {
          "origKey": "c",
          "text": "L'intensità di traffico sul link di accesso scende a I = 0,4, pari esattamente al tasso di hit rate della cache."
        },
        {
          "origKey": "d",
          "text": "La Web Cache non modifica l'intensità di traffico sul link di accesso, ma raddoppia la velocità fisica del link portandola a 30 Mbit/s."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 5.2 (HTTP) / Kurose-Ross Cap. 2.2.5",
      "explanation": [
        "Senza cache il traffico medio verso Internet è 15 richieste/s * 1 Mbit = 15 Mbit/s su un link da 15 Mbit/s, ovvero intensità di traffico I = 15/15 = 1,0 (coda instabile). Con una cache locale al 40% di hit rate, il 40% delle richieste viene servito sulla LAN e solo il 60% (9 Mbit/s) attraversa il link di accesso: I = 9/15 = 0,6, abbattendo drasticamente il ritardo."
      ],
      "wrongReasons": {
        "b": "La cache riduce il traffico sul link esterno intercettando gli hit nella LAN, non lo aumenta.",
        "c": "Il 40% è la frazione servita localmente (hit); sul link di accesso passa la frazione complementare di miss (1 - 0,4 = 0,6).",
        "d": "Una cache applicativa non modifica la capacità fisica del link, bensì riduce il tasso medio di traffico che lo attraversa."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 507,
      "title": "Validazione cache HTTP con ETag e If-None-Match",
      "topic": "applicazione",
      "question": "Nel protocollo HTTP, quale vantaggio offre la validazione condizionale basata su 'ETag' / 'If-None-Match' rispetto a quella basata esclusivamente su 'Last-Modified' / 'If-Modified-Since'?",
      "options": [
        {
          "origKey": "a",
          "text": "ETag cifra il contenuto dell'oggetto in cache, mentre Last-Modified trasmette il file in chiaro."
        },
        {
          "origKey": "b",
          "text": "If-None-Match funziona solo su connessioni UDP, mentre If-Modified-Since funziona solo su TCP."
        },
        {
          "origKey": "c",
          "text": "ETag permette di evitare completamente l'invio di richieste HTTP al server d'origine anche dopo la scadenza del TTL."
        },
        {
          "origKey": "d",
          "text": "ETag identifica in modo univoco una specifica versione del contenuto (es. tramite hash), superando la risoluzione al secondo di Last-Modified e rilevando modifiche anche quando il timestamp non cambia o un file viene rigenerato identico."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9110 Sec. 8.8.3 / 13.1.2 / Slide 5.2 (HTTP)",
      "explanation": [
        "L'header Last-Modified ha una granularità di un solo secondo e può produrre falsi positivi/negativi se una risorsa cambia più volte al secondo o se il timestamp viene aggiornato senza cambiare i byte. L'ETag (Entity Tag) è un identificatore opaco (spesso un digest del contenuto) inviato dal client in If-None-Match per una validazione forte e precisa."
      ],
      "wrongReasons": {
        "a": "ETag non cifra il payload; è un'etichetta di versione inviata nell'header HTTP.",
        "b": "Entrambi sono header HTTP standard indipendenti dal livello di trasporto.",
        "c": "Come If-Modified-Since, anche If-None-Match richiede comunque una richiesta di validazione al server (che risponderà 304 o 200)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 508,
      "title": "Attributi di sicurezza dei Cookie HTTP",
      "topic": "applicazione",
      "question": "Nell'header HTTP 'Set-Cookie', a quale scopo vengono impostati gli attributi di sicurezza 'HttpOnly', 'Secure' e 'SameSite'?",
      "options": [
        {
          "origKey": "a",
          "text": "HttpOnly forza l'uso di HTTP/1.0 in chiaro; Secure abilita la compressione gzip; SameSite limita la dimensione massima del cookie a 4 KB."
        },
        {
          "origKey": "b",
          "text": "HttpOnly impedisce l'accesso al cookie da script JavaScript lato client (mitigando XSS); Secure ne consente l'invio solo su connessioni cifrate HTTPS; SameSite limita l'invio del cookie nelle richieste cross-site (mitigando CSRF)."
        },
        {
          "origKey": "c",
          "text": "Servono a sincronizzare automaticamente i cookie tra browser diversi installati sullo stesso sistema operativo."
        },
        {
          "origKey": "d",
          "text": "Consentono al server DNS di memorizzare lo stato della sessione utente insieme ai record A."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 6265bis / Slide 5.2 (HTTP)",
      "explanation": [
        "I cookie di sessione sono bersagli privilegiati di attacchi Web. L'attributo HttpOnly blocca la lettura via document.cookie (riducendo l'impatto di XSS), Secure impedisce la trasmissione su canali HTTP non cifrati e SameSite (Strict/Lax) controlla l'invio del cookie in contesti di terze parti, proteggendo da attacchi Cross-Site Request Forgery (CSRF)."
      ],
      "wrongReasons": {
        "a": "HttpOnly non significa 'HTTP in chiaro', ma 'accessibile solo tramite richieste HTTP e non da API JavaScript del DOM'.",
        "c": "I cookie sono isolati per profilo/browser e questi attributi non effettuano sincronizzazione.",
        "d": "Il DNS non gestisce né memorizza mai cookie HTTP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 509,
      "title": "Invio di parametri form via HTTP GET vs HTTP POST",
      "topic": "applicazione",
      "question": "Quando un utente compila un modulo (form) su una pagina Web, qual è la differenza tecnica tra l'invio dei dati tramite metodo GET e tramite metodo POST?",
      "options": [
        {
          "origKey": "a",
          "text": "GET cifra automaticamente i parametri inseriti dall'utente, mentre POST li trasmette sempre in formato binario non leggibile."
        },
        {
          "origKey": "b",
          "text": "GET invia i parametri codificati nella query string dell'URL (Request Line) con corpo vuoto; POST inserisce i dati nel corpo del messaggio (entity body) della richiesta HTTP."
        },
        {
          "origKey": "c",
          "text": "POST non utilizza gli header HTTP, mentre GET richiede obbligatoriamente l'header Content-Length."
        },
        {
          "origKey": "d",
          "text": "GET può inviare solo dati testuali ASCII, mentre POST può inviare dati solo attraverso una seconda connessione TCP su porta 20."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9110 Sec. 9.3.1-9.3.3 / Slide 5.2 (HTTP)",
      "explanation": [
        "Con GET i parametri del form vengono accodati all'URI dopo il carattere '?' (es. /search?q=reti&lang=it), risultando visibili nella barra indirizzi, nella cronologia e nei log dei server. Con POST i parametri viaggiano invece nel body della richiesta HTTP (descritti da Content-Type e Content-Length), consentendo payload arbitrariamente grandi e operazioni non idempotenti."
      ],
      "wrongReasons": {
        "a": "Né GET né POST cifrano i dati da soli: la cifratura dipende unicamente dall'uso di HTTPS (TLS).",
        "c": "Entrambi i metodi utilizzano header HTTP; anzi, Content-Length è tipicamente richiesto in POST (che ha un body) e non in GET.",
        "d": "POST usa la stessa connessione TCP HTTP (porta 80/443); la porta 20 è tipica della connessione dati di FTP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 510,
      "title": "Framing binario in HTTP/2 (RFC 9113)",
      "topic": "applicazione",
      "question": "A differenza di HTTP/1.1 che utilizza messaggi testuali ASCII delimitati da CRLF, HTTP/2 introduce un 'binary framing layer'. Qual è il principale vantaggio architetturale di questa scelta?",
      "options": [
        {
          "origKey": "a",
          "text": "Rende il parsing più efficiente, compatto e meno soggetto ad ambiguità/attacchi di parsing, consentendo di suddividere messaggi in frame binari (HEADERS, DATA, ecc.) e multiplarli in modo interlacciato su più stream sulla stessa connessione TCP."
        },
        {
          "origKey": "b",
          "text": "Permette di abbandonare completamente i metodi GET/POST e i codici di stato come 200 e 404."
        },
        {
          "origKey": "c",
          "text": "Elimina la necessità di cifratura TLS perché il formato binario non è leggibile ad occhio nudo."
        },
        {
          "origKey": "d",
          "text": "Consente di trasmettere pacchetti HTTP/2 direttamente dentro frame Ethernet senza intestazioni IP e TCP."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9113 Sec. 4 / Slide 5.2 (HTTP)",
      "explanation": [
        "HTTP/2 mantiene invariata la semantica HTTP (metodi, URI, header, status code), ma incapsula i messaggi in frame binari tipizzati e associati a uno Stream Identifier. Ciò consente un parsing deterministico e veloce, nonché la multiplazione bidirezionale di molti stream contemporanei su una singola connessione TCP."
      ],
      "wrongReasons": {
        "b": "La semantica di HTTP (metodi, codici di stato, header) resta pienamente preservata in HTTP/2.",
        "c": "Il formato binario non offre alcuna sicurezza crittografica; nei browser HTTP/2 viene anzi negoziato praticamente sempre su TLS (h2 via ALPN).",
        "d": "HTTP/2 opera comunque sopra TCP/IP (tipicamente con TLS)."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 511,
      "title": "Compressione degli header HPACK in HTTP/2",
      "topic": "applicazione",
      "question": "In HTTP/1.1 gli header testuali (come User-Agent, Cookie, Accept) vengono ripetuti in chiaro a ogni richiesta, generando notevole overhead. Come risolve questo problema HTTP/2 tramite HPACK?",
      "options": [
        {
          "origKey": "a",
          "text": "Eliminando completamente il supporto ai Cookie e agli header personalizzati."
        },
        {
          "origKey": "b",
          "text": "Applicando l'algoritmo gzip all'intero pacchetto TCP inclusi gli indirizzi IP."
        },
        {
          "origKey": "c",
          "text": "Mantenendo una tabella statica di header comuni e una tabella dinamica sincronizzata tra client e server, così da sostituire header ripetuti con brevi indici numerici e comprimere i valori tramite codifica di Huffman."
        },
        {
          "origKey": "d",
          "text": "Inviando gli header su una connessione UDP parallela separata dalla connessione TCP dei dati."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 7541 (HPACK) / Slide 5.2 (HTTP)",
      "explanation": [
        "HPACK (RFC 7541) comprime gli header HTTP/2 mediante tre meccanismi: una tabella statica predefinita per le coppie nome-valore più frequenti, una tabella dinamica FIFO aggiornata durante la connessione per gli header ripetuti (come Cookie o Authorization), e la codifica statica di Huffman per i campi letterali (evitando vulnerabilità di tipo CRIME tipiche di gzip/DEFLATE su TLS)."
      ],
      "wrongReasons": {
        "a": "HTTP/2 supporta integralmente Cookie e header personalizzati.",
        "b": "HPACK non usa gzip (che fu scartato per l'attacco crittografico CRIME) e non comprime header TCP/IP.",
        "d": "In HTTP/2 sia i frame HEADERS sia i frame DATA viaggiano sulla stessa connessione TCP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 512,
      "title": "Prioritizzazione degli stream e Server Push in HTTP/2",
      "topic": "applicazione",
      "question": "Qual è lo scopo del meccanismo 'Server Push' introdotto nelle specifiche originali di HTTP/2 (RFC 7540 / 9113)?",
      "options": [
        {
          "origKey": "a",
          "text": "Forzare il client a svuotare la memoria RAM prima di scaricare oggetti multimediali di grandi dimensioni."
        },
        {
          "origKey": "b",
          "text": "Permettere al server di aprire autonomamente una connessione TCP verso il browser dell'utente anche quando il browser è chiuso."
        },
        {
          "origKey": "c",
          "text": "Consentire al server di inviare proattivamente al client risorse secondarie (es. fogli di stile CSS o script JS) associate a una richiesta HTML prima che il client le richieda esplicitamente, annunciandole tramite un frame PUSH_PROMISE."
        },
        {
          "origKey": "d",
          "text": "Sostituire il protocollo SMTP per la consegna istantanea della posta elettronica verso i server di destinazione."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 9113 Sec. 8.4 / Slide 5.2 (HTTP)",
      "explanation": [
        "Con HTTP/2 Server Push, quando il server riceve la richiesta di una pagina HTML può anticipare l'invio di risorse che sa essere necessarie al rendering (CSS, JS), inviando prima un frame PUSH_PROMISE (così il client può rifiutarlo con RST_STREAM se possiede già la risorsa in cache) per risparmiare un RTT."
      ],
      "wrongReasons": {
        "a": "Non gestisce la memoria RAM del client.",
        "b": "Il Server Push avviene esclusivamente all'interno di una connessione HTTP/2 già aperta dal client in risposta a una sua richiesta.",
        "d": "Non ha alcuna relazione con il protocollo SMTP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 513,
      "title": "Head-of-Line Blocking residuo in HTTP/2 su TCP",
      "topic": "applicazione",
      "question": "HTTP/2 elimina l'Head-of-Line (HOL) Blocking a livello applicativo multiplando più stream indipendenti su una singola connessione TCP. Cosa accade però se nella rete viene perso un singolo segmento TCP contenente un frame dello Stream 1?",
      "options": [
        {
          "origKey": "a",
          "text": "Poiché TCP garantisce la consegna ordinata di un unico flusso di byte, lo stack TCP del ricevitore blocca nel buffer di ricezione tutti i segmenti successivi (anche se appartengono agli Stream 2, 3 e 4) finché il segmento perso non viene ritrasmesso e ricevuto."
        },
        {
          "origKey": "b",
          "text": "Lo stack HTTP/2 consegna immediatamente i frame degli Stream 2, 3 e 4 all'applicazione, mentre TCP ritrasmette in parallelo solo lo Stream 1."
        },
        {
          "origKey": "c",
          "text": "Il protocollo HTTP/2 apre automaticamente una connessione UDP di backup per lo Stream 1."
        },
        {
          "origKey": "d",
          "text": "La connessione TCP viene resettata con un flag RST e tutti gli stream devono ricominciare dall'inizio."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9113 / Slide 5.2 (HTTP) / Kurose-Ross Cap. 2.2",
      "explanation": [
        "TCP non conosce la nozione di stream applicativi HTTP/2: vede un singolo flusso continuo di byte ordinati. La perdita di un solo pacchetto TCP blocca la consegna al livello applicativo di tutti i dati arrivati successivamente finché non avviene il recupero tramite ritrasmissione TCP, reintroducendo l'HOL Blocking a livello di trasporto (motivo principale della nascita di QUIC/HTTP/3)."
      ],
      "wrongReasons": {
        "b": "Lo stack TCP del sistema operativo non consegna i byte fuori ordine all'applicazione, quindi HTTP/2 non può leggere nemmeno i frame degli altri stream arrivati nei pacchetti successivi.",
        "c": "HTTP/2 opera esclusivamente su TCP e non effettua alcun fallback automatico su UDP.",
        "d": "Una normale perdita di pacchetto viene recuperata tramite ritrasmissione TCP, non provoca un RST."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 514,
      "title": "Handshake e trasporto in HTTP/3 su QUIC",
      "topic": "applicazione",
      "question": "Quale delle seguenti affermazioni descrive correttamente l'architettura di trasporto e la fase di instaurazione della connessione in HTTP/3 su QUIC (RFC 9000 / RFC 9114)?",
      "options": [
        {
          "origKey": "a",
          "text": "QUIC opera sopra TCP aggiungendo un ulteriore handshake di 2 RTT per garantire la cifratura."
        },
        {
          "origKey": "b",
          "text": "HTTP/3 rinuncia del tutto all'affidabilità e al controllo di congestione, affidandosi a UDP puro per massimizzare la velocità."
        },
        {
          "origKey": "c",
          "text": "QUIC opera sopra UDP (tipicamente porta 443), integra nativamente l'handshake crittografico TLS 1.3 con la negoziazione del trasporto riducendo l'avvio a 1-RTT (o 0-RTT su riconnessione) e implementa affidabilità e controllo di congestione in user-space."
        },
        {
          "origKey": "d",
          "text": "QUIC sostituisce il protocollo IP a livello di rete, richiedendo l'aggiornamento del firmware di tutti i router di Internet."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 9000 / RFC 9114 / Slide 5.2 (HTTP)",
      "explanation": [
        "QUIC è costruito sopra UDP (per attraversare senza ostacoli NAT e firewall esistenti), ma re-implementa affidabilità, controllo di flusso e controllo di congestione. Integrando TLS 1.3 nel proprio handshake iniziale, abbatte la latenza di setup a 1-RTT per nuove connessioni e 0-RTT per sessioni riprese (resumption)."
      ],
      "wrongReasons": {
        "a": "QUIC non opera sopra TCP ma sopra UDP, e riduce (non aumenta) il numero di RTT rispetto a TCP+TLS.",
        "b": "HTTP/3 mantiene piena affidabilità, controllo di congestione e cifratura obbligatoria, implementati all'interno di QUIC.",
        "d": "QUIC è incapsulato in pacchetti UDP/IP standard proprio per funzionare sull'infrastruttura di router esistente senza alcuna modifica."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 515,
      "title": "Eliminazione del TCP HOL Blocking mediante stream QUIC",
      "topic": "applicazione",
      "question": "In che modo HTTP/3 su QUIC elimina definitivamente il problema dell'Head-of-Line (HOL) Blocking a livello di trasporto che affliggeva HTTP/2 su TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "Disabilitando completamente le ritrasmissioni dei pacchetti persi."
        },
        {
          "origKey": "b",
          "text": "Gestendo la multiplazione degli stream direttamente nel livello di trasporto QUIC: ogni stream ha consegna ordinata indipendente, quindi la perdita di un pacchetto QUIC blocca solo gli stream i cui frame erano in quel pacchetto, senza fermare gli altri stream."
        },
        {
          "origKey": "c",
          "text": "Aprendo una connessione UDP separata su una porta diversa per ogni singolo oggetto HTML, CSS o immagine."
        },
        {
          "origKey": "d",
          "text": "Trasmettendo ogni pacchetto due volte contemporaneamente su percorsi IP diversi."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 9000 Sec. 2 / RFC 9114 / Slide 5.2 (HTTP)",
      "explanation": [
        "In QUIC gli stream sono entità native del protocollo di trasporto, non un'astrazione sovrapposta a un flusso monolitico di byte. Ogni stream possiede il proprio spazio di offset: se un pacchetto QUIC contenente dati dello stream A viene perso, i pacchetti successivi contenenti dati degli stream B e C vengono comunque decifrati e consegnati subito all'applicazione."
      ],
      "wrongReasons": {
        "a": "QUIC garantisce consegna affidabile ritrasmettendo i frame persi.",
        "c": "Tutti gli stream di una sessione HTTP/3 condividono la stessa singola connessione QUIC (su un'unica coppia di porte UDP).",
        "d": "QUIC non duplica sistematicamente tutti i pacchetti."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 516,
      "title": "Connection Migration in QUIC tramite Connection ID",
      "topic": "applicazione",
      "question": "Uno smartphone sta scaricando un file tramite HTTP/3 su QUIC e passa improvvisamente dalla rete Wi-Fi domestica alla rete cellulare 5G, cambiando il proprio indirizzo IP sorgente. Come si comporta la sessione QUIC rispetto a una connessione TCP tradizionale?",
      "options": [
        {
          "origKey": "a",
          "text": "Come in TCP, la connessione QUIC si interrompe e deve ripetere da capo l'handshake crittografico."
        },
        {
          "origKey": "b",
          "text": "Il server HTTP/3 converte automaticamente la connessione in HTTP/1.0 per gestire la mobilità."
        },
        {
          "origKey": "c",
          "text": "QUIC invia un pacchetto ARP globale per mantenere il vecchio indirizzo IP Wi-Fi sulla rete 5G."
        },
        {
          "origKey": "d",
          "text": "Poiché QUIC identifica la connessione tramite un Connection ID (CID) a 64 bit (o variabile) indipendente dalla 4-tupla IP/porta, la sessione sopravvive al cambio di indirizzo IP (Connection Migration) senza interrompere il trasferimento."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9000 Sec. 9 (Connection Migration)",
      "explanation": [
        "Una connessione TCP è legata rigidamente alla 4-tupla (IP sorgente, porta sorgente, IP destinazione, porta destinazione): al cambio di rete/IP la connessione cade. QUIC disaccoppia invece l'identità della connessione dalla rete sottostante mediante un Connection ID esplicito nell'header QUIC, permettendo una migrazione trasparente previa validazione del nuovo percorso (PATH_CHALLENGE/PATH_RESPONSE)."
      ],
      "wrongReasons": {
        "a": "La sopravvivenza al cambio di IP/NAT rebinding è proprio uno dei vantaggi distintivi di QUIC rispetto a TCP.",
        "b": "Non avviene alcun downgrade a HTTP/1.0.",
        "c": "ARP funziona solo all'interno di una singola LAN locale e non può migrare un IP tra Wi-Fi e rete cellulare."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 517,
      "title": "Compressione degli header QPACK in HTTP/3",
      "topic": "applicazione",
      "question": "Perché HTTP/3 sostituisce lo schema di compressione degli header HPACK (usato in HTTP/2) con un nuovo schema chiamato QPACK (RFC 9204)?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché HPACK presupponeva la consegna strettamente ordinata di tutti i frame HEADERS su TCP; su QUIC gli stream possono arrivare fuori ordine, e l'uso diretto di HPACK avrebbe reintrodotto l'Head-of-Line Blocking per mantenere sincronizzata la tabella dinamica."
        },
        {
          "origKey": "b",
          "text": "Perché HPACK non supportava caratteri ASCII maiuscoli nei nomi degli header."
        },
        {
          "origKey": "c",
          "text": "Perché QPACK elimina completamente gli header HTTP sostituendoli con opzioni IPv6."
        },
        {
          "origKey": "d",
          "text": "Perché HPACK era un algoritmo proprietario non standardizzato dall'IETF."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 9204 (QPACK) / RFC 9114",
      "explanation": [
        "In HTTP/2 la tabella dinamica di HPACK viene aggiornata in modo strettamente sequenziale lungo il flusso TCP. In HTTP/3 gli stream QUIC sono indipendenti e possono arrivare in ordine arbitrario: QPACK gestisce quindi gli aggiornamenti della tabella dinamica tramite due stream unidirezionali dedicati (encoder/decoder) e riferimenti sicuri per evitare dipendenze bloccanti tra stream."
      ],
      "wrongReasons": {
        "b": "In entrambi HTTP/2 e HTTP/3 i nomi degli header sono convertiti in minuscolo; non è questo il motivo del passaggio a QPACK.",
        "c": "QPACK comprime gli stessi header HTTP, non li sposta nell'header IPv6.",
        "d": "HPACK è uno standard aperto IETF (RFC 7541)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 518,
      "title": "Sequenza dei comandi nel dialogo SMTP",
      "topic": "applicazione",
      "question": "Durante il trasferimento di un messaggio di posta elettronica tramite SMTP (RFC 5321) sulla porta TCP 25, qual è la sequenza corretta dei comandi inviati dal client SMTP dopo l'apertura della connessione TCP?",
      "options": [
        {
          "origKey": "a",
          "text": "HELO (o EHLO) -> MAIL FROM -> RCPT TO -> DATA -> corpo del messaggio terminato da &lt;CRLF&gt;.&lt;CRLF&gt; -> QUIT"
        },
        {
          "origKey": "b",
          "text": "GET -> AUTH -> SEND -> END -> CLOSE"
        },
        {
          "origKey": "c",
          "text": "USER -> PASS -> LIST -> RETR -> DELE -> QUIT"
        },
        {
          "origKey": "d",
          "text": "INVITE -> 200 OK -> ACK -> BYE"
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 5321 / Slide 5.3 (Cenni Altri Protocolli) / Kurose-Ross Cap. 2.3",
      "explanation": [
        "Dopo il saluto 220 del server, il client SMTP si presenta con HELO/EHLO, specifica il mittente (MAIL FROM:) e uno o più destinatari (RCPT TO:), avvia l'invio del messaggio con DATA (ricevendo risposta 354), trasmette intestazioni e corpo terminandoli con una riga contenente un singolo punto (&lt;CRLF&gt;.&lt;CRLF&gt;), e chiude con QUIT."
      ],
      "wrongReasons": {
        "b": "Questa sequenza di comandi non appartiene al protocollo SMTP.",
        "c": "USER, PASS, LIST, RETR, DELE e QUIT sono i comandi del protocollo di accesso POP3, non SMTP.",
        "d": "INVITE, 200 OK, ACK e BYE sono i messaggi di segnalazione del protocollo SIP."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 519,
      "title": "Confronto architetturale tra SMTP e HTTP",
      "topic": "applicazione",
      "question": "Confrontando il protocollo SMTP (posta elettronica) e il protocollo HTTP (Web), quale insieme di differenze è tecnicamente esatto?",
      "options": [
        {
          "origKey": "a",
          "text": "SMTP è un protocollo pull su UDP, mentre HTTP è un protocollo push su TCP."
        },
        {
          "origKey": "b",
          "text": "Entrambi trasferiscono ogni oggetto multimediale (es. immagini) in una risposta separata e richiedono connessioni non persistenti."
        },
        {
          "origKey": "c",
          "text": "SMTP è stateless e binario, mentre HTTP è stateful e limitato al solo testo ASCII a 7 bit."
        },
        {
          "origKey": "d",
          "text": "HTTP è prevalentemente un protocollo pull che incapsula ogni oggetto in un proprio messaggio di risposta, mentre SMTP è un protocollo push che inserisce tutti gli oggetti (testo e allegati codificati in ASCII 7-bit tramite MIME) in un unico messaggio."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 5.2-5.3 / Kurose-Ross Cap. 2.3.1",
      "explanation": [
        "Entrambi usano interazioni comando/risposta in ASCII su connessioni TCP persistenti, ma HTTP è fondamentalmente pull (il client preleva oggetti dal server, ciascuno nel proprio messaggio di risposta) mentre SMTP è push (il server mittente spinge il messaggio verso il server destinatario, raggruppando testo e allegati MIME in un unico messaggio ASCII 7-bit)."
      ],
      "wrongReasons": {
        "a": "Entrambi operano su TCP, e la direzione push/pull è esattamente invertita.",
        "b": "In SMTP tutti gli allegati viaggiano all'interno dello stesso messaggio email (multipart MIME) e SMTP usa connessioni persistenti.",
        "c": "HTTP è stateless e supporta payload binari nativi nel body, mentre SMTP (di base) è testuale ASCII 7-bit."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 520,
      "title": "Codifica Base64 in MIME e overhead dimensionale",
      "topic": "applicazione",
      "question": "Quando un client di posta elettronica allega un file binario (es. un documento PDF o un'immagine JPEG) di dimensione 3 Mbyte utilizzando le estensioni MIME con 'Content-Transfer-Encoding: base64', cosa accade alla dimensione dei dati trasmessi via SMTP?",
      "options": [
        {
          "origKey": "a",
          "text": "La dimensione si riduce del 25% grazie alla compressione integrata in Base64."
        },
        {
          "origKey": "b",
          "text": "La dimensione resta esattamente 3 Mbyte perché Base64 rimappa ogni byte 1-a-1."
        },
        {
          "origKey": "c",
          "text": "La dimensione raddoppia esattamente a 6 Mbyte perché ogni bit viene duplicato per rilevare errori su SMTP."
        },
        {
          "origKey": "d",
          "text": "La dimensione aumenta di circa il 33% (a circa 4 Mbyte), poiché Base64 trasforma ogni blocco di 3 byte (24 bit) in 4 caratteri stampabili ASCII a 7 bit (ciascuno codificante 6 bit)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 2045 / RFC 4648 / Slide 5.3 (Cenni Altri Protocolli)",
      "explanation": [
        "Per attraversare in sicurezza server SMTP progettati per testo ASCII a 7 bit, la codifica Base64 suddivide il flusso binario in gruppi di 6 bit (2^6 = 64 simboli ASCII sicuri). Di conseguenza 3 byte binari (24 bit) diventano 4 caratteri ASCII (32 bit), introducendo un overhead fisso di 4/3 (circa +33,3%, più i caratteri di fine riga)."
      ],
      "wrongReasons": {
        "a": "Base64 non è un algoritmo di compressione, bensì una codifica di rappresentazione che aumenta la dimensione.",
        "b": "Un mapping 1-a-1 non è possibile perché un byte ha 256 valori mentre l'alfabeto ASCII sicuro ne usa 64.",
        "c": "Il raddoppio (+100%) avviene con la codifica esadecimale (Base16), non con Base64 (+33%)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 521,
      "title": "Fasi e modalità operative del protocollo POP3",
      "topic": "applicazione",
      "question": "Nel protocollo di accesso alla posta POP3 (porta TCP 110, RFC 1939), come si articola una sessione e quando avviene l'effettiva cancellazione dei messaggi marcati con il comando DELE nella modalità 'download-and-delete'?",
      "options": [
        {
          "origKey": "a",
          "text": "POP3 non supporta la cancellazione dei messaggi dal server, ma solo la sincronizzazione di cartelle gerarchiche."
        },
        {
          "origKey": "b",
          "text": "Ogni messaggio viene cancellato istantaneamente dal server non appena il client invia il comando RETR, prima ancora che il trasferimento sia completato."
        },
        {
          "origKey": "c",
          "text": "La sessione prevede tre fasi (Authorization, Transaction, Update); i messaggi marcati con DELE durante la fase Transaction vengono rimossi fisicamente dal server solo al termine della sessione, nella fase Update dopo il comando QUIT."
        },
        {
          "origKey": "d",
          "text": "La sessione POP3 non prevede autenticazione perché sfrutta la connessione SMTP già autenticata."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 1939 / Slide 5.3 / Kurose-Ross Cap. 2.3.4",
      "explanation": [
        "POP3 progredisce in tre fasi: Authorization (USER/PASS), Transaction (LIST, RETR, DELE, RSET) e Update (dopo QUIT). La cancellazione è differita alla fase Update per proteggere l'utente: se la connessione cade prima di QUIT o se il client invia RSET, i messaggi marcati non vengono persi."
      ],
      "wrongReasons": {
        "a": "La gestione di cartelle gerarchiche lato server è propria di IMAP, non di POP3; POP3 invece nasce proprio con modalità download-and-delete.",
        "b": "Cancellare il messaggio prima del completamento del download causerebbe la perdita definitiva dell'email in caso di caduta della rete.",
        "d": "POP3 richiede una propria fase di autenticazione (Authorization) sulla porta 110 (o 995 con TLS)."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 522,
      "title": "Consegna asincrona e coda in uscita in SMTP",
      "topic": "applicazione",
      "question": "Quando lo User Agent di Alice invia un'email a Bob, ma il mail server di destinazione di Bob è temporaneamente irraggiungibile (offline), come gestisce la situazione il protocollo SMTP?",
      "options": [
        {
          "origKey": "a",
          "text": "Lo User Agent di Alice rimane bloccato fino al ritorno online del server di Bob, ritentando la connessione TCP ogni secondo."
        },
        {
          "origKey": "b",
          "text": "Il mail server di Alice accetta il messaggio, lo inserisce nella propria coda in uscita (message queue) e tenta periodicamente di consegnarlo al server di Bob (es. ogni 30 minuti); solo dopo alcuni giorni di fallimenti rimuove il messaggio e notifica Alice."
        },
        {
          "origKey": "c",
          "text": "Il protocollo SMTP instrada il messaggio tramite i Root Server DNS affinché lo conservino finché Bob non si collega."
        },
        {
          "origKey": "d",
          "text": "Il messaggio viene scartato silenziosamente dal mail server di Alice senza alcuna ritrasmissione né notifica."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 5321 Sec. 4.5.4 / Slide 5.3 / Kurose-Ross Cap. 2.3",
      "explanation": [
        "L'architettura della posta elettronica è asincrona: lo User Agent consegna subito il messaggio al proprio mail server di partenza, che lo accoda nella message queue locale. Un processo client SMTP sul server di Alice ritenta la consegna al server di Bob a intervalli regolari per diversi giorni prima di restituire un messaggio di errore (bounce/DSN)."
      ],
      "wrongReasons": {
        "a": "Lo User Agent non contatta mai direttamente il mail server del destinatario, ma solo il proprio mail server.",
        "c": "I server DNS non memorizzano né inoltrano messaggi di posta elettronica.",
        "d": "SMTP prevede ritrasmissioni persistenti dalla coda e notifica di mancata consegna (Delivery Status Notification) al mittente."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 523,
      "title": "Sicurezza nella posta: STARTTLS vs TLS implicito e SPF/DKIM",
      "topic": "applicazione",
      "question": "Nell'ecosistema moderno della posta elettronica, quale affermazione distingue correttamente l'uso di STARTTLS (su porta 25/587) dalla cifratura TLS implicita (porte 465/993) e dal ruolo di SPF/DKIM?",
      "options": [
        {
          "origKey": "a",
          "text": "STARTTLS avvia la connessione in chiaro e negozia l'upgrade a TLS a livello applicativo, mentre TLS implicito avvia subito l'handshake TLS prima di qualsiasi comando; SPF e DKIM servono invece ad autenticare il dominio mittente contro lo spoofing."
        },
        {
          "origKey": "b",
          "text": "STARTTLS cifra il messaggio end-to-end tra i due utenti in modo che nemmeno i mail server possano leggerlo, mentre SPF comprime gli allegati MIME."
        },
        {
          "origKey": "c",
          "text": "TLS implicito funziona solo con POP3, mentre STARTTLS funziona solo con HTTP."
        },
        {
          "origKey": "d",
          "text": "SPF e DKIM sostituiscono completamente il protocollo TCP nella consegna delle email."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 3207 / RFC 8314 / RFC 7208 (SPF) / RFC 6376 (DKIM)",
      "explanation": [
        "STARTTLS (RFC 3207) consente di promuovere opportunistically una connessione SMTP/IMAP inizialmente in chiaro a canale cifrato TLS. Il TLS implicito (es. SMTPS porta 465, IMAPS porta 993) protegge invece il canale fin dal primo byte, evitando attacchi di downgrade. Poiché TLS protegge solo il trasporto hop-by-hop, meccanismi basati su DNS come SPF (IP autorizzati all'invio) e DKIM (firma crittografica del messaggio) combattono lo spoofing del mittente."
      ],
      "wrongReasons": {
        "b": "STARTTLS cifra solo il trasporto tra due nodi (hop-by-hop), non è cifratura end-to-end (per la quale servono PGP o S/MIME); SPF non comprime allegati.",
        "c": "Entrambi i meccanismi TLS si applicano a SMTP, IMAP e POP3.",
        "d": "SPF e DKIM sono meccanismi di autenticazione basati su record DNS TXT, non protocolli di trasporto."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 524,
      "title": "Gestione dello stato e download parziale in IMAP vs POP3",
      "topic": "applicazione",
      "question": "Un utente legge la propria posta elettronica da tre dispositivi diversi (smartphone, laptop e tablet) e desidera mantenere sincronizzate le cartelle e lo stato di lettura dei messaggi, oltre a poter scaricare su rete mobile solo le intestazioni prima degli allegati pesanti. Perché deve usare IMAP (porta 143/993) invece di POP3?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché IMAP utilizza UDP e quindi consuma meno dati su rete mobile rispetto a POP3."
        },
        {
          "origKey": "b",
          "text": "Perché IMAP consente di inviare la posta direttamente ai server destinatari eliminando del tutto SMTP."
        },
        {
          "origKey": "c",
          "text": "Perché POP3 permette di ricevere messaggi solo da un singolo indirizzo email mittente per volta."
        },
        {
          "origKey": "d",
          "text": "Perché IMAP mantiene lo stato dell'utente sul server (cartelle, flag di lettura/risposta) sincronizzato tra tutti i dispositivi e offre comandi per scaricare selettivamente singoli componenti del messaggio (es. solo header o solo testo senza allegati)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 9051 (IMAP4rev2) / Slide 5.3 / Kurose-Ross Cap. 2.3.4",
      "explanation": [
        "POP3 è essenzialmente stateless tra sessioni: non gestisce cartelle lato server e scarica i messaggi interi, rendendo scomodo l'accesso multi-dispositivo. IMAP mantiene invece le mailbox, la gerarchia delle cartelle e i flag sul server, e permette il recupero parziale (es. intestazioni o singole parti MIME), ottimizzando la banda sui dispositivi mobili."
      ],
      "wrongReasons": {
        "a": "Anche IMAP opera esclusivamente su TCP (porta 143 o 993 con TLS), non su UDP.",
        "b": "IMAP è un protocollo di accesso/lettura (pull); l'invio della posta continua ad affidarsi a SMTP.",
        "c": "POP3 non ha alcuna limitazione sul numero di mittenti."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 525,
      "title": "Connessioni out-of-band e stato nel protocollo FTP",
      "topic": "applicazione",
      "question": "Nel protocollo FTP (File Transfer Protocol, RFC 959), cosa si intende per invio delle informazioni di controllo 'out-of-band' e quale durata hanno le due connessioni TCP impiegate?",
      "options": [
        {
          "origKey": "a",
          "text": "Sia i comandi sia i file viaggiano sulla stessa connessione TCP (porta 21), esattamente come avviene in HTTP."
        },
        {
          "origKey": "b",
          "text": "I comandi di controllo vengono inviati via UDP sulla porta 53, mentre i dati vengono inviati tramite HTTP sulla porta 80."
        },
        {
          "origKey": "c",
          "text": "I comandi di controllo viaggiano su una connessione TCP persistente (porta 21 del server) per tutta la sessione, mentre i file vengono trasferiti su una connessione TCP dati separata (tipicamente porta 20 in modalità attiva) non persistente, aperta e chiusa per ogni singolo file."
        },
        {
          "origKey": "d",
          "text": "La connessione di controllo è non persistente (chiusa dopo ogni comando), mentre la connessione dati resta aperta indefinitamente per tutti i file."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 959 / Slide 5.3 (Cenni Altri Protocolli) / Kurose-Ross Cap. 2.3",
      "explanation": [
        "A differenza di HTTP (che invia header di controllo 'in-band' sulla stessa connessione dei dati), FTP separa nettamente i due flussi: una connessione di controllo persistente sulla porta 21 (che mantiene lo stato della sessione, come autenticazione e directory corrente) e una connessione dati non persistente aperta ad hoc per ciascun file o elenco directory."
      ],
      "wrongReasons": {
        "a": "Questo descrive il controllo in-band (come HTTP), non il controllo out-of-band di FTP.",
        "b": "Entrambe le connessioni FTP sono TCP e non coinvolgono DNS (porta 53) né HTTP (porta 80).",
        "d": "È esattamente il contrario: la connessione di controllo è persistente per l'intera sessione, quella dati è non persistente."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 526,
      "title": "Architettura di BitTorrent: Torrent, Tracker e Chunk",
      "topic": "applicazione",
      "question": "Nel sistema Peer-to-Peer BitTorrent, qual è il ruolo del 'Tracker' e in che modo viene gestito il trasferimento del file all'interno di un 'Torrent' (o swarm)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il Tracker memorizza l'intero file e lo invia in streaming ai peer, mentre i chunk servono solo per la cifratura."
        },
        {
          "origKey": "b",
          "text": "In BitTorrent ogni peer scarica l'intero file in sequenza ordinata dal primo all'ultimo byte da un unico seeder prima di poter condividere qualunque dato."
        },
        {
          "origKey": "c",
          "text": "Il Tracker è un router di dorsale che assegna priorità QoS ai pacchetti P2P."
        },
        {
          "origKey": "d",
          "text": "Il file viene suddiviso in chunk di dimensione fissa (tipicamente 256 KB); il Tracker è un server di infrastruttura che tiene traccia dei peer attualmente attivi nello swarm e restituisce a un nuovo peer un sottoinsieme casuale di indirizzi IP di altri peer con cui connettersi."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 5.3 (Cenni Altri Protocolli) / Kurose-Ross Cap. 2.6",
      "explanation": [
        "In BitTorrent lo swarm (torrent) è l'insieme di peer che si scambiano chunk (tipicamente da 256 KB) dello stesso file. Il Tracker non ospita il file ma coordina la scoperta dei peer: quando un nuovo peer entra nello swarm, si registra sul Tracker e riceve una lista di peer vicini con cui stabilire connessioni TCP parallele e scambiare chunk."
      ],
      "wrongReasons": {
        "a": "Il Tracker non distribuisce mai il contenuto del file, altrimenti diventerebbe un collo di bottiglia Client/Server.",
        "b": "I peer scaricano i chunk in ordine non sequenziale (rarest-first) e iniziano a fare upload dei chunk già posseduti ben prima di aver completato il file.",
        "c": "Il Tracker è un normale server applicativo, non un router di rete."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 527,
      "title": "Politiche Rarest-First e Tit-for-Tat in BitTorrent",
      "topic": "applicazione",
      "question": "In BitTorrent, quali due meccanismi determinano rispettivamente QUALI chunk richiedere per primi e A QUALI peer vicini concedere la propria banda di upload (prevenendo il fenomeno del free-riding)?",
      "options": [
        {
          "origKey": "a",
          "text": "Selezione sequenziale (dal primo all'ultimo chunk) e upload concesso in ordine alfabetico degli indirizzi IP."
        },
        {
          "origKey": "b",
          "text": "Politica Most-Common-First per saturare i seeder e blocco permanente di tutti i peer che non possiedono il 100% del file."
        },
        {
          "origKey": "c",
          "text": "Politica Rarest-First (richiedere prima i chunk meno diffusi tra i vicini per equalizzarne la disponibilità) e meccanismo Tit-for-Tat (unchoking periodico ogni 10 s dei 4 peer che inviano dati più velocemente, più 1 optimistic unchoking ogni 30 s per scoprire nuovi peer)."
        },
        {
          "origKey": "d",
          "text": "Assegnazione centralizzata dei chunk da parte del Tracker tramite asta basata sull'RTT."
        }
      ],
      "correctKey": "c",
      "refs": "Slide 5.3 / Kurose-Ross Cap. 2.6",
      "explanation": [
        "La strategia Rarest-First richiede per primi i chunk più rari tra i vicini, massimizzando la diversità dei pezzi nello swarm ed evitando che i chunk rari spariscano. Il meccanismo Tit-for-Tat (reciprocità) incentiva la condivisione sbloccando (unchoking) i top-4 peer per tasso di upload ricevuto (ricalcolati ogni 10 s), mentre un peer scelto casualmente ogni 30 s (optimistic unchoking) consente ai nuovi arrivati di iniziare a scaricare e di scoprire partner più veloci."
      ],
      "wrongReasons": {
        "a": "La selezione sequenziale riduce drasticamente l'efficienza dello swarm e non esiste alcun ordinamento alfabetico per IP.",
        "b": "Richiedere i chunk più comuni peggiorerebbe la sopravvivenza dei pezzi rari, e bloccare i leecher impedirebbe lo scambio reciproco.",
        "d": "Il Tracker non gestisce la distribuzione dei singoli chunk né esegue aste."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 528,
      "title": "Streaming video adattivo DASH e file manifest MPD",
      "topic": "applicazione",
      "question": "Nel protocollo di streaming video DASH (Dynamic Adaptive Streaming over HTTP), come si adatta dinamicamente la qualità video alle variazioni di banda della rete del client?",
      "options": [
        {
          "origKey": "a",
          "text": "Il server codifica il video in un unico file continuo e invia comandi UDP al router del client per riservare la banda necessaria."
        },
        {
          "origKey": "b",
          "text": "Il server controlla la qualità del video in tempo reale riducendo la frequenza di fotogrammi della telecamera sorgente."
        },
        {
          "origKey": "c",
          "text": "Il video viene suddiviso in brevi chunk temporali codificati a diversi bitrate/risoluzioni e descritti in un file manifest (MPD); il client misura continuamente la banda disponibile e richiede via HTTP GET il chunk successivo al bitrate più adatto."
        },
        {
          "origKey": "d",
          "text": "DASH utilizza esclusivamente multicast IP a livello 3, obbligando tutti gli utenti a ricevere esattamente lo stesso bitrate."
        }
      ],
      "correctKey": "c",
      "refs": "ISO/IEC 23009-1 (MPEG-DASH) / Slide 5.3 / Kurose-Ross Cap. 2.6",
      "explanation": [
        "In DASH l'intelligenza adattiva (ABR - Adaptive Bitrate) risiede sul client. Il server mette a disposizione più versioni codificate a diversi bitrate dei vari segmenti (chunk) e un file manifest MPD (Media Presentation Description) contenente gli URL di ciascuna versione. Il client sceglie chunk per chunk la qualità sostenibile usando normali richieste HTTP GET."
      ],
      "wrongReasons": {
        "a": "DASH utilizza HTTP su TCP (o QUIC) senza alcuna prenotazione di banda nei router intermedi.",
        "b": "Lo streaming on-demand/DASH usa flussi pre-codificati o transcodificati in più profili, non manipola le telecamere.",
        "d": "DASH opera in unicast HTTP e permette proprio a ogni client di ricevere un bitrate personalizzato."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 529,
      "title": "Ruolo del buffer di playout nello streaming HTTP",
      "topic": "applicazione",
      "question": "Nello streaming video su HTTP (come DASH), perché il player sul client attende di riempire un buffer di playout prima di avviare la riproduzione del video?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché il protocollo TCP non consegna alcun byte all'applicazione finché non è stato scaricato l'intero film."
        },
        {
          "origKey": "b",
          "text": "Per assorbire le fluttuazioni temporanee del throughput di rete e del ritardo dei pacchetti, evitando interruzioni della riproduzione (rebuffering/freezing) al costo di un modesto ritardo iniziale (startup delay)."
        },
        {
          "origKey": "c",
          "text": "Per permettere al client di inviare contemporaneamente i pacchetti video a tutti gli altri utenti della LAN in broadcast."
        },
        {
          "origKey": "d",
          "text": "Perché i file manifest MPD possono essere decodificati solo dopo aver scaricato almeno il 50% del video."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 5.3 / Kurose-Ross Cap. 2.6",
      "explanation": [
        "Su Internet il throughput TCP varia continuamente a causa della congestione condivisa. Il buffer di playout accumula alcuni secondi di video in anticipo: se la banda scende brevemente sotto il bitrate di codifica, il player continua a riprodurre attingendo dal buffer senza bloccarsi, dando tempo all'algoritmo ABR di passare eventualmente a un bitrate inferiore."
      ],
      "wrongReasons": {
        "a": "TCP consegna continuamente i byte ricevuti in ordine al processo applicativo, non attende la fine del file.",
        "c": "Lo streaming DASH è unicast e non effettua broadcast sulla LAN.",
        "d": "Il file manifest MPD è un piccolo file XML scaricato per primo, prima di qualsiasi chunk video."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 530,
      "title": "Strategie di deploy CDN: Enter Deep vs Bring Home",
      "topic": "applicazione",
      "question": "Le Content Delivery Network (CDN) replicano i contenuti su server geograficamente distribuiti seguendo due filosofie principali: 'Enter Deep' e 'Bring Home'. Quale affermazione le distingue correttamente?",
      "options": [
        {
          "origKey": "a",
          "text": "'Enter Deep' dispiega moltissimi piccoli cluster di server direttamente all'interno degli ISP di accesso (riducendo al minimo latenza e numero di hop), mentre 'Bring Home' costruisce un numero minore di cluster più grandi in punti nevralgici (es. vicino agli IXP), semplificando gestione e manutenzione."
        },
        {
          "origKey": "b",
          "text": "'Enter Deep' installa un unico mega-datacenter vicino alla sede del content provider, mentre 'Bring Home' installa server all'interno dei router domestici degli utenti."
        },
        {
          "origKey": "c",
          "text": "'Enter Deep' funziona solo per contenuti audio, mentre 'Bring Home' funziona solo per video 4K."
        },
        {
          "origKey": "d",
          "text": "'Enter Deep' usa il protocollo FTP, mentre 'Bring Home' usa BitTorrent."
        }
      ],
      "correctKey": "a",
      "refs": "Slide 5.3 / Kurose-Ross Cap. 2.6.2",
      "explanation": [
        "La filosofia Enter Deep (tipica di Akamai) porta migliaia di piccoli cluster direttamente negli ISP di accesso in tutto il mondo, minimizzando la distanza dall'utente ma aumentando la complessità operativa. La filosofia Bring Home (tipica di Limelight) colloca invece decine di grandi cluster presso Internet Exchange Point (IXP) strategici, con costi di gestione inferiori a fronte di una latenza leggermente superiore."
      ],
      "wrongReasons": {
        "b": "Enter Deep usa migliaia di cluster distribuiti negli ISP di accesso, non un unico datacenter; e Bring Home opera presso IXP, non nei router domestici.",
        "c": "Entrambe le architetture distribuiscono indifferentemente video, immagini, pagine Web e software.",
        "d": "Entrambe distribuiscono contenuti agli utenti finali principalmente via HTTP/HTTPS."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 531,
      "title": "Meccanismo di reindirizzamento CDN tramite DNS",
      "topic": "applicazione",
      "question": "Quando un utente richiede un contenuto (es. video.netcinema.com/film) distribuito da una CDN esterna (es. kingcdn.com), in che modo il sistema indirizza trasparentemente il client verso il server edge CDN più vicino?",
      "options": [
        {
          "origKey": "a",
          "text": "Il client invia un pacchetto ICMP Ping a tutti i datacenter della CDN nel mondo e sceglie quello con l'RTT minore."
        },
        {
          "origKey": "b",
          "text": "Il server d'origine scarica il file dalla CDN e lo ritrasmette all'utente finale fungendo sempre da intermediario."
        },
        {
          "origKey": "c",
          "text": "Il browser modifica automaticamente l'indirizzo IP destinazione nei pacchetti IP dopo l'handshake TCP."
        },
        {
          "origKey": "d",
          "text": "Il server DNS autoritativo del content provider risponde con un record CNAME che punta al dominio della CDN; il Local DNS Server interroga quindi il server DNS autoritativo della CDN, che restituisce l'indirizzo IP del nodo edge ottimale in base alla posizione (o all'IP) del Local DNS."
        }
      ],
      "correctKey": "d",
      "refs": "Slide 5.3 / Kurose-Ross Cap. 2.6.2",
      "explanation": [
        "La selezione del nodo CDN avviene in modo trasparente durante la risoluzione DNS: il DNS del content provider delega la risoluzione tramite un record CNAME verso il dominio della CDN. Il server DNS della CDN esamina l'IP del Local DNS Server richiedente (o l'opzione EDNS Client Subnet) e restituisce il record A del server edge geograficamente o topologicamente più vicino."
      ],
      "wrongReasons": {
        "a": "Il client non conosce nemmeno l'elenco di tutti i datacenter della CDN e non esegue ping globali.",
        "b": "Passare sempre dal server d'origine vanificherebbe completamente lo scopo della CDN.",
        "c": "Una connessione TCP non può cambiare indirizzo IP destinazione a metà sessione."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 532,
      "title": "Protocolli applicativi stateless vs stateful",
      "topic": "applicazione",
      "question": "Quale implicazione architetturale fondamentale distingue un protocollo applicativo 'stateless' (come HTTP di base) da uno 'stateful' (come FTP o IMAP)?",
      "options": [
        {
          "origKey": "a",
          "text": "Un protocollo stateless non può utilizzare TCP, mentre uno stateful richiede obbligatoriamente TCP."
        },
        {
          "origKey": "b",
          "text": "In un protocollo stateless il server non mantiene informazioni sulle richieste passate del client, semplificando scalabilità e tolleranza ai guasti; in uno stateful il server deve conservare lo stato di ogni sessione attiva (es. directory corrente, stato autenticazione), rendendo più complessi il bilanciamento del carico e il recupero da crash."
        },
        {
          "origKey": "c",
          "text": "Un protocollo stateless non può trasferire immagini o file binari, ma solo testo semplice."
        },
        {
          "origKey": "d",
          "text": "In un protocollo stateful i pacchetti non hanno bisogno di numeri di sequenza a livello di trasporto."
        }
      ],
      "correctKey": "b",
      "refs": "Slide 5.2-5.3 / Kurose-Ross Cap. 2.2-2.3",
      "explanation": [
        "Nei protocolli stateless (come HTTP puro) ogni richiesta è autocontenuta: qualunque server di un cluster può rispondere senza dover sincronizzare memoria di sessione, e un riavvio del server non corrompe stati pendenti. Nei protocolli stateful (FTP, IMAP) il server deve tracciare lo stato di ogni client connesso, limitando il numero di sessioni simultanee e complicando il failover."
      ],
      "wrongReasons": {
        "a": "HTTP è stateless e opera regolarmente su TCP.",
        "c": "HTTP (stateless) trasferisce senza problemi qualsiasi tipo di risorsa binaria (immagini, video, PDF).",
        "d": "I numeri di sequenza TCP sono gestiti al livello trasporto e sono indipendenti dal fatto che il protocollo applicativo sia stateful o stateless."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 533,
      "title": "Separazione tra piano di segnalazione e piano media (SIP/RTP)",
      "topic": "applicazione",
      "question": "Nelle architetture di telefonia IP (VoIP) e videoconferenza basate sulla suite SIP, perché si separa nettamente il piano di segnalazione dal piano media?",
      "options": [
        {
          "origKey": "a",
          "text": "La segnalazione (SIP) gestisce instaurazione, modifica e chiusura della chiamata (spesso attraversando proxy/registrar), mentre i flussi audio/video (RTP/RTCP) viaggiano separatamente su un percorso diretto (o via SFU) ottimizzato per bassa latenza su UDP."
        },
        {
          "origKey": "b",
          "text": "Perché SIP trasporta esclusivamente il flusso audio, mentre RTP trasporta esclusivamente il flusso video."
        },
        {
          "origKey": "c",
          "text": "Perché SIP opera a livello fisico e RTP opera a livello di collegamento dati."
        },
        {
          "origKey": "d",
          "text": "Perché i messaggi di segnalazione richiedono molta più banda rispetto ai flussi video in alta definizione."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 3261 / RFC 3550 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "Separare controllo (segnalazione SIP) e dati utente (media RTP/RTCP) evita che i pesanti flussi audio/video debbano attraversare i server di segnalazione (SIP Proxy/Registrar). Una volta negoziati IP, porte e codec tramite SIP/SDP, i pacchetti RTP fluiscono direttamente tra gli endpoint (o tramite un media server SFU), minimizzando latenza e carico sui server di controllo."
      ],
      "wrongReasons": {
        "b": "SIP non trasporta alcun media (né audio né video): è puro controllo/segnalazione. Sia audio sia video viaggiano su RTP.",
        "c": "Sia SIP sia RTP/RTCP sono protocolli di livello applicativo.",
        "d": "I messaggi di segnalazione SIP sono pochi brevi messaggi testuali all'inizio e alla fine della chiamata, con banda trascurabile rispetto ai flussi video."
      },
      "custom": false,
      "difficulty": "facile"
    },
    {
      "id": 534,
      "title": "Videoconferenze WebRTC multi-utente e architettura SFU",
      "topic": "applicazione",
      "question": "Quando i partecipanti a una videoconferenza sono numerosi, le piattaforme che forniscono servizi di videoconferenza (Zoom, Meet, Teams, ...) sfruttando WebRTC in genere:",
      "options": [
        {
          "origKey": "a",
          "text": "Usano un server che decodifica, miscela e ricomprime tutti i flussi video per risparmiare capacità trasmissiva."
        },
        {
          "origKey": "b",
          "text": "Riducono la qualità dei flussi video manipolando direttamente l'hardware delle telecamere e degli encoder dei singoli peer."
        },
        {
          "origKey": "c",
          "text": "Usano una soluzione di 'application level multicast' con una SFU (Selective Forwarding Unit), ovvero un server che riceve tutti i flussi RTP/RTCP e li ritrasmette selettivamente ai partecipanti senza decodificarli o transcodificarli, semplicemente re-incapsulando il payload in modo appropriato."
        },
        {
          "origKey": "d",
          "text": "Usano una rete P2P full-mesh che è l'unico modo per scalare la capacità del sistema al crescere del numero di partecipanti."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 7667 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "Per scalare videoconferenze con molti partecipanti senza l'enorme costo computazionale della decodifica/ricodifica (MCU) e senza saturare l'upload dei client (P2P Mesh), le piattaforme moderne impiegano una SFU (Selective Forwarding Unit). La SFU riceve i flussi RTP da ogni client e li inoltra selettivamente agli altri senza decodificare il media, operando un multicast a livello applicativo a bassa latenza e basso carico CPU."
      ],
      "wrongReasons": {
        "a": "Questa è la descrizione di una MCU (Multipoint Control Unit), oggi poco usata su larga scala per l'elevatissimo costo CPU di transcodifica.",
        "b": "La piattaforma non manipola l'hardware fisico delle telecamere; semmai usa segnalazione RTCP/Simulcast per scegliere il livello di qualità da inoltrare.",
        "d": "Una rete P2P mesh non scala bene per molti partecipanti perché ogni client dovrebbe inviare N-1 flussi video separati in upload."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 535,
      "title": "Confronto scalabilità: P2P Mesh, MCU e SFU",
      "topic": "applicazione",
      "question": "In una videoconferenza con N partecipanti attivi che trasmettono tutti audio e video, come si confrontano i requisiti di banda in upload del singolo client e il carico computazionale lato server tra P2P Mesh, MCU (Multipoint Control Unit) e SFU (Selective Forwarding Unit)?",
      "options": [
        {
          "origKey": "a",
          "text": "In P2P Mesh ogni client invia N-1 flussi in upload (non scala per N grande); in MCU ogni client invia 1 flusso e riceve 1 flusso composito ma il server sostiene un altissimo carico CPU per decodifica/mixing/ricodifica; in SFU ogni client invia 1 flusso (o pochi layer Simulcast) e riceve fino a N-1 flussi, con carico CPU minimo sul server."
        },
        {
          "origKey": "b",
          "text": "In P2P Mesh il server sostiene il carico CPU massimo, mentre in MCU non esiste alcun server centrale."
        },
        {
          "origKey": "c",
          "text": "In SFU ogni client riceve sempre un unico flusso video già mixato dal server, riducendo a 1 i flussi in download."
        },
        {
          "origKey": "d",
          "text": "MCU e SFU hanno esattamente lo stesso carico computazionale lato server, differendo solo per la porta UDP utilizzata."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 7667 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "La topologia P2P Mesh richiede N*(N-1) flussi complessivi (N-1 in upload per ogni client), collassando già oltre 4-6 utenti. La MCU risparmia banda in download al client inviando un solo flusso mixato, ma richiede decodifica e ricodifica costose sul server (e introduce latenza). La SFU offre il miglior compromesso: ogni client carica un solo flusso (o 2-3 profili Simulcast) e la SFU inoltra i pacchetti RTP senza transcodificarli."
      ],
      "wrongReasons": {
        "b": "I ruoli sono invertiti: in P2P Mesh non c'è server media centrale, mentre la MCU è proprio un server centrale ad altissimo carico CPU.",
        "c": "Ricevere un unico flusso video composito/mixato è la caratteristica della MCU, non della SFU.",
        "d": "La SFU non esegue decodifica né ricodifica dei codec video, quindi richiede ordini di grandezza meno CPU rispetto a una MCU."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 536,
      "title": "Sequenza dei messaggi di una chiamata SIP (RFC 3261)",
      "topic": "applicazione",
      "question": "Nel protocollo SIP (Session Initiation Protocol, RFC 3261), qual è la sequenza tipica dei messaggi scambiati per instaurare una chiamata vocale tra Alice (chiamante) e Bob (chiamato) e poi terminarla correttamente?",
      "options": [
        {
          "origKey": "a",
          "text": "Alice invia SYN -> Bob risponde SYN-ACK -> Alice invia HTTP GET -> Bob risponde 200 OK -> chiusura con FIN."
        },
        {
          "origKey": "b",
          "text": "Alice invia INVITE -> riceve 100 Trying / 180 Ringing -> quando Bob risponde riceve 200 OK -> Alice conferma con ACK -> avviene il flusso media RTP -> uno dei due invia BYE confermato da 200 OK."
        },
        {
          "origKey": "c",
          "text": "Alice invia REGISTER -> Bob risponde 180 Ringing -> Alice invia DATA -> chiusura con QUIT."
        },
        {
          "origKey": "d",
          "text": "Alice invia ACK -> Bob risponde INVITE -> Alice risponde 200 OK -> chiusura con RST."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 3261 Sec. 4 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "SIP usa uno schema di richiesta/risposta testuale simile a HTTP (porta 5060/5061): l'instaurazione della sessione segue un handshake a 3 vie applicativo (INVITE -> risposte provvisorie 100 Trying / 180 Ringing -> risposta finale 200 OK -> conferma ACK). Terminata la conversazione RTP, la sessione viene chiusa con BYE seguito da 200 OK."
      ],
      "wrongReasons": {
        "a": "SYN/SYN-ACK/FIN appartengono a TCP e GET appartiene a HTTP, non alla segnalazione SIP.",
        "c": "REGISTER serve a registrare la propria posizione presso il Registrar Server (non a chiamare), mentre DATA e QUIT sono comandi SMTP.",
        "d": "INVITE è sempre il messaggio iniziale inviato dal chiamante, mentre ACK conferma la risposta finale 200 OK."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 537,
      "title": "Ruoli dei server SIP: Registrar, Proxy e Redirect",
      "topic": "applicazione",
      "question": "Nell'architettura della suite SIP (RFC 3261), quale distinzione descrive correttamente i ruoli del Registrar Server, del Proxy Server e del Redirect Server?",
      "options": [
        {
          "origKey": "a",
          "text": "Il Registrar Server transcodifica i flussi audio; il Proxy Server genera gli indirizzi IP via DHCP; il Redirect Server gestisce i record MX."
        },
        {
          "origKey": "b",
          "text": "Il Registrar Server registra l'associazione tra l'URI SIP di un utente e il suo indirizzo IP corrente (tramite comando REGISTER); il Proxy Server inoltra i messaggi di segnalazione per conto degli utenti; il Redirect Server risponde al chiamante (es. 302 Moved Temporarily) indicandogli il nuovo indirizzo da contattare direttamente."
        },
        {
          "origKey": "c",
          "text": "Sono tre nomi diversi dello stesso server che si occupa esclusivamente di memorizzare le registrazioni video delle chiamate."
        },
        {
          "origKey": "d",
          "text": "Il Proxy Server trasporta sempre i pacchetti RTP, mentre il Registrar Server sostituisce il protocollo STUN."
        }
      ],
      "correctKey": "b",
      "refs": "IETF RFC 3261 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "Poiché gli utenti VoIP si spostano cambiando indirizzo IP, ogni User Agent invia periodicamente un messaggio SIP REGISTER al Registrar Server, che aggiorna il Location Service. Quando arriva un INVITE, un Proxy Server lo instrada verso la destinazione (restando sul percorso di segnalazione), mentre un Redirect Server restituisce al chiamante un codice 3xx con l'indirizzo aggiornato lasciando che sia il chiamante a proseguire."
      ],
      "wrongReasons": {
        "a": "Nessuno di questi server SIP esegue transcodifica media, assegnazione DHCP o gestione di record MX.",
        "c": "Hanno ruoli funzionali distinti nella segnalazione e non archiviano le registrazioni delle chiamate.",
        "d": "Un SIP Proxy Server gestisce solo la segnalazione SIP, non il piano media RTP, e il Registrar non svolge NAT traversal."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 538,
      "title": "Ruolo di SDP (Session Description Protocol) in SIP e WebRTC",
      "topic": "applicazione",
      "question": "Qual è la funzione del protocollo SDP (Session Description Protocol, RFC 8866) utilizzato sia nel corpo dei messaggi SIP (INVITE / 200 OK) sia nello scambio Offer/Answer di WebRTC?",
      "options": [
        {
          "origKey": "a",
          "text": "Descrivere e negoziare i parametri tecnici della sessione multimediale: tipi di media (audio/video), codec supportati, indirizzi IP, numeri di porta, chiavi crittografiche (es. DTLS fingerprint) e candidati ICE."
        },
        {
          "origKey": "b",
          "text": "Trasportare in tempo reale i campioni audio PCM e i fotogrammi video compressi H.264."
        },
        {
          "origKey": "c",
          "text": "Sostituire il DNS per tradurre i numeri di telefono tradizionali in indirizzi MAC."
        },
        {
          "origKey": "d",
          "text": "Implementare il controllo di congestione sui pacchetti UDP al posto di RTCP."
        }
      ],
      "correctKey": "a",
      "refs": "IETF RFC 8866 / RFC 3264 (Offer/Answer) / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "SDP non è un protocollo di trasporto, bensì un formato descrittivo testuale incapsulato nella segnalazione (SIP o WebSocket in WebRTC). Seguendo il modello Offer/Answer, i due endpoint si scambiano le descrizioni SDP per concordare quali media scambiare, con quali codec, su quali porte/indirizzi e con quali parametri di sicurezza."
      ],
      "wrongReasons": {
        "b": "Il trasporto dei campioni audio e video è compito di RTP (o SRTP), non di SDP.",
        "c": "SDP non sostituisce il DNS e non lavora con indirizzi MAC.",
        "d": "Il feedback di qualità e congestione media è affidato a RTCP, non a SDP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 539,
      "title": "Campi dell'header RTP e utilizzo sopra UDP",
      "topic": "applicazione",
      "question": "Il protocollo RTP (Real-Time Transport Protocol, RFC 3550) trasporta flussi audio/video in tempo reale tipicamente sopra UDP. Quali informazioni fondamentali sono presenti nell'header RTP (12 byte base) e a cosa servono?",
      "options": [
        {
          "origKey": "a",
          "text": "Finestra di congestione e numero di ACK cumulativo per ritrasmettere ogni pacchetto audio perso."
        },
        {
          "origKey": "b",
          "text": "Nome di dominio DNS del chiamante e password dell'account SIP."
        },
        {
          "origKey": "c",
          "text": "Indirizzo IP sorgente, indirizzo IP destinazione e TTL di rete."
        },
        {
          "origKey": "d",
          "text": "Payload Type (identifica il codec), Sequence Number (rileva perdite e riordina pacchetti), Timestamp (consente la corretta temporizzazione del playout e il calcolo del jitter) e SSRC (identifica univocamente la sorgente del flusso)."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 3550 Sec. 5 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "Poiché UDP non offre né ordinamento né temporizzazione, RTP aggiunge nell'header: Payload Type (7 bit, es. Opus/H.264), Sequence Number (16 bit, incrementato di 1 per pacchetto per rilevare buchi e riordinare), Timestamp (32 bit, legato al clock di campionamento del media per compensare il jitter al playout) e SSRC (32 bit, Synchronization Source)."
      ],
      "wrongReasons": {
        "a": "RTP non implementa ritrasmissioni obbligatorie né ACK cumulativi stile TCP, che introdurrebbero latenze inaccettabili nel tempo reale.",
        "b": "L'autenticazione e gli URI degli utenti appartengono al piano di segnalazione SIP, non ai pacchetti RTP.",
        "c": "Questi campi appartengono all'header IP (livello 3), non all'header RTP."
      },
      "custom": false,
      "difficulty": "medio"
    },
    {
      "id": 540,
      "title": "Funzioni di RTCP (RTP Control Protocol) e sincronizzazione",
      "topic": "applicazione",
      "question": "In una sessione multimediale basata su RTP, qual è il ruolo del protocollo gemello RTCP (RTP Control Protocol, RFC 3550)?",
      "options": [
        {
          "origKey": "a",
          "text": "Sostituisce RTP quando la rete è congestionata, commutando automaticamente il flusso video su TCP."
        },
        {
          "origKey": "b",
          "text": "Esegue l'instaurazione della chiamata al posto di SIP, inviando messaggi INVITE e BYE."
        },
        {
          "origKey": "c",
          "text": "Invia periodicamente rapporti di controllo (Sender Report e Receiver Report) contenenti statistiche sulla qualità della ricezione (frazione di pacchetti persi, jitter inter-arrivo, RTT) e mappature tra timestamp NTP e RTP per sincronizzare flussi separati (es. lip-sync audio/video), consumando tipicamente non oltre il 5% della banda della sessione."
        },
        {
          "origKey": "d",
          "text": "Cifra la chiave privata dei certificati TLS dei server WebRTC."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 3550 Sec. 6 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "RTCP accompagna RTP fornendo telemetria QoS end-to-end (pacchetti persi, jitter, stima dell'RTT) che permette agli encoder di adattare il bitrate alla congestione. Inoltre, i Sender Report (SR) correlano il clock RTP locale con un timestamp assoluto NTP, consentendo al ricevitore di sincronizzare perfettamente audio e video (lip-sync). Per scalare, il traffico RTCP è limitato a circa il 5% della banda totale."
      ],
      "wrongReasons": {
        "a": "RTCP non trasporta mai il flusso media e non commuta la sessione su TCP.",
        "b": "La segnalazione di apertura e chiusura chiamata è svolta da SIP (o dal canale di segnalazione WebRTC), non da RTCP.",
        "d": "La sicurezza dei media WebRTC è affidata a DTLS-SRTP, non a RTCP."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 541,
      "title": "NAT Traversal in WebRTC: STUN e limite del NAT simmetrico",
      "topic": "applicazione",
      "question": "Nel framework WebRTC, qual è la funzione di un server STUN (Session Traversal Utilities for NAT, RFC 5389) e in quale scenario di NAT esso NON è sufficiente per stabilire una connessione diretta P2P?",
      "options": [
        {
          "origKey": "a",
          "text": "STUN risolve i nomi di dominio WebRTC al posto del DNS e fallisce solo su reti IPv6."
        },
        {
          "origKey": "b",
          "text": "STUN inoltra permanentemente tutto il traffico video della videoconferenza; fallisce solo quando il peer possiede un indirizzo IP pubblico."
        },
        {
          "origKey": "c",
          "text": "STUN assegna gli indirizzi IP privati all'interno della LAN al posto del server DHCP."
        },
        {
          "origKey": "d",
          "text": "STUN permette a un peer dietro NAT di scoprire il proprio indirizzo IP pubblico e la porta mappata (candidato server-reflexive); tuttavia fallisce nello stabilire un collegamento P2P diretto quando i peer si trovano dietro NAT simmetrici, poiché il NAT assegna una porta esterna diversa per ogni diversa destinazione."
        }
      ],
      "correctKey": "d",
      "refs": "IETF RFC 5389 / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "Un client invia una leggera richiesta al server STUN su Internet; il server STUN gli risponde comunicandogli l'IP pubblico e la porta sorgente osservati dal lato esterno del NAT. Con NAT a cono (Cone NAT) questa coppia è riutilizzabile dall'altro peer; con NAT simmetrico, invece, il NAT crea una mappatura diversa verso l'altro peer rispetto a quella creata verso il server STUN, rendendo vano il candidato STUN e imponendo l'uso di TURN."
      ],
      "wrongReasons": {
        "a": "STUN non sostituisce il DNS e anzi su IPv6 (privo di NAT) non è generalmente necessario.",
        "b": "L'inoltro permanente del traffico media è svolto da TURN (relay), non da STUN, che scambia solo pochissimi pacchetti di discovery.",
        "c": "STUN non assegna indirizzi IP privati nella LAN."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 542,
      "title": "NAT Traversal in WebRTC: ruolo e costi di un server TURN",
      "topic": "applicazione",
      "question": "Quando un collegamento diretto P2P in WebRTC viene bloccato da un NAT simmetrico o da un firewall aziendale restrittivo che impedisce UDP diretto, come interviene un server TURN (Traversal Using Relays around NAT)?",
      "options": [
        {
          "origKey": "a",
          "text": "Il server TURN modifica da remoto le regole del firewall aziendale dell'utente tramite protocollo SNMP."
        },
        {
          "origKey": "b",
          "text": "Il server TURN converte la videoconferenza in una serie di email SMTP con allegati JPEG."
        },
        {
          "origKey": "c",
          "text": "Il server TURN funge da ripetitore (relay) pubblico intermedio: alloca un indirizzo/porta di relay e inoltra tutti i pacchetti media tra i due peer, garantendo la connettività al prezzo di una latenza aggiuntiva e di un elevato consumo di banda lato server."
        },
        {
          "origKey": "d",
          "text": "Il server TURN opera solo per la segnalazione iniziale e si disconnette non appena inizia il flusso RTP."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 8656 (TURN) / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "TURN è un'estensione di STUN usata come ultima risorsa quando il percorso diretto P2P non è raggiungibile. Poiché entrambi i peer possono aprire connessioni in uscita verso il server TURN pubblico (anche su TCP/TLS porta 443 se UDP è bloccato), il server TURN fa da ponte per tutto il traffico media, garantendo il funzionamento ma comportando costi significativi di banda infrastrutturale e maggior ritardo."
      ],
      "wrongReasons": {
        "a": "Un server esterno non può né deve modificare le configurazioni dei firewall aziendali.",
        "b": "TURN inoltra pacchetti media in tempo reale (SRTP), non ha alcuna relazione con SMTP.",
        "d": "A differenza di STUN, TURN rimane attivo sul percorso dati per tutta la durata della chiamata."
      },
      "custom": false,
      "difficulty": "difficile"
    },
    {
      "id": 543,
      "title": "Framework ICE (Interactive Connectivity Establishment) in WebRTC",
      "topic": "applicazione",
      "question": "In WebRTC, in che modo il framework ICE (RFC 8445) coordina gli indirizzi locali, STUN e TURN per stabilire il miglior percorso media possibile tra due peer?",
      "options": [
        {
          "origKey": "a",
          "text": "ICE sceglie sempre per primo il percorso TURN per massimizzare la sicurezza e usa gli indirizzi locali solo se il server TURN è offline."
        },
        {
          "origKey": "b",
          "text": "ICE sostituisce completamente RTP e RTCP incapsulando il video direttamente in richieste HTTP/1.1."
        },
        {
          "origKey": "c",
          "text": "Ogni peer raccoglie tutti i possibili candidati di trasporto (host locali, server-reflexive ottenuti via STUN, relayed ottenuti via TURN), li scambia con l'altro peer tramite il canale di segnalazione (SDP) ed esegue test di connettività (connectivity checks) in ordine di priorità, preferendo percorsi diretti (host/STUN) e ripiegando su TURN solo se necessario."
        },
        {
          "origKey": "d",
          "text": "ICE opera esclusivamente a livello 2 (Ethernet) per selezionare la porta fisica migliore di uno switch locale."
        }
      ],
      "correctKey": "c",
      "refs": "IETF RFC 8445 (ICE) / Slide 5.4 (WebRTC e Suite SIP)",
      "explanation": [
        "ICE automatizza il NAT traversal combinando tre tipi di candidati ordinati per priorità decrescente: 1) host (IP privato locale, ideale se i peer sono sulla stessa LAN), 2) server-reflexive (IP/porta pubblici scoperti via STUN per P2P su Internet), 3) relayed (allocati su server TURN). Scambiati i candidati via SDP, i peer verificano sistematicamente le coppie tramite binding request STUN e nominano la coppia funzionante a priorità più alta."
      ],
      "wrongReasons": {
        "a": "TURN ha la priorità più bassa perché aggiunge latenza e costo di banda; ICE preferisce sempre i percorsi diretti host o STUN quando funzionano.",
        "b": "ICE si occupa solo di trovare e validare il percorso di rete (coppia IP/porta); il trasporto media resta affidato a SRTP/SRTCP.",
        "d": "ICE è un meccanismo applicativo/trasporto end-to-end su IP/UDP/TCP, non un protocollo di livello 2."
      },
      "custom": false,
      "difficulty": "difficile"
    }
  ]
};
