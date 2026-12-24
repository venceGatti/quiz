window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES["pajc"] = {
  "course_id": "pajc",
  "course_title": "PAJC - Prog. Avanzata Java e C",
  "course_badge": "PAJC",
  "version": 3,
  "topics": {
    "java_core": "01 · Java Core, Oggetti, Tipi & Reflection",
    "funzionale": "02 · Lambda, Interfacce Moderne & Stream",
    "concorrenza": "03 · Thread, Concorrenza, Executor & Virtual Threads",
    "gui_rete": "04 · Swing, Graphics2D, MVC & Socket TCP",
    "c_memory": "05 · Linguaggio C: Puntatori, Memoria, Struct, Funzioni & File"
  },
  "questions": [
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #01] Oggetti e tipi: Che cosa succede?",
      "topic": "java_core",
      "question": "Che cosa succede?<pre><code>class Shape2d { String nome() { return \"forma\"; } }\nclass Circle extends Shape2d {\n    String nome() { return \"cerchio\"; }\n    double raggio() { return 1; }\n}\nShape2d s = new Circle();\nSystem.out.println(s.nome() + \" \" + s.raggio());</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Stampa forma 1.0"
        },
        {
          "origKey": "b",
          "text": "Stampa cerchio 1.0"
        },
        {
          "origKey": "c",
          "text": "Non compila"
        },
        {
          "origKey": "d",
          "text": "ClassCastException"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 01 (Oggetti e tipi) · Quesito #1",
      "explanation": [
        "Il tipo statico Shape2d decide che cosa si può chiamare: raggio() non c’è. Il tipo dinamico decide solo quale nome() gira."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Il tipo statico Shape2d decide che cosa si può chiamare: raggio() non c’è. Il tipo dinamico decide solo quale nome() gira.",
      "id": 1,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #02] Oggetti e tipi: Che cosa stampa?",
      "topic": "java_core",
      "question": "Che cosa stampa?<pre><code>class Point {\n    final int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    @Override public boolean equals(Object o) {\n        return o instanceof Point p &amp;&amp; p.x == x &amp;&amp; p.y == y;\n    }\n}\nSet&lt;Point&gt; set = new HashSet&lt;&gt;();\nset.add(new Point(1, 2));\nSystem.out.println(set.contains(new Point(1, 2)));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "true , sempre"
        },
        {
          "origKey": "b",
          "text": "false , salvo coincidenze"
        },
        {
          "origKey": "c",
          "text": "Non compila: manca hashCode"
        },
        {
          "origKey": "d",
          "text": "NullPointerException"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 01 (Oggetti e tipi) · Quesito #2",
      "explanation": [
        "Manca hashCode : due punti uguali, hash diversi, e HashSet cerca nel posto sbagliato."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Manca hashCode : due punti uguali, hash diversi, e HashSet cerca nel posto sbagliato.",
      "id": 2,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #03] Oggetti e tipi: Che cosa succede?",
      "topic": "java_core",
      "question": "Che cosa succede?<pre><code>enum Stato { FERMO, IN_MOTO, FINITO }\nStato stato = Stato.FINITO;\nString s = switch (stato) {\n    case FERMO   -&gt; \"pronto\";\n    case IN_MOTO -&gt; \"vai\";\n};\nSystem.out.println(s);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Non compila"
        },
        {
          "origKey": "b",
          "text": "Stampa null"
        },
        {
          "origKey": "c",
          "text": "MatchException"
        },
        {
          "origKey": "d",
          "text": "Stampa una riga vuota"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 01 (Oggetti e tipi) · Quesito #3",
      "explanation": [
        "Uno switch usato come espressione deve coprire tutti i valori: manca FINITO e il compilatore lo dice."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Uno switch usato come espressione deve coprire tutti i valori: manca FINITO e il compilatore lo dice.",
      "id": 3,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #04] Oggetti e tipi: Che cosa stampa?",
      "topic": "java_core",
      "question": "Che cosa stampa?<pre><code>class R implements AutoCloseable {\n    final String n;\n    R(String n) { this.n = n; }\n    public void close() { System.out.print(\"c\" + n + \" \"); }\n}\ntry (R a = new R(\"1\"); R b = new R(\"2\")) {\n    System.out.print(\"corpo \");\n} finally { System.out.print(\"fine\"); }</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "corpo c1 c2 fine"
        },
        {
          "origKey": "b",
          "text": "corpo fine c2 c1"
        },
        {
          "origKey": "c",
          "text": "corpo fine c1 c2"
        },
        {
          "origKey": "d",
          "text": "corpo c2 c1 fine"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 01 (Oggetti e tipi) · Quesito #4",
      "explanation": [
        "Le risorse si chiudono all’uscita dal corpo, in ordine inverso di apertura, prima del finally ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Le risorse si chiudono all’uscita dal corpo, in ordine inverso di apertura, prima del finally .",
      "id": 4,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #05] Oggetti e tipi: Che cosa stampa?",
      "topic": "java_core",
      "question": "Che cosa stampa?<pre><code>record Point(int x, int y) { }\nPoint a = new Point(1, 2);\nPoint b = new Point(1, 2);\nSystem.out.println(a.equals(b) + \" \" + (a == b) + \" \" + a);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "true true Point[x=1, y=2]"
        },
        {
          "origKey": "b",
          "text": "true false Point[x=1, y=2]"
        },
        {
          "origKey": "c",
          "text": "false false Point@1b6d3586"
        },
        {
          "origKey": "d",
          "text": "true false Point(1, 2)"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 01 (Oggetti e tipi) · Quesito #5",
      "explanation": [
        "Il record genera equals , hashCode e toString dai componenti; == confronta ancora i riferimenti, e gli oggetti sono due."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Il record genera equals , hashCode e toString dai componenti; == confronta ancora i riferimenti, e gli oggetti sono due.",
      "id": 5,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #06] Lambda e interfacce: Quale tipo può ricevere una lambda?",
      "topic": "funzionale",
      "question": "Quale tipo può ricevere una lambda?",
      "options": [
        {
          "origKey": "a",
          "text": "interface A { void f(); void g(); }"
        },
        {
          "origKey": "b",
          "text": "interface B { default void f() { } }"
        },
        {
          "origKey": "c",
          "text": "interface C { int f(int x); default int g() { return 0; } }"
        },
        {
          "origKey": "d",
          "text": "abstract class D { abstract void f(); }"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #6",
      "explanation": [
        "Serve un’interfaccia con un solo metodo astratto: i default non contano. A ne ha due, B nessuno, D è una classe."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Serve un’interfaccia con un solo metodo astratto: i default non contano. A ne ha due, B nessuno, D è una classe.",
      "id": 6,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #07] Lambda e interfacce: Quale dichiarazione compila?",
      "topic": "funzionale",
      "question": "Quale dichiarazione compila?<pre><code>___ f = (a, b) -&gt; a + b;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Function&lt;String, String&gt;"
        },
        {
          "origKey": "b",
          "text": "BiConsumer&lt;String, String&gt;"
        },
        {
          "origKey": "c",
          "text": "Supplier&lt;String&gt;"
        },
        {
          "origKey": "d",
          "text": "BinaryOperator&lt;String&gt;"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #7",
      "explanation": [
        "Due argomenti e un risultato dello stesso tipo. Function ha un argomento, Supplier nessuno, BiConsumer non restituisce niente e a + b da sola non è un’istruzione."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Due argomenti e un risultato dello stesso tipo. Function ha un argomento, Supplier nessuno, BiConsumer non restituisce niente e a + b da sola non è un’istruzione.",
      "id": 7,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #08] Lambda e interfacce: Quale method reference equivale alla lambda?",
      "topic": "funzionale",
      "question": "Quale method reference equivale alla lambda?<pre><code>Function&lt;String, Integer&gt; f = s -&gt; s.length();</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "String::length"
        },
        {
          "origKey": "b",
          "text": "String.length()"
        },
        {
          "origKey": "c",
          "text": "s::length"
        },
        {
          "origKey": "d",
          "text": "String::length()"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #8",
      "explanation": [
        "Tipo::metodoDiIstanza : l’argomento della lambda diventa l’oggetto su cui il metodo è chiamato. Mai parentesi; s fuori dalla lambda non esiste."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Tipo::metodoDiIstanza : l’argomento della lambda diventa l’oggetto su cui il metodo è chiamato. Mai parentesi; s fuori dalla lambda non esiste.",
      "id": 8,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #09] Lambda e interfacce: Che cosa succede?",
      "topic": "funzionale",
      "question": "Che cosa succede?<pre><code>int k = 10;\nFunction&lt;Integer, Integer&gt; f = x -&gt; x + k;\nk = 20;\nSystem.out.println(f.apply(1));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Stampa 11 : la lambda ha copiato k quando è nata"
        },
        {
          "origKey": "b",
          "text": "Non compila"
        },
        {
          "origKey": "c",
          "text": "Stampa 21 : la lambda legge k quando è chiamata"
        },
        {
          "origKey": "d",
          "text": "Compila, ma apply lancia un’eccezione"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #9",
      "explanation": [
        "Una lambda cattura solo variabili locali final o effectively final: k = 20 rende k non catturabile."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Una lambda cattura solo variabili locali final o effectively final: k = 20 rende k non catturabile.",
      "id": 9,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #10] Lambda e interfacce: Che cosa stampa?",
      "topic": "funzionale",
      "question": "Che cosa stampa?<pre><code>List&lt;String&gt; l = new ArrayList&lt;&gt;(List.of(\"pera\", \"fico\", \"uva\", \"mela\"));\nl.sort(Comparator.comparing(String::length)\n                 .thenComparing(Comparator.reverseOrder()));\nSystem.out.println(l);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "[uva, fico, mela, pera]"
        },
        {
          "origKey": "b",
          "text": "[pera, mela, fico, uva]"
        },
        {
          "origKey": "c",
          "text": "[uva, pera, mela, fico]"
        },
        {
          "origKey": "d",
          "text": "[fico, mela, pera, uva]"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #10",
      "explanation": [
        "comparing(String::length) mette prima uva (3 lettere); le altre tre, da 4, sono a pari merito. thenComparing decide solo i pari merito, e reverseOrder() è l’alfabetico rovesciato: pera , mela , fico . La A dimentica il rovescio, la B e la D dimenticano la lunghezza; .reversed() in fondo rovescerebbe invece tutto."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. comparing(String::length) mette prima uva (3 lettere); le altre tre, da 4, sono a pari merito. thenComparing decide solo i pari merito, e reverseOrder() è l’alfabetico rovesciato: pera , mela , fico . La A dimentica il rovescio, la B e la D dimenticano la lunghezza; .reversed() in fondo rovescerebbe invece tutto.",
      "id": 10,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #11] Lambda e interfacce: Che cosa succede?",
      "topic": "funzionale",
      "question": "Che cosa succede?<pre><code>interface A { default String chi() { return \"A\"; } }\ninterface B { default String chi() { return \"B\"; } }\nclass C implements A, B { }\nSystem.out.println(new C().chi());</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Stampa A : vince la prima interfaccia dichiarata"
        },
        {
          "origKey": "b",
          "text": "Stampa B : vince l’ultima"
        },
        {
          "origKey": "c",
          "text": "Compila, ed è chi() a lanciare un’eccezione per ambiguità"
        },
        {
          "origKey": "d",
          "text": "Non compila finché C non ridefinisce chi()"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #11",
      "explanation": [
        "Due default in conflitto: decide la classe, che può scegliere con A.super.chi() ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Due default in conflitto: decide la classe, che può scegliere con A.super.chi() .",
      "id": 11,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #12] Lambda e interfacce: Si aggiunge Triangle a permits . E area ?",
      "topic": "funzionale",
      "question": "Si aggiunge Triangle a permits . E area ?<pre><code>sealed interface Shape2d permits Circle, Rectangle { }\nrecord Circle(double r) implements Shape2d { }\nrecord Rectangle(double w, double h) implements Shape2d { }\nstatic double area(Shape2d s) {\n    return switch (s) {\n        case Circle c    -&gt; Math.PI * c.r() * c.r();\n        case Rectangle r -&gt; r.w() * r.h();\n    };\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Non compila più"
        },
        {
          "origKey": "b",
          "text": "Compila; MatchException sui triangoli"
        },
        {
          "origKey": "c",
          "text": "Compila; sui triangoli vale 0"
        },
        {
          "origKey": "d",
          "text": "Non compilava già: manca default"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 02 (Lambda e interfacce) · Quesito #12",
      "explanation": [
        "Con sealed il compilatore conosce tutti i casi: lo switch è esaustivo senza default , finché il mondo non cresce."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Con sealed il compilatore conosce tutti i casi: lo switch è esaustivo senza default , finché il mondo non cresce.",
      "id": 12,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #13] Stream: Che cosa stampa?",
      "topic": "funzionale",
      "question": "Che cosa stampa?<pre><code>Stream.of(\"a\", \"b\", \"c\")\n      .filter(s -&gt; { System.out.print(s); return true; });</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "abc"
        },
        {
          "origKey": "b",
          "text": "a"
        },
        {
          "origKey": "c",
          "text": "Non compila: manca il terminale"
        },
        {
          "origKey": "d",
          "text": "Niente"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #13",
      "explanation": [
        "Laziness: senza operazione terminale la pipeline è solo descritta, nessun elemento parte."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Laziness: senza operazione terminale la pipeline è solo descritta, nessun elemento parte.",
      "id": 13,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #14] Stream: Che cosa stampa?",
      "topic": "funzionale",
      "question": "Che cosa stampa?<pre><code>Stream.of(\"a\", \"b\")\n      .map(s -&gt; { System.out.print(\"m\" + s + \" \"); return s; })\n      .forEach(s -&gt; System.out.print(\"f\" + s + \" \"));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "ma fa mb fb"
        },
        {
          "origKey": "b",
          "text": "ma mb fa fb"
        },
        {
          "origKey": "c",
          "text": "fa ma fb mb"
        },
        {
          "origKey": "d",
          "text": "ma mb fb fa"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #14",
      "explanation": [
        "Elaborazione verticale: ogni elemento percorre tutta la pipeline prima che parta il successivo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Elaborazione verticale: ogni elemento percorre tutta la pipeline prima che parta il successivo.",
      "id": 14,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #15] Stream: E con sorted in mezzo?",
      "topic": "funzionale",
      "question": "E con sorted in mezzo?<pre><code>Stream.of(\"b\", \"a\")\n      .map(s -&gt; { System.out.print(\"m\" + s + \" \"); return s; })\n      .sorted()\n      .forEach(s -&gt; System.out.print(\"f\" + s + \" \"));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "mb fb ma fa"
        },
        {
          "origKey": "b",
          "text": "mb ma fa fb"
        },
        {
          "origKey": "c",
          "text": "ma mb fa fb"
        },
        {
          "origKey": "d",
          "text": "ma fa mb fb"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #15",
      "explanation": [
        "sorted è una barriera: deve vedere tutti gli elementi prima di farne uscire uno. A monte si lavora nell’ordine della sorgente, a valle in quello ordinato."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. sorted è una barriera: deve vedere tutti gli elementi prima di farne uscire uno. A monte si lavora nell’ordine della sorgente, a valle in quello ordinato.",
      "id": 15,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #16] Stream: Quante volte viene stampato m ?",
      "topic": "funzionale",
      "question": "Quante volte viene stampato m ?<pre><code>boolean c = Stream.of(\"d2\", \"a2\", \"b1\", \"b3\", \"c\")\n    .map(s -&gt; { System.out.print(\"m \"); return s.toUpperCase(); })\n    .anyMatch(s -&gt; s.startsWith(\"A\"));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5"
        },
        {
          "origKey": "b",
          "text": "1"
        },
        {
          "origKey": "c",
          "text": "2"
        },
        {
          "origKey": "d",
          "text": "0"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #16",
      "explanation": [
        "Short-circuit: anyMatch si ferma al primo true , cioè al secondo elemento. Gli altri tre non entrano nella pipeline."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Short-circuit: anyMatch si ferma al primo true , cioè al secondo elemento. Gli altri tre non entrano nella pipeline.",
      "id": 16,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #17] Stream: Che cosa succede?",
      "topic": "funzionale",
      "question": "Che cosa succede?<pre><code>IntStream.range(0, 5)\n         .sum()\n         .forEach(System.out::println);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Non compila"
        },
        {
          "origKey": "b",
          "text": "Stampa 10"
        },
        {
          "origKey": "c",
          "text": "Stampa da 0 a 4 , uno per riga"
        },
        {
          "origKey": "d",
          "text": "IllegalStateException"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #17",
      "explanation": [
        "sum() è terminale e restituisce un int : su un int non c’è nessun forEach ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. sum() è terminale e restituisce un int : su un int non c’è nessun forEach .",
      "id": 17,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #18] Stream: Che cosa succede?",
      "topic": "funzionale",
      "question": "Che cosa succede?<pre><code>Stream&lt;String&gt; s = Stream.of(\"a\", \"b\");\ns.forEach(System.out::print);\ns.forEach(System.out::print);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Stampa abab"
        },
        {
          "origKey": "b",
          "text": "Stampa ab ; il secondo forEach non trova elementi e non fa niente"
        },
        {
          "origKey": "c",
          "text": "Non compila"
        },
        {
          "origKey": "d",
          "text": "Stampa ab , poi IllegalStateException"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #18",
      "explanation": [
        "Uno stream si consuma una volta sola: per ripassare i dati se ne crea un altro dalla sorgente."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Uno stream si consuma una volta sola: per ripassare i dati se ne crea un altro dalla sorgente.",
      "id": 18,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #19] Stream: Che cosa stampa?",
      "topic": "funzionale",
      "question": "Che cosa stampa?<pre><code>Stream.iterate(new int[]{0, 1}, f -&gt; new int[]{f[1], f[0] + f[1]})\n      .limit(6)\n      .map(f -&gt; f[0])\n      .forEach(n -&gt; System.out.print(n + \" \"));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "1 1 2 3 5 8"
        },
        {
          "origKey": "b",
          "text": "0 1 1 2 3 5"
        },
        {
          "origKey": "c",
          "text": "0 1 2 3 5 8"
        },
        {
          "origKey": "d",
          "text": "0 1 1 2 3 5 8"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #19",
      "explanation": [
        "Le coppie sono (0,1) (1,1) (1,2) (2,3) (3,5) (5,8): limit(6) ne tiene sei, map prende il primo di ciascuna."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Le coppie sono (0,1) (1,1) (1,2) (2,3) (3,5) (5,8): limit(6) ne tiene sei, map prende il primo di ciascuna.",
      "id": 19,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #20] Stream: Che cosa stampa?",
      "topic": "funzionale",
      "question": "Che cosa stampa?<pre><code>Map&lt;Integer, Long&gt; m =\n    Stream.of(\"uva\", \"pera\", \"fico\", \"kiwi\", \"mela\", \"noce\")\n          .collect(Collectors.groupingBy(String::length, Collectors.counting()));\nSystem.out.println(m);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "{3=1, 4=5}"
        },
        {
          "origKey": "b",
          "text": "{3=[uva], 4=[pera, fico, kiwi, mela, noce]}"
        },
        {
          "origKey": "c",
          "text": "{uva=3, pera=4, fico=4, kiwi=4, mela=4, noce=4}"
        },
        {
          "origKey": "d",
          "text": "{1=3, 5=4}"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #20",
      "explanation": [
        "La chiave è la lunghezza; counting() sostituisce la lista del gruppo con il numero dei suoi elementi."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. La chiave è la lunghezza; counting() sostituisce la lista del gruppo con il numero dei suoi elementi.",
      "id": 20,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #21] Stream: Che cosa stampa?",
      "topic": "funzionale",
      "question": "Che cosa stampa?<pre><code>System.out.println(\n    Stream.of(1, 2, 3).filter(n -&gt; n &gt; 5).findFirst());</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "null"
        },
        {
          "origKey": "b",
          "text": "NoSuchElementException"
        },
        {
          "origKey": "c",
          "text": "Optional.empty"
        },
        {
          "origKey": "d",
          "text": "0"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 03 (Stream) · Quesito #21",
      "explanation": [
        "findFirst restituisce un Optional : il risultato che può mancare è un oggetto, non null . L’eccezione arriverebbe solo con get() ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. findFirst restituisce un Optional : il risultato che può mancare è un oggetto, non null . L’eccezione arriverebbe solo con get() .",
      "id": 21,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #22] Thread: Quanti thread crea, oltre a quello che lo esegue?",
      "topic": "concorrenza",
      "question": "Quanti thread crea, oltre a quello che lo esegue?<pre><code>Runnable r = () -&gt; System.out.println(Thread.currentThread().getName());\nnew Thread(r).start();\nnew Thread(r).start();\nr.run();</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "3"
        },
        {
          "origKey": "b",
          "text": "2"
        },
        {
          "origKey": "c",
          "text": "1"
        },
        {
          "origKey": "d",
          "text": "0"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #22",
      "explanation": [
        "Solo start() crea un thread. r.run() è una chiamata di metodo qualunque: gira nel thread che la fa."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Solo start() crea un thread. r.run() è una chiamata di metodo qualunque: gira nel thread che la fa.",
      "id": 22,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #23] Thread: Quanti thread crea?",
      "topic": "concorrenza",
      "question": "Quanti thread crea?<pre><code>Runnable r = () -&gt; System.out.println(\"ciao\");\nr.start();\nr.start();</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "2"
        },
        {
          "origKey": "b",
          "text": "1, poi IllegalThreadStateException"
        },
        {
          "origKey": "c",
          "text": "0: i due compiti girano nel thread chiamante"
        },
        {
          "origKey": "d",
          "text": "Non compila"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #23",
      "explanation": [
        "Runnable è il compito, non il lavoratore: ha solo run() . start() è di Thread ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Runnable è il compito, non il lavoratore: ha solo run() . start() è di Thread .",
      "id": 23,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #24] Thread: Che cosa succede?",
      "topic": "concorrenza",
      "question": "Che cosa succede?<pre><code>Thread t = new Thread(() -&gt; System.out.println(\"ciao\"));\nt.start();\nt.start();</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Partono due thread e ciao esce due volte"
        },
        {
          "origKey": "b",
          "text": "Parte un thread; il secondo start() è ignorato"
        },
        {
          "origKey": "c",
          "text": "Parte un thread; il secondo start() lancia IllegalThreadStateException"
        },
        {
          "origKey": "d",
          "text": "Non compila"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #24",
      "explanation": [
        "Un oggetto Thread si avvia una volta sola: per rifare il lavoro serve un Thread nuovo sullo stesso Runnable ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Un oggetto Thread si avvia una volta sola: per rifare il lavoro serve un Thread nuovo sullo stesso Runnable .",
      "id": 24,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #25] Thread: Che cosa stampa?",
      "topic": "concorrenza",
      "question": "Che cosa stampa?<pre><code>Thread t = new Thread(() -&gt; System.out.print(\"A\"));\nt.start();\nSystem.out.print(\"B\");</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "AB oppure BA : non è deciso dal programma"
        },
        {
          "origKey": "b",
          "text": "Sempre AB"
        },
        {
          "origKey": "c",
          "text": "Sempre BA"
        },
        {
          "origKey": "d",
          "text": "Solo B : senza join il thread non parte"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #25",
      "explanation": [
        "start ritorna subito: da lì i due thread procedono insieme e l’ordine lo sceglie lo scheduler."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. start ritorna subito: da lì i due thread procedono insieme e l’ordine lo sceglie lo scheduler.",
      "id": 25,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #26] Thread: E così?",
      "topic": "concorrenza",
      "question": "E così?<pre><code>Thread t = new Thread(() -&gt; System.out.print(\"A\"));\nt.start();\nt.join();\nSystem.out.print(\"B\");</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "AB oppure BA : non è deciso dal programma"
        },
        {
          "origKey": "b",
          "text": "Sempre AB"
        },
        {
          "origKey": "c",
          "text": "Sempre BA"
        },
        {
          "origKey": "d",
          "text": "Niente: il main resta in attesa di se stesso"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #26",
      "explanation": [
        "join ferma il chiamante finché t non ha finito: B arriva per forza dopo A ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. join ferma il chiamante finché t non ha finito: B arriva per forza dopo A .",
      "id": 26,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #27] Thread: Che cosa stampa?",
      "topic": "concorrenza",
      "question": "Che cosa stampa?<pre><code>static int count = 0;\nRunnable r = () -&gt; { for (int i = 0; i &lt; 100_000; i++) count++; };\nThread t1 = new Thread(r), t2 = new Thread(r);\nt1.start(); t2.start();\nt1.join();  t2.join();\nSystem.out.println(count);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Sempre 200000"
        },
        {
          "origKey": "b",
          "text": "Sempre 100000"
        },
        {
          "origKey": "c",
          "text": "Al più 200000 , e cambia"
        },
        {
          "origKey": "d",
          "text": "ConcurrentModificationException"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #27",
      "explanation": [
        "count++ è leggi, somma, scrivi: se i due thread si intrecciano, un incremento si perde. Nessun errore, solo un numero sbagliato."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. count++ è leggi, somma, scrivi: se i due thread si intrecciano, un incremento si perde. Nessun errore, solo un numero sbagliato.",
      "id": 27,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #28] Thread: Quale modifica rende esatto il contatore di prima?",
      "topic": "concorrenza",
      "question": "Quale modifica rende esatto il contatore di prima?",
      "options": [
        {
          "origKey": "a",
          "text": "Dichiarare count come volatile"
        },
        {
          "origKey": "b",
          "text": "Far eseguire i due compiti a un newFixedThreadPool(2)"
        },
        {
          "origKey": "c",
          "text": "Aggiungere Thread.sleep(1) dopo ogni incremento"
        },
        {
          "origKey": "d",
          "text": "Usare un AtomicInteger e incrementAndGet()"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #28",
      "explanation": [
        "volatile garantisce che il valore si veda, non che leggi-somma-scrivi sia indivisibile. Un pool non cambia niente: i thread sono sempre due sullo stesso dato."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. volatile garantisce che il valore si veda, non che leggi-somma-scrivi sia indivisibile. Un pool non cambia niente: i thread sono sempre due sullo stesso dato.",
      "id": 28,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #29] Thread: Questa classe è thread-safe?",
      "topic": "concorrenza",
      "question": "Questa classe è thread-safe?<pre><code>class Conto {\n    private int saldo;\n    synchronized void versa(int x) { saldo += x; }\n    void preleva(int x) {\n        synchronized (new Object()) { saldo -= x; }\n    }\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Sì: tutti e due i metodi sono sincronizzati"
        },
        {
          "origKey": "b",
          "text": "No: preleva prende ogni volta il monitor di un oggetto diverso"
        },
        {
          "origKey": "c",
          "text": "No: synchronized non vale sui metodi void"
        },
        {
          "origKey": "d",
          "text": "Sì, purché saldo sia anche volatile"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #29",
      "explanation": [
        "versa usa il monitor di this , preleva quello di un oggetto appena creato: non si escludono."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. versa usa il monitor di this , preleva quello di un oggetto appena creato: non si escludono.",
      "id": 29,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #30] Thread: Che cosa fa f.get() ?",
      "topic": "concorrenza",
      "question": "Che cosa fa f.get() ?<pre><code>ExecutorService ex = Executors.newFixedThreadPool(4);\nFuture&lt;Integer&gt; f = ex.submit(() -&gt; 6 * 7);\nSystem.out.println(f.get());</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Ferma il chiamante finché il risultato è pronto, poi restituisce 42"
        },
        {
          "origKey": "b",
          "text": "Restituisce null se il compito non è ancora finito"
        },
        {
          "origKey": "c",
          "text": "Esegue il compito nel thread chiamante"
        },
        {
          "origKey": "d",
          "text": "Lancia un’eccezione se isDone() è false"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #30",
      "explanation": [
        "Un Future è un risultato che arriverà: get() lo aspetta. Per non restare fermi si chiede prima isDone() , o si usa get con il tempo massimo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Un Future è un risultato che arriverà: get() lo aspetta. Per non restare fermi si chiede prima isDone() , o si usa get con il tempo massimo.",
      "id": 30,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #31] Thread: Il main è finito, il programma no. Perché?",
      "topic": "concorrenza",
      "question": "Il main è finito, il programma no. Perché?<pre><code>public static void main(String[] args) throws Exception {\n    ExecutorService ex = Executors.newFixedThreadPool(4);\n    Future&lt;Integer&gt; f = ex.submit(() -&gt; 6 * 7);\n    System.out.println(f.get());\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Il compito non è finito: get() non lo aspetta"
        },
        {
          "origKey": "b",
          "text": "Sul pool va chiamato join()"
        },
        {
          "origKey": "c",
          "text": "I thread del pool restano in attesa di altri compiti: manca shutdown()"
        },
        {
          "origKey": "d",
          "text": "Il garbage collector non ha ancora raccolto l’executor"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #31",
      "explanation": [
        "I thread di un pool non sono daemon: la JVM esce solo quando sono finiti. shutdown() , oppure l’executor in un try con risorse."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. I thread di un pool non sono daemon: la JVM esce solo quando sono finiti. shutdown() , oppure l’executor in un try con risorse.",
      "id": 31,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #32] Thread: Quale intervallo tocca all’ultimo compito?",
      "topic": "concorrenza",
      "question": "Quale intervallo tocca all’ultimo compito?<pre><code>int n = 100, t = 3;\nfor (int i = 0; i &lt; t; i++) {\n    int da = i * n / t;\n    int a  = (i + 1) * n / t;        // il compito i lavora su [da, a)\n    ...\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "[67, 100)"
        },
        {
          "origKey": "b",
          "text": "[66, 99)"
        },
        {
          "origKey": "c",
          "text": "[67, 99)"
        },
        {
          "origKey": "d",
          "text": "[66, 100)"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #32",
      "explanation": [
        "Divisione intera: 2·100/3 = 66 e 3·100/3 = 100. Calcolando gli estremi così le fette sono [0, 33), [33, 66), [66, 100): nessun elemento perso o contato due volte."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Divisione intera: 2·100/3 = 66 e 3·100/3 = 100. Calcolando gli estremi così le fette sono [0, 33), [33, 66), [66, 100): nessun elemento perso o contato due volte.",
      "id": 32,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #33] Thread: Quale affermazione sui thread virtuali è corretta?",
      "topic": "concorrenza",
      "question": "Quale affermazione sui thread virtuali è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "Rendono più veloci i compiti di puro calcolo"
        },
        {
          "origKey": "b",
          "text": "Vanno riusati in un pool, come quelli di piattaforma"
        },
        {
          "origKey": "c",
          "text": "Costano poco: uno per ogni compito che passa il tempo ad aspettare"
        },
        {
          "origKey": "d",
          "text": "Non possono usare lock, code e atomiche"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 04 (Thread) · Quesito #33",
      "explanation": [
        "Sono per l’attesa (rete, file, sleep ), non per il calcolo; non si mettono in pool e il resto del codice concorrente è lo stesso."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Sono per l’attesa (rete, file, sleep ), non per il calcolo; non si mettono in pool e il resto del codice concorrente è lo stesso.",
      "id": 33,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #34] Swing ed eventi: Che cosa si vede nella finestra?",
      "topic": "gui_rete",
      "question": "Che cosa si vede nella finestra?<pre><code>JFrame f = new JFrame(\"Prova\");\nf.add(new JButton(\"A\"));\nf.add(new JButton(\"B\"));\nf.setSize(300, 200);\nf.setVisible(true);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Solo B , grande quanto la finestra"
        },
        {
          "origKey": "b",
          "text": "A e B affiancati, alla loro dimensione preferita"
        },
        {
          "origKey": "c",
          "text": "A sopra e B sotto"
        },
        {
          "origKey": "d",
          "text": "Niente: la seconda add lancia un’eccezione"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 05 (Swing ed eventi) · Quesito #34",
      "explanation": [
        "Il pannello di un JFrame ha un BorderLayout : add senza posizione vuol dire CENTER , e il centro tiene un componente solo. Con un JPanel ( FlowLayout ) sarebbe la B."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Il pannello di un JFrame ha un BorderLayout : add senza posizione vuol dire CENTER , e il centro tiene un componente solo. Con un JPanel ( FlowLayout ) sarebbe la B.",
      "id": 34,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #35] Swing ed eventi: Quale listener riceve il trascinamento del mouse?",
      "topic": "gui_rete",
      "question": "Quale listener riceve il trascinamento del mouse?",
      "options": [
        {
          "origKey": "a",
          "text": "MouseListener"
        },
        {
          "origKey": "b",
          "text": "MouseMotionListener"
        },
        {
          "origKey": "c",
          "text": "MouseWheelListener"
        },
        {
          "origKey": "d",
          "text": "ActionListener"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 05 (Swing ed eventi) · Quesito #35",
      "explanation": [
        "mouseMoved e mouseDragged sono di MouseMotionListener . MouseListener ha premuto, rilasciato, clic, entrato, uscito. MouseAdapter li implementa tutti e due, ma va registrato con il metodo add giusto."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. mouseMoved e mouseDragged sono di MouseMotionListener . MouseListener ha premuto, rilasciato, clic, entrato, uscito. MouseAdapter li implementa tutti e due, ma va registrato con il metodo add giusto.",
      "id": 35,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #36] Swing ed eventi: Su quale thread gira il listener di un javax.swing.Timer ?",
      "topic": "gui_rete",
      "question": "Su quale thread gira il listener di un javax.swing.Timer ?",
      "options": [
        {
          "origKey": "a",
          "text": "Su un thread nuovo a ogni scatto"
        },
        {
          "origKey": "b",
          "text": "Sul thread main"
        },
        {
          "origKey": "c",
          "text": "Su un thread del pool comune"
        },
        {
          "origKey": "d",
          "text": "Sull’Event Dispatch Thread"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 05 (Swing ed eventi) · Quesito #36",
      "explanation": [
        "Per questo dal suo listener si possono toccare i componenti, e per questo un listener lento ferma la finestra. java.util.Timer usa invece un thread suo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Per questo dal suo listener si possono toccare i componenti, e per questo un listener lento ferma la finestra. java.util.Timer usa invece un thread suo.",
      "id": 36,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #37] Swing ed eventi: Che cosa vede chi preme il pulsante?",
      "topic": "gui_rete",
      "question": "Che cosa vede chi preme il pulsante?<pre><code>btn.addActionListener(e -&gt; {\n    lbl.setText(\"Calcolo...\");\n    long n = contaPrimi(100_000_000);          // dieci secondi\n    lbl.setText(\"Trovati \" + n);\n});</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "«Calcolo…», e dopo dieci secondi il risultato; intanto la finestra risponde"
        },
        {
          "origKey": "b",
          "text": "«Calcolo…» con la finestra ferma, poi il risultato"
        },
        {
          "origKey": "c",
          "text": "La finestra ferma dieci secondi, poi direttamente il risultato"
        },
        {
          "origKey": "d",
          "text": "Un’eccezione: setText non si chiama da un listener"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 05 (Swing ed eventi) · Quesito #37",
      "explanation": [
        "Il listener gira sull’EDT, lo stesso thread che ridisegna: finché non ritorna, nemmeno «Calcolo…» viene disegnato."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Il listener gira sull’EDT, lo stesso thread che ridisegna: finché non ritorna, nemmeno «Calcolo…» viene disegnato.",
      "id": 37,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #38] Swing ed eventi: In uno SwingWorker , dove girano i due metodi?",
      "topic": "gui_rete",
      "question": "In uno SwingWorker , dove girano i due metodi?",
      "options": [
        {
          "origKey": "a",
          "text": "doInBackground e done tutti e due sull’EDT"
        },
        {
          "origKey": "b",
          "text": "doInBackground su un thread di lavoro, done sull’EDT"
        },
        {
          "origKey": "c",
          "text": "doInBackground sull’EDT, done su un thread di lavoro"
        },
        {
          "origKey": "d",
          "text": "Tutti e due su un thread di lavoro"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 05 (Swing ed eventi) · Quesito #38",
      "explanation": [
        "Il lavoro fuori, il rientro dentro: in done si legge il risultato con get() e si aggiornano i componenti."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Il lavoro fuori, il rientro dentro: in done si legge il risultato con get() e si aggiornano i componenti.",
      "id": 38,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #39] Swing ed eventi: Da un thread di lavoro, come si aggiorna l’etichetta?",
      "topic": "gui_rete",
      "question": "Da un thread di lavoro, come si aggiorna l’etichetta?",
      "options": [
        {
          "origKey": "a",
          "text": "SwingUtilities.invokeLater(() -&gt; lbl.setText(s));"
        },
        {
          "origKey": "b",
          "text": "lbl.setText(s); — i componenti Swing sono thread-safe"
        },
        {
          "origKey": "c",
          "text": "synchronized (lbl) { lbl.setText(s); }"
        },
        {
          "origKey": "d",
          "text": "lbl.setText(s); lbl.repaint();"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 05 (Swing ed eventi) · Quesito #39",
      "explanation": [
        "I componenti si toccano solo dall’EDT: invokeLater mette il compito nella coda degli eventi. Sincronizzarsi su lbl non serve: Swing non prende quel monitor."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. I componenti si toccano solo dall’EDT: invokeLater mette il compito nella coda degli eventi. Sincronizzarsi su lbl non serve: Swing non prende quel monitor.",
      "id": 39,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #40] Grafica e trasformazioni: Che cosa fa repaint() ?",
      "topic": "gui_rete",
      "question": "Che cosa fa repaint() ?",
      "options": [
        {
          "origKey": "a",
          "text": "Chiama subito paintComponent e ritorna a disegno finito"
        },
        {
          "origKey": "b",
          "text": "Chiede un ridisegno: paintComponent sarà chiamata più tardi, dall’EDT"
        },
        {
          "origKey": "c",
          "text": "Cancella il componente con il colore di sfondo"
        },
        {
          "origKey": "d",
          "text": "Ridisegna solo se la dimensione del componente è cambiata"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 06 (Grafica e trasformazioni) · Quesito #40",
      "explanation": [
        "È una richiesta messa in coda, e si può fare da qualunque thread. Più richieste vicine possono diventare un solo ridisegno."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. È una richiesta messa in coda, e si può fare da qualunque thread. Più richieste vicine possono diventare un solo ridisegno.",
      "id": 40,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #41] Grafica e trasformazioni: Quale affermazione su paintComponent è corretta?",
      "topic": "gui_rete",
      "question": "Quale affermazione su paintComponent è corretta?",
      "options": [
        {
          "origKey": "a",
          "text": "La chiama il nostro codice ogni volta che cambiano i dati"
        },
        {
          "origKey": "b",
          "text": "Deve finire con repaint() , altrimenti il disegno non compare"
        },
        {
          "origKey": "c",
          "text": "La chiama Swing quando serve: deve solo disegnare lo stato che trova"
        },
        {
          "origKey": "d",
          "text": "Riceve un Graphics da conservare in un campo per disegnare più tardi"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 06 (Grafica e trasformazioni) · Quesito #41",
      "explanation": [
        "Noi chiediamo con repaint() , Swing chiama. repaint() dentro paintComponent è un ciclo senza fine; il Graphics vale solo per quella chiamata."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Noi chiediamo con repaint() , Swing chiama. repaint() dentro paintComponent è un ciclo senza fine; il Graphics vale solo per quella chiamata.",
      "id": 41,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #42] Grafica e trasformazioni: Che cosa disegna?",
      "topic": "gui_rete",
      "question": "Che cosa disegna?<pre><code>Graphics2D g2 = (Graphics2D) g;\ng2.scale(2, 1);\ng2.drawOval(10, 10, 50, 50);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Un cerchio di diametro 100"
        },
        {
          "origKey": "b",
          "text": "Un cerchio di diametro 50 spostato a destra"
        },
        {
          "origKey": "c",
          "text": "Un’ellisse larga 50 e alta 100"
        },
        {
          "origKey": "d",
          "text": "Un’ellisse larga 100 e alta 50, che parte da x = 20"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 06 (Grafica e trasformazioni) · Quesito #42",
      "explanation": [
        "La scala agisce sulle coordinate, non solo sulle misure: raddoppia tutte le x, compresa la posizione. Con scale(2, 2) sarebbe un cerchio di diametro 100."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. La scala agisce sulle coordinate, non solo sulle misure: raddoppia tutte le x, compresa la posizione. Con scale(2, 2) sarebbe un cerchio di diametro 100.",
      "id": 42,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #43] Grafica e trasformazioni: Dove finisce l’angolo in alto a sinistra?",
      "topic": "gui_rete",
      "question": "Dove finisce l’angolo in alto a sinistra?<pre><code>g2.translate(100, 0);\ng2.scale(2, 2);\ng2.fillRect(10, 10, 20, 20);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "(120, 20)"
        },
        {
          "origKey": "b",
          "text": "(220, 20)"
        },
        {
          "origKey": "c",
          "text": "(110, 10)"
        },
        {
          "origKey": "d",
          "text": "(120, 10)"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 06 (Grafica e trasformazioni) · Quesito #43",
      "explanation": [
        "L’ultima trasformazione chiamata è la prima applicata al punto: prima la scala, (20, 20), poi lo spostamento, (120, 20)."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. L’ultima trasformazione chiamata è la prima applicata al punto: prima la scala, (20, 20), poi lo spostamento, (120, 20).",
      "id": 43,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-J-01 #44] Grafica e trasformazioni: E a ordine invertito?",
      "topic": "gui_rete",
      "question": "E a ordine invertito?<pre><code>g2.scale(2, 2);\ng2.translate(100, 0);\ng2.fillRect(10, 10, 20, 20);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "(120, 20)"
        },
        {
          "origKey": "b",
          "text": "(220, 20)"
        },
        {
          "origKey": "c",
          "text": "(110, 10)"
        },
        {
          "origKey": "d",
          "text": "(120, 10)"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 06 (Grafica e trasformazioni) · Quesito #44",
      "explanation": [
        "Prima lo spostamento, (110, 10), poi la scala, (220, 20): anche lo spostamento viene raddoppiato. L’ordine conta."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Prima lo spostamento, (110, 10), poi la scala, (220, 20): anche lo spostamento viene raddoppiato. L’ordine conta.",
      "id": 44,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #45] Grafica e trasformazioni: In che direzione va la linea?",
      "topic": "gui_rete",
      "question": "In che direzione va la linea?<pre><code>g2.rotate(Math.PI / 2);\ng2.drawLine(0, 0, 100, 0);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Verso destra"
        },
        {
          "origKey": "b",
          "text": "Verso l’alto"
        },
        {
          "origKey": "c",
          "text": "Verso il basso"
        },
        {
          "origKey": "d",
          "text": "Verso sinistra"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 06 (Grafica e trasformazioni) · Quesito #45",
      "explanation": [
        "Un angolo positivo porta l’asse x verso l’asse y, e sullo schermo la y cresce verso il basso: da (0, 0) a (0, 100)."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Un angolo positivo porta l’asse x verso l’asse y, e sullo schermo la y cresce verso il basso: da (0, 0) a (0, 100).",
      "id": 45,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #46] Model, View, Controller: Quale affermazione rispetta il pattern MVC?",
      "topic": "gui_rete",
      "question": "Quale affermazione rispetta il pattern MVC?",
      "options": [
        {
          "origKey": "a",
          "text": "Il Model, quando cambia, chiama view.repaint()"
        },
        {
          "origKey": "b",
          "text": "Il Model non conosce View e Controller: avvisa i listener registrati"
        },
        {
          "origKey": "c",
          "text": "La View fa avanzare il Model dentro paintComponent"
        },
        {
          "origKey": "d",
          "text": "Il Controller disegna lo stato del Model sul pannello"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 07 (Model, View, Controller) · Quesito #46",
      "explanation": [
        "Le dipendenze vanno verso il Model, mai dal Model verso fuori: niente Swing nel Model, che così si prova senza finestra."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Le dipendenze vanno verso il Model, mai dal Model verso fuori: niente Swing nel Model, che così si prova senza finestra.",
      "id": 46,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #47] Model, View, Controller: Quante volte stampa cambiato ?",
      "topic": "gui_rete",
      "question": "Quante volte stampa cambiato ?<pre><code>PropertyChangeSupport pcs = new PropertyChangeSupport(this);\npcs.addPropertyChangeListener(e -&gt; System.out.println(\"cambiato\"));\npcs.firePropertyChange(\"punti\", 5, 5);\npcs.firePropertyChange(\"punti\", 5, 6);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "1"
        },
        {
          "origKey": "b",
          "text": "2"
        },
        {
          "origKey": "c",
          "text": "0"
        },
        {
          "origKey": "d",
          "text": "Nessuna: eccezione"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 07 (Model, View, Controller) · Quesito #47",
      "explanation": [
        "Se vecchio e nuovo valore sono uguali l’evento non parte: è ciò che impedisce a Model e View di rincorrersi in tondo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Se vecchio e nuovo valore sono uguali l’evento non parte: è ciò che impedisce a Model e View di rincorrersi in tondo.",
      "id": 47,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #48] Model, View, Controller: Perché il Model non avanza dentro paintComponent ?",
      "topic": "gui_rete",
      "question": "Perché il Model non avanza dentro paintComponent ?",
      "options": [
        {
          "origKey": "a",
          "text": "Perché paintComponent gira fuori dall’EDT"
        },
        {
          "origKey": "b",
          "text": "Perché da lì il Model si può solo leggere: il compilatore lo impedisce"
        },
        {
          "origKey": "c",
          "text": "Perché quando e quante volte viene chiamata lo decide Swing, non noi"
        },
        {
          "origKey": "d",
          "text": "Perché il calcolo rallenterebbe il disegno"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 07 (Model, View, Controller) · Quesito #48",
      "explanation": [
        "Basta ridimensionare la finestra per avere ridisegni in più, e il mondo correrebbe più in fretta. Il tempo avanza nel Controller, con il timer; paintComponent legge e disegna."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Basta ridimensionare la finestra per avere ridisegni in più, e il mondo correrebbe più in fretta. Il tempo avanza nel Controller, con il timer; paintComponent legge e disegna.",
      "id": 48,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #49] Rete: Che cosa fa server.accept() ?",
      "topic": "gui_rete",
      "question": "Che cosa fa server.accept() ?",
      "options": [
        {
          "origKey": "a",
          "text": "Restituisce subito true se un client è in attesa"
        },
        {
          "origKey": "b",
          "text": "Restituisce un nuovo ServerSocket per il prossimo client"
        },
        {
          "origKey": "c",
          "text": "Restituisce l’indirizzo del client come String"
        },
        {
          "origKey": "d",
          "text": "Aspetta che un client si colleghi e restituisce il Socket per parlargli"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 08 (Rete) · Quesito #49",
      "explanation": [
        "ServerSocket aspetta, Socket bussa; accept è bloccante e restituisce la connessione con quel client."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. ServerSocket aspetta, Socket bussa; accept è bloccante e restituisce la connessione con quel client.",
      "id": 49,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #50] Rete: Arriva un secondo client",
      "topic": "gui_rete",
      "question": "Arriva un secondo client<pre><code>try (ServerSocket server = new ServerSocket(1234)) {\n    while (true) {\n        Socket s = server.accept();\n        servi(s);                    // dialoga finché il client chiude\n    }\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Si collega, ma nessuno gli risponde finché il primo non ha finito"
        },
        {
          "origKey": "b",
          "text": "La connessione è rifiutata con una ConnectException"
        },
        {
          "origKey": "c",
          "text": "È servito in parallelo: accept avvia un thread per ogni client"
        },
        {
          "origKey": "d",
          "text": "Il primo client viene scollegato"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-J-01 · Sez. 08 (Rete) · Quesito #50",
      "explanation": [
        "Il solo thread del server è dentro servi : serve un thread per sessione."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Il solo thread del server è dentro servi : serve un thread per sessione.",
      "id": 50,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #51] Rete: Quando in.readLine() restituisce null ?",
      "topic": "gui_rete",
      "question": "Quando in.readLine() restituisce null ?",
      "options": [
        {
          "origKey": "a",
          "text": "Quando l’altro capo manda una riga vuota"
        },
        {
          "origKey": "b",
          "text": "Quando l’altro capo ha chiuso la connessione"
        },
        {
          "origKey": "c",
          "text": "Quando scade il tempo massimo di lettura"
        },
        {
          "origKey": "d",
          "text": "Quando in quel momento non c’è niente da leggere"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-J-01 · Sez. 08 (Rete) · Quesito #51",
      "explanation": [
        "null è la fine del flusso. Una riga vuota è \"\" ; se non c’è niente da leggere readLine aspetta, e il timeout è un’eccezione."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. null è la fine del flusso. Una riga vuota è \"\" ; se non c’è niente da leggere readLine aspetta, e il timeout è un’eccezione.",
      "id": 51,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-J-01 #52] Rete: Il client resta fermo su readLine . Perché?",
      "topic": "gui_rete",
      "question": "Il client resta fermo su readLine . Perché?<pre><code>PrintWriter out = new PrintWriter(socket.getOutputStream());\nout.println(\"CIAO\");\nString risposta = in.readLine();      // il server risponde a ogni riga</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "println non manda il fine riga sui socket"
        },
        {
          "origKey": "b",
          "text": "Il server deve prima chiamare di nuovo accept"
        },
        {
          "origKey": "c",
          "text": "La riga è rimasta nel buffer del PrintWriter : manca il flush"
        },
        {
          "origKey": "d",
          "text": "TCP consegna i dati solo alla chiusura del socket"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-J-01 · Sez. 08 (Rete) · Quesito #52",
      "explanation": [
        "println raccoglie, non manda: serve flush() o l’autoflush, new PrintWriter(…, true) . Nessun errore: i due programmi si aspettano per sempre."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. println raccoglie, non manda: serve flush() o l’autoflush, new PrintWriter(…, true) . Nessun errore: i due programmi si aspettano per sempre.",
      "id": 52,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-J-01 #53] Rete: Dove si tengono le sessioni aperte? Un thread per…",
      "topic": "gui_rete",
      "question": "Dove si tengono le sessioni aperte? Un thread per client; ognuno aggiunge, toglie e scorre le sessioni degli altri.",
      "options": [
        {
          "origKey": "a",
          "text": "In una ArrayList : ogni thread ne vede una copia sua"
        },
        {
          "origKey": "b",
          "text": "In una HashMap : i thread virtuali non corrono mai insieme"
        },
        {
          "origKey": "c",
          "text": "In una variabile locale del metodo che serve il client"
        },
        {
          "origKey": "d",
          "text": "In una ConcurrentHashMap , o con ogni accesso sincronizzato"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-J-01 · Sez. 08 (Rete) · Quesito #53",
      "explanation": [
        "È stato condiviso fra molti thread, virtuali o no: le collezioni ordinarie non reggono modifiche contemporanee."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. È stato condiviso fra molti thread, virtuali o no: le collezioni ordinarie non reggono modifiche contemporanee.",
      "id": 53,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #01] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int x = 5;\nint *p = &amp;x;\n*p = *p + 1;\nprintf(\"%d\\n\", x);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5"
        },
        {
          "origKey": "b",
          "text": "6"
        },
        {
          "origKey": "c",
          "text": "L’indirizzo di x"
        },
        {
          "origKey": "d",
          "text": "Non compila"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #1",
      "explanation": [
        "p contiene l’indirizzo di x : *p è x , in lettura e in scrittura."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. p contiene l’indirizzo di x : *p è x , in lettura e in scrittura.",
      "id": 54,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #02] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>void swap(int a, int b) { int t = a; a = b; b = t; }\nint x = 1, y = 2;\nswap(x, y);\nprintf(\"%d %d\\n\", x, y);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "2 1"
        },
        {
          "origKey": "b",
          "text": "1 1"
        },
        {
          "origKey": "c",
          "text": "1 2"
        },
        {
          "origKey": "d",
          "text": "2 2"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #2",
      "explanation": [
        "In C gli argomenti passano per valore: swap scambia le sue copie. Per toccare x e y servono i loro indirizzi."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. In C gli argomenti passano per valore: swap scambia le sue copie. Per toccare x e y servono i loro indirizzi.",
      "id": 55,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #03] Puntatori: Quale firma permette di scrivere azzera(&n) ? n è un…",
      "topic": "c_memory",
      "question": "Quale firma permette di scrivere azzera(&amp;n) ? n è un int del chiamante, e la funzione lo deve portare a zero.",
      "options": [
        {
          "origKey": "a",
          "text": "void azzera(int n);"
        },
        {
          "origKey": "b",
          "text": "void azzera(int &amp;n);"
        },
        {
          "origKey": "c",
          "text": "void azzera(const int *n);"
        },
        {
          "origKey": "d",
          "text": "void azzera(int *n);"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #3",
      "explanation": [
        "&amp;n è un int * . int &amp;n è C++, non C; con const int * la funzione potrebbe leggere n ma non azzerarlo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. &amp;n è un int * . int &amp;n è C++, non C; con const int * la funzione potrebbe leggere n ma non azzerarlo.",
      "id": 56,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-C-01 #04] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int i[] = {2, 5, 7};\nint *p = &amp;i[*i];\nint k = (*p)--;\nprintf(\"%d %d %d\\n\", k, i[2], *p);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "7 7 6"
        },
        {
          "origKey": "b",
          "text": "6 6 6"
        },
        {
          "origKey": "c",
          "text": "7 6 6"
        },
        {
          "origKey": "d",
          "text": "5 4 4"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #4",
      "explanation": [
        "*i è i[0] , cioè 2: p punta a i[2] . (*p)-- dà il valore di prima, 7, e poi abbassa la cella a 6."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. *i è i[0] , cioè 2: p punta a i[2] . (*p)-- dà il valore di prima, 7, e poi abbassa la cella a 6.",
      "id": 57,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-C-01 #05] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int v[] = {1, 2, 3};\nint *q = v;\nint a = *q++;\nint b = (*q)++;\nprintf(\"%d %d %d\\n\", a, b, v[1]);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "1 2 3"
        },
        {
          "origKey": "b",
          "text": "1 2 2"
        },
        {
          "origKey": "c",
          "text": "2 2 3"
        },
        {
          "origKey": "d",
          "text": "1 3 3"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #5",
      "explanation": [
        "*q++ è *(q++) : legge v[0] e sposta il puntatore. (*q)++ legge v[1] , cioè 2, e incrementa la cella, che diventa 3."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. *q++ è *(q++) : legge v[0] e sposta il puntatore. (*q)++ legge v[1] , cioè 2, e incrementa la cella, che diventa 3.",
      "id": 58,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #06] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int v[] = {10, 20, 30, 40};\nint *p = v + 1;\nprintf(\"%d %d\\n\", *(p + 2), p[-1]);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "30 10"
        },
        {
          "origKey": "b",
          "text": "40 10"
        },
        {
          "origKey": "c",
          "text": "40 20"
        },
        {
          "origKey": "d",
          "text": "22 9"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #6",
      "explanation": [
        "p punta a v[1] . *(p + 2) è v[3] ; p[-1] è *(p - 1) , cioè v[0] : un indice negativo è lecito, se si resta nell’array."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. p punta a v[1] . *(p + 2) è v[3] ; p[-1] è *(p - 1) , cioè v[0] : un indice negativo è lecito, se si resta nell’array.",
      "id": 59,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #07] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int v[4];\nint *p = &amp;v[0], *q = &amp;v[3];\nprintf(\"%td\\n\", q - p);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "12"
        },
        {
          "origKey": "b",
          "text": "4"
        },
        {
          "origKey": "c",
          "text": "16"
        },
        {
          "origKey": "d",
          "text": "3"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #7",
      "explanation": [
        "L’aritmetica dei puntatori conta elementi, non byte: fra v[0] e v[3] ce ne sono tre, anche se i byte sono dodici."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. L’aritmetica dei puntatori conta elementi, non byte: fra v[0] e v[3] ce ne sono tre, anche se i byte sono dodici.",
      "id": 60,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #08] Puntatori: Quale riga non compila?",
      "topic": "c_memory",
      "question": "Quale riga non compila?<pre><code>int x = 1, y = 2;\nconst int *p = &amp;x;\nint *const q = &amp;x;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "p = &amp;y;"
        },
        {
          "origKey": "b",
          "text": "*q = 5;"
        },
        {
          "origKey": "c",
          "text": "*p = 5;"
        },
        {
          "origKey": "d",
          "text": "x = 5;"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #8",
      "explanation": [
        "Si legge da destra: p è un puntatore a int costante, q un puntatore costante a int . Attraverso p non si scrive; q non si può spostare."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Si legge da destra: p è un puntatore a int costante, q un puntatore costante a int . Attraverso p non si scrive; q non si può spostare.",
      "id": 61,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #09] Puntatori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>void punta(int **pp, int *dove) { *pp = dove; }\nint a = 1, b = 2;\nint *p = &amp;a;\npunta(&amp;p, &amp;b);\n*p = 9;\nprintf(\"%d %d\\n\", a, b);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "9 2"
        },
        {
          "origKey": "b",
          "text": "1 9"
        },
        {
          "origKey": "c",
          "text": "9 9"
        },
        {
          "origKey": "d",
          "text": "1 2"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 01 (Puntatori) · Quesito #9",
      "explanation": [
        "punta riceve l’indirizzo di p e ne cambia il contenuto: dopo la chiamata p indica b . Per modificare un puntatore del chiamante serve un puntatore a puntatore."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. punta riceve l’indirizzo di p e ne cambia il contenuto: dopo la chiamata p indica b . Per modificare un puntatore del chiamante serve un puntatore a puntatore.",
      "id": 62,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #10] Array e stringhe: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>void f(int v[]) { printf(\"%zu\\n\", sizeof v); }\nint v[10];\nprintf(\"%zu \", sizeof v);\nf(v);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "40 40"
        },
        {
          "origKey": "b",
          "text": "10 10"
        },
        {
          "origKey": "c",
          "text": "40 8"
        },
        {
          "origKey": "d",
          "text": "10 8"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 02 (Array e stringhe) · Quesito #10",
      "explanation": [
        "Passato a una funzione l’array decade a puntatore: dentro f sizeof v è la misura di un int * . La lunghezza viaggia a parte, in un altro parametro."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Passato a una funzione l’array decade a puntatore: dentro f sizeof v è la misura di un int * . La lunghezza viaggia a parte, in un altro parametro.",
      "id": 63,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #11] Array e stringhe: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>char s[] = \"ciao\";\nprintf(\"%zu %zu\\n\", strlen(s), sizeof s);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "4 4"
        },
        {
          "origKey": "b",
          "text": "5 5"
        },
        {
          "origKey": "c",
          "text": "4 8"
        },
        {
          "origKey": "d",
          "text": "4 5"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 02 (Array e stringhe) · Quesito #11",
      "explanation": [
        "strlen conta i caratteri prima di '\\0' ; sizeof misura l’array, che il terminatore lo contiene."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. strlen conta i caratteri prima di '\\0' ; sizeof misura l’array, che il terminatore lo contiene.",
      "id": 64,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #12] Array e stringhe: Che cosa succede?",
      "topic": "c_memory",
      "question": "Che cosa succede?<pre><code>char *s = \"ciao\";\ns[0] = 'C';</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Compila; il comportamento non è definito, di solito il programma cade"
        },
        {
          "origKey": "b",
          "text": "s diventa \"Ciao\""
        },
        {
          "origKey": "c",
          "text": "Non compila: una stringa non si modifica"
        },
        {
          "origKey": "d",
          "text": "Viene modificata una copia: il letterale resta \"ciao\""
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 02 (Array e stringhe) · Quesito #12",
      "explanation": [
        "s punta a un letterale, che sta in memoria di sola lettura. Con char s[] = \"ciao\"; l’array è una copia propria e si può scrivere."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. s punta a un letterale, che sta in memoria di sola lettura. Con char s[] = \"ciao\"; l’array è una copia propria e si può scrivere.",
      "id": 65,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #13] Array e stringhe: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>char a[] = \"ciao\", b[] = \"ciao\";\nif (a == b) puts(\"uguali\");\nelse        puts(\"diverse\");</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "uguali"
        },
        {
          "origKey": "b",
          "text": "diverse"
        },
        {
          "origKey": "c",
          "text": "Non compila"
        },
        {
          "origKey": "d",
          "text": "Dipende dal compilatore"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 02 (Array e stringhe) · Quesito #13",
      "explanation": [
        "a == b confronta due indirizzi, e gli array sono due. Il contenuto si confronta con strcmp(a, b) == 0 ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. a == b confronta due indirizzi, e gli array sono due. Il contenuto si confronta con strcmp(a, b) == 0 .",
      "id": 66,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #14] Array e stringhe: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>char s[3] = {'a', 'b', 'c'};\nprintf(\"%zu\\n\", strlen(s));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Non è definito: manca il terminatore"
        },
        {
          "origKey": "b",
          "text": "3"
        },
        {
          "origKey": "c",
          "text": "2"
        },
        {
          "origKey": "d",
          "text": "4"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 02 (Array e stringhe) · Quesito #14",
      "explanation": [
        "L’array ha tre posti e tre caratteri: per '\\0' non c’è spazio. strlen prosegue oltre l’array finché non trova uno zero."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. L’array ha tre posti e tre caratteri: per '\\0' non c’è spazio. strlen prosegue oltre l’array finché non trova uno zero.",
      "id": 67,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-C-01 #15] Array e stringhe: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\nprintf(\"%d %d\\n\", *(*(m + 1) + 2), (*m)[1]);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5 2"
        },
        {
          "origKey": "b",
          "text": "6 1"
        },
        {
          "origKey": "c",
          "text": "3 4"
        },
        {
          "origKey": "d",
          "text": "6 2"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 02 (Array e stringhe) · Quesito #15",
      "explanation": [
        "m + 1 è la seconda riga; *(m + 1) il suo primo elemento visto come int * , più 2: m[1][2] . *m è la prima riga: (*m)[1] è m[0][1] ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. m + 1 è la seconda riga; *(m + 1) il suo primo elemento visto come int * , più 2: m[1][2] . *m è la prima riga: (*m)[1] è m[0][1] .",
      "id": 68,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #16] Stack e heap: Che cosa c’è di sbagliato?",
      "topic": "c_memory",
      "question": "Che cosa c’è di sbagliato?<pre><code>int *crea(void) {\n    int x = 42;\n    return &amp;x;\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Niente: restituisce 42 in modo sicuro"
        },
        {
          "origKey": "b",
          "text": "Non compila: di una locale non si prende l’indirizzo"
        },
        {
          "origKey": "c",
          "text": "Il puntatore restituito indica una variabile che non esiste più"
        },
        {
          "origKey": "d",
          "text": "x viene spostata sullo heap, e nessuno la libera"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #16",
      "explanation": [
        "x vive nel frame di crea , che al ritorno viene riusato. Il compilatore avvisa soltanto; il danno arriva dopo, altrove."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. x vive nel frame di crea , che al ritorno viene riusato. Il compilatore avvisa soltanto; il danno arriva dopo, altrove.",
      "id": 69,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #17] Stack e heap: Quale riga alloca un array di n interi?",
      "topic": "c_memory",
      "question": "Quale riga alloca un array di n interi?",
      "options": [
        {
          "origKey": "a",
          "text": "int *v = malloc(n);"
        },
        {
          "origKey": "b",
          "text": "int v = malloc(n * sizeof(int));"
        },
        {
          "origKey": "c",
          "text": "int *v = malloc(sizeof v);"
        },
        {
          "origKey": "d",
          "text": "int *v = malloc(n * sizeof *v);"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #17",
      "explanation": [
        "malloc vuole byte: elementi per misura di un elemento. sizeof *v segue il tipo di v se cambia; sizeof v è la misura del puntatore."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. malloc vuole byte: elementi per misura di un elemento. sizeof *v segue il tipo di v se cambia; sizeof v è la misura del puntatore.",
      "id": 70,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #18] Stack e heap: Che cosa succede alla memoria?",
      "topic": "c_memory",
      "question": "Che cosa succede alla memoria?<pre><code>char *p = malloc(100);\np = malloc(200);\nfree(p);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Tutto è liberato: free segue il puntatore"
        },
        {
          "origKey": "b",
          "text": "I primi 100 byte restano allocati e irraggiungibili"
        },
        {
          "origKey": "c",
          "text": "Il blocco da 200 byte è liberato due volte"
        },
        {
          "origKey": "d",
          "text": "p resta a indicare memoria già liberata, e viene usato"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #18",
      "explanation": [
        "È un leak: l’unico indirizzo del primo blocco è stato sovrascritto. free libera il blocco che riceve, non la storia del puntatore."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. È un leak: l’unico indirizzo del primo blocco è stato sovrascritto. free libera il blocco che riceve, non la storia del puntatore.",
      "id": 71,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #19] Stack e heap: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int *p = malloc(sizeof *p);\n*p = 7;\nfree(p);\nprintf(\"%d\\n\", *p);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Sempre 7"
        },
        {
          "origKey": "b",
          "text": "0 : free azzera il blocco"
        },
        {
          "origKey": "c",
          "text": "Non compila"
        },
        {
          "origKey": "d",
          "text": "Non è definito"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #19",
      "explanation": [
        "Uso dopo free : il blocco è tornato all’allocatore. Può uscire 7, un altro numero o un crash: il compilatore non dice niente."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Uso dopo free : il blocco è tornato all’allocatore. Può uscire 7, un altro numero o un crash: il compilatore non dice niente.",
      "id": 72,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #20] Stack e heap: Che cosa succede?",
      "topic": "c_memory",
      "question": "Che cosa succede?<pre><code>int *p = malloc(sizeof *p);\nint *q = p;\nfree(p);\nfree(q);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Lo stesso blocco è liberato due volte: non è definito"
        },
        {
          "origKey": "b",
          "text": "È corretto: due puntatori, due free"
        },
        {
          "origKey": "c",
          "text": "Resta un blocco non liberato"
        },
        {
          "origKey": "d",
          "text": "La seconda free è ignorata"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #20",
      "explanation": [
        "Conta il blocco, non la variabile: p e q sono due nomi dello stesso indirizzo. Una malloc , una free ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Conta il blocco, non la variabile: p e q sono due nomi dello stesso indirizzo. Una malloc , una free .",
      "id": 73,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #21] Stack e heap: Dopo free(p) , quanto vale p ?",
      "topic": "c_memory",
      "question": "Dopo free(p) , quanto vale p ?",
      "options": [
        {
          "origKey": "a",
          "text": "NULL"
        },
        {
          "origKey": "b",
          "text": "Zero, come tutto il blocco"
        },
        {
          "origKey": "c",
          "text": "Lo stesso indirizzo di prima, che non si può più usare"
        },
        {
          "origKey": "d",
          "text": "Un indirizzo scelto dall’allocatore"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #21",
      "explanation": [
        "free riceve una copia del puntatore: non lo può cambiare. Per questo dopo si scrive p = NULL; , a mano."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. free riceve una copia del puntatore: non lo può cambiare. Per questo dopo si scrive p = NULL; , a mano.",
      "id": 74,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #22] Stack e heap: Qual è il difetto di questa riga?",
      "topic": "c_memory",
      "question": "Qual è il difetto di questa riga?<pre><code>v = realloc(v, 2 * n * sizeof *v);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "realloc non conserva i dati già presenti"
        },
        {
          "origKey": "b",
          "text": "Se realloc fallisce restituisce NULL , e il vecchio blocco è perso"
        },
        {
          "origKey": "c",
          "text": "Prima di realloc va chiamata free(v)"
        },
        {
          "origKey": "d",
          "text": "La nuova misura deve essere un multiplo della vecchia"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #22",
      "explanation": [
        "Il risultato va in un puntatore d’appoggio: se è NULL il vecchio blocco è ancora valido e va tenuto; se non lo è, si assegna a v ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Il risultato va in un puntatore d’appoggio: se è NULL il vecchio blocco è ancora valido e va tenuto; se non lo è, si assegna a v .",
      "id": 75,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #23] Stack e heap: Che cosa esiste ancora dopo il ritorno di f ?",
      "topic": "c_memory",
      "question": "Che cosa esiste ancora dopo il ritorno di f ?<pre><code>int g;\nvoid f(void) {\n    int a = 1;\n    static int s;\n    int *p = malloc(sizeof *p);\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Solo g"
        },
        {
          "origKey": "b",
          "text": "g e s"
        },
        {
          "origKey": "c",
          "text": "g , s e a"
        },
        {
          "origKey": "d",
          "text": "g , s e il blocco allocato"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 03 (Stack e heap) · Quesito #23",
      "explanation": [
        "g e s vivono quanto il programma, a e p quanto la chiamata. Il blocco sullo heap resta finché qualcuno lo libera: qui nessuno ne ha più l’indirizzo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. g e s vivono quanto il programma, a e p quanto la chiamata. Il blocco sullo heap resta finché qualcuno lo libera: qui nessuno ne ha più l’indirizzo.",
      "id": 76,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #24] struct, union e macro: Quale espressione non compila?",
      "topic": "c_memory",
      "question": "Quale espressione non compila?<pre><code>typedef struct { int x, y; } Punto;\nPunto a = {1, 2};\nPunto *p = &amp;a;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "p-&gt;x"
        },
        {
          "origKey": "b",
          "text": "(*p).x"
        },
        {
          "origKey": "c",
          "text": "a.x"
        },
        {
          "origKey": "d",
          "text": "p.x"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #24",
      "explanation": [
        "Il punto vuole una struct, la freccia un puntatore a struct: p-&gt;x è la scrittura breve di (*p).x ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Il punto vuole una struct, la freccia un puntatore a struct: p-&gt;x è la scrittura breve di (*p).x .",
      "id": 77,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #25] struct, union e macro: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>typedef struct { int x, y; } Punto;\nvoid sposta(Punto p) { p.x += 10; }\nPunto a = {1, 2};\nsposta(a);\nprintf(\"%d\\n\", a.x);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "11"
        },
        {
          "origKey": "b",
          "text": "1"
        },
        {
          "origKey": "c",
          "text": "10"
        },
        {
          "origKey": "d",
          "text": "Non compila"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #25",
      "explanation": [
        "Anche una struct passa per valore: sposta lavora su una copia. Per modificare a il parametro deve essere Punto * ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Anche una struct passa per valore: sposta lavora su una copia. Per modificare a il parametro deve essere Punto * .",
      "id": 78,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #26] struct, union e macro: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>typedef struct { char *nome; } Persona;\nPersona a = { malloc(8) };\nstrcpy(a.nome, \"Greta\");\nPersona b = a;\nb.nome[0] = 'B';\nprintf(\"%s\\n\", a.nome);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Breta"
        },
        {
          "origKey": "b",
          "text": "Greta"
        },
        {
          "origKey": "c",
          "text": "Non compila"
        },
        {
          "origKey": "d",
          "text": "Non è definito"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #26",
      "explanation": [
        "b = a copia i campi, e il campo è un puntatore: le due struct indicano la stessa stringa. Per averne due serve allocare e copiare a mano."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. b = a copia i campi, e il campo è un puntatore: le due struct indicano la stessa stringa. Per averne due serve allocare e copiare a mano.",
      "id": 79,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #27] struct, union e macro: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>struct S { char c; int i; };\nprintf(\"%zu\\n\", sizeof(struct S));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5"
        },
        {
          "origKey": "b",
          "text": "6"
        },
        {
          "origKey": "c",
          "text": "8"
        },
        {
          "origKey": "d",
          "text": "4"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #27",
      "explanation": [
        "Un int va allineato a un multiplo di 4: dopo c il compilatore lascia tre byte vuoti. sizeof non è la somma dei campi."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Un int va allineato a un multiplo di 4: dopo c il compilatore lascia tre byte vuoti. sizeof non è la somma dei campi.",
      "id": 80,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #28] struct, union e macro: Che cosa stampa, su una macchina little-endian?",
      "topic": "c_memory",
      "question": "Che cosa stampa, su una macchina little-endian?<pre><code>union U { int i; unsigned char b[4]; };\nunion U u;\nu.i = 1;\nprintf(\"%d\\n\", u.b[0]);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "0"
        },
        {
          "origKey": "b",
          "text": "4"
        },
        {
          "origKey": "c",
          "text": "16777216"
        },
        {
          "origKey": "d",
          "text": "1"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #28",
      "explanation": [
        "I campi di una union occupano gli stessi byte. Little-endian: il byte meno significativo sta all’indirizzo più basso, quindi in b[0] ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. I campi di una union occupano gli stessi byte. Little-endian: il byte meno significativo sta all’indirizzo più basso, quindi in b[0] .",
      "id": 81,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #29] struct, union e macro: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>#define QUADRATO(x) x * x\nprintf(\"%d\\n\", QUADRATO(1 + 2));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5"
        },
        {
          "origKey": "b",
          "text": "9"
        },
        {
          "origKey": "c",
          "text": "6"
        },
        {
          "origKey": "d",
          "text": "3"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #29",
      "explanation": [
        "La macro sostituisce testo: 1 + 2 * 1 + 2 , e la moltiplicazione passa prima. Servono le parentesi: ((x) * (x)) ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. La macro sostituisce testo: 1 + 2 * 1 + 2 , e la moltiplicazione passa prima. Servono le parentesi: ((x) * (x)) .",
      "id": 82,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-C-01 #30] struct, union e macro: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>#define MAX(a, b) ((a) &gt; (b) ? (a) : (b))\nint i = 5, j = 3;\nint m = MAX(i++, j);\nprintf(\"%d %d\\n\", m, i);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5 6"
        },
        {
          "origKey": "b",
          "text": "6 7"
        },
        {
          "origKey": "c",
          "text": "5 7"
        },
        {
          "origKey": "d",
          "text": "6 6"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #30",
      "explanation": [
        "Dopo la sostituzione i++ compare due volte: una nel confronto (5 &gt; 3, e i va a 6), una nel ramo scelto (dà 6, e i va a 7). Le parentesi qui non aiutano."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Dopo la sostituzione i++ compare due volte: una nel confronto (5 &gt; 3, e i va a 6), una nel ramo scelto (dà 6, e i va a 7). Le parentesi qui non aiutano.",
      "id": 83,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #31] struct, union e macro: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>struct F { unsigned a : 3; };\nstruct F f = { 0 };\nunsigned n = 9;\nf.a = n;\nprintf(\"%u\\n\", f.a);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "9"
        },
        {
          "origKey": "b",
          "text": "7"
        },
        {
          "origKey": "c",
          "text": "1"
        },
        {
          "origKey": "d",
          "text": "0"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 04 (struct, union e macro) · Quesito #31",
      "explanation": [
        "In tre bit stanno i valori da 0 a 7: di 9, cioè 1001 , restano i tre bit bassi, 001 ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. In tre bit stanno i valori da 0 a 7: di 9, cioè 1001 , restano i tre bit bassi, 001 .",
      "id": 84,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #32] Funzioni come valori: Quale riga dichiara un puntatore a funzione? La…",
      "topic": "c_memory",
      "question": "Quale riga dichiara un puntatore a funzione? La funzione riceve due int e restituisce un int .",
      "options": [
        {
          "origKey": "a",
          "text": "int *f(int, int);"
        },
        {
          "origKey": "b",
          "text": "(int *) f(int, int);"
        },
        {
          "origKey": "c",
          "text": "int (*f)(int, int);"
        },
        {
          "origKey": "d",
          "text": "int f*(int, int);"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #32",
      "explanation": [
        "Le parentesi decidono: int (*f)(int, int) è un puntatore a funzione; senza, int *f(int, int) è una funzione che restituisce int * ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Le parentesi decidono: int (*f)(int, int) è un puntatore a funzione; senza, int *f(int, int) è una funzione che restituisce int * .",
      "id": 85,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #33] Funzioni come valori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int piu(int a, int b) { return a + b; }\nint per(int a, int b) { return a * b; }\nint (*op[])(int, int) = { piu, per };\nprintf(\"%d\\n\", op[1](op[0](1, 2), 4));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "7"
        },
        {
          "origKey": "b",
          "text": "9"
        },
        {
          "origKey": "c",
          "text": "6"
        },
        {
          "origKey": "d",
          "text": "12"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #33",
      "explanation": [
        "op è un array di puntatori a funzione: op[0](1, 2) chiama piu e dà 3, poi op[1](3, 4) chiama per ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. op è un array di puntatori a funzione: op[0](1, 2) chiama piu e dà 3, poi op[1](3, 4) chiama per .",
      "id": 86,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #34] Funzioni come valori: Quale comparatore ordina un array di int con qsort ?",
      "topic": "c_memory",
      "question": "Quale comparatore ordina un array di int con qsort ?",
      "options": [
        {
          "origKey": "a",
          "text": "int cmp(int a, int b) { return a - b; }"
        },
        {
          "origKey": "b",
          "text": "int cmp(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }"
        },
        {
          "origKey": "c",
          "text": "int cmp(const void *a, const void *b) { return a - b; }"
        },
        {
          "origKey": "d",
          "text": "bool cmp(const int *a, const int *b) { return *a &lt; *b; }"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #34",
      "explanation": [
        "qsort passa gli indirizzi di due elementi come const void * : si convertono al tipo vero e si confrontano i valori. Negativo, zero o positivo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. qsort passa gli indirizzi di due elementi come const void * : si convertono al tipo vero e si confrontano i valori. Negativo, zero o positivo.",
      "id": 87,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #35] Funzioni come valori: Come si ordina int v[5] con qsort ?",
      "topic": "c_memory",
      "question": "Come si ordina int v[5] con qsort ?",
      "options": [
        {
          "origKey": "a",
          "text": "qsort(v, 5, sizeof v[0], cmp);"
        },
        {
          "origKey": "b",
          "text": "qsort(v, sizeof v, 5, cmp);"
        },
        {
          "origKey": "c",
          "text": "qsort(&amp;v, 5, cmp);"
        },
        {
          "origKey": "d",
          "text": "qsort(v, 5, sizeof v, cmp());"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #35",
      "explanation": [
        "Base, numero di elementi, misura di un elemento, comparatore. cmp senza parentesi: si passa la funzione, non il suo risultato."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Base, numero di elementi, misura di un elemento, comparatore. cmp senza parentesi: si passa la funzione, non il suo risultato.",
      "id": 88,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #36] Funzioni come valori: Che cosa stampa?",
      "topic": "c_memory",
      "question": "Che cosa stampa?<pre><code>int x = 5;\nvoid *p = &amp;x;\nprintf(\"%d\\n\", *p);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5"
        },
        {
          "origKey": "b",
          "text": "L’indirizzo di x"
        },
        {
          "origKey": "c",
          "text": "Non compila"
        },
        {
          "origKey": "d",
          "text": "0"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #36",
      "explanation": [
        "Un void * è un indirizzo senza tipo: il compilatore non sa quanti byte leggere. Prima si converte: *(int *)p ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Un void * è un indirizzo senza tipo: il compilatore non sa quanti byte leggere. Prima si converte: *(int *)p .",
      "id": 89,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #37] Funzioni come valori: Che cosa succede?",
      "topic": "c_memory",
      "question": "Che cosa succede?<pre><code>double d = 1.0;\nvoid *p = &amp;d;\nint *q = p;\nprintf(\"%d\\n\", *q);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Compila senza avvisi e legge come int i primi byte del double"
        },
        {
          "origKey": "b",
          "text": "Non compila: double * e int * sono incompatibili"
        },
        {
          "origKey": "c",
          "text": "Stampa 1 : il valore viene convertito"
        },
        {
          "origKey": "d",
          "text": "Errore durante l’esecuzione: il tipo non corrisponde"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #37",
      "explanation": [
        "Passando per void * il controllo dei tipi sparisce, e in esecuzione nessuno controlla. In Java lo stesso errore è una ClassCastException ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Passando per void * il controllo dei tipi sparisce, e in esecuzione nessuno controlla. In Java lo stesso errore è una ClassCastException .",
      "id": 90,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-C-01 #38] Funzioni come valori: In una funzione variadica, come si legge un argomento…",
      "topic": "c_memory",
      "question": "In una funzione variadica, come si legge un argomento char ?",
      "options": [
        {
          "origKey": "a",
          "text": "va_arg(ap, char)"
        },
        {
          "origKey": "b",
          "text": "va_arg(ap, int)"
        },
        {
          "origKey": "c",
          "text": "va_arg(ap, char *)"
        },
        {
          "origKey": "d",
          "text": "va_arg(ap, void *)"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #38",
      "explanation": [
        "Negli argomenti variabili char e short sono promossi a int , float a double : si chiede il tipo promosso."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Negli argomenti variabili char e short sono promossi a int , float a double : si chiede il tipo promosso.",
      "id": 91,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #39] Funzioni come valori: Quando il garbage collector di Java può liberare un…",
      "topic": "java_core",
      "question": "Quando il garbage collector di Java può liberare un oggetto?",
      "options": [
        {
          "origKey": "a",
          "text": "Quando la variabile che lo indica esce dal suo blocco"
        },
        {
          "origKey": "b",
          "text": "Quando il programma chiama System.gc()"
        },
        {
          "origKey": "c",
          "text": "Quando il suo contatore dei riferimenti arriva a zero"
        },
        {
          "origKey": "d",
          "text": "Quando non è più raggiungibile dalle radici: stack e campi statici"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 05 (Funzioni come valori) · Quesito #39",
      "explanation": [
        "È vivo ciò che è raggiungibile. Due oggetti che si indicano a vicenda, ma che nessuno raggiunge, sono liberabili: un contatore non lo vedrebbe."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. È vivo ciò che è raggiungibile. Due oggetti che si indicano a vicenda, ma che nessuno raggiunge, sono liberabili: un contatore non lo vedrebbe.",
      "id": 92,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #40] Strutture dati: Che cosa stampa, con uno stack?",
      "topic": "c_memory",
      "question": "Che cosa stampa, con uno stack?<pre><code>push(&amp;s, 1); push(&amp;s, 2); push(&amp;s, 3);\nprintf(\"%d \", pop(&amp;s));\npush(&amp;s, 4);\nprintf(\"%d \", pop(&amp;s));\nprintf(\"%d\\n\", pop(&amp;s));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "1 2 3"
        },
        {
          "origKey": "b",
          "text": "3 4 2"
        },
        {
          "origKey": "c",
          "text": "3 2 1"
        },
        {
          "origKey": "d",
          "text": "1 4 2"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 06 (Strutture dati) · Quesito #40",
      "explanation": [
        "L’ultimo entrato esce per primo: esce 3, poi il 4 appena messo, poi 2."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. L’ultimo entrato esce per primo: esce 3, poi il 4 appena messo, poi 2.",
      "id": 93,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #41] Strutture dati: E con una coda?",
      "topic": "c_memory",
      "question": "E con una coda?<pre><code>accoda(&amp;c, 1); accoda(&amp;c, 2); accoda(&amp;c, 3);\nprintf(\"%d \", togli(&amp;c));\naccoda(&amp;c, 4);\nprintf(\"%d \", togli(&amp;c));\nprintf(\"%d\\n\", togli(&amp;c));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "1 2 3"
        },
        {
          "origKey": "b",
          "text": "3 4 2"
        },
        {
          "origKey": "c",
          "text": "3 2 1"
        },
        {
          "origKey": "d",
          "text": "1 4 2"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 06 (Strutture dati) · Quesito #41",
      "explanation": [
        "Il primo entrato esce per primo: il 4 si mette in fondo e aspetta il suo turno."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. Il primo entrato esce per primo: il 4 si mette in fondo e aspetta il suo turno.",
      "id": 94,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #42] Strutture dati: In quale posto va il prossimo elemento?",
      "topic": "c_memory",
      "question": "In quale posto va il prossimo elemento?<pre><code>#define CAP 4\nint dati[CAP];\nint testa = 2;      // posto del primo elemento\nint n = 3;          // quanti elementi ci sono\ndati[(testa + n) % CAP] = x;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "5"
        },
        {
          "origKey": "b",
          "text": "0"
        },
        {
          "origKey": "c",
          "text": "1"
        },
        {
          "origKey": "d",
          "text": "3"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 06 (Strutture dati) · Quesito #42",
      "explanation": [
        "Gli elementi occupano i posti 2, 3 e 0: l’indice gira con il resto, (2 + 3) % 4 = 1."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Gli elementi occupano i posti 2, 3 e 0: l’indice gira con il resto, (2 + 3) % 4 = 1.",
      "id": 95,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "difficile",
      "title": "[SIM-C-01 #43] Strutture dati: Che cosa contiene la lista?",
      "topic": "c_memory",
      "question": "Che cosa contiene la lista?<pre><code>Nodo *in_testa(Nodo *testa, int v) {\n    Nodo *n = malloc(sizeof *n);\n    n-&gt;v = v;  n-&gt;next = testa;\n    return n;\n}\nNodo *l = NULL;\nin_testa(l, 1);\nl = in_testa(l, 2);\nl = in_testa(l, 3);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "3 → 2 → 1"
        },
        {
          "origKey": "b",
          "text": "1 → 2 → 3"
        },
        {
          "origKey": "c",
          "text": "2 → 3"
        },
        {
          "origKey": "d",
          "text": "3 → 2"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 06 (Strutture dati) · Quesito #43",
      "explanation": [
        "La prima chiamata butta via il risultato: l resta NULL e il nodo 1 è perso, un leak. Chi inserisce in testa deve assegnare la nuova testa."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. La prima chiamata butta via il risultato: l resta NULL e il nodo 1 è perso, un leak. Chi inserisce in testa deve assegnare la nuova testa.",
      "id": 96,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #44] Strutture dati: Che cosa fa questo ciclo?",
      "topic": "c_memory",
      "question": "Che cosa fa questo ciclo?<pre><code>for (Nodo *p = l; p != NULL; p = p-&gt;next)\n    free(p);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Libera tutta la lista, correttamente"
        },
        {
          "origKey": "b",
          "text": "Legge p-&gt;next da un nodo già liberato"
        },
        {
          "origKey": "c",
          "text": "Libera solo il primo nodo"
        },
        {
          "origKey": "d",
          "text": "Libera ogni nodo due volte"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 06 (Strutture dati) · Quesito #44",
      "explanation": [
        "Il passo del for gira dopo la free : p-&gt;next è un uso dopo free . Prima si salva next , poi si libera."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Il passo del for gira dopo la free : p-&gt;next è un uso dopo free . Prima si salva next , poi si libera.",
      "id": 97,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #45] Strutture dati: Ricerca binaria su 1000 elementi ordinati: quanti…",
      "topic": "c_memory",
      "question": "Ricerca binaria su 1000 elementi ordinati: quanti confronti, al più?",
      "options": [
        {
          "origKey": "a",
          "text": "Circa 1000"
        },
        {
          "origKey": "b",
          "text": "Circa 500"
        },
        {
          "origKey": "c",
          "text": "Circa 10"
        },
        {
          "origKey": "d",
          "text": "Circa 32"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 06 (Strutture dati) · Quesito #45",
      "explanation": [
        "Ogni confronto dimezza l’intervallo: 2¹⁰ = 1024. Vale solo se l’array è ordinato; la ricerca sequenziale ne fa fino a 1000."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. Ogni confronto dimezza l’intervallo: 2¹⁰ = 1024. Vale solo se l’array è ordinato; la ricerca sequenziale ne fa fino a 1000.",
      "id": 98,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #46] File e moduli: Qual è il difetto di questo ciclo?",
      "topic": "c_memory",
      "question": "Qual è il difetto di questo ciclo?<pre><code>char c;\nwhile ((c = fgetc(f)) != EOF)\n    putchar(c);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "fgetc restituisce un int : in un char la fine del file non si distingue più"
        },
        {
          "origKey": "b",
          "text": "fgetc legge una riga per volta, non un carattere"
        },
        {
          "origKey": "c",
          "text": "EOF vale zero: il ciclo si ferma al primo spazio"
        },
        {
          "origKey": "d",
          "text": "Manca fflush(f) prima di ogni lettura"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 07 (File e moduli) · Quesito #46",
      "explanation": [
        "EOF è un valore fuori dai 256 byte possibili. In un char il byte 0xFF diventa uguale a EOF , oppure EOF non arriva mai: c va dichiarata int ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. EOF è un valore fuori dai 256 byte possibili. In un char il byte 0xFF diventa uguale a EOF , oppure EOF non arriva mai: c va dichiarata int .",
      "id": 99,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #47] File e moduli: Che cosa restituisce fopen(\"dati.txt\", \"r\") se il file…",
      "topic": "c_memory",
      "question": "Che cosa restituisce fopen(\"dati.txt\", \"r\") se il file non esiste?",
      "options": [
        {
          "origKey": "a",
          "text": "EOF"
        },
        {
          "origKey": "b",
          "text": "NULL"
        },
        {
          "origKey": "c",
          "text": "-1"
        },
        {
          "origKey": "d",
          "text": "Niente: il programma termina"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC-26-SIM-C-01 · Sez. 07 (File e moduli) · Quesito #47",
      "explanation": [
        "Nessuna eccezione: l’errore è nel valore restituito, e va controllato prima di usare il FILE * ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:b}}</strong>. Nessuna eccezione: l’errore è nel valore restituito, e va controllato prima di usare il FILE * .",
      "id": 100,
      "category": "teoria"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #48] File e moduli: Quanti byte scrivono le due chiamate?",
      "topic": "c_memory",
      "question": "Quanti byte scrivono le due chiamate?<pre><code>int n = 100000;\nfprintf(f, \"%d\", n);\nfwrite(&amp;n, sizeof n, 1, g);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "6 e 4"
        },
        {
          "origKey": "b",
          "text": "4 e 4"
        },
        {
          "origKey": "c",
          "text": "6 e 6"
        },
        {
          "origKey": "d",
          "text": "4 e 6"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC-26-SIM-C-01 · Sez. 07 (File e moduli) · Quesito #48",
      "explanation": [
        "fprintf scrive le cifre come caratteri, una per byte. fwrite copia la memoria così com’è: i quattro byte dell’ int ."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:a}}</strong>. fprintf scrive le cifre come caratteri, una per byte. fwrite copia la memoria così com’è: i quattro byte dell’ int .",
      "id": 101,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "facile",
      "title": "[SIM-C-01 #49] File e moduli: A che cosa servono queste righe in coda.h ?",
      "topic": "c_memory",
      "question": "A che cosa servono queste righe in coda.h ?<pre><code>#ifndef CODA_H\n#define CODA_H\n...\n#endif</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "A rendere private le funzioni del modulo"
        },
        {
          "origKey": "b",
          "text": "A compilare l’header una volta sola in tutto il progetto"
        },
        {
          "origKey": "c",
          "text": "A evitare che una doppia inclusione nello stesso sorgente ridefinisca i tipi"
        },
        {
          "origKey": "d",
          "text": "A dire al linker dove sta coda.c"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC-26-SIM-C-01 · Sez. 07 (File e moduli) · Quesito #49",
      "explanation": [
        "È l’include guard: alla seconda inclusione nello stesso file CODA_H è già definita e il contenuto viene saltato. Ogni sorgente lo include comunque per conto suo."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:c}}</strong>. È l’include guard: alla seconda inclusione nello stesso file CODA_H è già definita e il contenuto viene saltato. Ogni sorgente lo include comunque per conto suo.",
      "id": 102,
      "category": "esercizi"
    },
    {
      "custom": false,
      "difficulty": "medio",
      "title": "[SIM-C-01 #50] File e moduli: main.c include coda.h e chiama accoda , ma coda.c non…",
      "topic": "c_memory",
      "question": "main.c include coda.h e chiama accoda , ma coda.c non è nel comando<pre><code>gcc -std=c17 -Wall main.c -o prog</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Errore del preprocessore: header non trovato"
        },
        {
          "origKey": "b",
          "text": "Errore del compilatore su main.c : funzione non dichiarata"
        },
        {
          "origKey": "c",
          "text": "Nessun errore: la funzione viene cercata all’esecuzione"
        },
        {
          "origKey": "d",
          "text": "Errore del linker: simbolo non definito"
        }
      ],
      "correctKey": "d",
      "refs": "PAJC-26-SIM-C-01 · Sez. 07 (File e moduli) · Quesito #50",
      "explanation": [
        "Il prototipo nell’header basta al compilatore. La definizione serve al collegamento, che non trova accoda in nessun file oggetto."
      ],
      "wrongReasons": "La risposta corretta è <strong>{{opt:d}}</strong>. Il prototipo nell’header basta al compilatore. La definizione serve al collegamento, che non trova accoda in nessun file oggetto.",
      "id": 103,
      "category": "esercizi"
    },
    {
      "difficulty": "facile",
      "title": "[Esame PAJC] Swing: Derivazione di JPanel/JComponent personalizzato",
      "topic": "gui_rete",
      "question": "In Java, per realizzare un componente grafico personalizzato sul quale disegnare tramite <code>paintComponent</code>, come si procede?",
      "options": [
        {
          "origKey": "a",
          "text": "Non è possibile derivare componenti grafici in Java: bisogna usare solo <code>Canvas</code> nativo."
        },
        {
          "origKey": "b",
          "text": "Sì, posso derivare una classe da <code>JPanel</code> o da <code>JComponent</code> e ridefinire <code>paintComponent</code>."
        },
        {
          "origKey": "c",
          "text": "Si deve necessariamente estendere <code>JFrame</code> e disegnare direttamente nel costruttore."
        },
        {
          "origKey": "d",
          "text": "È obbligatorio implementare l'interfaccia <code>Drawable</code> di Swing."
        }
      ],
      "correctKey": "b",
      "refs": "Domande chiuse PAJC · Quesito #1",
      "explanation": [
        "In Swing un componente grafico personalizzato si crea estendendo <code>JPanel</code> o <code>JComponent</code> (anche come classe anonima in-line) e sovrascrivendo <code>protected void paintComponent(Graphics g)</code>."
      ],
      "wrongReasons": "Non si disegna nel costruttore di JFrame ({{opt:c}}), non esiste un'interfaccia Swing Drawable obbligatoria ({{opt:d}}), e JPanel/JComponent sono progettati proprio per essere estesi ({{opt:a}}).",
      "custom": false,
      "id": 104,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame PAJC] C: Firma funzione somma su vettore di double",
      "topic": "c_memory",
      "question": "Quale delle seguenti firme in C è corretta per una funzione <code>somma</code> che calcola la somma degli elementi di un vettore di valori decimali (es. <code>{1.2, 1.3, 0.5}</code> → <code>3.0</code>)?",
      "options": [
        {
          "origKey": "a",
          "text": "<code>double somma(double *v, int len)</code>"
        },
        {
          "origKey": "b",
          "text": "<code>int somma(double *v, int len)</code>"
        },
        {
          "origKey": "c",
          "text": "<code>double somma(double *v)</code>"
        },
        {
          "origKey": "d",
          "text": "<code>void somma(double v[], int len)</code>"
        }
      ],
      "correctKey": "a",
      "refs": "Domande chiuse PAJC · Quesito #2",
      "explanation": [
        "In C un array passato a funzione decade a puntatore (<code>double *v</code>), perdendo la propria lunghezza: è quindi necessario passare anche <code>int len</code> e restituire <code>double</code> per preservare la parte decimale."
      ],
      "wrongReasons": "Con ritorno <code>int</code> ({{opt:b}}) si troncano i decimali; senza <code>len</code> ({{opt:c}}) la funzione non conosce la fine del vettore; <code>void</code> ({{opt:d}}) non restituisce il risultato.",
      "custom": false,
      "id": 105,
      "category": "teoria"
    },
    {
      "difficulty": "difficile",
      "title": "[Esame PAJC] Graphics2D: translate al centro + scale non uniforme + fillRect(25,25,25,25)",
      "topic": "gui_rete",
      "question": "Cosa disegna il seguente metodo <code>paintComponent</code> su un pannello rettangolare di dimensioni <code>sz</code>?<pre><code>Dimension sz = getSize();\nint s = Math.min(sz.width, sz.height);\nGraphics2D g2 = (Graphics2D) g;\ng2.translate(sz.width / 2, sz.height / 2);\ng2.scale(sz.width / 100., sz.height / 100.);\ng2.fillRect(25, 25, 25, 25);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Un quadrato centrato esattamente al centro del componente."
        },
        {
          "origKey": "b",
          "text": "Un rettangolo in alto a sinistra del componente."
        },
        {
          "origKey": "c",
          "text": "Un rettangolo nel quadrante in basso a destra del componente."
        },
        {
          "origKey": "d",
          "text": "Non disegna nulla perché le coordinate sono fuori dallo schermo."
        }
      ],
      "correctKey": "c",
      "refs": "Domande chiuse PAJC · Quesito #3",
      "explanation": [
        "<code>translate(sz.width/2, sz.height/2)</code> porta l'origine al centro del pannello. Poi <code>scale(sz.width/100., sz.height/100.)</code> applica una scala non uniforme (notare che <code>s</code> non viene usato!).",
        "Il rettangolo <code>(25, 25, 25, 25)</code> ha coordinate positive in <code>x</code> e <code>y</code>: poiché in Swing l'asse <code>y</code> cresce verso il basso, la figura finisce interamente nel quadrante in basso a destra e diventa un rettangolo (non un quadrato, se <code>width != height</code>)."
      ],
      "wrongReasons": "Non è centrato perché parte da (25,25) e non da (-12.5,-12.5) ({{opt:a}}); l'asse y cresce verso il basso quindi +25 è in basso a destra, non in alto a sinistra ({{opt:b}}); le coordinate mappano tra il 75% e il 100% di larghezza/altezza quindi sono dentro il pannello ({{opt:d}}).",
      "custom": false,
      "id": 106,
      "category": "esercizi"
    },
    {
      "difficulty": "facile",
      "title": "[Esame PAJC] Swing: Forzare il ridisegno di un JComponent",
      "topic": "gui_rete",
      "question": "Avendo un riferimento <code>k</code> a un oggetto <code>JComponent</code>, qual è il modo corretto per richiederne il ridisegno?",
      "options": [
        {
          "origKey": "a",
          "text": "Invocando direttamente <code>k.paintComponent(k.getGraphics())</code>."
        },
        {
          "origKey": "b",
          "text": "Invocando <code>k.updateUI()</code>."
        },
        {
          "origKey": "c",
          "text": "Invocando <code>k.repaint()</code>."
        },
        {
          "origKey": "d",
          "text": "Invocando <code>k.redraw()</code>."
        }
      ],
      "correctKey": "c",
      "refs": "Domande chiuse PAJC · Quesito #4",
      "explanation": [
        "<code>k.repaint()</code> accoda una richiesta di ridisegno sull'Event Dispatch Thread (EDT), che chiamerà poi <code>paintComponent</code> nel momento opportuno."
      ],
      "wrongReasons": "Non si invoca mai <code>paintComponent</code> direttamente ({{opt:a}}); <code>updateUI()</code> riguarda il Look &amp; Feel ({{opt:b}}); <code>redraw()</code> non esiste in Swing ({{opt:d}}).",
      "custom": false,
      "id": 107,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame PAJC] Swing: Intercettare il click del mouse",
      "topic": "gui_rete",
      "question": "Quale interfaccia listener di Java AWT/Swing permette di intercettare il click del mouse su un componente grafico?",
      "options": [
        {
          "origKey": "a",
          "text": "<code>KeyListener</code>"
        },
        {
          "origKey": "b",
          "text": "<code>MouseMotionListener</code>"
        },
        {
          "origKey": "c",
          "text": "<code>FocusListener</code>"
        },
        {
          "origKey": "d",
          "text": "<code>MouseListener</code>"
        }
      ],
      "correctKey": "d",
      "refs": "Domande chiuse PAJC · Quesito #5",
      "explanation": [
        "<code>MouseListener</code> espone i metodi <code>mouseClicked</code>, <code>mousePressed</code>, <code>mouseReleased</code>, <code>mouseEntered</code> e <code>mouseExited</code>."
      ],
      "wrongReasons": "<code>MouseMotionListener</code> gestisce solo movimento e trascinamento ({{opt:b}}); <code>KeyListener</code> la tastiera ({{opt:a}}); <code>FocusListener</code> il focus ({{opt:c}}).",
      "custom": false,
      "id": 108,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame PAJC] C: Gestione automatica dello Stack vs manuale dello Heap",
      "topic": "c_memory",
      "question": "Quale affermazione descrive correttamente la gestione della memoria in linguaggio C?",
      "options": [
        {
          "origKey": "a",
          "text": "Sia lo stack sia lo heap sono gestiti automaticamente dal Garbage Collector."
        },
        {
          "origKey": "b",
          "text": "Lo stack viene allocato con <code>malloc</code> e liberato con <code>free</code>."
        },
        {
          "origKey": "c",
          "text": "Lo heap viene liberato automaticamente all'uscita da ogni funzione."
        },
        {
          "origKey": "d",
          "text": "Lo stack è gestito in automatico mentre lo heap viene gestito manualmente dallo sviluppatore."
        }
      ],
      "correctKey": "d",
      "refs": "Domande chiuse PAJC · Quesito #6",
      "explanation": [
        "In C le variabili locali (automatiche) vivono sullo stack e vengono allocate/rilasciate automaticamente all'ingresso/uscita della funzione, mentre la memoria dinamica sullo heap è interamente responsabilità del programmatore (<code>malloc</code>/<code>calloc</code>/<code>realloc</code>/<code>free</code>)."
      ],
      "wrongReasons": "Il C non ha Garbage Collector ({{opt:a}}); <code>malloc</code>/<code>free</code> operano sullo heap, non sullo stack ({{opt:b}}); lo heap sopravvive al ritorno della funzione fino a <code>free</code> ({{opt:c}}).",
      "custom": false,
      "id": 109,
      "category": "teoria"
    },
    {
      "difficulty": "medio",
      "title": "[Esame PAJC] Java: Target typing per method reference Math::abs",
      "topic": "funzionale",
      "question": "Considerando l'istruzione Java <code>MyType o = Math::abs;</code>, che cosa potrebbe essere <code>MyType</code> affinché il codice compili?",
      "options": [
        {
          "origKey": "a",
          "text": "Una qualsiasi classe concreta che estende <code>Math</code>."
        },
        {
          "origKey": "b",
          "text": "Un'interfaccia con quattro metodi astratti, uno per ciascun overload di <code>Math.abs</code>."
        },
        {
          "origKey": "c",
          "text": "Un tipo primitivo numerico come <code>double</code>."
        },
        {
          "origKey": "d",
          "text": "Un'interfaccia funzionale con un solo metodo astratto definito per uno ed un solo tipo gestito da <code>Math.abs</code> (es. <code>int -&gt; int</code> o <code>double -&gt; double</code>)."
        }
      ],
      "correctKey": "d",
      "refs": "Domande chiuse PAJC · Quesito #7",
      "explanation": [
        "Un method reference come <code>Math::abs</code> può essere assegnato solo a un'interfaccia funzionale (SAM: Single Abstract Method). Poiché <code>Math.abs</code> ha 4 overload (<code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>), il compilatore risolve l'overload grazie alla firma dell'unico metodo astratto di <code>MyType</code>."
      ],
      "wrongReasons": "<code>Math</code> è <code>final</code> e un method reference richiede un'interfaccia funzionale ({{opt:a}}, {{opt:c}}); un'interfaccia con 4 metodi astratti non è funzionale ({{opt:b}}).",
      "custom": false,
      "id": 110,
      "category": "teoria"
    },
    {
      "difficulty": "medio",
      "title": "[Esame PAJC] Java Stream: IntStream.range(1, 10) con operatore ternario",
      "topic": "funzionale",
      "question": "Che cosa visualizza il seguente frammento Java?<pre><code>IntStream.range(1, 10)\n         .map(v -&gt; v % 2 == 0 ? 0 : v)\n         .forEach(System.out::print);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>1030507090</code>"
        },
        {
          "origKey": "b",
          "text": "<code>0103050709</code>"
        },
        {
          "origKey": "c",
          "text": "<code>13579</code>"
        },
        {
          "origKey": "d",
          "text": "<code>103050709</code>"
        }
      ],
      "correctKey": "d",
      "refs": "Domande chiuse PAJC · Quesito #9",
      "explanation": [
        "<code>IntStream.range(1, 10)</code> genera gli interi da 1 a 9 (estremo superiore 10 escluso!).",
        "<code>map</code> sostituisce i numeri pari (2, 4, 6, 8) con <code>0</code> e lascia invariati i dispari (1, 3, 5, 7, 9): in sequenza stampa <code>103050709</code>."
      ],
      "wrongReasons": "<code>range(1, 10)</code> esclude il 10 (quindi niente <code>0</code> finale come in {{opt:a}}) e parte da 1 (quindi niente <code>0</code> iniziale come in {{opt:b}}); <code>map</code> non elimina i pari come farebbe <code>filter</code> ({{opt:c}}).",
      "custom": false,
      "id": 111,
      "category": "esercizi"
    },
    {
      "difficulty": "difficile",
      "title": "[Esame PAJC] C Puntatori: &i[*i] e post-decremento *p--",
      "topic": "c_memory",
      "question": "Quanto vale la variabile <code>k</code> al termine dell'esecuzione del seguente codice C?<pre><code>int i[] = {1, 1, 5};\ni[0] += 1;\nint *p = &amp;i[*i];\nint k = *p--;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>1</code>"
        },
        {
          "origKey": "b",
          "text": "<code>2</code>"
        },
        {
          "origKey": "c",
          "text": "<code>4</code>"
        },
        {
          "origKey": "d",
          "text": "<code>5</code>"
        }
      ],
      "correctKey": "d",
      "refs": "Domande chiuse PAJC · Quesito #10",
      "explanation": [
        "Dopo <code>i[0] += 1</code>, l'array diventa <code>{2, 1, 5}</code>. Quindi <code>*i</code> vale <code>i[0] = 2</code>, e <code>p = &amp;i[2]</code> punta all'elemento <code>5</code>.",
        "Per precedenza degli operatori, <code>*p--</code> equivale a <code>*(p--)</code>: dereferenzia il vecchio indirizzo <code>&amp;i[2]</code> ottenendo <code>5</code> (assegnato a <code>k</code>), e poi sposta il puntatore <code>p</code> indietro su <code>&amp;i[1]</code> senza modificare il valore <code>5</code>."
      ],
      "wrongReasons": "<code>*p--</code> decrementa il puntatore <code>p</code> dopo la lettura, non il valore puntato (che darebbe 4 solo con pre-decremento <code>--(*p)</code>, {{opt:c}}); <code>*i</code> vale 2 dopo l'incremento, non 1 ({{opt:a}}, {{opt:b}}).",
      "custom": false,
      "id": 112,
      "category": "esercizi"
    },
    {
      "difficulty": "medio",
      "title": "[Esame A17/A20] C: Definizione di variabile struct senza typedef",
      "topic": "c_memory",
      "question": "Data la seguente dichiarazione C, quale istruzione è sintatticamente corretta?<pre><code>struct Rectangle_T {\n    int width;\n    int height;\n} Rectangle_ST;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>Rectangle_ST r;</code>"
        },
        {
          "origKey": "b",
          "text": "<code>Rectangle_ST.width = 9;</code>"
        },
        {
          "origKey": "c",
          "text": "<code>Rectangle_T r;</code>"
        },
        {
          "origKey": "d",
          "text": "<code>Rectangle_ST-&gt;width = 9;</code>"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A17 & A20 · Quesito #1",
      "explanation": [
        "Senza la parola chiave <code>typedef</code>, <code>Rectangle_ST</code> NON è un alias di tipo, bensì una <strong>variabile</strong> di tipo <code>struct Rectangle_T</code>.",
        "Pertanto si accede ai suoi campi con l'operatore punto: <code>Rectangle_ST.width = 9;</code>."
      ],
      "wrongReasons": "<code>Rectangle_ST</code> è una variabile, non un tipo ({{opt:a}}), e non è un puntatore ({{opt:d}}); in C senza <code>typedef</code> serve scrivere <code>struct Rectangle_T r;</code> ({{opt:c}}).",
      "custom": false,
      "id": 113,
      "category": "esercizi"
    },
    {
      "difficulty": "medio",
      "title": "[Esame B17] C: Definizione di variabile union senza typedef",
      "topic": "c_memory",
      "question": "Data la seguente dichiarazione C, quale istruzione è corretta?<pre><code>union M_T {\n    int width;\n    int height;\n} M_ST;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>M_ST.width = M_ST.height = 3;</code>"
        },
        {
          "origKey": "b",
          "text": "<code>M_ST r;</code>"
        },
        {
          "origKey": "c",
          "text": "<code>M_T r;</code>"
        },
        {
          "origKey": "d",
          "text": "<code>M_ST-&gt;width = 3;</code>"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame B17 · Quesito #1",
      "explanation": [
        "Senza <code>typedef</code>, <code>M_ST</code> è una variabile globale di tipo <code>union M_T</code>. L'assegnamento concatenato <code>M_ST.width = M_ST.height = 3;</code> è perfettamente lecito in C."
      ],
      "wrongReasons": "<code>M_ST</code> non è un tipo ({{opt:b}}) né un puntatore ({{opt:d}}); <code>M_T</code> richiede la keyword <code>union</code> davanti ({{opt:c}}).",
      "custom": false,
      "id": 114,
      "category": "esercizi"
    },
    {
      "difficulty": "medio",
      "title": "[Esame C18] C: Dichiarazione typedef union",
      "topic": "c_memory",
      "question": "Data la seguente dichiarazione C, quale istruzione è corretta?<pre><code>typedef union M_T {\n    int width;\n    int height;\n} M_ST;</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>M_ST.width = 9;</code>"
        },
        {
          "origKey": "b",
          "text": "<code>M_ST-&gt;height = 3;</code>"
        },
        {
          "origKey": "c",
          "text": "<code>M_ST value;</code>"
        },
        {
          "origKey": "d",
          "text": "<code>union M_ST value;</code>"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC - Prova Esame C18 · Quesito #1",
      "explanation": [
        "Grazie a <code>typedef</code>, <code>M_ST</code> è un alias di tipo equivalente a <code>union M_T</code>. Si può quindi dichiarare una variabile scrivendo semplicemente <code>M_ST value;</code>."
      ],
      "wrongReasons": "<code>M_ST</code> è un nome di tipo, non una variabile ({{opt:a}}, {{opt:b}}), e non è un tag di union quindi <code>union M_ST</code> non compila ({{opt:d}}).",
      "custom": false,
      "id": 115,
      "category": "esercizi"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A20/B17] C: Firma funzione di confronto/copia stringhe",
      "topic": "c_memory",
      "question": "Quale firma in C è adeguata per una funzione che confronta due stringhe C (terminate da <code>'\\0'</code>) restituendo un intero?",
      "options": [
        {
          "origKey": "a",
          "text": "<code>int compare(char *a, char *b)</code>"
        },
        {
          "origKey": "b",
          "text": "<code>int compare(char a, char b)</code>"
        },
        {
          "origKey": "c",
          "text": "<code>char compare(char *a, char *b)</code>"
        },
        {
          "origKey": "d",
          "text": "<code>void compare(String a, String b)</code>"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame A20 & B17 · Quesito #2",
      "explanation": [
        "In C una stringa è un array di <code>char</code> terminato dal carattere nullo <code>'\\0'</code>, quindi viene passata come <code>char *</code> (o <code>const char *</code>) senza necessità di passare la lunghezza a parte."
      ],
      "wrongReasons": "<code>char a, char b</code> passa solo singoli caratteri ({{opt:b}}); <code>String</code> non esiste nella libreria standard C ({{opt:d}}); la convenzione standard di confronto restituisce <code>int</code> ({{opt:c}}).",
      "custom": false,
      "id": 116,
      "category": "teoria"
    },
    {
      "difficulty": "difficile",
      "title": "[Esame A17/B17/C18] C: Funzione ricorsiva su array con terminatore 0",
      "topic": "c_memory",
      "question": "Che valore restituisce la chiamata <code>eval((int[]){13, 8, 49, 11, 0}, -1)</code>?<pre><code>int eval(int *v, int acc) {\n    if (*v == 0) return acc;\n    return eval(v + 1, acc + *v);\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>81</code>"
        },
        {
          "origKey": "b",
          "text": "<code>80</code>"
        },
        {
          "origKey": "c",
          "text": "<code>-1</code>"
        },
        {
          "origKey": "d",
          "text": "<code>79</code>"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A17, B17 & C18 · Quesito #3",
      "explanation": [
        "La funzione scorre il vettore con <code>v + 1</code> fino al valore sentinella <code>0</code> accumulando la somma in <code>acc</code>.",
        "Partendo da <code>acc = -1</code>: <code>-1 + 13 = 12</code> → <code>12 + 8 = 20</code> → <code>20 + 49 = 69</code> → <code>69 + 11 = 80</code>. Quando <code>*v == 0</code> restituisce <code>80</code>."
      ],
      "wrongReasons": "81 dimentica il valore iniziale <code>acc = -1</code> ({{opt:a}}); -1 ignora le chiamate ricorsive ({{opt:c}}); 79 sottrae due volte 1 ({{opt:d}}).",
      "custom": false,
      "id": 117,
      "category": "esercizi"
    },
    {
      "difficulty": "difficile",
      "title": "[Esame A20] Graphics2D: scale(s, -s) e drawRect(-50, -50, 100, 100) senza translate",
      "topic": "gui_rete",
      "question": "Cosa disegna il seguente <code>paintComponent</code> (notare l'assenza di <code>translate</code>)?<pre><code>Dimension sz = getSize();\ndouble s = Math.min(sz.width, sz.height) / 100.0;\nGraphics2D g2 = (Graphics2D) g;\ng2.scale(s, -s);\ng2.drawRect(-50, -50, 100, 100);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Un quadrato intero centrato nel componente."
        },
        {
          "origKey": "b",
          "text": "Una parte di quadrato (un quarto) nell'angolo in alto a sinistra del componente."
        },
        {
          "origKey": "c",
          "text": "Un quadrato intero nell'angolo in basso a destra."
        },
        {
          "origKey": "d",
          "text": "Non disegna nulla perché <code>y</code> è invertita."
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A20 · Quesito #3",
      "explanation": [
        "L'origine resta in <code>(0, 0)</code> (angolo in alto a sinistra). <code>scale(s, -s)</code> trasforma <code>(x, y)</code> in <code>(s*x, -s*y)</code>.",
        "Il rettangolo copre <code>x ∈ [-50, 50]</code> e <code>y ∈ [-50, 50]</code>: dopo la trasformazione, solo il quadrante con <code>x ∈ [0, 50]</code> e <code>y ∈ [-50, 0]</code> mappa in pixel visibili <code>(x_px ∈ [0, 50s], y_px ∈ [0, 50s])</code>, cioè un quarto di quadrato nell'angolo in alto a sinistra!"
      ],
      "wrongReasons": "Senza <code>translate(w/2, h/2)</code> la figura resta centrata sull'origine in alto a sinistra ({{opt:a}}, {{opt:c}}); la porzione con <code>y &lt; 0</code> viene ribaltata in pixel positivi visibili ({{opt:d}}).",
      "custom": false,
      "id": 118,
      "category": "esercizi"
    },
    {
      "difficulty": "medio",
      "title": "[Esame A17/A20/B17/C18] Java Stream: filter dispari + map quadrati + sum",
      "topic": "funzionale",
      "question": "Che cosa stampa il seguente codice Java?<pre><code>int res = Arrays.stream(new int[]{1, 2, 3, 4, 5})\n                .filter(a -&gt; a % 2 != 0)\n                .map(n -&gt; n * n)\n                .sum();\nSystem.out.println(res);</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>55</code>"
        },
        {
          "origKey": "b",
          "text": "<code>20</code>"
        },
        {
          "origKey": "c",
          "text": "<code>35</code>"
        },
        {
          "origKey": "d",
          "text": "<code>9</code>"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC - Prova Esame A17, A20, B17 & C18 · Quesito #4",
      "explanation": [
        "<code>filter(a -&gt; a % 2 != 0)</code> seleziona i numeri dispari: <code>1, 3, 5</code>.",
        "<code>map(n -&gt; n * n)</code> calcola i quadrati: <code>1, 9, 25</code>. La somma <code>sum()</code> vale <code>1 + 9 + 25 = 35</code>. (Lo stesso risultato si ottiene anche invertendo <code>map</code> e <code>filter</code>, perché il quadrato di un dispari è dispari)."
      ],
      "wrongReasons": "55 è la somma di tutti i quadrati 1+4+9+16+25 ({{opt:a}}); 20 è la somma dei quadrati dei pari 4+16 ({{opt:b}}); 9 è la somma dei dispari senza elevarli al quadrato ({{opt:d}}).",
      "custom": false,
      "id": 119,
      "category": "esercizi"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A17] Teoria: Definizione di Ricorsione",
      "topic": "java_core",
      "question": "In programmazione, che cos'è la ricorsione?",
      "options": [
        {
          "origKey": "a",
          "text": "Una tecnica in cui una funzione risolve un problema richiamando se stessa su istanze più piccole fino a un caso base."
        },
        {
          "origKey": "b",
          "text": "Un ciclo <code>for</code> infinito che non termina mai."
        },
        {
          "origKey": "c",
          "text": "La capacità di una classe di ereditare da più superclassi contemporaneamente."
        },
        {
          "origKey": "d",
          "text": "Un meccanismo della JVM per liberare la memoria inutilizzata."
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame A17 · Quesito #5",
      "explanation": [
        "Una funzione ricorsiva definisce la soluzione in termini di chiamate a se stessa su sottoproblemi più piccoli, con almeno un caso base che arresta la catena di chiamate sullo stack."
      ],
      "wrongReasons": "Non è un ciclo infinito ({{opt:b}}), non è l'ereditarietà multipla ({{opt:c}}) né il Garbage Collector ({{opt:d}}).",
      "custom": false,
      "id": 120,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A20/B17/C18] Java: Cos'è la Reflection",
      "topic": "java_core",
      "question": "In Java, a che cosa serve il meccanismo della <strong>Reflection</strong> (<code>java.lang.reflect</code>)?",
      "options": [
        {
          "origKey": "a",
          "text": "A compilare codice C direttamente dentro la JVM."
        },
        {
          "origKey": "b",
          "text": "A ispezionare e manipolare a runtime classi, metodi, campi e annotazioni di un programma."
        },
        {
          "origKey": "c",
          "text": "A ribaltare specularmente le figure disegnate con <code>Graphics2D</code>."
        },
        {
          "origKey": "d",
          "text": "A sincronizzare automaticamente tutti i metodi di una classe."
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A20, B17 & C18 · Quesito #5",
      "explanation": [
        "La Reflection consente al programma di interrogare a tempo di esecuzione i metadati delle classi (<code>Class&lt;?&gt;</code>, <code>Method</code>, <code>Field</code>), istanziare oggetti e invocare metodi dinamicamente."
      ],
      "wrongReasons": "Non compila C ({{opt:a}}), non è una trasformazione grafica ({{opt:c}}) né un meccanismo di sincronizzazione thread ({{opt:d}}).",
      "custom": false,
      "id": 121,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A17] C: Compilazione nativa per processore e sistema operativo",
      "topic": "c_memory",
      "question": "Come viene normalmente eseguito un programma scritto in linguaggio C?",
      "options": [
        {
          "origKey": "a",
          "text": "Viene interpretato riga per riga da una macchina virtuale indipendente dall'hardware."
        },
        {
          "origKey": "b",
          "text": "Viene compilato in bytecode eseguito dalla JVM."
        },
        {
          "origKey": "c",
          "text": "Viene compilato direttamente in codice macchina nativo specifico per l'architettura del processore e il sistema operativo."
        },
        {
          "origKey": "d",
          "text": "Viene tradotto automaticamente in JavaScript dal browser."
        }
      ],
      "correctKey": "c",
      "refs": "PAJC - Prova Esame A17 · Quesito #6",
      "explanation": [
        "Il compilatore C (es. <code>gcc</code>, <code>clang</code>) genera codice macchina nativo (e il linker produce l'eseguibile per quel sistema operativo/CPU), garantendo alte prestazioni ma perdendo la portabilità binaria diretta."
      ],
      "wrongReasons": "Bytecode e JVM caratterizzano Java ({{opt:a}}, {{opt:b}}), non il C standard; {{opt:d}} è errata.",
      "custom": false,
      "id": 122,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A20/B17/C18] Java: Bytecode, JVM e compilazione JIT",
      "topic": "java_core",
      "question": "Quale affermazione descrive correttamente il modello di esecuzione di Java?",
      "options": [
        {
          "origKey": "a",
          "text": "Il sorgente <code>.java</code> viene compilato da <code>javac</code> in bytecode <code>.class</code>, eseguito dalla JVM (interprete + compilatore JIT)."
        },
        {
          "origKey": "b",
          "text": "<code>javac</code> produce direttamente un eseguibile nativo <code>.exe</code> legato alla CPU."
        },
        {
          "origKey": "c",
          "text": "La JVM esegue direttamente i file <code>.java</code> senza alcuna fase di compilazione in bytecode."
        },
        {
          "origKey": "d",
          "text": "Java richiede sempre la ricompilazione del sorgente su ogni sistema operativo di destinazione."
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame A20, B17 & C18 · Quesito #6",
      "explanation": [
        "Java segue il principio <em>Write Once, Run Anywhere</em>: <code>javac</code> compila in bytecode portabile (<code>.class</code>), che la JVM esegue tramite interpretazione e compilazione Just-In-Time (JIT) verso il codice macchina dell'host."
      ],
      "wrongReasons": "<code>javac</code> non genera eseguibili nativi <code>.exe</code> ({{opt:b}}); la JVM esegue bytecode, non sorgenti grezzi ({{opt:c}}); il bytecode è portabile tra OS diversi ({{opt:d}}).",
      "custom": false,
      "id": 123,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A17/A20/B17/C18] Java: Cos'è una Lambda Expression",
      "topic": "funzionale",
      "question": "Che cos'è una <strong>lambda expression</strong> in Java?",
      "options": [
        {
          "origKey": "a",
          "text": "Una funzione anonima concisa che implementa l'unico metodo astratto di un'interfaccia funzionale."
        },
        {
          "origKey": "b",
          "text": "Un nuovo tipo di classe astratta che può avere più costruttori."
        },
        {
          "origKey": "c",
          "text": "Un operatore del preprocessore C usato per definire macro."
        },
        {
          "origKey": "d",
          "text": "Un thread eseguito automaticamente in parallelo su tutti i core."
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame A17, A20, B17 & C18 · Quesito #7",
      "explanation": [
        "Una lambda expression (es. <code>x -&gt; x * 2</code>) rappresenta un'istanza compatta di un'interfaccia funzionale, permettendo di passare comportamento come parametro."
      ],
      "wrongReasons": "Le lambda non sono classi astratte ({{opt:b}}), non appartengono al preprocessore C ({{opt:c}}) e non avviano thread automaticamente ({{opt:d}}).",
      "custom": false,
      "id": 124,
      "category": "teoria"
    },
    {
      "difficulty": "medio",
      "title": "[Esame B17/C18] Java Thread: Creare un Thread senza invocare start()",
      "topic": "concorrenza",
      "question": "Che cosa visualizza il seguente frammento Java?<pre><code>new Thread(() -&gt; System.out.println(new java.util.Date()));</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Visualizza una riga contenente la data e l'ora correnti."
        },
        {
          "origKey": "b",
          "text": "Non compila perché manca l'assegnazione a una variabile <code>Thread</code>."
        },
        {
          "origKey": "c",
          "text": "Lancia una <code>NullPointerException</code>."
        },
        {
          "origKey": "d",
          "text": "Non visualizza nulla, perché il thread viene creato ma non avviato (manca <code>.start()</code>)."
        }
      ],
      "correctKey": "d",
      "refs": "PAJC - Prova Esame B17 & C18 · Quesito #8",
      "explanation": [
        "<code>new Thread(...)</code> istanzia solamente l'oggetto <code>Thread</code> nello stato <code>NEW</code>: senza la chiamata a <code>.start()</code>, il corpo del <code>Runnable</code> non viene mai eseguito!"
      ],
      "wrongReasons": "Con <code>.start()</code> stamperebbe la data (come negli appelli A17/A20, {{opt:a}}); il codice compila regolarmente ({{opt:b}}) e non lancia eccezioni ({{opt:c}}).",
      "custom": false,
      "id": 125,
      "category": "esercizi"
    },
    {
      "difficulty": "medio",
      "title": "[Esame A17/A20] Java Thread: Avvio immediato con .start()",
      "topic": "concorrenza",
      "question": "Che cosa fa il seguente frammento Java?<pre><code>new Thread(() -&gt; System.out.println(new java.util.Date())).start();</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "Non visualizza nulla perché l'oggetto <code>Thread</code> non è salvato in una variabile."
        },
        {
          "origKey": "b",
          "text": "Avvia un nuovo thread che stampa una riga con la data e l'ora correnti."
        },
        {
          "origKey": "c",
          "text": "Non compila: non si può chiamare <code>.start()</code> direttamente su <code>new Thread(...)</code>."
        },
        {
          "origKey": "d",
          "text": "Stampa la data all'infinito ogni secondo."
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A17 & A20 · Quesito #8",
      "explanation": [
        "L'invocazione concatenata <code>.start()</code> avvia effettivamente il nuovo thread, che esegue una volta sola la lambda stampando <code>new Date()</code> e poi termina."
      ],
      "wrongReasons": "Non serve salvare il riferimento in una variabile locale per avviarlo ({{opt:a}}, {{opt:c}}); la lambda non contiene alcun ciclo ({{opt:d}}).",
      "custom": false,
      "id": 126,
      "category": "esercizi"
    },
    {
      "difficulty": "difficile",
      "title": "[Esame A17/A20/B17/C18] Java: Istanziazione di Inner Class non-statica",
      "topic": "java_core",
      "question": "Data la classe esterna <code>Geom</code> contenente una classe interna non-statica <code>class Rectangle { }</code>, quale istruzione istanzia correttamente un <code>Rectangle</code> dall'esterno?<pre><code>class Geom {\n    class Rectangle { }\n}</code></pre>",
      "options": [
        {
          "origKey": "a",
          "text": "<code>Object r = new Geom.Rectangle();</code>"
        },
        {
          "origKey": "b",
          "text": "<code>Object r = Geom.new Rectangle();</code>"
        },
        {
          "origKey": "c",
          "text": "<code>Object r = (new Geom()).new Rectangle();</code>"
        },
        {
          "origKey": "d",
          "text": "<code>Object r = new Rectangle();</code>"
        }
      ],
      "correctKey": "c",
      "refs": "PAJC - Prova Esame A17, A20, B17 & C18 · Quesito #9",
      "explanation": [
        "Una inner class <strong>non-statica</strong> è legata a un'istanza della classe esterna (possiede un riferimento implicito <code>Geom.this</code>). Pertanto dall'esterno si istanzia solo tramite un'istanza di <code>Geom</code>: <code>(new Geom()).new Rectangle()</code>."
      ],
      "wrongReasons": "<code>new Geom.Rectangle()</code> vale solo se <code>Rectangle</code> fosse <code>static class</code> ({{opt:a}}); <code>Geom.new</code> non è sintassi valida ({{opt:b}}); <code>new Rectangle()</code> non è visibile fuori da <code>Geom</code> ({{opt:d}}).",
      "custom": false,
      "id": 127,
      "category": "esercizi"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A17/B17/C18] Java CLI: javac -version vs java -version",
      "topic": "java_core",
      "question": "Quale comando da terminale permette di verificare la versione del <strong>compilatore</strong> Java installato nel JDK?",
      "options": [
        {
          "origKey": "a",
          "text": "<code>javac -version</code>"
        },
        {
          "origKey": "b",
          "text": "<code>java -compiler</code>"
        },
        {
          "origKey": "c",
          "text": "<code>jvm --version</code>"
        },
        {
          "origKey": "d",
          "text": "<code>jdk -v</code>"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame A17, B17 & C18 · Quesito #10",
      "explanation": [
        "<code>javac</code> è il compilatore Java (incluso nel JDK) e <code>javac -version</code> ne stampa la versione. <code>java -version</code> stampa invece la versione del runtime (JVM/JRE)."
      ],
      "wrongReasons": "I comandi <code>java -compiler</code>, <code>jvm --version</code> e <code>jdk -v</code> non esistono nella toolchain standard JDK ({{opt:b}}, {{opt:c}}, {{opt:d}}).",
      "custom": false,
      "id": 128,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A20] MVC: Regola aurea di isolamento del Model",
      "topic": "gui_rete",
      "question": "Nell'architettura <strong>Model-View-Controller (MVC)</strong>, quale delle seguenti regole è fondamentale rispettare?",
      "options": [
        {
          "origKey": "a",
          "text": "Il Model deve aggiornare direttamente i componenti Swing della View."
        },
        {
          "origKey": "b",
          "text": "Il Model non deve interagire direttamente con la View (notifica solo i cambiamenti tramite listener/eventi)."
        },
        {
          "origKey": "c",
          "text": "La View non può leggere i dati del Model."
        },
        {
          "origKey": "d",
          "text": "Il Controller contiene tutti i dati di dominio al posto del Model."
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A20 · Quesito #10",
      "explanation": [
        "Nel pattern MVC il Model è completamente indipendente dalla UI: non importa classi Swing e non conosce la View, limitandosi a notificare eventuali osservatori (es. <code>PropertyChangeSupport</code>)."
      ],
      "wrongReasons": "Il Model non tocca mai la View direttamente ({{opt:a}}); la View legge lo stato del Model per disegnarlo ({{opt:c}}); i dati di dominio stanno nel Model, non nel Controller ({{opt:d}}).",
      "custom": false,
      "id": 129,
      "category": "teoria"
    },
    {
      "difficulty": "medio",
      "title": "[Esame C18] C: Firma funzione di copia stringhe",
      "topic": "c_memory",
      "question": "Quale delle seguenti firme in C è idonea per una funzione che copia una stringa sorgente in un buffer destinazione restituendo il numero di caratteri copiati?",
      "options": [
        {
          "origKey": "a",
          "text": "<code>int copy(char *dst, const char *src)</code>"
        },
        {
          "origKey": "b",
          "text": "<code>int copy(char dst, char src)</code>"
        },
        {
          "origKey": "c",
          "text": "<code>void copy(char dst, char src)</code>"
        },
        {
          "origKey": "d",
          "text": "<code>String copy(String src)</code>"
        }
      ],
      "correctKey": "a",
      "refs": "PAJC - Prova Esame C18 · Quesito #2",
      "explanation": [
        "Le stringhe in C sono passate come puntatori a carattere (<code>char *dst</code> scrivibile e <code>const char *src</code> in sola lettura); il tipo di ritorno <code>int</code> permette di restituire il conteggio dei caratteri copiati."
      ],
      "wrongReasons": "<code>char</code> singolo copia un solo byte per valore ({{opt:b}}, {{opt:c}}); <code>String</code> non è un tipo C ({{opt:d}}).",
      "custom": false,
      "id": 130,
      "category": "teoria"
    },
    {
      "difficulty": "facile",
      "title": "[Esame A17] C: Firma funzione somma di interi",
      "topic": "c_memory",
      "question": "Quale firma C è corretta per una funzione che riceve un array di interi e restituisce la loro somma?",
      "options": [
        {
          "origKey": "a",
          "text": "<code>int sum(int *x)</code>"
        },
        {
          "origKey": "b",
          "text": "<code>int sum(int *x, int size)</code>"
        },
        {
          "origKey": "c",
          "text": "<code>void sum(int x, int size)</code>"
        },
        {
          "origKey": "d",
          "text": "<code>int sum(int x)</code>"
        }
      ],
      "correctKey": "b",
      "refs": "PAJC - Prova Esame A17 · Quesito #2",
      "explanation": [
        "Poiché un array di <code>int</code> non ha un terminatore implicito (a differenza delle stringhe <code>char *</code>), la funzione deve ricevere sia il puntatore <code>int *x</code> sia la dimensione <code>int size</code>."
      ],
      "wrongReasons": "Senza <code>size</code> ({{opt:a}}) la funzione non sa quando fermarsi; <code>int x</code> passa un solo intero ({{opt:c}}, {{opt:d}}).",
      "custom": false,
      "id": 131,
      "category": "teoria"
    }
  ]
};
