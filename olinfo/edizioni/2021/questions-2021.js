window.ALGOSOLVER_EDITIONS = window.ALGOSOLVER_EDITIONS || {};

window.ALGOSOLVER_EDITIONS["2021"] = {
    year: "2021",
    title: "Olinfo / Fibonacci 2021",
    subtitle: "Allenamento 2021 — selezione scolastica (tutti i 20 quesiti)",
    file: "olinfo-2021.html",
    storageKey: "algosolver_questions_2021_v2", // da incrementare a ogni modifica dei dati (invalida le copie salvate nei browser)
    accent: "orange",
    description: "Selezione scolastica 2021/2022: tutti i 20 quesiti ufficiali, divisi in logico-matematici, programmazione e algoritmici. Tutte le risposte sono aperte; i quesiti di programmazione hanno anche la rappresentazione a blocchi.",
    highlights: ["Logica & Basi Numeriche","Tracciamento di Codice","Ricorsione","Greedy & Grafi"],
    questions: [
        {
            id: "1",
            title: "Somma in una Base Sconosciuta",
            section: "Sezione 1: Logico-Matematico",
            category: "Algebra & Numeri",
            techName: "Sistemi di numerazione posizionali (ricerca della base)",
            descName: "Trovare la base dall'uguaglianza $17 + 12 = 30$ e rifare il prodotto nella stessa base",
            problem: "Se $17 + 12 = 30$ in una base $b$ diversa da 10, quanto fa $16 \\times 3$ nella stessa base (risposta scritta in quella base)?",
            fullText: `<strong>Testo integrale:</strong><br>Noi usiamo il sistema numerico decimale (posizionale a base $10$). Nei computer si usa il sistema binario (base $2$). Si possono usare anche altre basi.<br>In particolare, se $17 + 12 = 30$, quanto fa $16 \\times 3$?<br>La domanda fa riferimento a una base diversa da $10$. <strong>Importante:</strong> anche la risposta deve essere nella stessa base (non in base $10$)!<br>(Risposta aperta numerica).`,
            classification: "Sistemi di numerazione: in base $b$ la cifra di destra pesa $1$ e quella di sinistra pesa $b$.",
            logic: "Scrivo i tre numeri in funzione di $b$ ($17 = b + 7$, $12 = b + 2$, $30 = 3b$), trovo $b$ e poi eseguo il prodotto, riscrivendolo in base $b$.",
            steps: [
                "In base $b$: $17 = 1 \\times b + 7 = b + 7$, $12 = b + 2$ e $30 = 3 \\times b + 0 = 3b$.",
                "L'uguaglianza diventa $(b + 7) + (b + 2) = 3b$, cioè $2b + 9 = 3b$, quindi $b = 9$. (Si vede anche dalla cifra $7$: nel sistema esiste la cifra $7$, quindi $b \\ge 8$.)",
                "Convertiamo: $16$ in base $9$ vale $1 \\times 9 + 6 = 15$ e $3$ vale $3$, quindi il prodotto è $15 \\times 3 = 45$ (in base $10$).",
                "Riscriviamo $45$ in base $9$: $45 = 5 \\times 9 + 0$, quindi si scrive <code>50</code>.",
                "Controllo: $17_9 + 12_9 = 16 + 11 = 27 = 30_9$ ✓.",
                "<strong>Metodo generale:</strong> scrivi ogni numero come somma di cifre per potenze della base, risolvi l'equazione per trovare la base, calcola in base $10$ e riconverti il risultato."
            ],
            answer: "50"
        },
        {
            id: "2",
            title: "Tabella di Verità a Otto Righe",
            section: "Sezione 1: Logico-Matematico",
            category: "Algebra & Logica",
            techName: "Tabella di verità di un'espressione booleana",
            descName: "Valutare $(C \\land \\lnot B) \\lor \\lnot A$ per tutte le $8$ combinazioni di $A, B, C$ e scrivere la stringa dei risultati",
            problem: "Qual è la stringa di otto caratteri 0/1 che rappresenta (dall'alto in basso) la tabella di verità di $(C \\land \\lnot B) \\lor \\lnot A$, con le righe di $A, B, C$ ordinate da $000$ a $111$?",
            fullText: `<strong>Testo integrale:</strong><br>Siano $A, B, C$ variabili booleane (valori $1$ = VERO e $0$ = FALSO). Gli operatori sono: $\\lnot A$ (vale VERO se $A$ è FALSO), $A \\land B$ (VERO solo se entrambi sono VERO), $A \\lor B$ (FALSO solo se entrambi sono FALSO).<br>Per l'espressione $\\lnot A \\lor B$ sulle due variabili $A, B$ la tabella di verità (righe $00, 01, 10, 11$ dall'alto in basso) dà la stringa <code>1101</code>.<br>Considerate la tabella di verità dell'espressione $(C \\land (\\lnot B)) \\lor \\lnot A$, definita su $A, B, C$ con le righe nell'ordine $000, 001, 010, 011, 100, 101, 110, 111$.<br><em>Qual è la stringa di otto caratteri zero o uno che rappresenta l'espressione (leggendo dall'alto al basso)?</em> (Risposta aperta numerica).`,
            classification: "Logica booleana: si valuta l'espressione riga per riga, dalle parentesi più interne verso l'esterno.",
            logic: "Se $A = 0$ allora $\\lnot A = 1$ e l'OR è sempre VERO. Se $A = 1$ conta solo $C \\land \\lnot B$.",
            steps: [
                "Le righe con $A = 0$ sono le prime quattro ($000, 001, 010, 011$): in tutte $\\lnot A = 1$, quindi il risultato è $1111$.",
                "Con $A = 1$ il risultato è $C \\land \\lnot B$. Riga $100$: $C = 0$ → $0$. Riga $101$: $C = 1$, $B = 0$ → $1$. Riga $110$: $C = 0$ → $0$. Riga $111$: $B = 1$ quindi $\\lnot B = 0$ → $0$.",
                "Le ultime quattro righe danno quindi $0, 1, 0, 0$.",
                "Mettendo insieme: $1111$ seguito da $0100$, cioè <code>11110100</code>.",
                "<strong>Metodo generale:</strong> con un OR guarda subito se qualche parte è sempre VERA (qui $\\lnot A$ per metà delle righe); poi valuta solo le righe rimaste."
            ],
            answer: "11110100"
        },
        {
            id: "3",
            title: "Il Problema delle Uova di Fibonacci",
            section: "Sezione 1: Logico-Matematico",
            category: "Aritmetica & Resti",
            techName: "Congruenze e resti (sistema di vincoli di divisibilità)",
            descName: "Trovare il più piccolo numero con resto $3$ dividendo per $5$, resto $2$ dividendo per $6$, multiplo di $7$",
            problem: "Qual è il minimo numero $F$ tale che dividendo per $5$ avanza $3$, dividendo per $6$ avanza $2$ e dividendo per $7$ non avanza nulla?",
            fullText: `<strong>Testo integrale:</strong><br>Nel suo <em>Liber Abaci</em>, Fibonacci propone il problema delle uova: una contadina porta delle uova al mercato. Sa che contandole a $2$ a $2$ ne avanza $1$, a $3$ a $3$ ne avanza $1$, a $4$ a $4$ ne avanza $1$, a $5$ a $5$ ne avanza $1$, a $6$ a $6$ ne avanza sempre $1$, mentre a $7$ a $7$ non ne avanza nessuna. Il minor numero che rispetta tali vincoli è $301$.<br>Riesci a calcolare il minimo numero che rispetti i seguenti vincoli? Contandole a $5$ a $5$ ne avanzano $3$, a $6$ a $6$ ne avanzano $2$, a $7$ a $7$ non ne avanza nessuna.<br><em>Quanto vale $F$, il più piccolo numero che rispetta i vincoli descritti?</em> (Risposta aperta numerica).`,
            classification: "Congruenze: si combinano due vincoli alla volta e si cerca il primo numero che soddisfa anche il terzo.",
            logic: "Prima si uniscono i vincoli su $5$ e su $6$ (che si ripetono ogni $30$), poi si cerca tra quei numeri il primo multiplo di $7$.",
            steps: [
                "Numeri con resto $3$ dividendo per $5$: $3, 8, 13, 18, 23, 28, 33, \\dots$ Tra questi, quelli con resto $2$ dividendo per $6$: $8$ ($8 = 6 + 2$ ✓). I due vincoli si ripetono ogni $5 \\times 6 = 30$: $8, 38, 68, 98, 128, \\dots$",
                "Ora serve un multiplo di $7$ in questa lista: $8$ ($8 = 7+1$ no), $38$ ($38 = 35 + 3$ no), $68$ ($68 = 63 + 5$ no), $98 = 7 \\times 14$ ✓.",
                "Controllo: $98 = 5 \\times 19 + 3$ ✓, $98 = 6 \\times 16 + 2$ ✓, $98 = 7 \\times 14$ ✓. La risposta è <code>98</code>.",
                "<strong>Metodo generale:</strong> parti dal vincolo con il modulo più grande, elenca i candidati e filtra con gli altri. Con moduli senza divisori in comune i candidati si ripetono con passo uguale al prodotto dei moduli."
            ],
            answer: "98"
        },
        {
            id: "4",
            title: "Sottrazione con Cifre Nascoste",
            section: "Sezione 1: Logico-Matematico",
            category: "Algebra & Numeri",
            techName: "Sottrazione in colonna con prestito (cifre incognite)",
            descName: "Ricostruire le cifre $X$ e $Y$ partendo dalle unità e propagando il prestito",
            problem: "Nella sottrazione $2XYY - 1YX3 = 555$ lettere uguali sono cifre uguali. Quanto vale $X + Y$?",
            fullText: `<strong>Testo integrale:</strong><br>Si consideri la seguente sottrazione, in cui alcune cifre sono state sostituite da $X$ e $Y$ (a lettera uguale corrisponde, naturalmente, cifra uguale):<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">  2 X Y Y
- 1 Y X 3
---------
    5 5 5</pre><em>Quanto vale la somma di $X$ e $Y$?</em> (Risposta aperta numerica).`,
            classification: "Aritmetica in colonna: si ragiona una colonna alla volta, partendo dalle unità, tenendo conto dei prestiti.",
            logic: "La colonna delle unità dà subito $Y$; con $Y$ noto la colonna delle decine dà $X$; le altre servono come controllo.",
            steps: [
                "Unità: $Y - 3$ deve finire per $5$. Se $Y \\ge 3$ si ha $Y - 3 = 5$, quindi $Y = 8$ (senza prestito). Con prestito avremmo $Y + 10 - 3 = 5$, cioè $Y = -2$, impossibile.",
                "Decine: $Y - X = 5$ con $Y = 8$ (senza prestito), quindi $X = 3$.",
                "Centinaia: $X - Y = 3 - 8$ non si può fare, quindi si prende un prestito: $13 - 8 = 5$ ✓. Migliaia: $2 - 1 - 1\\text{ (prestito)} = 0$ ✓ (ed è giusto perché il risultato ha tre cifre).",
                "Controllo: $2388 - 1833 = 555$ ✓. Quindi $X + Y = 3 + 8 = $ <code>11</code>.",
                "<strong>Metodo generale:</strong> parti sempre dalla colonna più a destra, chiediti se serve prestito e verifica alla fine rifacendo la sottrazione."
            ],
            answer: "11"
        },
        {
            id: "5",
            title: "Chi è il Più Forte di Tutti?",
            section: "Sezione 1: Logico-Matematico",
            category: "Algebra & Logica",
            techName: "Verità e menzogna (prova di tutte le ipotesi)",
            descName: "Provare a turno ogni amico come più forte e contare quante affermazioni sono vere (deve essere esattamente una)",
            problem: "Quattro amici dicono ciascuno una frase sul più forte; una sola frase è vera. Chi è il più forte?",
            fullText: `<strong>Testo integrale:</strong><br>Quattro amici giocano da sempre insieme a calcetto, ma solo uno dice la verità.<br>Antonio: «Roberto è il più forte di tutti.»<br>Roberto: «Emanuele è il più forte di tutti.»<br>Emanuele: «Non sono io il più forte di tutti.»<br>Paolo: «Non sono io il più forte di tutti.»<br><em>Chi è il più forte di tutti?</em> Le possibilità sono: A) Antonio, B) Emanuele, C) Paolo, D) Roberto. Rispondi con la lettera (Risposta aperta).`,
            classification: "Logica: si prova ogni ipotesi e si tiene quella per cui una sola dichiarazione è vera.",
            logic: "Supponiamo che il più forte sia ciascuno degli amici, uno alla volta, e contiamo quante delle quattro frasi risultano vere.",
            steps: [
                "Se il più forte fosse <strong>Antonio</strong>: la frase di Antonio è falsa, quella di Roberto è falsa, Emanuele ($\\lnot$ io) è vera, Paolo ($\\lnot$ io) è vera → 2 vere ✗.",
                "Se fosse <strong>Roberto</strong>: Antonio vera, Roberto falsa, Emanuele vera, Paolo vera → 3 vere ✗.",
                "Se fosse <strong>Emanuele</strong>: Antonio falsa, Roberto vera, Emanuele falsa, Paolo vera → 2 vere ✗.",
                "Se fosse <strong>Paolo</strong>: Antonio falsa, Roberto falsa, Emanuele vera, Paolo falsa → esattamente 1 vera ✓.",
                "Il più forte è Paolo: lettera <code>C</code>.",
                "<strong>Metodo generale:</strong> con poche persone è più veloce provare tutte le ipotesi e contare le frasi vere, che cercare il ragionamento \"giusto\" di partenza."
            ],
            answer: "C"
        },
        {
            id: "6",
            title: "Scambi Simmetrici e Stampa del Vettore",
            section: "Sezione 2: Programmazione",
            category: "Array & Cicli",
            techName: "Tracciamento di Codice (scambio simmetrico con variabile temporanea)",
            descName: "Scambiare gli elementi simmetrici dei primi 3 posti solo se diversi, poi stampare tutto il vettore",
            problem: "v = [3, 2, 5, 4, 4, 3, 5, 4, 1], j = 9: il primo ciclo scambia v[i] con v[j-i-1] per i = 0, 1, 2 solo se i due valori sono diversi; il secondo ciclo stampa v[0..j-1]. Cosa viene stampato?",
            fullText: `<strong>Testo integrale:</strong><br>Dato il seguente programma:<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">variable i: integer
variable j: integer
variable a: integer
variable v: integer[]
v &larr; [3, 2, 5, 4, 4, 3, 5, 4, 1]
i &larr; 0
j &larr; 9
while i &lt; 3 do
  if v[i] &ne; v[j - i - 1] then
    a &larr; v[i]
    v[i] &larr; v[j - i - 1]
    v[j - i - 1] &larr; a
  end if
  i &larr; i + 1
end while
i &larr; 0
while i &lt; j do
  output(v[i])
  i &larr; i + 1
end while</pre><em>Cosa viene stampato durante l'esecuzione? Riportare la risposta senza spazi.</em> (Risposta aperta numerica). Il programma è riportato anche a blocchi, in figura.`,
            classification: "Tracciamento di codice: scambio tra posizioni simmetriche di un array (indici $i$ e $j-i-1$) con variabile di appoggio.",
            logic: "Il primo ciclo guarda solo le prime $3$ coppie simmetriche $(0,8)$, $(1,7)$, $(2,6)$: le scambia se i due valori sono diversi. Il secondo ciclo stampa poi tutti i $9$ elementi, uno dopo l'altro e senza spazi.",
            steps: [
                "Iniziale: <code>v = [3, 2, 5, 4, 4, 3, 5, 4, 1]</code> (indici da $0$ a $8$), <code>j = 9</code>, quindi la posizione simmetrica di $i$ è $j - i - 1 = 8 - i$.",
                "<code>i = 0</code>: confronto <code>v[0] = 3</code> con <code>v[8] = 1</code>: sono diversi, quindi scambio. Ora <code>v = [1, 2, 5, 4, 4, 3, 5, 4, 3]</code>.",
                "<code>i = 1</code>: confronto <code>v[1] = 2</code> con <code>v[7] = 4</code>: diversi, scambio. Ora <code>v = [1, 4, 5, 4, 4, 3, 5, 2, 3]</code>.",
                "<code>i = 2</code>: confronto <code>v[2] = 5</code> con <code>v[6] = 5</code>: uguali, non si scambia niente. Il primo ciclo termina ($i = 3$).",
                "Il secondo ciclo stampa <code>v[0]</code>, ..., <code>v[8]</code> (con <code>j = 9</code> sono tutti e $9$ gli elementi): $1, 4, 5, 4, 4, 3, 5, 2, 3$. Risposta senza spazi: <code>145443523</code>.",
                "<strong>Metodo generale:</strong> riscrivi il vettore ad ogni passo del ciclo e segna quali indici stai confrontando. Attenzione a due cose: il ciclo si ferma a $i = 3$ (non guarda tutte le coppie) e il secondo ciclo stampa tutti gli elementi, non solo quelli cambiati."
            ],
            answer: "145443523"
        },
        {
            id: "7",
            title: "Minimo di una Funzione a Più Rami",
            section: "Sezione 2: Programmazione",
            category: "Funzioni & Condizioni",
            techName: "Analisi di funzione a rami (intervalli e parità)",
            descName: "Studiare i casi $x \\le 19$ e $x > 19$ e, dentro ciascuno, pari e dispari, per trovare il valore minimo",
            problem: "f(x): se x ≤ 19 allora x ← 25 − x; poi se x è pari x ← x·x − 32, altrimenti se x > 13 x ← 2x − 25, altrimenti x ← x − 2; restituisce x. Qual è il minimo valore che f può restituire, per qualunque intero x?",
            fullText: `<strong>Testo integrale:</strong><br>Data la seguente funzione:<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function f(x: integer) &rarr; integer
  if x &le; 19 then
    x &larr; 25 - x
  end if
  if x mod 2 = 0 then
    x &larr; x &times; x - 32
  else
    if x &gt; 13 then
      x &larr; 2 &times; x - 25
    else
      x &larr; x - 2
    end if
  end if
  return x
end function</pre><em>Qual è il minimo valore che <code>f</code> può restituire, per qualunque valore del parametro <code>x</code>?</em> (Risposta aperta numerica).`,
            classification: "Analisi per casi di una funzione definita a rami: si studia ogni ramo e si cerca il minimo tra i valori ottenuti.",
            logic: "Il primo <code>if</code> trasforma ogni $x \\le 19$ in $25 - x \\ge 6$. Dopo, la funzione dipende solo dal nuovo valore (parità e se supera $13$). Basta guardare i valori più piccoli possibili di ogni ramo, perché sia $x \\cdot x - 32$ sia $2x - 25$ crescono con $x$.",
            steps: [
                "Primo <code>if</code>: se $x \\le 19$ diventa $x' = 25 - x$, che vale almeno $6$ ($x = 19 \\to 6$, $x = 18 \\to 7$, $x = 17 \\to 8$, ...). Se $x \\ge 20$ resta $x' = x$.",
                "Secondo <code>if</code>, ramo pari: $x'^2 - 32$. Il valore più piccolo si ha con il pari più piccolo possibile, $x' = 6$: $36 - 32 = 4$. Con $x' = 8$ si ottiene $32$, con $x' = 10$ si ottiene $68$, e così via crescendo.",
                "Secondo <code>if</code>, ramo dispari con $x' \\le 13$: $x' - 2$. I dispari che arrivano qui sono $7, 9, 11, 13$: danno $5, 7, 9, 11$. Il più piccolo è $5$.",
                "Secondo <code>if</code>, ramo dispari con $x' > 13$: $2x' - 25$. Il più piccolo dispari è $15$: $2 \\times 15 - 25 = 5$. Gli altri sono più grandi.",
                "Se $x \\ge 20$ (nessuna trasformazione): $x$ pari dà almeno $20^2 - 32 = 368$; $x$ dispari (da $21$) dà almeno $2 \\times 21 - 25 = 17$. Tutti più grandi di $4$.",
                "Il minimo è quindi <code>4</code>, ottenuto per $x = 19$: $25 - 19 = 6$, pari, $6^2 - 32 = 4$.",
                "<strong>Metodo generale:</strong> con una funzione a rami, elenca i rami (qui: $x \\le 19$ o no, pari o dispari, sopra o sotto $13$) e per ognuno trova il valore più piccolo. Poi confrontali. Con $x$ negativo il primo ramo dà numeri molto grandi, quindi non servono casi speciali."
            ],
            answer: "4"
        },
        {
            id: "8",
            title: "Il Quadrato Positivo: Trova la Riga Sbagliata",
            section: "Sezione 2: Programmazione",
            category: "Array & Cicli",
            techName: "Debug di codice (ciclo annidato su matrice con indice che non avanza)",
            descName: "Leggere il ciclo più interno, capire che l'indice $j$ deve crescere e individuare la riga con $j \\leftarrow j - 1$",
            problem: "Il programma cerca il più grande quadrato di numeri strettamente positivi contenente l'angolo $(0,0)$ di una matrice $n \\times n$, ma contiene un errore: in quale riga (numerando dalla prima dichiarazione di variabile)?",
            fullText: `<strong>Testo integrale:</strong><br>Il seguente programma cerca, all'interno di una matrice quadrata di $n \\times n$ interi, il più grande quadrato di numeri tutti strettamente positivi contenuto in essa e contenente l'angolo in posizione $(0, 0)$.<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto"> 1  variable m: integer[][]
 2  variable n: integer
 3  variable i: integer
 4  variable j: integer
 5  variable l: integer
 6  variable ok: integer
 7  variable maxl: integer
 8  l &larr; 1
 9  maxl &larr; 0
10  while l &le; n do
11    ok &larr; 1
12    i &larr; 0
13    while i &lt; l do
14      j &larr; 0
15      while j &lt; l do
16        if m[i][j] &le; 0 then
17          ok &larr; 0
18        end if
19        j &larr; j - 1
20      end while
21      i &larr; i + 1
22    end while
23    if ok = 1 then
24      maxl &larr; l
25    end if
26    l &larr; l + 1
27  end while
28  output(maxl)</pre>Tuttavia è presente un errore, <em>in quale riga?</em> (Risposta aperta numerica: il numero di riga). Il programma è riportato anche a blocchi, in figura.`,
            classification: "Debug: si confronta lo scopo del programma con ciò che fanno davvero i cicli; l'errore classico è un indice che non avanza (o va indietro).",
            logic: "Per ogni lato $l$ si controllano tutte le celle $m[i][j]$ con $i, j \\lt l$. Il ciclo su $j$ deve scorrere da $0$ a $l - 1$, quindi $j$ deve aumentare.",
            steps: [
                "Scopo: per $l = 1, 2, \\dots, n$ si guarda il quadrato $l \\times l$ in alto a sinistra; se tutte le celle sono $> 0$ allora <code>ok</code> resta $1$ e <code>maxl</code> diventa $l$.",
                "Il ciclo su <code>i</code> (riga 13) è corretto: parte da $0$, aumenta di $1$ alla riga 21 e si ferma a $l$. Anche <code>l</code> (riga 26) aumenta correttamente.",
                "Il ciclo su <code>j</code> (riga 15) parte da $0$ e continua finché <code>j &lt; l</code>, ma alla riga 19 c'è <code>j &larr; j - 1</code>: $j$ diventa $-1, -2, \\dots$ e non raggiunge mai $l$. Il ciclo non finisce e si esce dalla matrice con indici negativi.",
                "La riga corretta sarebbe <code>j &larr; j + 1</code>. L'errore è alla riga <code>19</code>.",
                "<strong>Metodo generale:</strong> per ogni <code>while</code> controlla tre cose: dove parte l'indice, la condizione di arresto e se l'istruzione di aggiornamento va davvero verso la fine. Attenzione: le dichiarazioni di variabile contano come righe."
            ],
            answer: "19"
        },
        {
            id: "9",
            title: "Algoritmo di Euclide Nascosto: Minimo Valore per Ottenere 18",
            section: "Sezione 2: Programmazione",
            category: "Funzioni & Condizioni",
            techName: "Riconoscere l'MCD (algoritmo di Euclide con scambi)",
            descName: "Capire che la funzione restituisce $2 \\times \\mathrm{MCD}(a, 45)$ e cercare il minimo $a$ con $\\mathrm{MCD} = 9$",
            problem: "f(a): b ← 45, c ← 45; finché a > 0: se a ≥ b allora a ← a − b, altrimenti c ← a, a ← b, b ← c; restituisce a + b + c. Qual è il minimo valore positivo che si può passare a f per ottenere 18?",
            fullText: `<strong>Testo integrale:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function f(a: integer) &rarr; integer
  variable b: integer
  variable c: integer
  b &larr; 45
  c &larr; 45
  while a &gt; 0 do
    if a &ge; b then
      a &larr; a - b
    else
      c &larr; a
      a &larr; b
      b &larr; c
    end if
  end while
  return a + b + c
end function</pre><em>Qual è il minimo valore positivo che si può passare ad <code>f</code> per ottenere $18$?</em> (Risposta aperta numerica).`,
            classification: "Riconoscimento di un algoritmo noto: sottrazioni ripetute con scambio sono l'algoritmo di Euclide per il massimo comun divisore.",
            logic: "Quando $a \\ge b$ si sottrae $b$; quando $a < b$ si scambiano $a$ e $b$ (e <code>c</code> tiene il valore scambiato). È l'algoritmo di Euclide con sottrazioni: alla fine $a = 0$ e $b = c = \\mathrm{MCD}(a, 45)$, quindi $f(a) = 2 \\times \\mathrm{MCD}(a, 45)$.",
            steps: [
                "Prova con piccoli valori: $f(1) = 2$, $f(3) = 6$, $f(5) = 10$, $f(9) = 18$, $f(15) = 30$, $f(45) = 90$. Il risultato è sempre il doppio di un divisore di $45$.",
                "Spiegazione: se $a \\ge b$ si toglie $b$ da $a$ (a ogni giro $a$ cala di $b$); se $a < b$ si scambiano $a$ e $b$, e <code>c</code> prende il valore del resto. Il ciclo si ferma quando $a = 0$: lì $b$ e $c$ valgono entrambi l'$\\mathrm{MCD}$ tra il valore iniziale e $45$.",
                "Quindi <code>f(a)</code> $= 0 + b + c = 2 \\times \\mathrm{MCD}(a, 45)$.",
                "Per ottenere $18$ serve $\\mathrm{MCD}(a, 45) = 9$. I divisori di $45$ sono $1, 3, 5, 9, 15, 45$: l'$\\mathrm{MCD}$ può essere $9$ solo se $a$ è multiplo di $9$ ma non di $5$.",
                "Il più piccolo valore positivo che lo soddisfa è <code>9</code>: $f(9)$ dà $18$ (controllo: $9 < 45$, si scambia e $a = 45$, $b = 9$, $c = 9$; poi $45 \\to 36 \\to 27 \\to 18 \\to 9 \\to 0$; risultato $0 + 9 + 9 = 18$). Con valori più piccoli ($1, \\dots, 8$) l'$\\mathrm{MCD}$ è $1$ o $3$ o $5$, e quindi si ottiene $2$, $6$ o $10$.",
                "<strong>Metodo generale:</strong> quando non capisci cosa fa un codice, provalo con pochi numeri e cerca un modello: qui i risultati sono sempre il doppio di un divisore di $45$. <em>Per approfondire: algoritmo di Euclide.</em>"
            ],
            answer: "9"
        },
        {
            id: "10",
            title: "Ricorsione: Quanto Vale f(15)?",
            section: "Sezione 2: Programmazione",
            category: "Ricorsione",
            techName: "Tracciamento di una funzione ricorsiva (caso base e ritorno)",
            descName: "Scendere con le chiamate fino al caso base f(10) = 7 e risalire sistemando i + e - lungo il cammino",
            problem: "f(n) = f(n + 1) + 3 se n < 10; f(10) = 7; f(n) = f(n − 2) − 1 se n > 10. Quanto vale f(15)?",
            fullText: `<strong>Testo integrale:</strong><br>Data la seguente funzione:<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function f(n: integer) &rarr; integer
  if n &lt; 10 then
    return f(n + 1) + 3
  else
    if n = 10 then
      return 7
    else
      return f(n - 2) - 1
    end if
  end if
end function</pre><em>Quanto vale <code>f(15)</code>?</em> (Risposta aperta numerica).`,
            classification: "Valutazione di una funzione ricorsiva: si scende fino al caso base e si risale applicando le operazioni in ordine inverso.",
            logic: "Per $n > 10$ la chiamata sposta $n$ di $2$ verso il basso, per $n < 10$ lo sposta di $1$ verso l'alto: da $15$ si passa per numeri dispari ($13, 11$) e si arriva a $9$, che chiama $f(10)$, il caso base.",
            steps: [
                "$f(15)$: $15 > 10$, quindi $f(15) = f(13) - 1$. Poi $f(13) = f(11) - 1$ e $f(11) = f(9) - 1$.",
                "$f(9)$: $9 < 10$, quindi $f(9) = f(10) + 3$. Il caso base è $f(10) = 7$, quindi $f(9) = 7 + 3 = 10$.",
                "Risalendo: $f(11) = 10 - 1 = 9$, $f(13) = 9 - 1 = 8$, $f(15) = 8 - 1 = 7$.",
                "Attenzione: partendo da $15$ in salti di $2$ non si passa da $10$ (si passa per i dispari $13$ e $11$): si arriva al caso base solo dopo essere finiti sotto $10$, con $f(9)$.",
                "<strong>Metodo generale:</strong> con la ricorsione scrivi la catena di chiamate scendendo fino al caso base (qui $f(15) \\to f(13) \\to f(11) \\to f(9) \\to f(10)$), poi risali sostituendo il valore e applicando ogni operazione che avevi lasciato in sospeso."
            ],
            answer: "7"
        },
        {
            id: "11",
            title: "Funzioni f e g che si Chiamano a Vicenda",
            section: "Sezione 2: Programmazione",
            category: "Ricorsione",
            techName: "Ricorsione mutua (conteggio delle chiamate)",
            descName: "Seguire la catena di chiamate $f(5) \\to g(3) \\to f(6) \\to \\dots$ finché una funzione si ferma, e contarle",
            problem: "Date due funzioni $f$ e $g$ che si chiamano a vicenda, quante sono in totale le chiamate a $f$ più le chiamate a $g$ per calcolare $f(5)$ (compresa la prima)?",
            fullText: `<strong>Testo integrale:</strong><br>Date le seguenti funzioni:<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function f(n: integer) &rarr; integer
  if n &ge; 10 then
    return 1
  else
    return 2 &times; g(n - 2) + 3
  end if
end function

function g(n: integer) &rarr; integer
  if n &le; 0 then
    return 4
  else
    return f(n &times; 2) + 2
  end if
end function</pre><em>Qual è il numero totale delle chiamate a $f$ più il numero delle chiamate a $g$ che vengono effettuate per calcolare $f(5)$?</em> (Risposta aperta numerica).<br><em>Nota post gara:</em> la chiamata iniziale $f(5)$ doveva essere inclusa nel conteggio; nella gara ufficiale sono state accettate anche le risposte che non la includevano (di $-1$). Le funzioni sono riportate anche a blocchi, in figura.`,
            classification: "Ricorsione mutua: due funzioni si richiamano a turno; si costruisce la catena delle chiamate fino al caso base.",
            logic: "Ogni chiamata genera al più una chiamata successiva (non due), quindi si tratta di una catena lineare: basta seguirla finché non si arriva a un caso base.",
            steps: [
                "$f(5)$: $5 \\lt 10$, quindi chiama $g(5 - 2) = g(3)$.",
                "$g(3)$: $3 \\gt 0$, quindi chiama $f(3 \\times 2) = f(6)$. Poi $f(6)$ chiama $g(4)$, $g(4)$ chiama $f(8)$, $f(8)$ chiama $g(6)$ e $g(6)$ chiama $f(12)$.",
                "$f(12)$: $12 \\ge 10$, caso base, restituisce $1$ e la catena finisce.",
                "Chiamate a $f$: $f(5), f(6), f(8), f(12)$ → $4$. Chiamate a $g$: $g(3), g(4), g(6)$ → $3$. Totale <code>7</code>.",
                "Controllo risalendo: $g(6) = 1 + 2 = 3$, $f(8) = 2 \\times 3 + 3 = 9$, $g(4) = 9 + 2 = 11$, $f(6) = 2 \\times 11 + 3 = 25$, $g(3) = 25 + 2 = 27$, $f(5) = 2 \\times 27 + 3 = 57$. (Il quesito però chiedeva solo le chiamate.)",
                "<strong>Metodo generale:</strong> scrivi le chiamate in colonna, una sotto l'altra, e segna per ognuna il caso base. Se la tua risposta è di $1$ inferiore (senza la chiamata iniziale), la gara l'ha accettata comunque."
            ],
            answer: "7"
        },
        {
            id: "12",
            title: "Il Gatto Ha Mescolato il Programma",
            section: "Sezione 2: Programmazione",
            category: "Array & Cicli",
            techName: "Ricostruzione dell'ordine corretto di un programma (strutture annidate)",
            descName: "Ricomporre il programma partendo dalle parentesi di apertura e chiusura (if / else / end if / while)",
            problem: "Le righe 4–8 e 12–16 di un programma che conta elementi negativi e positivi di un vettore sono state mescolate: in quale ordine vanno rimesse?",
            fullText: `<strong>Testo integrale:</strong><br>Al Khwarizmi ha scritto un programma per calcolare se un vettore $v$ contiene più elementi strettamente negativi che elementi strettamente positivi. Purtroppo il suo gatto è passato sul suo codice, cancellando completamente l'indentazione e mescolando alcune righe! Il programma che ha ora a disposizione è il seguente:<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto"> 1  i &larr; 0
 2  neg &larr; 0
 3  pos &larr; 0
 4  while i &lt; 10 do
 5  if v[i] &lt; 0 then
 6  else
 7  neg &larr; neg + 1
 8  output("molti negativi")
 9  pos &larr; pos + 1
10  end if
11  end if
12  end if
13  if v[i] &gt; 0 then
14  end while
15  if neg &gt; pos then
16  i &larr; i + 1</pre>Di tutto questo programma, Al è solo sicuro che le righe $1, 2, 3$ e $9, 10, 11$ non sono state spostate. Tutte le altre potrebbero essere state mescolate arbitrariamente!<br><em>In quale ordine devono essere messe le rimanenti righe per far funzionare il programma?</em> Rispondere indicando la sequenza di numeri di riga per portare il programma nell'ordine corretto, senza spazi. Per esempio, se l'intero programma fosse già nell'ordine corretto, si scriverebbe <code>12345678910111213141516</code>. (Risposta aperta numerica).`,
            classification: "Ricostruzione di codice: si usano le strutture (while, if, else) come parentesi, che devono aprirsi e chiudersi in modo annidato, e il significato delle istruzioni.",
            logic: "Le righe fisse $9, 10, 11$ fanno da ancora ($pos \\leftarrow pos + 1$ seguito da due <code>end if</code>): conviene costruire il programma attorno a loro.",
            steps: [
                "Si usa un contatore <code>neg</code> e uno <code>pos</code> dentro un <code>while i &lt; 10</code>; l'incremento di <code>i</code> (riga 16) va in fondo al ciclo, prima di <code>end while</code> (riga 14). Dopo il ciclo si confronta <code>neg &gt; pos</code> (riga 15) e solo allora si scrive il messaggio (riga 8).",
                "Dentro il ciclo: <code>if v[i] &lt; 0 then</code> (5) <code>neg &larr; neg + 1</code> (7) <code>else</code> (6), e nel ramo <code>else</code> un secondo <code>if v[i] &gt; 0 then</code> (13). Il contatore <code>pos &larr; pos + 1</code> (9) sta dentro il secondo <code>if</code>, che si chiude con le righe fisse 10 e 11 (due <code>end if</code>: uno per l'if interno e uno per quello esterno).",
                "Dopo <code>end if</code> (11) vengono <code>i &larr; i + 1</code> (16) e <code>end while</code> (14). Poi <code>if neg &gt; pos then</code> (15), l'<code>output</code> (8) e l'ultimo <code>end if</code> (12).",
                "Programma corretto: righe <code>1 2 3 4 5 7 6 13 9 10 11 16 14 15 8 12</code>. Controlli: le righe $9, 10, 11$ sono davvero in posizioni $9, 10, 11$ ✓ e ci sono tre <code>end if</code> per tre <code>if</code> ✓. Il programma corretto, a blocchi, è qui sotto.",
                "Risposta senza spazi: <code>12345761391011161415812</code>.",
                "<strong>Metodo generale:</strong> conta apertura e chiusura di ogni struttura (3 <code>if</code>, 3 <code>end if</code>, 1 <code>while</code>, 1 <code>end while</code>), cerca dove l'istruzione deve stare logicamente e usa le righe fisse per controllare la posizione."
            ],
            answer: "12345761391011161415812"
        },
        {
            id: "13",
            title: "La Tesla e i Pacchi di Batterie",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Percorso circolare con carburante (saldo cumulato minimo)",
            descName: "Calcolare il saldo energia − consumo a ogni tratto e partire subito dopo il punto in cui il saldo cumulato è minimo",
            problem: "Otto piazze in cerchio con le unità di energia (20, 11, 23, 12, 17, 30, 4, 8) e i consumi dei tratti (17, 23, 4, 20, 10, 8, 32, 11): da quali due piazze si può fare il giro completo, una in senso orario e una antiorario?",
            fullText: `<strong>Testo integrale:</strong><br>Elon Musk vuole fare in grande stile la presentazione del nuovo modello della sua Tesla. Il problema è l'autonomia, e quindi hanno predisposto, nel giro che faranno tra otto diverse piazze della città (numerate da $1$ a $8$ in senso orario partendo dalla prima piazza in alto a sinistra), un pacco di batterie. La nuova Tesla dovrà fare un giro completo, partendo e terminando nella stessa piazza, non necessariamente la prima.<br>Non da tutte le piazze è possibile partire (dopo aver assorbito la carica delle batterie in quella piazza) e compiere un giro completo. In ogni piazza visitata la Tesla si ricarica di quella quantità di energia.<br>Nella mappa schematica (in figura) è indicato il numero di unità di energia disponibili nella piazza e il numero di unità di energia che vengono consumate nel tragitto tra due piazze. Per esempio, nella prima piazza ci sono $20$ unità di energia e se uno si sposta dalla prima alla seconda piazza consuma $17$ unità. Sicuramente non si può partire dalla piazza $2$, dove le $11$ unità di energia non consentono di andare in nessuna delle due piazze collegate.<br>Il tuo compito è scoprire quali sono le due piazze $P_1$ e $P_2$ da cui è possibile fare il giro completo, rispettivamente, in senso orario e in senso antiorario. Scrivi di seguito i due numeri <strong>prima il più piccolo e poi il più grande</strong>. Ad esempio, se le piazze fossero la $5$ e la $1$, scrivi $15$ (non $51$!).<br>(Risposta aperta numerica).`,
            classification: "Problema del giro del distributore (gas station): si usa il saldo parziale e si parte subito dopo il suo punto più basso.",
            logic: "L'energia totale ($125$) è uguale al consumo totale ($125$): quindi un punto di partenza che permette il giro esiste. Sommando via via (energia − consumo) il saldo non deve mai scendere sotto zero.",
            steps: [
                "Senso orario: saldo del tratto $k \\to k+1$ = energia in $k$ − consumo del tratto: $20-17 = 3$; $11-23 = -12$; $23-4 = 19$; $12-20 = -8$; $17-10 = 7$; $30-8 = 22$; $4-32 = -28$; $8-11 = -3$. Totale $0$.",
                "Saldo cumulato partendo da $1$: $3, -9, 10, 2, 9, 31, 3, 0$. Il punto più basso è $-9$, raggiunto dopo la piazza $2$: partendo dalla piazza successiva, la <strong>3</strong>, il saldo non va mai sotto zero. Verifica: $23 \\to 19 \\to 31 \\to 11 \\to 28 \\to 18 \\to 48 \\to 40 \\to 44 \\to 12 \\to 20 \\to 9 \\to 29 \\to 12 \\to 23 \\to 0$ ✓. $P_1 = 3$.",
                "Senso antiorario (da $k$ a $k-1$): partendo da $1$ i saldi sono $20-11 = 9$ (verso 8); $8-32 = -24$ (verso 7); $4-8 = -4$ (verso 6); $30-10 = 20$; $17-20 = -3$; $12-4 = 8$; $23-23 = 0$; $11-17 = -6$. Cumulato: $9, -15, -19, 1, -2, 6, 6, 0$.",
                "Il minimo ($-19$) è dopo la piazza $7$, quindi si parte dalla successiva in senso antiorario, la <strong>6</strong>. Verifica: $30 \\to 20 \\to 37 \\to 17 \\to 29 \\to 25 \\to 48 \\to 25 \\to 36 \\to 19 \\to 39 \\to 28 \\to 36 \\to 4 \\to 8 \\to 0$ ✓. $P_2 = 6$.",
                "Prima il più piccolo e poi il più grande: <code>36</code>.",
                "<strong>Metodo generale:</strong> con energia totale uguale al consumo totale, il punto di partenza è sempre quello subito dopo il minimo del saldo cumulato. Altrimenti si prova a partire da ogni piazza ($8$ casi per verso)."
            ],
            answer: "36"
        },
        {
            id: "14",
            title: "Le Monete di Elbonia",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Minimo numero di monete (limite per eccesso + esempio)",
            descName: "Mostrare che con $3$ monete non si arriva a $60$ e trovare una combinazione con $4$",
            problem: "Con monete da 1, 2, 6, 10, 13 e 17 elboni, qual è il minimo numero di monete per ottenere esattamente 60 elboni?",
            fullText: `<strong>Testo integrale:</strong><br>Mentre qui in Europa abbiamo monete da $1, 2, 5, 10, 20$ e $50$ centesimi di euro (oltre che da $1$ e $2$ euro), nello stato di Elbonia hanno monete che valgono, rispettivamente $1, 2, 6, 10, 13$ e $17$ elboni, la loro valuta nazionale.<br>Siamo interessati al minimo numero di monete per raggiungere una determinata cifra. Ad esempio, se vogliamo avere in tasca $33$ elboni, si riesce a farlo con sole tre monete, rispettivamente due da $10$ e una da $13$ elboni.<br><em>Qual è il minimo numero di monete necessario per raggiungere $60$ elboni?</em> (Risposta aperta numerica).`,
            classification: "Cambio con il minimo numero di monete: si trova un limite inferiore con ragionamento e poi un esempio che lo raggiunge.",
            logic: "Con $k$ monete si arriva al massimo a $17k$. Se $17k < 60$ servono per forza più di $k$ monete.",
            steps: [
                "Tre monete valgono al massimo $3 \\times 17 = 51 < 60$: con $3$ monete è impossibile. Servono almeno $4$ monete.",
                "Cerchiamo $4$ monete: $17 + 17 + 13 + 13 = 60$ ✓.",
                "Quindi il minimo è <code>4</code>.",
                "<strong>Metodo generale:</strong> prima il limite per difetto (moneta più grande × numero di monete), poi un esempio concreto. Attenzione: scegliere sempre la moneta più grande (metodo greedy) non è sicuro: $17+17+17 = 51$ lascia $9 = 6+2+1$, cioè $6$ monete in totale."
            ],
            answer: "4"
        },
        {
            id: "15",
            title: "I Cavalieri della Tavola Rotonda",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Combinatoria & Conteggio",
            techName: "Permutazioni (applicazione ripetuta dello schema di spostamento)",
            descName: "Seguire all'indietro la permutazione: chi arriva al posto $2$ a ogni riunione",
            problem: "Nove cavalieri cambiano posto a ogni riunione secondo uno schema fisso (2→4, 3→9, 4→5, 5→8, 6→7, 7→2, 8→3, 9→6). Chi occuperà il posto numero 2 all'ottava riunione?",
            fullText: `<strong>Testo integrale:</strong><br>Artù e i cavalieri della tavola rotonda si siedono sempre a una tavola rotonda. Il numero di cavalieri è cambiato varie volte, ma per un certo periodo è rimasto costante a $9$. Il posto più ambito era sedersi alla destra di Re Artù. Gli altri $8$ cavalieri si accordano: a ogni riunione il loro posto sarebbe sempre stato cambiato secondo il seguente schema (dove il posto numero $1$ è sempre quello in cui si siede Artù e gli altri numeri seguono in senso antiorario):<br><table class="mt-2 mb-2 text-sm border border-slate-300 dark:border-slate-600"><tr><td class="px-2 border border-slate-300 dark:border-slate-600">Posto nella riunione in corso</td><td class="px-2 border border-slate-300 dark:border-slate-600">2</td><td class="px-2 border border-slate-300 dark:border-slate-600">3</td><td class="px-2 border border-slate-300 dark:border-slate-600">4</td><td class="px-2 border border-slate-300 dark:border-slate-600">5</td><td class="px-2 border border-slate-300 dark:border-slate-600">6</td><td class="px-2 border border-slate-300 dark:border-slate-600">7</td><td class="px-2 border border-slate-300 dark:border-slate-600">8</td><td class="px-2 border border-slate-300 dark:border-slate-600">9</td></tr><tr><td class="px-2 border border-slate-300 dark:border-slate-600">Posto nella riunione successiva</td><td class="px-2 border border-slate-300 dark:border-slate-600">4</td><td class="px-2 border border-slate-300 dark:border-slate-600">9</td><td class="px-2 border border-slate-300 dark:border-slate-600">5</td><td class="px-2 border border-slate-300 dark:border-slate-600">8</td><td class="px-2 border border-slate-300 dark:border-slate-600">7</td><td class="px-2 border border-slate-300 dark:border-slate-600">2</td><td class="px-2 border border-slate-300 dark:border-slate-600">3</td><td class="px-2 border border-slate-300 dark:border-slate-600">6</td></tr></table>Facendo riferimento alla riunione attuale, in cui indichiamo i cavalieri con un numero da $2$ a $9$, chi è il cavaliere che dovrà aspettare l'ottava riunione per sedersi alla destra di Artù? Nella prima riunione è ovviamente il cavaliere numero $2$, nella seconda riunione, secondo lo schema sopra indicato, è il cavaliere numero $7$.<br><em>Chi è che occuperà il posto numero $2$ all'ottava riunione?</em> (Risposta aperta numerica).`,
            classification: "Permutazioni: si segue una catena di posizioni andando all'indietro (chi arriva al posto $2$, poi chi arriva a quel posto, ...).",
            logic: "Lo schema dice dove va chi è in un posto. Per sapere chi arriva al posto $2$ si cerca nella riga di sotto il numero $2$ e si legge il posto sopra.",
            steps: [
                "Riunione $1$: posto $2$ → cavaliere $2$. Riunione $2$: chi finisce nel posto $2$? Nello schema $7 \\to 2$: cavaliere <strong>7</strong> (come dice il testo).",
                "Riunione $3$: chi finisce nel posto $7$? $6 \\to 7$: cavaliere <strong>6</strong>. Riunione $4$: chi va in $6$? $9 \\to 6$: cavaliere <strong>9</strong>.",
                "Riunione $5$: chi va in $9$? $3 \\to 9$: cavaliere <strong>3</strong>. Riunione $6$: chi va in $3$? $8 \\to 3$: cavaliere <strong>8</strong>.",
                "Riunione $7$: chi va in $8$? $5 \\to 8$: cavaliere <strong>5</strong>. Riunione $8$: chi va in $5$? $4 \\to 5$: cavaliere <code>4</code>.",
                "Catena completa: $2, 7, 6, 9, 3, 8, 5, 4$. Verifica in avanti: il cavaliere $4$ va in $5$, in $8$, in $3$, in $9$, in $6$, in $7$ e infine in $2$ (dopo $7$ spostamenti, quindi nella riunione $8$) ✓.",
                "<strong>Metodo generale:</strong> trasforma lo schema in frecce e percorrile all'indietro, scrivendo la catena. Se serve molte volte, cerca un ciclo che si ripete."
            ],
            answer: "4"
        },
        {
            id: "16",
            title: "Harry Porter e i Fagioli Magici",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Algoritmi & Coding",
            techName: "Ricerca con vincoli (cammino che visita tutte le stanze con mosse tutte diverse)",
            descName: "Provare le mosse a destra/sinistra con i fagioli rimasti, scartando le stanze già visitate e i salti fuori dal castello",
            problem: "In un castello di 8 stanze, partendo dalla 2 e dopo aver usato il fagiolo 5 (stanza 7), come si visitano tutte le stanze con i fagioli rimasti (1,2,3,4,6,7)? Quali sono le ultime due stanze X e Y?",
            fullText: `<strong>Testo integrale:</strong><br>Harry Porter ha trovato una serie di castelli magici, in cui ogni stanza contiene una gemma. Lui conosce l'incantesimo per teletrasportarsi dentro il castello (ma non riesce a scegliere in che stanza teletrasportarsi) e anche quello per poi teletrasportarsi fuori. Quando è dentro al castello può spostarsi mediante una serie di fagioli magici. Ogni fagiolo ha un numero, e gli consente di spostarsi a destra o sinistra di quel numero di stanze.<br>Nel primo castello, composto da $4$ stanze, Harry Porter si è ritrovato nella stanza $3$. Aveva tre fagioli, numerati da $1$ a $3$: ha usato il fagiolo $1$ per spostarsi (a sinistra) nella stanza $2$; il fagiolo $2$ per spostarsi (a destra) nella stanza $4$; il fagiolo $3$ per spostarsi (a sinistra) nella stanza $1$. In questo modo ha visitato tutte le stanze del castello e quindi preso tutte e $4$ le gemme.<br>Adesso Harry Porter si è appena teletrasportato in un altro castello magico, stavolta di $8$ stanze, e si è ritrovato nella stanza $2$. Qui — per errore! — ha usato subito il fagiolo $5$, trovandosi nella stanza $7$ (nella figura con X la stanza $2$ già visitata). Adesso gli sono rimasti $6$ fagioli magici, numerati da $1$ a $7$ tranne il fagiolo $5$ già usato. Riesci a trovare un modo di usarli per visitare tutte le stanze?<br>Per rispondere devi identificare le ultime due stanze $X$ e $Y$ visitate e scrivere i due numeri uno di seguito all'altro ($XY$). Ad esempio, per il castello di $4$ stanze le ultime due stanze visitate sono state la $4$ e poi la $1$, quindi la risposta sarebbe stata $41$.<br><em>Quanto vale $XY$ nel castello di $8$ stanze, partendo dalla stanza $7$ (dopo aver già visitato la stanza $2$ e consumato il fagiolo $5$)?</em> (Risposta aperta numerica). Le stanze sono riportate anche in figura.`,
            classification: "Ricerca esaustiva con ritorno indietro (backtracking) su un problema piccolo: si scartano le mosse che escono dal castello o tornano su stanze già visitate.",
            logic: "Da una stanza $p$ con il fagiolo $b$ si va in $p - b$ o in $p + b$, se è tra $1$ e $8$ e non è già visitata. Ogni fagiolo si usa una sola volta e $6$ mosse visitano le $6$ stanze mancanti.",
            steps: [
                "Siamo in $7$, già visitate $2$ e $7$, rimangono le stanze $1, 3, 4, 5, 6, 8$ e i fagioli $1, 2, 3, 4, 6, 7$ ($6$ stanze, $6$ fagioli).",
                "La stanza $1$ si raggiunge solo con un salto lungo: da $7$ col fagiolo $6$ (a sinistra) oppure da $8$ col $7$. Proviamo $7 \\to 1$ (fagiolo $6$). Poi da $1$ si può solo andare a destra: col fagiolo $7$ si arriva alla stanza $8$.",
                "Da $8$: fagiolo $4$ (a sinistra) porta a $4$; da $4$ col fagiolo $1$ a destra si va in $5$; da $5$ col fagiolo $2$ a sinistra si va in $3$ (la $7$ è già visitata); da $3$ col fagiolo $3$ a destra si va in $6$.",
                "Percorso: $2 \\to 7 \\to 1 \\to 8 \\to 4 \\to 5 \\to 3 \\to 6$ con i fagioli $5, 6, 7, 4, 1, 2, 3$: tutte le $8$ stanze visitate, ogni fagiolo usato una volta ✓.",
                "Provando tutte le alternative con un programma di ricerca si trova che questo è l'unico percorso possibile. Le ultime due stanze sono $X = 3$ e $Y = 6$: risposta <code>36</code>.",
                "<strong>Metodo generale:</strong> comincia dalla stanza più \"scomoda\" (qui la $1$, raggiungibile in pochi modi) e procedi con scelte forzate; se si arriva a un vicolo cieco si torna indietro di un passo."
            ],
            answer: "36"
        },
        {
            id: "17",
            title: "Due Grafi Uguali Disegnati Diversamente",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Teoria dei Grafi",
            techName: "Isomorfismo tra grafi (triangoli e gradi)",
            descName: "Riconoscere i triangoli e i collegamenti tra triangoli, poi accoppiare i nodi dei due disegni",
            problem: "Due grafi con $12$ nodi, ciascuno di grado $3$, sono lo stesso grafo disegnato in modo diverso. Quanto vale la somma dei tre nodi del grafo di destra che corrispondono ai nodi A, B ed F di quello di sinistra?",
            fullText: `<strong>Testo integrale:</strong><br>Una rete (chiamata anche grafo) è costituita da un insieme di punti (detti nodi), collegati tra di loro da linee (dette archi). La stessa rete può essere disegnata in modi diversi. Ad esempio, i due grafi nell'esempio del testo ufficiale coincidono, cioè è possibile trovare una corrispondenza tra i nodi del grafo di sinistra con quelli del grafo di destra, mantenendo gli archi tra i singoli nodi.<br>Anche per i due grafi in figura è possibile trovare una corrispondenza.<br><em>Quanto vale la somma dei tre nodi della figura di destra che corrispondono ai nodi A, B ed F della figura di sinistra?</em> Ad esempio, se pensi che A, B ed F di sinistra corrispondano ai nodi $1$, $6$ e $9$ della figura di destra, la risposta è $1 + 6 + 9 = 16$.<br>(Risposta aperta numerica).`,
            classification: "Isomorfismo di grafi: si cercano proprietà che non cambiano col disegno (gradi, triangoli, collegamenti) per accoppiare i nodi.",
            logic: "Tutti i nodi hanno grado $3$. I tre triangoli (gruppi di tre nodi tutti collegati) devono corrispondere ai tre triangoli dell'altro disegno; poi si guardano i collegamenti tra triangoli.",
            steps: [
                "A sinistra i triangoli sono $\\{C, D, E\\}$, $\\{G, H, I\\}$ e $\\{J, K, L\\}$; i nodi rimasti sono $A, B, F$. A destra i triangoli sono $\\{1, 2, 12\\}$, $\\{3, 4, 5\\}$ e $\\{9, 10, 11\\}$; i nodi rimasti sono $6, 7, 8$.",
                "Quindi $\\{A, B, F\\}$ corrisponde a $\\{6, 7, 8\\}$. A sinistra $A$–$B$ e $B$–$F$ sono archi, mentre $A$–$F$ no: $B$ è il nodo \"in mezzo\". A destra $6$–$7$ e $7$–$8$ sono archi e $6$–$8$ no: quindi $B = 7$.",
                "Ora guardo i triangoli toccati. A sinistra $A$ tocca $\\{C,D,E\\}$ e $\\{G,H,I\\}$; $B$ tocca $\\{C,D,E\\}$; $F$ tocca $\\{G,H,I\\}$ e $\\{J,K,L\\}$. A destra $6$ tocca $\\{3,4,5\\}$ e $\\{9,10,11\\}$; $7$ tocca $\\{3,4,5\\}$; $8$ tocca $\\{1,2,12\\}$ e $\\{9,10,11\\}$.",
                "Poiché $B = 7$ tocca solo $\\{3,4,5\\}$, si ha $\\{C,D,E\\} = \\{3,4,5\\}$. $A$ e $F$ toccano entrambi un secondo triangolo in comune ($\\{G,H,I\\}$ a sinistra, $\\{9,10,11\\}$ a destra), e $A$ è l'unico che tocca $\\{C,D,E\\}$: quindi $A = 6$ (che tocca $\\{3,4,5\\}$) e $F = 8$.",
                "Un programma di verifica conferma che l'accoppiamento è unico: $A = 6, B = 7, C = 4, D = 5, E = 3, F = 8, G = 10, H = 9, I = 11, J = 1, K = 2, L = 12$. Tutti i $18$ archi di sinistra corrispondono ad archi di destra ✓.",
                "Somma: $6 + 7 + 8 = $ <code>21</code>.",
                "<strong>Metodo generale:</strong> cerca proprietà che il disegno non cambia: gradi dei nodi, triangoli, nodi in comune. Parti dalla parte più \"particolare\" del grafo e assegna i nodi per forza."
            ],
            answer: "21"
        },
        {
            id: "18",
            title: "Pagine di un Libro e Cifre Usate",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Algebra & Numeri",
            techName: "Conteggio delle cifre per fasce (numeri a 1, 2 e 3 cifre)",
            descName: "Sottrarre le cifre usate dalle pagine a 1 e a 2 cifre e dividere il resto per 3",
            problem: "Per numerare le pagine di un libro da 1 in avanti si usano 513 cifre decimali in tutto. Quante sono le pagine del libro?",
            fullText: `<strong>Testo integrale:</strong><br>In un libro sono state impiegate $513$ cifre decimali per indicare i numeri progressivi di pagina, stampati in ogni pagina del libro a partire dalla prima pagina (che ha il numero '1').<br>Per esempio, per pagina $9$ è stata usata una sola cifra decimale (il '9'), mentre per pagina $23$ sono state usate due cifre decimali (il '2' e il '3').<br><em>Quante sono le pagine del libro?</em> (Risposta aperta numerica).`,
            classification: "Conteggio per fasce: le pagine con lo stesso numero di cifre si contano a blocchi e si usa una divisione per il resto.",
            logic: "Le pagine $1$–$9$ usano $9$ cifre, le pagine $10$–$99$ ne usano $90 \\times 2 = 180$. Il resto delle cifre è speso da pagine a tre cifre, tre cifre ciascuna.",
            steps: [
                "Pagine $1$–$9$: $9$ pagine da $1$ cifra, $9$ cifre.",
                "Pagine $10$–$99$: $90$ pagine da $2$ cifre, $90 \\times 2 = 180$ cifre. Fin qui: $9 + 180 = 189$ cifre per $99$ pagine.",
                "Cifre rimaste: $513 - 189 = 324$. Le pagine successive ($100$, $101$, ...) hanno $3$ cifre ciascuna, quindi $324 \\div 3 = 108$ pagine.",
                "Le pagine da $100$ a $207$ sono $108$ ($207 - 100 + 1 = 108$): il libro ha $99 + 108 = $ <code>207</code> pagine.",
                "Controllo: $9 + 180 + 108 \\times 3 = 9 + 180 + 324 = 513$ cifre.",
                "<strong>Metodo generale:</strong> conta le pagine a fasce di cifre ($1$, $2$, $3$, ...) togliendo ogni fascia piena dal totale; l'ultima fascia (parziale) si ottiene dividendo il resto per il numero di cifre della fascia."
            ],
            answer: "207"
        },
        {
            id: "19",
            title: "Massima Somma di Sottovettore",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Array & Sequenze",
            techName: "Massima somma di un sottovettore contiguo (somma corrente)",
            descName: "Scorrere il vettore tenendo la somma corrente e ripartire da zero quando diventa negativa",
            problem: "Qual è la massima somma di un sottovettore (elementi contigui) del vettore $[2, -3, -1, 3, -2, 4, -3, 5, 3, -3, 1, -4, 3, -1, -1, 3]$?",
            fullText: `<strong>Testo integrale:</strong><br>Dato un vettore di interi, positivi o anche negativi, si definisce somma di sottovettore il valore ottenuto sommando gli elementi di un sottovettore, ovvero un insieme contiguo di elementi del vettore.<br>Ad esempio, nel vettore $[2, -4, 3, 1, -1, 4, -2, 1]$ la somma del sottovettore dei primi tre elementi $[2, -4, 3]$ vale $1$. La massima somma di sottovettore che si può ottenere in questo vettore vale invece $7$ e corrisponde al sottovettore $[3, 1, -1, 4]$.<br><em>Quanto vale la massima somma di sottovettore del vettore seguente?</em><br>$[2, -3, -1, 3, -2, 4, -3, 5, 3, -3, 1, -4, 3, -1, -1, 3]$<br>(Risposta aperta numerica).`,
            classification: "Massima somma di sottovettore (problema di Kadane): si mantiene la somma del tratto che termina nell'elemento corrente.",
            logic: "A ogni elemento si sceglie: ricominciare da quell'elemento oppure continuare il tratto precedente. Si continua solo se la somma del tratto precedente è positiva.",
            steps: [
                "Somma massima di un tratto che termina in ciascun elemento (a ogni elemento: o si ricomincia da lui, o si continua il tratto, scegliendo il valore più alto): $2, -1, -1, 3, 1, 5, 2, 7, 10, 7, 8, 4, 7, 6, 5, 8$.",
                "Il valore più alto toccato è $10$, dopo l'elemento $3$ (il nono).",
                "Il sottovettore è $[3, -2, 4, -3, 5, 3]$: $3 - 2 + 4 - 3 + 5 + 3 = 10$. Provando le altre estensioni a destra ($-3, 1, -4, 3, -1, -1, 3$) la somma non supera $10$.",
                "La risposta è <code>10</code>.",
                "<strong>Metodo generale:</strong> una sola passata con una somma corrente (si azzera quando va sotto zero) e il massimo visto finora: $O(n)$ invece di provare tutte le coppie di estremi."
            ],
            answer: "10"
        },
        {
            id: "20",
            title: "Costo Minimo per Sommare Tutti i Numeri",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Algoritmo greedy (si sommano sempre i due numeri più piccoli, come in Huffman)",
            descName: "Sommare ogni volta i due valori più piccoli dell'insieme, per far pesare poco i numeri grandi",
            problem: "Per sommare $7, 11, 5, 9, 23, 15$ sommando due numeri alla volta, con costo pari al valore della somma, qual è il costo minimo?",
            fullText: `<strong>Testo integrale:</strong><br>Avete un insieme di numeri di cui volete calcolare la somma totale. Potete sommare due numeri alla volta, inserendo il risultato nell'insieme di numeri, fino ad arrivare ad avere un numero solo, pari alla somma totale. Il costo di una somma è pari al valore della somma stessa.<br>Ad esempio, se volete sommare i numeri $2, 3$ e $7$, possiamo sommare $2$ e $3$, con costo $5$, e poi sommare $5$ e $7$, con costo $12$. Il costo totale è quindi $5 + 12 = 17$. In alternativa, sommando prima $3$ e $7$ (costo $10$) e poi $2$ e $10$ (costo $12$), il costo totale è $10 + 12 = 22$.<br><em>Se i numeri da sommare sono $7, 11, 5, 9, 23, 15$, qual è il costo minimo per sommarli tutti tra di loro?</em> (Risposta aperta numerica).`,
            classification: "Strategia greedy (voracità): a ogni passo si fa la scelta localmente migliore, qui sommare i due numeri più piccoli.",
            logic: "Ogni numero viene \"pagato\" tante volte quante sono le somme in cui è coinvolto; i numeri grandi vanno sommati il più tardi possibile.",
            steps: [
                "Insieme ordinato: $5, 7, 9, 11, 15, 23$. Sommo i due più piccoli: $5 + 7 = 12$, costo $12$. Nuovo insieme: $9, 11, 12, 15, 23$.",
                "$9 + 11 = 20$, costo $20$. Insieme: $12, 15, 20, 23$.",
                "$12 + 15 = 27$, costo $27$. Insieme: $20, 23, 27$.",
                "$20 + 23 = 43$, costo $43$. Insieme: $27, 43$.",
                "$27 + 43 = 70$, costo $70$. Totale: $12 + 20 + 27 + 43 + 70 = $ <code>172</code>.",
                "<strong>Metodo generale:</strong> riordina l'insieme dopo ogni somma e prendi sempre i due più piccoli. È lo stesso procedimento della codifica di Huffman."
            ],
            answer: "172"
        }
    ]
};
