window.ALGOSOLVER_EDITIONS = window.ALGOSOLVER_EDITIONS || {};

window.ALGOSOLVER_EDITIONS["2023"] = {
    year: "2023",
    title: "Olinfo / Fibonacci 2023",
    subtitle: "Simulazione Gara Online & Allenamento 2023",
    file: "olinfo-2023.html",
    storageKey: "algosolver_questions_2023_v1", // da incrementare a ogni modifica dei dati (invalida le copie salvate nei browser)
    accent: "indigo",
    description: "20 quesiti: cartoline e bacheche, cavalieri e furfanti, permutazioni quasi crescenti, conteggi con ricorrenza, analisi di codice (cicli, ricorsione, rotazioni), pile di mattoncini con stallo, componenti connesse, tabelle simili e rimozione dei minimi.",
    highlights: ["Combinatoria & Ricorrenze", "Analisi di Codice", "Componenti Connesse", "Tabelle Simili & Rimozioni"],
    questions: [
        {
            id: "1",
            title: "Cartoline e Bacheca",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Geometria & Griglie",
            techName: "Contenimento di Rettangoli (Massimo dei Lati Corti e Lunghi)",
            descName: "Mettere in fila i lati corti e i lati lunghi delle cartoline e prendere il maggiore di ciascun gruppo",
            problem: "5 cartoline rettangolari 4×5, 10×2, 3×9, 7×3 e 5×8, sovrapponibili e ruotabili di 90°. Qual è l'area minima di una bacheca rettangolare che le contiene tutte?",
            fullText: `<strong>Testo integrale:</strong><br>Francesco ha ricevuto <code>5</code> cartoline rettangolari di dimensioni $4 \\times 5$, $10 \\times 2$, $3 \\times 9$, $7 \\times 3$ e $5 \\times 8$. Ora vuole acquistare una bacheca rettangolare in cui mettere le cartoline, possibilmente sovrapposte ed eventualmente ruotate di 90°.<br>Per esempio se le dimensioni delle cartoline (in cm) fossero $8 \\times 4$, $5 \\times 5$, $3 \\times 10$, $9 \\times 1$ e $4 \\times 6$, questa sarebbe una <strong>possibile</strong> bacheca di area $9 \\times 11 = 99$ che contiene quelle cartoline (che <strong>non</strong> sono quelle che ha Francesco).<br><em>Per risparmiare, Francesco vorrebbe acquistare la bacheca più piccola possibile: quanto vale al minimo l'area (in cm²) di una bacheca che può contenere le cartoline?</em><br>• <strong>Opzioni:</strong> <code>200</code> | <code>90</code> | <code>50</code> | <code>100</code> | <code>40</code>`,
            classification: "Contenimento di rettangoli con sovrapposizioni consentite: ogni cartolina deve stare da sola nella bacheca.",
            logic: "Poiché le cartoline possono sovrapporsi, non conta la somma delle aree: la bacheca deve solo essere abbastanza grande per ciascuna cartolina presa singolarmente. Quindi il lato corto della bacheca è il maggiore dei lati corti, e il lato lungo è il maggiore dei lati lunghi.",
            steps: [
                "Una cartolina $a \\times b$ (con $a \\le b$) sta in una bacheca $H \\times W$ (con $H \\le W$) se e solo se $a \\le H$ e $b \\le W$ (si può ruotare, quindi si confrontano i lati corti con il lato corto e i lati lunghi con il lato lungo).",
                "Lati corti delle cartoline: $4, 2, 3, 3, 5$ $\\implies$ il maggiore è $5$. Lati lunghi: $5, 10, 9, 7, 8$ $\\implies$ il maggiore è $10$.",
                "La bacheca minima è $5 \\times 10$, di area $50$. Funziona perché le sovrapposizioni sono ammesse: ogni cartolina entra da sola in $5 \\times 10$.",
                "<strong>Metodo generale:</strong> con le sovrapposizioni ammesse la somma delle aree non c'entra. Gira ogni cartolina in modo che il lato corto sia davanti al lato corto della bacheca. Poi la bacheca deve essere larga come il lato corto più grande e lunga come il lato lungo più grande. Area = (maggiore dei lati corti) × (maggiore dei lati lunghi). <em>Per approfondire: è un caso semplice di 'impacchettamento' (packing), ridotto a due massimi.</em>"
            ],
            answer: "50"
        },
        {
            id: "2",
            title: "Cavalieri e Furfanti in Fila",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra & Logica",
            techName: "Ricorrenza Binaria Periodica (Somma modulo 2)",
            descName: "Trovare la regola che lega ogni persona ai suoi vicini e contare i furfanti in un periodo di 3",
            problem: "2027 persone in fila, ognuna cavaliere (dice il vero) o furfante (mente). Chi non è agli estremi dichiara: 'i miei vicini sono entrambi furfanti o entrambi cavalieri'. Quanti sono al massimo i furfanti?",
            fullText: `<strong>Testo integrale:</strong><br>Ci sono <code>2027</code> persone in fila. Ognuna di esse è un furfante o un cavaliere. I cavalieri dicono sempre la verità, mentre i furfanti dicono sempre il falso. Ogni persona che non si trova agli estremi della fila dichiara: &ldquo;I miei vicini sono entrambi furfanti o entrambi cavalieri&rdquo;.<br><em>Quanti sono al massimo i furfanti?</em><br>• <strong>Opzioni:</strong> <code>1013</code> | <code>1352</code> | <code>675</code> | <code>0</code> | <code>676</code>`,
            classification: "Sequenza binaria definita da una ricorrenza lineare modulo 2 ($x_{i+1} = x_{i-1} \\oplus x_i$), periodica di periodo 3.",
            logic: "Se un cavaliere ha vicini uguali e un furfante ha vicini diversi, il tipo di ogni persona è la 'somma modulo 2' dei suoi due vicini. Scelti i primi due, tutta la fila è obbligata e si ripete con periodo 3.",
            steps: [
                "Indichiamo con $0$ un cavaliere e con $1$ un furfante. Per ogni persona non estrema: i due vicini sono uguali (somma $0$) se è un cavaliere, diversi (somma $1$) se è un furfante. Quindi $x_{i-1} \\oplus x_{i+1} = x_i$, cioè $x_{i+1} = x_{i-1} \\oplus x_i$.",
                "Tutta la fila è decisa dalle prime due persone. Le quattro partenze danno: $0,0,0,\\dots$ (nessun furfante) oppure schemi che si ripetono ogni $3$ persone: $0,1,1,0,1,1,\\dots$, $1,0,1,1,0,1,\\dots$ e $1,1,0,1,1,0,\\dots$, con $2$ furfanti ogni $3$ persone.",
                "$2027 = 3 \\times 675 + 2$. Con la partenza $1,1,0$ i primi $2025$ hanno $2 \\times 675 = 1350$ furfanti e le $2$ persone rimaste sono entrambe furfanti: $1350 + 2 = 1352$. Le altre due partenze periodiche danno $1351$.",
                "<strong>Metodo generale:</strong> scrivi un caso piccolo (5 o 6 persone) e prova a mano le partenze possibili: noterai che lo schema si ripete ogni 3 persone. Poi dividi la lunghezza per il periodo, conta i furfanti per periodo, e controlla il piccolo resto. <em>Per approfondire: è una sequenza periodica con regola 'somma modulo 2'.</em>"
            ],
            answer: "1352"
        },
        {
            id: "3",
            title: "Sequenze Quasi Crescenti",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Combinatoria & Conteggio",
            techName: "Permutazioni con al più una Discesa (Numeri Euleriani)",
            descName: "Scegliere quali numeri stanno nella prima parte crescente, ricordando che la sequenza già ordinata si ripete",
            problem: "Una sequenza è quasi crescente se A_i > A_{i+1} per al più un indice i. Quanti riordinamenti di [1,4,5,6,7,9,13,15] (compreso l'originale) sono quasi crescenti?",
            fullText: `<strong>Testo integrale:</strong><br>Una sequenza di numeri $A$, indicizzata da $0$ a $N-1$ è detta <em>quasi crescente</em> se $A_i > A_{i+1}$ per <strong>al più</strong> un indice $i$. Per esempio <code>[1,3,7]</code> e <code>[3,5,8,2,6]</code> sono quasi crescenti, mentre <code>[2,6,5,3]</code> non lo è.<br>Data la sequenza <code>[1,4,5,6,7,9,13,15]</code>, <em>quanti sono i suoi diversi riordinamenti, eventualmente incluso quello della sequenza iniziale, che sono quasi crescenti?</em><br>• <strong>Opzioni:</strong> <code>248</code> | <code>5040</code> | <code>256</code> | <code>29</code> | <code>136</code>`,
            classification: "Conteggio di permutazioni con al più una discesa: $2^n - n$ per $n$ elementi distinti.",
            logic: "Una sequenza quasi crescente è fatta di due parti crescenti attaccate: si sceglie un sottoinsieme per la prima parte e gli altri vanno nella seconda. La sequenza già ordinata si ottiene da molte scelte diverse e va contata una volta sola.",
            steps: [
                "Una sequenza con al più una discesa è fatta da due blocchi crescenti. Si sceglie quali numeri vanno nel primo blocco (in ordine crescente); i rimanenti, in ordine crescente, formano il secondo blocco. Con $8$ numeri le scelte sono $2^8 = 256$.",
                "Se il primo blocco è formato dai primi $k$ numeri più piccoli ($k = 0, 1, \\dots, 8$) si ottiene sempre la sequenza ordinata: sono $9$ scelte che danno lo stesso risultato. Tutte le altre scelte danno sequenze diverse.",
                "Sequenze diverse: $256 - 9 + 1 = 248$.",
                "Controllo con $3$ numeri: $2^3 - 3 = 5$ sequenze su $6$ (si esclude solo $3,2,1$, che ha due discese).",
                "<strong>Metodo generale:</strong> prova con 3 o 4 numeri e scrivi tutte le sequenze quasi crescenti: vedrai che sono tutte 'due blocchi crescenti attaccati'. Conta le scelte del primo blocco e togli i doppioni (la sequenza ordinata esce più volte). <em>Per approfondire: sono i 'numeri euleriani' (permutazioni con un numero fissato di discese).</em>"
            ],
            answer: "248"
        },
        {
            id: "4",
            title: "Palline Rosse, Blu e Verdi",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ottimizzazione & Greedy",
            techName: "Vincolo Dominante (Quante Blu devono diventare Verdi)",
            descName: "Capire che le blu in eccesso vanno dipinte di verde e che i verdi non possono superare k",
            problem: "Amy ha 12 palline rosse e 2033 blu. Può comprare palline rosse o blu a 1 euro l'una e dipingere gratis di verde quante ne vuole. Vuole lo stesso numero di rosse, blu e verdi, senza buttare palline. Minimo euro da spendere?",
            fullText: `<strong>Testo integrale:</strong><br>Amy ha <code>12</code> palline rosse e <code>2033</code> palline blu. Al negozio di palline, può comprare altre palline rosse e blu (quante ne vuole) al prezzo di <code>1</code> euro ciascuna. Può anche dipingere <strong>gratis</strong> di verde tutte le palline che vuole.<br>Alla fine, vorrebbe avere lo stesso numero di palline rosse, blu e verdi. Nota che Amy <strong>non può buttare</strong> via palline! <em>Qual è il minimo numero di euro che Amy deve spendere per raggiungere il suo obiettivo?</em><br>• <strong>Opzioni:</strong> <code>2009</code> | <code>4054</code> | <code>2021</code> | <code>1010</code> | <code>1006</code>`,
            classification: "Ottimizzazione con vincolo di conservazione: il totale finale è $3k$ e ogni acquisto aumenta il totale di $1$.",
            logic: "Alla fine ci sono $k$ palline per colore, cioè $3k$ in tutto. Le blu in più rispetto a $k$ possono solo diventare verdi, ma i verdi sono esattamente $k$: questo impone $k$ minimo. Poi il costo è il totale finale meno le palline già possedute.",
            steps: [
                "Sia $k$ il numero finale di palline di ogni colore. Il totale finale è $3k$ e Amy ne ha già $12 + 2033 = 2045$; ogni acquisto aggiunge una pallina, quindi spende $3k - 2045$ euro.",
                "Le blu sono $2033$ (più quelle che compra). Ne restano $k$ blu: tutte le altre devono diventare verdi, quindi i verdi sono almeno $2033 - k$. Ma i verdi sono esattamente $k$: $2033 - k \\le k \\implies k \\ge 1016{,}5$, cioè $k \\ge 1017$.",
                "Con $k = 1017$: totale $3051$ palline, quindi compra $3051 - 2045 = 1006$ palline.",
                "Controllo: compra $1006$ rosse (ne ha $1018$), ne dipinge $1$ di verde e dipinge $1016$ blu di verde: $1017$ rosse, $1017$ blu e $1017$ verdi. ✓",
                "<strong>Metodo generale:</strong> chiamati $k$ i pezzi per colore, il totale è $3k$ e non si butta nulla. Chiediti quale categoria è in eccesso (qui le blu) e cosa succede a quelle in più (diventano verdi): ti dà un limite su $k$. Il costo è totale finale meno quello che hai già. <em>Per approfondire: è un ragionamento sul 'vincolo che decide il minimo'.</em>"
            ],
            answer: "1006"
        },
        {
            id: "5",
            title: "Il Nome della Gara (Parole senza OII)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Combinatoria & Conteggio",
            techName: "Conteggio con Ricorrenza di Tipo Fibonacci (Parole che Evitano un Fattore)",
            descName: "Contare le parole di 6 lettere O/I che non contengono OII usando la somma dei due casi precedenti",
            problem: "Nome di 6 lettere formato solo da O e I, che non deve contenere tre lettere consecutive uguali alla parola OII. Quanti nomi possibili?",
            fullText: `<strong>Testo integrale:</strong><br>Valerio sta organizzando una gara di informatica, ma ne deve ancora decidere il nome. Il nome deve essere una parola di <code>6</code> lettere, composta da solo <code>O</code> e <code>I</code>. Per evitare problemi di copyright, il nome non deve contenere tre lettere consecutive che formano la parola <code>OII</code>. Per esempio <code>OIOIOI</code> è un nome valido, mentre <code>OIOIIO</code> non è valido (contiene <code>OII</code> nelle lettere 3-4-5).<br><em>Quanti sono i possibili nomi che Valerio può dare alla gara?</em><br>• <strong>Opzioni:</strong> <code>24</code> | <code>31</code> | <code>33</code> | <code>36</code> | <code>32</code>`,
            classification: "Conteggio di parole binarie senza il fattore $OII$: dopo la prima O non compaiono due I consecutive (successione di Fibonacci).",
            logic: "Dopo la prima O non possono più esserci due I di fila (altrimenti si forma OII). Quindi la parola è: un blocco iniziale di sole I, poi una O, poi una sequenza senza due I consecutive, che si conta con i numeri di Fibonacci.",
            steps: [
                "Ogni parola valida è fatta così: prima un po' di $I$ (anche nessuna), poi (se esiste) la prima $O$, poi una parte che non contiene $II$ (dopo una $O$ due $I$ di fila formerebbero $OII$, e il discorso vale per ogni $O$ successiva).",
                "Indichiamo con $m$ la lunghezza della parte che inizia con la prima $O$ ($m = 0$ vuol dire parola di sole $I$). I modi di riempire la parte che inizia con $O$ e non ha $II$ sono: $m=0:1,\\; m=1:1,\\; m=2:2,\\; m=3:3,\\; m=4:5,\\; m=5:8,\\; m=6:13$ (ognuno è la somma dei due precedenti).",
                "Totale: $1 + 1 + 2 + 3 + 5 + 8 + 13 = 33$.",
                "Controllo con $3$ lettere: $1 + 1 + 2 + 3 = 7$, e infatti delle $8$ parole possibili solo $OII$ è esclusa.",
                "<strong>Metodo generale:</strong> trova la regola che le parole valide devono rispettare (qui: dopo la prima O non ci sono due I di fila), poi contale per lunghezza con numeri piccoli e cerca lo schema 'ogni numero è la somma dei due precedenti'. <em>Per approfondire: 'conteggio con ricorrenza' (qui con i numeri di Fibonacci).</em>"
            ],
            answer: "33"
        },
        {
            id: "6",
            title: "Intersezione di Intervalli (loop)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Lunghezza dell'Intersezione di Due Intervalli di Interi",
            descName: "Capire che il ciclo conta i numeri che stanno sia in [a, b] sia tra c e d",
            problem: "loop(a,b,c,d) conta gli i in [a, b] con (i−c)(i−d) ≤ 0. Quale affermazione è vera?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione, che prende come parametri quattro interi <strong>di segno qualunque</strong> <code>a</code>, <code>b</code>, <code>c</code>, <code>d</code>, e restituisce un intero:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function loop(a: integer, b: integer, c: integer, d: integer) &rarr; integer
  variable ans: integer
  ans &larr; 0
  for i in [a, b + 1) do
    if (i - c) &times; (i - d) &le; 0 then
      ans &larr; ans + 1
    end if
  end for
  return ans
end function</pre><em>Quale delle seguenti affermazioni è vera?</em><br>• <strong>Opzioni:</strong> <code>loop</code> restituisce sicuramente un numero $\\le d - c$ | <code>loop(2×a, 2×b, 2×c, 2×d)</code> è sempre uguale a <code>2 × loop(a, b, c, d)</code> | <code>loop</code> non restituisce mai $0$ | <code>loop(a, b, c, d)</code> è sempre uguale a <code>loop(c, d, a, b)</code> | <code>loop</code> restituisce sicuramente un numero $\\le b - a$`,
            classification: "Intersezione di due intervalli di interi: il ciclo conta i numeri tra $a$ e $b$ che stanno anche tra $c$ e $d$ (estremi inclusi).",
            logic: "Il prodotto $(i-c)(i-d)$ è $\\le 0$ esattamente quando $i$ sta tra $c$ e $d$ (estremi inclusi). Quindi la funzione conta gli interi comuni ai due intervalli, e l'intersezione è simmetrica se gli intervalli sono scritti nel verso naturale.",
            steps: [
                "Il ciclo percorre $i = a, a+1, \\dots, b$. Il prodotto $(i - c)(i - d) \\le 0$ è vero quando $i$ sta tra $c$ e $d$ (estremi inclusi). Quindi la funzione conta i numeri interi che stanno sia in $[a, b]$ sia tra $c$ e $d$: la lunghezza dell'intersezione, contando gli estremi.",
                "Prima affermazione: con $a = b = c = d = 0$ restituisce $1 > d - c = 0$. Falsa.",
                "Seconda: con $a = b = c = d = 0$ restituisce $1$, e dopo il raddoppio ancora $1$, non $2$. Falsa.",
                "Terza: con $a = b = 0$, $c = d = 5$ restituisce $0$. Falsa. Quinta: con $a = b = c = d = 0$ restituisce $1 > b - a = 0$. Falsa.",
                "Quarta: l'intersezione dei due intervalli è la stessa in qualunque ordine, quindi <code>loop(a,b,c,d)</code> = <code>loop(c,d,a,b)</code>. Il quesito assume implicitamente $a \\le b$ e $c \\le d$ (se $a > b$ il ciclo è vuoto e il confronto cambia): <strong>nota per la classe</strong> da discutere. È la risposta accettata dalla gara.",
                "<strong>Metodo generale:</strong> prima capisci cosa conta il ciclo con un esempio piccolo (qui: quanti numeri stanno in entrambi gli intervalli). Poi prova a smontare ogni affermazione con un controesempio semplice (tutti zero, intervalli lontani, ecc.): quella che resiste è la risposta. <em>Per approfondire: si chiama 'intersezione di intervalli'.</em>"
            ],
            answer: "loop(a, b, c, d) è sempre uguale a loop(c, d, a, b)"
        },
        {
            id: "7",
            title: "Assegnamenti Validi",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Controllo dei Tipi (Variabile Scalare vs Array)",
            descName: "Controllare che a sinistra della freccia ci sia qualcosa in cui scrivere e che le parentesi quadre siano solo su array",
            problem: "x è un intero, y un array. Quale assegnamento al posto di [???] rende il programma valido?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Nel seguente programma, una riga è stata sostituita da <em>[???]</em>.
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">variable x: integer
variable y: integer[]
x &larr; 42
y &larr; [0, 1, 2, 3]
[???]</pre><em>Quale dei seguenti assegnamenti, sostituito a [???], risulta in un programma valido?</em><br>• <strong>Opzioni:</strong> <code>y[0] &larr; y[0]</code> | <code>x + y[2] &larr; 2</code> | <code>y[0] &larr; x[0] + 2</code> | <code>x &larr; x[2]</code> | <code>x[0] &larr; 2 + y</code>`,
            classification: "Controllo dei tipi: la parte sinistra dell'assegnamento deve essere una variabile o una cella di array, e le parentesi quadre si applicano solo ad array.",
            logic: "Si verificano due regole per ogni riga: a sinistra della freccia ci deve essere qualcosa in cui si può scrivere, e ogni nome seguito da parentesi quadre deve essere un array. Qui $x$ è un intero singolo e $y$ è un array.",
            steps: [
                "<code>y[0] ← y[0]</code>: a sinistra c'è una cella dell'array $y$, a destra un valore intero. Valido.",
                "<code>x + y[2] ← 2</code>: a sinistra c'è un'espressione (una somma), non un posto in cui scrivere. Non valido.",
                "<code>y[0] ← x[0] + 2</code> e <code>x ← x[2]</code>: $x$ è un intero, non si può scrivere <code>x[0]</code> o <code>x[2]</code>. Non validi.",
                "<code>x[0] ← 2 + y</code>: <code>x[0]</code> non esiste (vale lo stesso motivo) e inoltre $y$ è un array intero e non si somma a $2$. Non valido.",
                "<strong>Metodo generale:</strong> controlla due regole, riga per riga: a sinistra della freccia ci deve essere qualcosa in cui si può scrivere (una variabile o una cella), e ogni nome con le parentesi quadre deve essere un array. <em>Per approfondire: è il controllo dei 'tipi' che fa il compilatore prima di eseguire il programma.</em>"
            ],
            answer: "y[0] ← y[0]"
        },
        {
            id: "8",
            title: "Intervalli che si Sovrappongono (f)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Conteggio delle Sovrapposizioni di Intervalli (Stima Lineare con Saturazione)",
            descName: "Capire che il giro t stampa 2t..3t, contare in quanti intervalli cade un numero e trovare dove si ferma il ciclo",
            problem: "f(3000) stampa k per k in [i, j) a ogni giro, con i += 2 e j += 3 finché j ≤ n. Quante volte viene stampato il numero stampato più volte?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function f(n: integer)
  variable i: integer
  variable j: integer
  i &larr; 0
  j &larr; 1
  while j &le; n do
    for k in [i, j) do
      output(k)
    end for
    i &larr; i + 2
    j &larr; j + 3
  end while
end function</pre><em>Chiamando <code>f(3000)</code>, quante volte viene stampato il numero che viene stampato più volte?</em><br>• <strong>Opzioni:</strong> Poco più di <code>330</code> | Due volte | Circa <code>660</code> | Circa <code>990</code> | Poco meno di <code>1500</code>`,
            classification: "Conteggio di sovrapposizioni tra intervalli $[2t, 3t]$ al variare di $t$, con arresto del ciclo quando $1 + 3t > n$.",
            logic: "Il giro $t$ stampa i numeri da $2t$ a $3t$. Un numero $k$ compare nei giri con $k/3 \\le t \\le k/2$, cioè circa $k/6$ volte, finché i giri non finiscono (dopo il giro $999$). Il massimo si ha vicino a $k \\approx 2000$.",
            steps: [
                "Giro $t$ ($t = 0, 1, 2, \\dots$): $i = 2t$, $j = 1 + 3t$, quindi stampa $2t, 2t+1, \\dots, 3t$. Esempio: $0,1$; $2,3$; $4,5,6$; $6,7,8,9$; $8,\\dots,12$. Gli intervalli si sovrappongono sempre di più.",
                "Il numero $k$ viene stampato nei giri con $2t \\le k \\le 3t$, cioè $\\lceil k/3 \\rceil \\le t \\le \\lfloor k/2 \\rfloor$: circa $k/6$ volte.",
                "Il ciclo si ferma quando $1 + 3t > 3000$, cioè i giri sono $t = 0, \\dots, 999$. Per $k \\ge 1998$ il limite sui giri è $999$, quindi il conteggio smette di crescere.",
                "Con $k = 1998$ i giri validi vanno da $666$ a $999$: $334$ stampe. Con $k = 1997$ o $k = 1999$ sono $333$. Il massimo è $334$, cioè <strong>poco più di $330$</strong>.",
                "<strong>Metodo generale:</strong> scrivi a mano i primi giri e vedi come si sovrappongono. Stima quante volte compare un numero ($\\approx$ lunghezza dell'intervallo ÷ passo) e chiediti dove si ferma il ciclo: da lì il conteggio non cresce più. <em>Per approfondire: conteggio di intervalli sovrapposti.</em>"
            ],
            answer: "Poco più di 330"
        },
        {
            id: "9",
            title: "La Camminata Ricorsiva (walk)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Ricorsione di Coda con Valore Crescente fino a una Soglia",
            descName: "Capire che a ogni 'back' x sale di 1 e la funzione finisce quando x raggiunge il massimo dell'array",
            problem: "walk(7, a, 0, 0) con a = [2,6,3,0,9,2,7]. Quante volte viene stampata la stringa 'back'?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Consideriamo la seguente funzione ricorsiva, dove <code>a</code> è un array di lunghezza <code>n</code>, <code>pos</code> è un intero tra $0$ e <code>n</code>, e <code>x</code> è un intero:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function walk(n: integer, a: integer[], pos: integer, x: integer)
  if pos == n then
    return
  end if
  if x &lt; a[pos] then
    output("back")
    walk(n, a, 0, x + 1)
  else
    walk(n, a, pos + 1, x)
  end if
end function</pre><em>Supponiamo di chiamare <code>walk(7, a, 0, 0)</code>, dove <code>a = [2,6,3,0,9,2,7]</code>. Quante volte viene stampata in output la stringa &ldquo;back&rdquo;?</em><br>• <strong>Opzioni:</strong> <code>29</code> | <code>7</code> | <code>10</code> | <code>36</code> | <code>9</code>`,
            classification: "Ricorsione di coda: la funzione si comporta come un ciclo con un contatore $x$ che cresce di $1$ a ogni stampa.",
            logic: "A ogni 'back' $x$ aumenta di $1$ e la scansione riparte da $0$. La funzione termina quando $x$ non è più minore di nessun elemento dell'array, cioè quando $x \\ge \\max(a)$. Partendo da $x = 0$ con massimo $9$, servono esattamente $9$ stampe.",
            steps: [
                "Esegui a mano: con $x = 0$ si ferma subito (in posizione $0$, $0 < 2$): 'back'. Con $x = 1$ ancora in posizione $0$ ($1 < 2$): 'back'.",
                "Con $x = 2$ supera la posizione $0$ ($2 \\ge 2$) e si ferma in posizione $1$ ($2 < 6$). Resta in posizione $1$ finché $x < 6$, cioè per $x = 2, 3, 4, 5$.",
                "Con $x = 6$ supera la posizione $1$, la $2$ ($6 \\ge 3$), la $3$ ($6 \\ge 0$) e si ferma in posizione $4$ ($6 < 9$): per $x = 6, 7, 8$. Con $x = 9$ non si ferma più e arriva a $\\text{pos} = 7$.",
                "In tutto $x = 0, 1, \\dots, 8$: <strong>$9$ stampe</strong>.",
                "<strong>Metodo generale:</strong> traduci la ricorsione in un ciclo e guarda cosa cresce: ogni 'back' alza $x$ di $1$ e il ciclo finisce quando $x$ raggiunge il massimo dell'array, che è $9$. Parti da $0$: servono $9$ stampe. <em>Per approfondire: ragionamento su un 'valore che cresce fino a una soglia'.</em>"
            ],
            answer: "9"
        },
        {
            id: "10",
            title: "La Rotazione dell'Array (compute)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Rotazione di un Array e Ricerca dei Punti Fissi (a[i] = i)",
            descName: "Capire che il ciclo interno ruota l'array e che il controllo a[0] == i confronta l'originale con i",
            problem: "compute(a, 9) con a = [2,3,6,4,4,5,8,2,8]: il ciclo interno scambia ogni coppia di vicini e il ciclo esterno somma i quando a[0] == i. Quanto restituisce?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione, che prende come parametri un intero <strong>positivo</strong> <code>n</code> e un array di interi <code>a</code> di lunghezza <code>n</code>, e restituisce un intero:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function compute(a: integer[], n: integer) &rarr; integer
  variable ans: integer
  ans &larr; 0

  for i in [0 ... n) do
    if a[0] == i then
      ans &larr; ans + i
    end if
    for j in [0 ... n-1) do
      (a[j], a[j + 1]) &larr; (a[j + 1], a[j])
    end for
  end for

  return ans
end function</pre><em>Supponiamo di chiamare <code>compute(a, 9)</code>, dove <code>a = [2,3,6,4,4,5,8,2,8]</code>. Qual è il valore restituito dalla funzione?</em><br>• <strong>Opzioni:</strong> <code>0</code> | <code>42</code> | <code>14</code> | <code>17</code> | <code>25</code>`,
            classification: "Rotazione ciclica di un array (il primo elemento va in fondo) combinata con il conteggio dei punti fissi (valore uguale all'indice).",
            logic: "Il ciclo interno scambia ogni coppia di vicini da sinistra a destra: il primo elemento viene portato in fondo e gli altri scalano a sinistra (rotazione). Quindi a ogni giro $a[0]$ è l'elemento successivo dell'array originale, e il confronto $a[0] == i$ guarda se $a_i = i$.",
            steps: [
                "Il ciclo interno $(a[j], a[j+1]) \\leftarrow (a[j+1], a[j])$ per $j = 0, \\dots, n-2$ porta il primo elemento in fondo e fa scalare tutti gli altri a sinistra di una posizione: è una <strong>rotazione</strong>.",
                "Prima di ogni rotazione, $a[0]$ è l'elemento di posto $i$ dell'array originale (ogni giro ruota di un posto). Quindi il confronto $a[0] == i$ è esattamente $a_i = i$ sull'array di partenza.",
                "Array: $2,3,6,4,4,5,8,2,8$. Posizioni $i = 0, \\dots, 8$. Sono uguali all'indice: $i = 4$ ($a_4 = 4$), $i = 5$ ($a_5 = 5$), $i = 8$ ($a_8 = 8$).",
                "Somma: $4 + 5 + 8 = 17$.",
                "<strong>Metodo generale:</strong> prima di simulare tutto, chiediti cosa fa il ciclo interno (qui una rotazione) e cosa confronta quello esterno. A volte il codice nasconde un'operazione semplice: qui cerca le posizioni in cui il valore è uguale all'indice e le somma. <em>Per approfondire: 'rotazione di un array' e 'punto fisso'.</em>"
            ],
            answer: "17"
        },
        {
            id: "11",
            title: "I Divisori di 90",
            section: "Sezione 2: Programmazione",
            category: "Aritmetica & Greedy",
            techName: "Coppie di Divisori (i × j = n)",
            descName: "Elencare i divisori di 90 in ordine e dividere 90 per ciascuno",
            problem: "Qual è il terzo numero stampato da for i in [1,91) for j in [1,91) if i×j == 90 then output(j)?",
            fullText: `<strong>Testo integrale e Codice:</strong><br><em>Qual è il <strong>terzo</strong> numero stampato dal seguente programma?</em>
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">for i in [1, 91) do
  for j in [1, 91) do
    if i &times; j == 90 then
      output(j)
    end if
  end for
end for</pre>• <strong>Opzioni:</strong> <code>90</code> | <code>30</code> | <code>18</code> | <code>45</code> | <code>15</code>`,
            classification: "Enumerazione delle coppie di divisori $(i, j)$ con $i \\times j = 90$, in ordine crescente di $i$.",
            logic: "Per ogni $i$ il ciclo interno stampa $j = 90 / i$ solo se $i$ divide $90$. Quindi si stampano i risultati delle divisioni esatte, in ordine crescente di $i$.",
            steps: [
                "I divisori di $90$ in ordine sono $1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45, 90$ (tutti tra $1$ e $90$, quindi il ciclo li prende tutti).",
                "Per $i = 1$ viene stampato $j = 90$; per $i = 2$ viene stampato $45$; per $i = 3$ viene stampato <strong>$30$</strong>.",
                "Non serve eseguire gli $8100$ giri: basta elencare i divisori e dividere.",
                "<strong>Metodo generale:</strong> quando un doppio ciclo cerca 'i × j = numero', in realtà stai cercando le coppie di divisori. Elenca i divisori in ordine e calcola il complementare di ciascuno. <em>Per approfondire: ogni divisore è abbinato al suo 'complementare'.</em>"
            ],
            answer: "30"
        },
        {
            id: "12",
            title: "La Funzione step",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Simulazione di Cicli con Raddoppio e Decremento",
            descName: "Eseguire il codice a mano sui primi passi, poi stimare quale coppia dà 2200 passi",
            problem: "step(a, b) conta i passi di un ciclo che raddoppia a (e toglie a+1 da b) se a² < b, altrimenti decrementa a. Per quale coppia vale 2200?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione, che prende come parametri due interi <strong>positivi</strong> <code>a</code>, <code>b</code>, e restituisce un intero:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function step(a: integer, b: integer) &rarr; integer
  variable k: integer
  k &larr; 0

  while a &gt; 0 or b &gt; 0 do
    if a &times; a &lt; b then
      b &larr; b - a - 1
      a &larr; 2 &times; a
    else
      a &larr; a - 1
    end if
    k &larr; k + 1
  end while

  return k
end function</pre><em>Per quale delle seguenti coppie <code>(a, b)</code> il valore restituito da <code>step(a, b)</code> è $2200$?</em><br>• <strong>Opzioni:</strong> <code>(37, 466)</code> | <code>(7, 2193)</code> | <code>(1, 2201)</code> | <code>(2200, 2200)</code> | <code>(2200, 1)</code>`,
            classification: "Simulazione di un ciclo a due fasi: crescita rapida di $a$ (raddoppio) e discesa lenta (decremento di $1$).",
            logic: "Finché $a^2 < b$ il valore $a$ raddoppia e $b$ si svuota; poi $a$ scende di $1$ a ogni passo. I passi totali sono la somma della fase di crescita e di quella di discesa, e solo una coppia dà esattamente $2200$.",
            steps: [
                "A ogni passo si fa una di due cose: se $a^2 < b$, si raddoppia $a$ e si toglie $a + 1$ da $b$; altrimenti $a$ scende di $1$. In entrambi i casi $k$ sale di $1$. Il ciclo finisce quando $a$ e $b$ sono arrivati a zero.",
                "Eseguendo il codice sulle cinque coppie: $(37, 466) \\to 503$ passi; $(7, 2193) \\to 2200$; $(1, 2201) \\to 2202$; $(2200, 2200) \\to 4400$; $(2200, 1) \\to 2201$.",
                "Quindi la coppia con $2200$ passi è <strong>$(7, 2193)$</strong>.",
                "Per scartare le altre senza simulare: con $a = 2200$ servono almeno $2200$ passi solo per far scendere $a$ a $0$, più quelli dovuti a $b$; e $(1, 2201)$ ha già $2202$ passi perché $a$ cresce per un po' e poi deve comunque scendere.",
                "<strong>Metodo generale:</strong> con numeri grandi non seguire ogni passo: scrivi i primi passi a mano per capire le due fasi (crescita e discesa), poi stima i passi totali e scarta le coppie ovviamente troppo grandi o troppo piccole. Se non basta, simula al computer. <em>Per approfondire: 'simulazione' di un algoritmo con più fasi.</em>"
            ],
            answer: "(7, 2193)"
        },
        {
            id: "13.1",
            title: "Pile di Mattoncini (Stabilità)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Stallo tra Due Processi che si Aspettano a Vicenda (Deadlock)",
            descName: "Trovare quale coppia di pile vicine si blocca a vicenda e fermarsi all'altezza prima del blocco",
            problem: "7 pile di mattoncini di altezze h = [7,4,5,1,2,6,3], a ogni istante le pile adiacenti differiscono al più di d = 4. Massimo M tale che tutte le pile arrivano ad almeno M?",
            fullText: `<strong>Testo integrale:</strong><br>Devi costruire <code>7</code> pile di mattoncini. All'inizio ogni pila è vuota. Nella pila $i$-esima puoi aggiungere solo mattoncini di altezza $h_i$ dove $h = [7, 4, 5, 1, 2, 6, 3]$.<br>Per ragioni di stabilità, in ogni istante le altezze di due pile <strong>adiacenti</strong> possono differire di al più $d = 4$. <em>Qual è il massimo intero $M$ tale che si riescono a rendere tutte le pile alte almeno $M$?</em> (Risposta aperta numerica).`,
            classification: "Ricerca di raggiungibilità in uno spazio di stati (altezze delle pile) con vincoli sulle differenze tra vicini.",
            logic: "Ogni pila cresce a scalini della sua altezza $h_i$. Per ottenere $M \\ge 8$ la pila 1 (scalini di $7$) deve arrivare a $14$, e la pila 2 (scalini di $4$) a $12$: ma ognuna aspetta l'altra per muoversi, quindi si blocca. Il massimo è $7$.",
            steps: [
                "Ogni pila cresce a scalini: la pila 1 a $7, 14, 21, \\dots$; la pila 2 a $4, 8, 12, \\dots$; e così via. A ogni mossa le pile vicine devono restare entro $4$ di differenza.",
                "Con $M = 7$ basta far salire le pile a turno, un passo alla volta, tenendo i vicini entro $4$: è fattibile in $22$ mosse, e alla fine tutte le pile sono $\\ge 7$.",
                "Con $M = 8$ la pila 1 deve arrivare a $14$ ($7$ non basta). Per fare il salto $7 \\to 14$ la pila 2 deve già essere almeno a $10$, cioè a $12$.",
                "Per portare la pila 2 da $8$ a $12$, però, la pila 1 deve essere almeno a $8$, ma è ferma a $7$. Nessuna delle due può muoversi per prima: <strong>stallo</strong>. Quindi $M = 8$ (e ogni $M$ maggiore) è impossibile: il massimo è $7$.",
                "<strong>Metodo generale:</strong> guarda le coppie di pile vicine che hanno scalini grandi e chiediti: 'a che altezza deve essere il mio vicino perché io possa fare il mio salto?'. Se due pile si aspettano a vicenda, la risposta è l'altezza appena prima del blocco. <em>Per approfondire: si chiama 'stallo' (deadlock).</em>"
            ],
            answer: "7"
        },
        {
            id: "13.2",
            title: "Pile di Mattoncini (Valore Minimo di d)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Sblocco di uno Stallo con il Parametro d",
            descName: "Trovare il valore minimo di d che sblocca le prime due pile e permette di arrivare a 12",
            problem: "Con le stesse pile h = [7,4,5,1,2,6,3], qual è il minimo intero d tale che si riescono a rendere tutte le pile alte almeno 12?",
            fullText: `<strong>Testo integrale:</strong><br><em>Qual è il minimo valore intero per il parametro $d$ tale che si riescono a rendere tutte le pile alte almeno $12$?</em> (Risposta aperta numerica, con le stesse pile $h = [7, 4, 5, 1, 2, 6, 3]$ del quesito precedente).`,
            classification: "Ricerca del parametro minimo che rende raggiungibile uno stato obiettivo (vincolo di differenza massima tra vicini).",
            logic: "Con $M = 12$ la pila 1 deve arrivare a $14$ e la pila 2 a $12$. Il salto della pila 1 richiede la pila 2 a $12$; il salto della pila 2 da $8$ a $12$ richiede la pila 1 ad almeno $12 - d$. Con la pila 1 ferma a $7$ serve $7 \\ge 12 - d$, cioè $d \\ge 5$.",
            steps: [
                "Con $M = 12$ la pila 1 (scalini di $7$) deve arrivare a $14$. Per fare il salto $7 \\to 14$ la pila 2 (scalini di $4$) deve essere almeno a $14 - d$: con $d = 4$ o $d = 5$ vuol dire a $12$, cioè al terzo scalino.",
                "Per portare la pila 2 da $8$ a $12$ la pila 1 deve essere almeno a $12 - d$. La pila 1 in quel momento è a $7$: serve $7 \\ge 12 - d$, cioè <strong>$d \\ge 5$</strong>.",
                "Con $d = 4$ è lo stesso stallo del quesito precedente. Con $d = 5$ si sblocca: prima la pila 2 sale a $12$ ($7 \\ge 7$), poi la pila 1 sale a $14$ ($12 \\ge 9$). Le altre pile non creano problemi, quindi il minimo è $5$.",
                "<strong>Metodo generale:</strong> è lo stesso ragionamento del quesito precedente, ma ora il parametro $d$ è l'incognita: scrivi la condizione 'il vicino deve essere almeno a ...' per ciascun salto e trova il valore minimo di $d$ che le soddisfa tutte. <em>Per approfondire: ricerca di un parametro minimo che sblocca uno stallo.</em>"
            ],
            answer: "5"
        },
        {
            id: "14.1",
            title: "La Rete Idrica (Un Solo Paese)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Teoria dei Grafi",
            techName: "Componenti Connesse e Grafo Completo (Massimo di Archi in un Grafo Sconnesso)",
            descName: "Lasciare separati i gruppi di snodi e riempire di tubature ogni gruppo senza ripetere coppie",
            problem: "Rete con 7 snodi e 5 tubature: 3-1, 3-4, 3-0, 4-6, 5-2. Quante tubature si possono aggiungere senza collegare tutta la rete e senza ripetere coppie?",
            fullText: `<strong>Testo integrale:</strong><br>Luca ha trovato la cartina della rete idrica del suo paese. Sopra vi sono rappresentati gli snodi e le tubature che li collegano. Gli snodi sono indicati tramite dei cerchi numerati, mentre se esiste una tubatura tra lo snodo $a$ e lo snodo $b$ ci sarà una linea che li collega.<br>Diciamo che uno snodo è <em>connesso</em> ad un altro se esiste una sequenza di tubature che li collega. Per esempio, in questa rete lo snodo $1$ è connesso allo snodo $6$, mentre lo snodo $3$ non è connesso allo snodo $5$. Luca vuole aggiungere nuove tubature, ma l'ufficio di igiene gli ha chiesto di evitare di mettere in connessione tutti gli snodi (in altre parole, devono esserci almeno due snodi non connessi), e l'economato non vuole che due tubature diverse abbiano per estremi la stessa coppia di snodi. <em>Quante tubature può aggiungere al massimo?</em> (Risposta aperta numerica).`,
            classification: "Massimo numero di archi in un grafo non connesso: i gruppi già collegati non possono essere uniti, e ogni gruppo si riempie fino a diventare un grafo completo.",
            logic: "Aggiungere tubature non può mai separare snodi già collegati. Per restare con almeno due gruppi separati, i gruppi di partenza non si possono unire. Dentro ogni gruppo di $n$ snodi si possono avere al più $n(n-1)/2$ tubature.",
            steps: [
                "Leggi la rete: le tubature sono $5$ ($3\\text{–}1$, $3\\text{–}4$, $3\\text{–}0$, $4\\text{–}6$, $5\\text{–}2$). Gli snodi formano due gruppi collegati: $\\{0, 1, 3, 4, 6\\}$ ($5$ snodi) e $\\{2, 5\\}$ ($2$ snodi).",
                "Per restare con almeno due gruppi non connessi, i due gruppi devono rimanere separati: nessuna tubatura tra un gruppo e l'altro.",
                "Dentro un gruppo di $n$ snodi si possono avere al più $\\frac{n(n-1)}{2}$ tubature (senza ripetere coppie): $\\frac{5 \\cdot 4}{2} = 10$ per il gruppo da $5$, $1$ per il gruppo da $2$. Totale $11$.",
                "Quelle già presenti sono $5$, quindi se ne possono aggiungere $11 - 5 = 6$.",
                "<strong>Metodo generale:</strong> separa la rete nei gruppi già collegati. Per tenere la rete spezzata non si possono unire i gruppi, quindi riempi ogni gruppo con tutte le tubature possibili ($n \\times (n-1) \\div 2$) e togli quelle che ci sono già. <em>Per approfondire: si chiamano 'componenti connesse' e il massimo in un gruppo è quello del 'grafo completo'.</em>"
            ],
            answer: "6"
        },
        {
            id: "14.2",
            title: "La Rete Idrica (Un'Altra Città)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Teoria dei Grafi",
            techName: "Componenti Connesse: Unire Tutti i Gruppi tranne il Più Piccolo",
            descName: "Lasciare fuori il gruppo più piccolo, unire tutto il resto in un solo gruppo e riempirlo di tubature",
            problem: "Rete di 20 snodi e 15 tubature divise in 6 gruppi (4, 4, 3, 2, 4, 3 snodi). Quante tubature si possono aggiungere al massimo con gli stessi vincoli?",
            fullText: `<strong>Testo integrale:</strong><br>Luca ora si sta occupando della rete idrica di un'altra città. <em>Quante tubature al massimo può aggiungere in questa nuova rete, rispettando gli stessi vincoli?</em> (Risposta aperta numerica).`,
            classification: "Massimo numero di archi in un grafo non connesso: si uniscono tra loro tutti i gruppi tranne il più piccolo e si completa ciascuno.",
            logic: "Qui si possono unire tra loro quanti gruppi si vuole, ma almeno due devono restare separati. Per avere il massimo conviene lasciare separato il gruppo più piccolo e unire tutti gli altri in un unico gruppo, che si riempie di tubature.",
            steps: [
                "Gli snodi sono $20$ e le tubature $15$, divise in sei gruppi: $\\{0,1,2,6\\}$ ($4$ snodi), $\\{5,12,15,16\\}$ ($4$), $\\{3,13,14\\}$ ($3$), $\\{4,9\\}$ ($2$), $\\{7,11,17,18\\}$ ($4$), $\\{8,10,19\\}$ ($3$). Attenzione: la linea $10\\text{–}19$ incrocia la linea $17\\text{–}11$ ma non c'è nessuno snodo nel punto di incrocio, quindi i due gruppi restano separati.",
                "Per ottenere il massimo di tubature si lascia fuori il gruppo più piccolo, $\\{4, 9\\}$, e tutti gli altri $18$ snodi si uniscono in un unico gruppo. Un gruppo di $18$ snodi può avere al più $\\frac{18 \\cdot 17}{2} = 153$ tubature; il gruppo da $2$ snodi ne ha $1$. Totale $154$.",
                "Quelle già presenti sono $15$, quindi se ne aggiungono $154 - 15 = 139$.",
                "Controllo: lasciare fuori un gruppo da $3$ snodi invece di quello da $2$ darebbe $\\frac{17 \\cdot 16}{2} + 3 = 139$ tubature totali, cioè meno di $154$.",
                "<strong>Metodo generale:</strong> separa i gruppi e, per tenere la rete spezzata, lascia fuori il gruppo più piccolo e collega tutto il resto in un unico gruppo; poi riempi di tubature ($n \\times (n-1) \\div 2$) e togli quelle già presenti. <em>Per approfondire: è il conteggio del 'grafo completo' dopo aver unito i gruppi.</em>"
            ],
            answer: "139"
        },
        {
            id: "15.1",
            title: "Tabelle Simili Crescenti (2 Righe)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Combinatoria & Conteggio",
            techName: "Conteggio di Scelte Indipendenti con Vincoli tra Colonne Vicine",
            descName: "Individuare quali colonne vicine si incrociano e moltiplicare le scelte libere e quelle obbligate",
            problem: "Tabella 2×6 con colonne {1,2}, {3,4}, {5,7}, {6,8}, {9,11}, {10,12}. Quante tabelle crescenti (ogni riga crescente) si ottengono riordinando i numeri dentro le colonne?",
            fullText: `<strong>Testo integrale:</strong><br>Data una tabella $A$ con $K$ righe e $N$ colonne, contenente i numeri da $1$ a $NK$, una sua <em>simile</em> è una tabella che si ottiene da $A$ riordinando i numeri nelle colonne, colonna per colonna (e in alcune colonne l'ordine potrebbe rimanere lo stesso). Una tabella è detta <em>crescente</em> se in ogni sua riga i numeri sono in ordine crescente da sinistra verso destra.<br><em>Quante sono le tabelle crescenti simili alla seguente tabella?</em> (Risposta aperta numerica).`,
            classification: "Conteggio di disposizioni per colonna con vincoli di ordinamento sulle righe: si moltiplicano le scelte libere e quelle obbligate.",
            logic: "Ogni colonna si può riordinare in $K!$ modi. Per ogni coppia di colonne vicine, se tutti i numeri della sinistra sono più piccoli di quelli della destra qualunque scelta va bene; se le colonne si 'incrociano' le disposizioni sono legate.",
            steps: [
                "Raggruppa i numeri per colonna: $\\{1,2\\}$, $\\{3,4\\}$, $\\{5,7\\}$, $\\{6,8\\}$, $\\{9,11\\}$, $\\{10,12\\}$. Ogni colonna si può riordinare in $2$ modi: in totale $2^6 = 64$ tabelle, ma solo alcune hanno entrambe le righe crescenti.",
                "Per le coppie in cui tutti i numeri della sinistra sono minori di tutti quelli della destra ($\\{1,2\\}$→$\\{3,4\\}$, $\\{3,4\\}$→$\\{5,7\\}$, $\\{6,8\\}$→$\\{9,11\\}$) qualsiasi scelta va bene.",
                "Per le coppie che si incrociano ($\\{5,7\\}$ e $\\{6,8\\}$; $\\{9,11\\}$ e $\\{10,12\\}$) serve la stessa disposizione in tutte e due: o il più piccolo sta sopra in entrambe, o sta sotto in entrambe. Una disposizione mista rompe una delle due righe: $2$ scelte per ogni coppia.",
                "Totale: le colonne $\\{1,2\\}$ e $\\{3,4\\}$ sono libere ($2 \\times 2$), la coppia $\\{5,7\\}+\\{6,8\\}$ ha $2$ scelte, la coppia $\\{9,11\\}+\\{10,12\\}$ ha $2$ scelte: $2 \\times 2 \\times 2 \\times 2 = 16$.",
                "<strong>Metodo generale:</strong> metti i numeri in gruppi per colonna, poi guarda le coppie di colonne vicine: se una è tutta più piccola dell'altra non c'è vincolo, se si incrociano le disposizioni sono legate. Moltiplica le scelte indipendenti. <em>Per approfondire: conteggio di 'scelte indipendenti' che si moltiplicano.</em>"
            ],
            answer: "16"
        },
        {
            id: "15.2",
            title: "Tabelle Simili Crescenti (3 Righe)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Combinatoria & Conteggio",
            techName: "Conteggio di Disposizioni Obbligate tra Colonne che si Incrociano",
            descName: "Contare in quanti modi le colonne centrali, che si incrociano, possono essere compatibili riga per riga",
            problem: "Tabella 3×5 con colonne {1,2,3}, {4,6,7}, {5,8,11}, {9,10,12}, {13,14,15}. Quante tabelle crescenti simili esistono?",
            fullText: `<strong>Testo integrale:</strong><br><em>Quante sono le tabelle crescenti simili alla seguente tabella?</em> (Risposta aperta numerica; stessa definizione di <em>simile</em> e <em>crescente</em> del quesito precedente).`,
            classification: "Conteggio di disposizioni per colonna con vincoli riga per riga: le colonne esterne sono libere, quelle centrali si incrociano.",
            logic: "Le colonne $\\{1,2,3\\}$ e $\\{13,14,15\\}$ sono libere ($6$ modi ciascuna). Le tre colonne centrali si incrociano: il $5$ deve stare nella riga del $4$ e il $12$ nella riga dell'$11$; gli altri numeri si scambiano liberamente.",
            steps: [
                "Raggruppa per colonna: $\\{1,2,3\\}$, $\\{4,6,7\\}$, $\\{5,8,11\\}$, $\\{9,10,12\\}$, $\\{13,14,15\\}$. Ogni colonna si riordina in $3! = 6$ modi.",
                "Le colonne esterne sono tutte più piccole o più grandi delle vicine ($3 < 4$ e $12 < 13$): sono libere, $6 \\times 6 = 36$.",
                "Tra $\\{4,6,7\\}$ e $\\{5,8,11\\}$: il $5$ è più grande solo del $4$, quindi deve stare nella riga del $4$. Si sceglie la riga del $4$ ($3$ modi), poi $6$ e $7$ nelle altre due righe ($2$ modi) e $8$ e $11$ nelle altre due ($2$ modi): $3 \\times 2 \\times 2 = 12$.",
                "Tra $\\{5,8,11\\}$ e $\\{9,10,12\\}$: il $12$ deve stare nella riga dell'$11$ e il $9$ e il $10$ si scambiano liberamente nelle altre due righe: $2$ modi.",
                "Totale: $6 \\times 12 \\times 2 \\times 6 = 864$.",
                "<strong>Metodo generale:</strong> come nel quesito precedente, trova le colonne vicine che 'si incrociano' e conta le scelte obbligate, mentre per le altre moltiplica solo le possibilità libere. <em>Per approfondire: conteggio di scelte indipendenti con vincoli.</em>"
            ],
            answer: "864"
        },
        {
            id: "16.1",
            title: "Rimuovere il Più Piccolo dei Due (5 Mosse)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Massimi da Sinistra e da Destra (Elementi che non Possono Essere Rimossi)",
            descName: "Capire che il massimo resta sempre e che gli altri sopravvissuti sono quelli che nessun più grande copre",
            problem: "Lista [1,5,4,2,7,3,6]. In una mossa si scelgono due numeri consecutivi e si toglie il più piccolo. Dopo 5 mosse, quante sono le diverse liste di 2 numeri che possono rimanere?",
            fullText: `<strong>Testo integrale:</strong><br>Hai la seguente lista di numeri: <code>[1, 5, 4, 2, 7, 3, 6]</code>. In una mossa puoi scegliere due numeri consecutivi e togli dalla lista il più piccolo dei due (eventualmente riunendo le due parti della lista). Per esempio, se scegli i numeri consecutivi $(4, 2)$, la lista diventa <code>[1, 5, 4, 7, 3, 6]</code>. <em>Dopo $5$ mosse, quante sono le diverse liste di $2$ numeri che possono rimanere?</em> (Risposta aperta numerica).`,
            classification: "Raggiungibilità in una sequenza con rimozioni del minimo tra vicini: un elemento può essere tolto solo se ha un vicino più grande.",
            logic: "Un numero può essere tolto solo se ha accanto un numero più grande. Il $7$ (massimo) resta sempre. A sinistra del $7$ possono sopravvivere solo i numeri più grandi di tutti quelli che li precedono ($1$ e $5$), a destra solo il $6$.",
            steps: [
                "Una mossa toglie il più piccolo di due numeri vicini. Quindi un numero può essere tolto solo quando ha accanto un numero più grande. Il $7$ è il più grande di tutti: non sarà mai il più piccolo di una coppia, quindi <strong>resta sempre</strong>. Le liste finali hanno $2$ numeri: il $7$ più un altro.",
                "A sinistra del $7$ ci sono $1, 5, 4, 2$. Il $5$ può essere tolto solo accanto al $7$ (gli altri vicini sono più piccoli), e solo dopo aver tolto $4$ e $2$. Se un altro numero restasse tra il $5$ e il $7$, il $5$ non potrebbe mai essere tolto. Quindi a sinistra possono restare solo i numeri più grandi di tutti quelli che li precedono: $1$ e $5$.",
                "A destra del $7$ ci sono $3$ e $6$. Il $6$ si può togliere solo con il $7$ accanto, e il $3$ si toglie sempre contro il $6$. Quindi a destra può restare solo il $6$.",
                "I numeri che possono accompagnare il $7$ sono $1$, $5$ e $6$: <strong>$3$ liste</strong> ($[1,7]$, $[5,7]$, $[7,6]$), tutte costruibili con esattamente $5$ mosse. Esempio per $[1,7]$: togli $4$ (coppia $5,4$), poi $2$ ($5,2$), poi $5$ ($5,7$), poi $3$ ($3,6$), poi $6$ ($7,6$).",
                "<strong>Metodo generale:</strong> chiediti quali numeri non possono mai essere tolti: il più grande resta sempre, e gli altri sopravvissuti possibili sono quelli che nessun numero più grande 'copre' da quel lato. <em>Per approfondire: si chiamano 'massimi da sinistra' e 'massimi da destra'.</em>"
            ],
            answer: "3"
        },
        {
            id: "16.2",
            title: "Rimuovere il Più Piccolo dei Due (4 Mosse)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Raggiungibilità di una Sottosequenza (Massimo di Ogni Tratto Rimosso)",
            descName: "Verificare che il massimo dei numeri tolti in ogni tratto sia minore del più grande dei due numeri che restano ai lati",
            problem: "Con la stessa lista [1,5,4,2,7,3,6], dopo 4 mosse quante sono le diverse liste di 3 numeri che possono rimanere?",
            fullText: `<strong>Testo integrale:</strong><br><em>Dopo $4$ mosse, quante sono le diverse liste di $3$ numeri che possono rimanere?</em> (Risposta aperta numerica, con la stessa lista <code>[1, 5, 4, 2, 7, 3, 6]</code> e le stesse regole del quesito precedente).`,
            classification: "Una sottosequenza è raggiungibile se in ogni tratto di numeri tolti il massimo è minore del maggiore tra i due numeri che restano ai lati.",
            logic: "La lista finale è formata dai numeri che restano, nel loro ordine originale. Ogni tratto di numeri tolti si esaurisce solo se il suo massimo ha un vicino più grande tra i numeri che restano.",
            steps: [
                "La lista finale ha $3$ numeri e contiene sempre il $7$. Bisogna scegliere altri $2$ numeri da tenere; i numeri tolti sono $4$, quindi $4$ mosse.",
                "<strong>Regola:</strong> tra due numeri che restano (o tra un estremo e il numero che resta), tutti i numeri tolti devono poter essere 'mangiati' da un vicino più grande. Basta che il più grande dei numeri tolti in quel tratto sia minore del più grande dei due numeri che lo racchiudono (all'estremo conta solo il numero che resta).",
                "Esempio: $[5, 2, 7]$. Il $1$ prima del $5$ è tolto dal $5$; il $4$ tra $5$ e $2$ è tolto dal $5$; il $3$ e il $6$ dopo il $7$ sono tolti dal $7$. ✓. Esempio non raggiungibile: $[4, 2, 7]$, perché il $5$ tra l'$1$ e il $4$ non può essere tolto.",
                "Applicando la regola ai possibili casi si trovano esattamente $6$ liste: $[1,5,7]$, $[1,7,6]$, $[5,2,7]$, $[5,4,7]$, $[5,7,6]$, $[7,3,6]$.",
                "<strong>Metodo generale:</strong> usa la regola del massimo di ogni tratto per controllare una lista candidata: ti permette di verificare da soli se una lista è raggiungibile senza simulare tutte le sequenze di mosse. <em>Per approfondire: ragionamento sul 'massimo di un tratto'.</em>"
            ],
            answer: "6"
        }
    ]
};
