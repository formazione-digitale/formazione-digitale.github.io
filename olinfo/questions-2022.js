window.ALGOSOLVER_EDITIONS = window.ALGOSOLVER_EDITIONS || {};

window.ALGOSOLVER_EDITIONS["2022"] = {
    year: "2022",
    title: "Olinfo / Fibonacci 2022",
    subtitle: "Simulazione Gara Online & Allenamento 2022",
    file: "olinfo-2022.html",
    storageKey: "algosolver_questions_2022_v1", // da incrementare a ogni modifica dei dati (invalida le copie salvate nei browser)
    accent: "indigo",
    description: "20 quesiti: gruppi di palline e cifre decimali, colorazioni con vincoli, domino e cammini, somme distinte, cavalieri e furfanti, analisi di codice (mediana, invarianti, ricerca, ricorsione), cioccolato da dividere, grafi con tre tipi di strada, finestre scorrevoli e rettangoli interessanti in una tabella.",
    highlights: ["Cifre & Somme", "Cavalieri e Furfanti", "Analisi di Codice", "Grafi & Finestre Scorrevoli"],
    questions: [
        {
            id: "1",
            title: "Palline da Tennis in Gruppi di Potenze di 10",
            section: "Sezione 1: Logico-Matematico",
            category: "Algebra & Numeri",
            techName: "Rappresentazione Decimale (Somma delle Cifre)",
            descName: "Scrivere 1023 con il minor numero possibile di pezzi, ognuno uguale a 1, 10, 100 o 1000",
            problem: "1023 palline da dividere in gruppi, ognuno con 10^k palline (k ≥ 0). Qual è il numero minimo di gruppi usando tutte le palline?",
            fullText: `<strong>Testo integrale:</strong><br>Hai a disposizione <code>1023</code> palline da tennis, e vuoi dividerle in gruppi in modo che il numero di palline in ogni gruppo sia una potenza di $10$ (in altre parole, un numero della forma $10^k$ per qualche $k \\ge 0$).<br><em>Qual è il numero minimo di gruppi che puoi realizzare utilizzando tutte le palline da tennis?</em><br>• <strong>Opzioni:</strong> <code>5</code> | <code>3</code> | <code>7</code> | <code>4</code> | <code>6</code>`,
            classification: "Scomposizione di un numero in potenze di 10: il minimo numero di pezzi è la somma delle cifre decimali.",
            logic: "Usando sempre i gruppi più grandi possibile, il numero di gruppi di ogni dimensione è la cifra corrispondente di $1023$: $1$ da $1000$, $0$ da $100$, $2$ da $10$ e $3$ da $1$.",
            steps: [
                "I gruppi ammessi hanno $1$, $10$, $100$ o $1000$ palline (le potenze di $10$ che non superano $1023$).",
                "Conviene usare i gruppi più grandi possibile: $1023 = 1000 + 10 + 10 + 1 + 1 + 1$, cioè $1$ gruppo da $1000$, $0$ da $100$, $2$ da $10$ e $3$ da $1$. In tutto $1 + 0 + 2 + 3 = 6$ gruppi.",
                "Non si può fare meglio: se si usassero $10$ o più gruppi della stessa dimensione, li si potrebbe fondere in un solo gruppo più grande e si risparmierebbe. Quindi, nella soluzione migliore, ogni dimensione è usata al massimo $9$ volte, ed è esattamente il modo in cui si scrive $1023$ in cifre: $1, 0, 2, 3$.",
                "<strong>Metodo generale:</strong> per dividere un numero in potenze di $10$ con il minor numero di pezzi, somma le sue cifre decimali. Ogni cifra dice quanti gruppi servono di quella dimensione. <em>Per approfondire: è la 'rappresentazione decimale posizionale'. Una conferma veloce: ogni potenza di $10$ è $1$ più un multiplo di $9$, quindi il numero di gruppi ha lo stesso resto di $1023$ nella divisione per $9$, cioè $6$.</em>"
            ],
            answer: "6"
        },
        {
            id: "2",
            title: "Colori in Gruppi di 10 Numeri Consecutivi",
            section: "Sezione 1: Logico-Matematico",
            category: "Combinatoria & Logica",
            techName: "Finestre Scorrevoli e Controesempi (Colori Distinti in un Sottogruppo)",
            descName: "Far stare il gruppo piccolo dentro un gruppo di 10 e contare quanti colori al massimo si possono perdere",
            problem: "I numeri da 1 a 2022 sono colorati con 10 colori e ogni gruppo di 10 numeri consecutivi ha almeno 7 colori distinti. Quale affermazione sui gruppi più piccoli o più grandi è necessariamente vera?",
            fullText: `<strong>Testo integrale:</strong><br>I numeri da $1$ a $2022$ sono stati colorati con $10$ colori diversi, in modo che ogni gruppo di $10$ numeri consecutivi contenga <strong>almeno</strong> $7$ colori distinti. <em>Quale delle seguenti affermazioni è necessariamente vera?</em><br>• <strong>Opzioni:</strong> <code>Ogni gruppo di 7 numeri consecutivi contiene almeno 6 colori distinti</code> | <code>Ogni gruppo di 4 numeri consecutivi contiene almeno 2 colori distinti</code> | <code>Ogni gruppo di 13 numeri consecutivi contiene almeno 8 colori distinti</code> | <code>Ogni gruppo di 6 numeri consecutivi contiene almeno 3 colori distinti</code> | <code>Ogni gruppo di 9 numeri consecutivi contiene almeno 7 colori distinti</code>`,
            classification: "Un gruppo di $k \\le 10$ numeri consecutivi sta dentro un gruppo di $10$ e perde al massimo $10 - k$ colori: ne ha almeno $7 - (10 - k) = k - 3$. Le altre affermazioni si smentiscono con un controesempio.",
            logic: "Un gruppo più piccolo sta sempre dentro un gruppo di $10$ consecutivi. Aggiungendo i numeri mancanti, i colori possono aumentare al massimo di quanti sono i numeri aggiunti: da qui si ricava il minimo garantito.",
            steps: [
                "Ogni gruppo di $10$ numeri consecutivi ha almeno $7$ colori distinti. Un gruppo di $k$ numeri ($k \\le 10$) sta sempre dentro un gruppo di $10$, perché i numeri vanno da $1$ a $2022$.",
                "Se il gruppo di $k$ numeri avesse $d$ colori, aggiungendo gli altri $10 - k$ numeri i colori crescerebbero al massimo di $10 - k$. Quindi $d + (10 - k) \\ge 7$, cioè $d \\ge k - 3$.",
                "Per $k = 6$ si ottiene $d \\ge 3$: l'affermazione sui <strong>6</strong> numeri è sempre vera. Per gli altri casi la formula garantisce meno di quanto promesso: $k = 7$ garantisce solo $4$ colori, $k = 4$ solo $1$, $k = 9$ solo $6$. Per $k = 13$ la formula non si applica (il gruppo non sta più in un gruppo di $10$).",
                "Controesempio per le altre: ripeti ogni $10$ numeri lo schema $1,1,1,1,2,3,4,5,6,7$. Ogni gruppo di $10$ consecutivi contiene tutti e $7$ i colori, quindi la condizione è rispettata, ma: $4$ numeri possono avere $1$ solo colore ($1,1,1,1$); $7$ numeri solo $4$ ($1,1,1,1,2,3,4$); $9$ numeri solo $6$ ($1,1,1,1,2,3,4,5,6$); e $13$ numeri hanno sempre e soltanto $7$ colori. Per usare tutti e $10$ i colori basta cambiare qualche numero lontano dall'esempio: i colori distinti di ogni gruppo di $10$ non diminuiscono.",
                "<strong>Metodo generale:</strong> per i gruppi più piccoli di quello dato, fai stare il gruppo piccolo dentro uno da $10$: puoi perdere al massimo tanti colori quanti sono i numeri che mancano, quindi i colori sono almeno $7 - (10 - k) = k - 3$. Per i gruppi più grandi non c'è questa garanzia: per smentire un'affermazione costruisci un esempio ripetendo uno schema. <em>Per approfondire: è il ragionamento con la 'finestra scorrevole' più un 'controesempio'.</em>"
            ],
            answer: "Ogni gruppo di 6 numeri consecutivi contiene almeno 3 colori distinti"
        },
        {
            id: "3",
            title: "Domino: Tre Tessere tra Due Fisse",
            section: "Sezione 1: Logico-Matematico",
            category: "Combinatoria & Conteggio",
            techName: "Conteggio di Cammini con Passi Diversi (Catena di Numeri)",
            descName: "Trasformare le tessere in una catena di numeri dove ogni passo cambia numero e contare le scelte per ogni passo",
            problem: "Tra le tessere 4|3 e 1|6 si inseriscono tre tessere (a numeri distinti da 1 a 6) con i quadrati vicini uguali. Quanti modi ci sono?",
            fullText: `<strong>Testo integrale:</strong><br>Una tessera del domino è un rettangolo $2 \\times 1$ composto da due quadrati, contenenti due numeri <strong>distinti</strong> tra $1$ e $6$ (rappresentati da pallini).<br>Sul tavolo sono presenti le due tessere mostrate di seguito (a sinistra <code>4 | 3</code>, a destra <code>1 | 6</code>). Hai inoltre a disposizione una quantità illimitata di ciascun tipo di tessera. <em>Quanti modi ci sono di inserire <strong>tre</strong> tessere tra le due esistenti, in modo che ogni coppia di quadrati adiacenti appartenenti a tessere diverse contenga lo stesso numero?</em> (Due modi si considerano distinti anche se usano le stesse tessere in ordine diverso.)<br>Ad esempio, un possibile modo di posizionare le tre tessere è il seguente (nella figura: <code>4|3</code>, <code>3|2</code>, <code>2|5</code>, <code>5|1</code>, <code>1|6</code>).<br>• <strong>Opzioni:</strong> <code>21</code> | <code>36</code> | <code>19</code> | <code>25</code> | <code>30</code>`,
            classification: "Conteggio di sequenze di numeri $3, a, b, 1$ in cui due numeri consecutivi sono sempre diversi (ogni tessera ha due numeri distinti).",
            logic: "Le tre tessere formano una catena $3 \\to a \\to b \\to 1$: il quadrato destro della tessera fissa a sinistra è $3$, quello sinistro della tessera fissa a destra è $1$. A ogni passo il numero deve cambiare.",
            steps: [
                "La tessera di sinistra termina con $3$ e quella di destra inizia con $1$. Le tre tessere inserite sono $[3, a]$, $[a, b]$, $[b, 1]$, dove in ogni tessera i due numeri sono diversi: $a \\ne 3$, $b \\ne a$, $b \\ne 1$.",
                "Per $a$ ci sono $5$ scelte ($1, 2, 4, 5, 6$). Per $b$ ci sono $5$ scelte ($2, 3, 4, 5, 6$). In tutto $5 \\times 5 = 25$ coppie $(a, b)$.",
                "Vanno tolte le coppie con $a = b$, che non danno una tessera valida: i valori presenti in entrambi gli elenchi sono $2, 4, 5, 6$, quindi $4$ coppie. Risultato: $25 - 4 = 21$.",
                "<strong>Metodo generale:</strong> trasforma le tessere in una catena di numeri. Conta le scelte libere per ogni passo (tutti i numeri tranne quello appena usato) e togli i casi in cui due numeri consecutivi coincidono. <em>Per approfondire: con $m$ numeri e $s$ passi per andare da un numero a un altro diverso, i modi sono $\\frac{(m-1)^s - (-1)^s}{m}$; qui $\\frac{5^3 + 1}{6} = 21$.</em>"
            ],
            answer: "21"
        },
        {
            id: "4",
            title: "Somme Distinte sulla Lavagna",
            section: "Sezione 1: Logico-Matematico",
            category: "Combinatoria & Conteggio",
            techName: "Somme di Coppie Distinte (Minimo 2n − 3)",
            descName: "Mettere in ordine i numeri e costruire la catena crescente di somme per trovare il numero minimo di somme diverse",
            problem: "Una lista di n ≥ 2 interi positivi distinti. Si scrivono le somme di tutte le coppie e si eliminano i doppioni: rimangono k somme. Quale valore di k è impossibile?",
            fullText: `<strong>Testo integrale:</strong><br>Roberto ha una lista di $n \\ge 2$ numeri interi positivi <strong>distinti</strong>, dove $n$ è ignoto. Per ogni possibile coppia di numeri distinti, ne scrive la somma su una lavagna. Poi, se un numero è presente più di una volta, ne elimina tutte le occorrenze tranne una. Alla fine, rimangono $k$ numeri sulla lavagna.<br><em>Quale tra i seguenti <strong>non può</strong> essere il valore di $k$?</em><br>• <strong>Opzioni:</strong> <code>6</code> | <code>4</code> | <code>8</code> | <code>5</code> | <code>7</code>`,
            classification: "Numero di somme distinte di coppie di $n$ interi distinti: sta tra $2n - 3$ e $n(n-1)/2$.",
            logic: "Mettendo i numeri in ordine crescente si costruisce una catena di $2n - 3$ somme tutte diverse, quindi $k$ non può essere più piccolo di $2n - 3$. Con $n = 2, 3, 4$ i valori minimi sono $1, 3, 5$: il $4$ non compare mai.",
            steps: [
                "Ordina i numeri $a_1 < a_2 < \\dots < a_n$. La catena $a_1+a_2 < a_1+a_3 < \\dots < a_1+a_n < a_2+a_n < \\dots < a_{n-1}+a_n$ ha $(n-1) + (n-2) = 2n - 3$ somme tutte diverse, quindi $k \\ge 2n - 3$.",
                "Per $n = 2$ c'è una sola somma: $k = 1$. Per $n = 3$ le tre somme $a+b < a+c < b+c$ sono tutte diverse: $k = 3$. Per $n \\ge 4$ si ha $k \\ge 2n - 3 \\ge 5$.",
                "Quindi $k = 4$ non è mai possibile.",
                "Gli altri valori si ottengono con questi esempi: $\\{1,2,3,4\\}$ dà $5$ somme ($3,4,5,6,7$); $\\{1,2,4,8\\}$ dà $6$ somme ($3,5,6,9,10,12$); $\\{1,2,3,4,5\\}$ dà $7$ somme (da $3$ a $9$); $\\{1,2,3,4,6\\}$ dà $8$ somme ($3,4,5,6,7,8,9,10$).",
                "<strong>Metodo generale:</strong> per dire che un valore 'non può' capitare, cerca il minimo e il massimo possibili e guarda se il valore cade fuori. Il minimo si trova mettendo i numeri in ordine e costruendo una catena crescente. Poi si controllano a mano i casi piccoli e si costruiscono esempi per gli altri valori. <em>Per approfondire: è un'idea di 'limite inferiore'.</em>"
            ],
            answer: "4"
        },
        {
            id: "5",
            title: "Spezzare un Numero per Massimizzare la Somma",
            section: "Sezione 1: Logico-Matematico",
            category: "Ottimizzazione & Greedy",
            techName: "Ottimizzazione Greedy sul Valore Posizionale delle Cifre",
            descName: "Fare un solo pezzo il più lungo possibile e lasciare cifre singole agli altri, provando tutte le posizioni del pezzo lungo",
            problem: "52729913 va spezzato in 4 parti (cifre consecutive). Qual è la somma delle cifre della massima somma x ottenibile sommando le 4 parti?",
            fullText: `<strong>Testo integrale:</strong><br>Sandra prende il numero <code>52729913</code>, ne spezza le cifre in $4$ parti tutte maggiori di $0$, e calcola la somma dei $4$ numeri ottenuti. Ad esempio, una possibile suddivisione è $52 + 7 + 299 + 13 = 371$.<br>Sia $x$ la <strong>massima</strong> somma possibile. <em>Qual è la somma delle cifre di $x$?</em><br>• <strong>Opzioni:</strong> <code>29</code> | <code>20</code> | <code>11</code> | <code>38</code> | <code>7</code>`,
            classification: "Ottimizzazione sul valore posizionale delle cifre: una cifra in più a sinistra moltiplica per $10$ il valore del pezzo.",
            logic: "Per rendere grande la somma serve un pezzo il più lungo possibile (5 cifre) e tre pezzi da una cifra. Si provano le 4 posizioni possibili del pezzo lungo e si prende la migliore.",
            steps: [
                "Il numero ha $8$ cifre: $5, 2, 7, 2, 9, 9, 1, 3$. Un pezzo da $5$ cifre vale decine di migliaia, mentre con pezzi di al massimo $4$ cifre la somma resta sotto $10\\,000$ più qualche centinaio. Quindi il massimo si ottiene con un pezzo da $5$ cifre e tre cifre singole.",
                "Quattro posizioni per il pezzo lungo: $52729 + 9 + 1 + 3 = 52742$; $27299 + 5 + 1 + 3 = 27308$; $72991 + 5 + 2 + 3 = 73001$; $29913 + 5 + 2 + 7 = 29927$.",
                "Il massimo è $x = 73001$ (il pezzo lungo comincia dal $7$, la cifra più grande tra le possibili iniziali). La somma delle sue cifre è $7 + 3 + 0 + 0 + 1 = 11$.",
                "<strong>Metodo generale:</strong> per massimizzare una somma di pezzi di un numero, fai un solo pezzo il più lungo possibile e lascia cifre singole agli altri. Poi confronta le posizioni possibili del pezzo lungo: vince quella in cui il pezzo inizia con la cifra più alta. <em>Per approfondire: è un ragionamento 'greedy' (golosa) basato sul valore posizionale delle cifre.</em>"
            ],
            answer: "11"
        },
        {
            id: "6",
            title: "Isola dei Cavalieri e Furfanti (Gruppo più Numeroso)",
            section: "Sezione 1: Logico-Matematico",
            category: "Algebra & Logica",
            techName: "Analisi per Casi (Albero delle Decisioni)",
            descName: "Provare i due casi su chi parla (cavaliere o furfante) e controllare se ogni frase è coerente con il suo tipo",
            problem: "999 abitanti, cavalieri (verità) o furfanti (falso). Uno del gruppo più numeroso risponde al giornalista. Quali tra 'più cavalieri', 'più furfanti', 'tanti quanti' può dire?",
            fullText: `<strong>Testo integrale:</strong><br>L'Isola delle Olimpiadi di Informatica ha <code>999</code> abitanti, ognuno dei quali è un cavaliere o un furfante. I cavalieri dicono sempre la verità, mentre i furfanti dicono sempre e solo il falso. Un giornalista arriva sull'isola e parla con un abitante che è parte del <strong>gruppo più numeroso</strong> tra i due, chiedendogli: &ldquo;Cosa puoi dirci sugli abitanti dell'isola?&rdquo;.<br><em>Quale o quali tra le seguenti affermazioni sono risposte possibili?</em><br>1. &ldquo;Ci sono più cavalieri che furfanti&rdquo;<br>2. &ldquo;Ci sono più furfanti che cavalieri&rdquo;<br>3. &ldquo;I cavalieri sono tanti quanti i furfanti&rdquo;<br>• <strong>Opzioni:</strong> <code>Solo la 1</code> | <code>Solo la 2 e la 3</code> | <code>Solo la 1 e la 3</code> | <code>Tutte le risposte sono possibili</code> | <code>Solo la 2</code>`,
            classification: "Problema di cavalieri e furfanti risolto con un albero delle decisioni: si prova ogni ipotesi su chi parla e si controlla la coerenza di ogni frase.",
            logic: "Gli abitanti sono $999$ (dispari), quindi i due gruppi non possono essere uguali e uno è la maggioranza; chi parla è nella maggioranza. Si prova una volta con un cavaliere e una volta con un furfante.",
            steps: [
                "$999$ è dispari: cavalieri e furfanti non possono essere in numero uguale. La frase 3 è quindi sempre falsa, e può essere detta solo da un furfante.",
                "<strong>Se parla un cavaliere</strong> (i cavalieri sono la maggioranza): la frase 1 è vera, quindi può dirla; la frase 2 è falsa, quindi non può dirla; la frase 3 è falsa, quindi non può dirla.",
                "<strong>Se parla un furfante</strong> (i furfanti sono la maggioranza): la frase 1 è falsa, quindi può dirla; la frase 2 è vera, quindi non può dirla; la frase 3 è falsa, quindi può dirla.",
                "Le frasi che hanno almeno un caso coerente sono la <strong>1</strong> e la <strong>3</strong>; la 2 non è mai possibile.",
                "<strong>Metodo generale:</strong> nei problemi con cavalieri e furfanti prova le due ipotesi su chi parla, una alla volta. Per ognuna controlla se quello che dice è compatibile con il suo tipo (verità per i cavalieri, falso per i furfanti): le ipotesi che portano a una contraddizione si scartano. Usa subito i dati dell'enunciato, come il numero dispari di abitanti. <em>Per approfondire: è un 'albero delle decisioni' (analisi per casi).</em>"
            ],
            answer: "Solo la 1 e la 3"
        },
        {
            id: "7",
            title: "Mediana di Tre Numeri (Riga Mancante)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Rete di Ordinamento a 3 Confronti (Mediana)",
            descName: "Provare le opzioni con numeri in ordine scomodo e scartare quelle che sbagliano; manca il primo confronto tra a e b",
            problem: "Funzione median(a, b, c) con una riga mancante [???]. Quale riga fa restituire sempre la mediana?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>La seguente funzione prende come argomenti tre interi <code>a</code>, <code>b</code>, <code>c</code> (non necessariamente distinti) e ritorna la loro <em>mediana</em>, ovvero il numero che occupa la posizione centrale quando vengono ordinati. Ad esempio, la mediana di $5, 3$ e $10$ è $5$, e la mediana di $4, 1$ e $1$ è $1$.<br>Tuttavia, alcune righe di pseudocodice, indicate con <em>[???]</em>, sono mancanti. (Si ricorda che, ad esempio, l'istruzione <code>(a, b) &larr; (b, a)</code> scambia i valori di <code>a</code> e <code>b</code>.)
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function median(a: integer, b: integer, c: integer) &rarr; integer
    [???]
    if b &gt; c then
        (b, c) &larr; (c, b)
    end if
    if a &gt; b then
        (a, b) &larr; (b, a)
    end if
    return b
end function</pre><em>Quale delle seguenti può essere la parte mancante?</em><br>• <strong>Opzioni:</strong> <code>if a &gt; b then (a, b) &larr; (b, a) end if</code> | <code>La funzione è corretta così com'è, non sono necessarie ulteriori righe di pseudocodice</code> | <code>(a, c) &larr; (c, a)</code> | <code>if a &lt; c then (a, c) &larr; (c, a) end if</code> | <code>if a &lt; b then (a, b) &larr; (b, a) end if</code>`,
            classification: "Completamento di una rete di ordinamento: per ordinare tre numeri servono i confronti $(a,b)$, $(b,c)$, $(a,b)$; qui manca il primo.",
            logic: "Dopo la riga mancante si fanno gli scambi $(b,c)$ e $(a,b)$ e si restituisce $b$. Perché $b$ sia la mediana, la riga mancante deve portare a $a \\le b$ prima del confronto con $c$.",
            steps: [
                "Con la riga giusta si ha: dopo il primo scambio $a \\le b$; dopo il secondo, $b$ diventa $\\min(b, c)$; dopo il terzo, $b$ diventa $\\max(a, \\min(b, c))$, che con $a \\le b$ è proprio il valore centrale.",
                "<code>if a &gt; b then (a, b) &larr; (b, a)</code>: funziona su tutte le $6$ permutazioni di $3$ numeri distinti. Corretta.",
                "Senza la riga ('così com'è') si sbaglia con $(a,b,c) = (3,1,2)$: restituisce $3$, ma la mediana è $2$.",
                "<code>(a, c) &larr; (c, a)</code> sempre: con $(1,2,3)$ restituisce $3$, ma la mediana è $2$. <code>if a &lt; c then ...</code>: con $(1,2,3)$ restituisce $3$, sbagliato. <code>if a &lt; b then ...</code>: con $(1,3,2)$ restituisce $3$, sbagliato.",
                "<strong>Metodo generale:</strong> davanti a un pezzo di codice mancante non leggerlo a mente: provalo con numeri piccoli scegliendo gli ordinamenti 'scomodi' (crescente, decrescente, uno a metà). Un solo esempio sbagliato elimina un'opzione; quella giusta deve passare tutti i casi (con $3$ numeri distinti sono solo $6$ permutazioni). <em>Per approfondire: si chiama 'rete di ordinamento' (sorting network).</em>"
            ],
            answer: "if a > b then (a, b) ← (b, a) end if"
        },
        {
            id: "8",
            title: "Distanza Totale Percorsa da x",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Somma delle Distanze tra Valori Consecutivi (Percorso su una Retta)",
            descName: "Capire che ret conta i passi fatti da x tra i valori dell'array e cercare l'ordine che dà il percorso più corto e quello più lungo",
            problem: "compute(5, v) con v permutazione di 13, 0, 7, 10, 7. Quali sono il minimo e il massimo valore restituito?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione, che prende come argomenti un intero <strong>positivo</strong> <code>n</code> e un array di interi <strong>non-negativi</strong> <code>v</code> di lunghezza <code>n</code>, e ritorna un intero:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function compute(n: integer, v: integer[]) &rarr; integer
    variable x: integer
    x &larr; 0
    variable ret: integer
    ret &larr; 0
    for i in [0 &hellip; n) do
        while x &lt; v[i] do
            x &larr; x + 1
            ret &larr; ret + 1
        end while
        while x &gt; v[i] do
            x &larr; x - 1
            ret &larr; ret + 1
        end while
    end for
    return ret
end function</pre>Supponiamo di chiamare <code>compute(5, v)</code>, dove <code>v</code> è un array di lunghezza $5$ i cui elementi sono, <strong>in qualche ordine</strong>, $13, 0, 7, 10, 7$. <em>Quali sono il minimo e il massimo possibile valore di ritorno della funzione?</em><br>• <strong>Opzioni:</strong> <code>0 e 37</code> | <code>13 e 37</code> | <code>0 e 13</code> | <code>13 e 39</code> | <code>37 e 39</code>`,
            classification: "Analisi di un ciclo con contatore: $ret$ è la distanza totale percorsa da $x$ nel passare da $0$ a $v[0]$, poi a $v[1]$, e così via.",
            logic: "A ogni passo $x$ si avvicina di $1$ al valore voluto e $ret$ cresce di $1$: quindi $ret$ è la somma dei valori assoluti delle differenze tra elementi consecutivi, con lo $0$ come punto di partenza.",
            steps: [
                "Il valore finale è $|v_0 - 0| + |v_1 - v_0| + |v_2 - v_1| + |v_3 - v_2| + |v_4 - v_3|$.",
                "<strong>Minimo:</strong> bisogna comunque arrivare a $13$, quindi si fanno almeno $13$ passi. Si arriva a $13$ esatti con l'ordine crescente $0, 7, 7, 10, 13$ ($0 + 7 + 0 + 3 + 3 = 13$): non si torna mai indietro.",
                "<strong>Massimo:</strong> conviene alternare valori alti e bassi. L'ordine $13, 7, 10, 0, 7$ dà $13 + 6 + 3 + 10 + 7 = 39$. Provando tutti gli ordini possibili nessuno supera $39$.",
                "Il minimo e il massimo sono quindi $13$ e $39$.",
                "<strong>Metodo generale:</strong> quando un ciclo avvicina una variabile a un valore un passo alla volta, il contatore finale è la distanza totale percorsa: la somma delle differenze in valore assoluto. Per il minimo disponi i valori in ordine crescente (senza tornare indietro), per il massimo alterna valori alti e bassi. Con pochi elementi puoi provare a mano gli ordini tipici. <em>Per approfondire: è un problema di 'percorso su una retta'.</em>"
            ],
            answer: "13 e 39"
        },
        {
            id: "9",
            title: "Il Valore che non Cambia (Invariante)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Invariante di Ciclo",
            descName: "Notare che i + 2×j non cambia mai (i sale di 2 e j scende di 1) e quindi la funzione restituisce il valore iniziale 10000",
            problem: "transform(): i = 0, j = 5000; mentre 4i² − j < 2j² + i: i += 2, j −= 1. Qual è il valore restituito i + 2j?",
            fullText: `<strong>Testo integrale e Codice:</strong><br><em>Qual è il valore restituito da una chiamata alla seguente funzione?</em>
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function transform() &rarr; integer
    variable i: integer
    variable j: integer
    i &larr; 0
    j &larr; 5000
    while (4 &times; i &times; i) - j &lt; (2 &times; j &times; j) + i do
        i &larr; i + 2
        j &larr; j - 1
    end while
    return i + 2 &times; j
end function</pre>• <strong>Opzioni:</strong> <code>5</code> | <code>8333</code> | <code>3333</code> | <code>5000</code> | <code>10000</code>`,
            classification: "Analisi di un ciclo tramite un invariante: la quantità $i + 2j$ resta costante a ogni giro.",
            logic: "A ogni giro $i$ aumenta di $2$ e $j$ diminuisce di $1$, quindi $i + 2 \\times j$ aumenta di $2 - 2 = 0$. Il valore restituito è quello iniziale: $0 + 2 \\times 5000 = 10000$.",
            steps: [
                "All'inizio $i + 2j = 0 + 2 \\times 5000 = 10000$.",
                "A ogni giro del ciclo: $i \\to i + 2$ e $j \\to j - 1$, quindi $i + 2j \\to (i + 2) + 2(j - 1) = i + 2j$. Il valore non cambia mai.",
                "Il ciclo termina davvero (simulato: si ferma con $i = 2614$ e $j = 3693$), e vale ancora $2614 + 2 \\times 3693 = 10000$. Non serve però simulare i circa $1300$ giri: basta l'invariante.",
                "<strong>Metodo generale:</strong> quando in un ciclo una variabile sale e un'altra scende in modo collegato, cerca una combinazione che resta sempre uguale (un 'invariante'). Se la funzione restituisce proprio quella combinazione, la risposta è il suo valore iniziale e il ciclo si può ignorare. Prima di simulare, chiediti: 'c'è qualcosa che non cambia mai?'. <em>Per approfondire: si chiama 'invariante di ciclo'.</em>"
            ],
            answer: "10000"
        },
        {
            id: "10",
            title: "Ricerca del Primo 3",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Ricerca Lineare (Prima Occorrenza)",
            descName: "Scorrere l'array dall'inizio e restituire l'indice (da 0) del primo elemento uguale a 3",
            problem: "find(8, [2, 9, 0, 0, 9, 3, 8, 3]): cosa viene restituito?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione, che prende come argomenti un intero non-negativo <code>n</code> e un array di interi <code>v</code> di lunghezza <code>n</code>, e ritorna un intero.
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function find(n: integer, v: integer[]) &rarr; integer
    for i in [0 &hellip; n) do
        if v[i] == 3 then
            return i
        end if
    end for
    return -1
end function</pre><em>Cosa viene restituito da</em> <code>find(8, [2, 9, 0, 0, 9, 3, 8, 3])</code><em>?</em><br>• <strong>Opzioni:</strong> <code>1</code> | <code>-1</code> | <code>5</code> | <code>7</code> | <code>0</code>`,
            classification: "Ricerca lineare: restituisce l'indice della prima occorrenza di un valore, oppure $-1$ se non c'è.",
            logic: "Gli indici partono da $0$. Il primo elemento uguale a $3$ si trova alla posizione $5$ e il $return$ interrompe subito la funzione.",
            steps: [
                "Indici e valori (indice: valore): <code>0: 2</code>, <code>1: 9</code>, <code>2: 0</code>, <code>3: 0</code>, <code>4: 9</code>, <code>5: 3</code>, <code>6: 8</code>, <code>7: 3</code>.",
                "Il primo $3$ è all'indice $5$: la funzione restituisce $5$ e si ferma. Il secondo $3$ (indice $7$) non viene guardato.",
                "<strong>Metodo generale:</strong> nelle funzioni di ricerca controlla tre cose: gli indici partono da $0$; il <code>return</code> dentro il ciclo si ferma alla prima occorrenza; il valore finale (qui $-1$) si restituisce solo se il ciclo finisce senza trovare nulla. <em>Per approfondire: si chiama 'ricerca lineare'.</em>"
            ],
            answer: "5"
        },
        {
            id: "11",
            title: "Stampa Ricorsiva in Ordine di Scrittura",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Visita in Profondità dell'Albero delle Chiamate (Ordine Lessicografico)",
            descName: "Disegnare l'albero delle chiamate: dopo 30291 si risale fino a 30 e si prova il figlio successivo, 303",
            problem: "print_numbers(30291, 0) stampa x e poi richiama con 10x + i. Quale numero viene stampato subito dopo 30291?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione ricorsiva, che prende come argomento due interi <code>n</code> e <code>x</code>:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function print_numbers(n: integer, x: integer)
    if x &gt; n then
        return
    end if
    output(x)
    for i in [0 &hellip; 10) do
        if x &ne; 0 or i &ne; 0 then
            print_numbers(n, 10 &times; x + i)
        end if
    end for
end function</pre>Supponiamo di chiamare <code>print_numbers(30291, 0)</code>. <em>Quale numero viene stampato in output immediatamente dopo</em> $30291$<em>?</em><br>• <strong>Opzioni:</strong> <code>3029</code> | <code>30292</code> | <code>3030</code> | <code>303</code> | <code>30291 è l'ultimo numero stampato</code>`,
            classification: "Funzione ricorsiva che stampa i numeri da $1$ a $n$ nell'ordine in cui si scrivono (come in un dizionario), cioè una visita in profondità dell'albero delle chiamate.",
            logic: "Ogni numero stampa sé stesso e poi prova ad aggiungere una cifra in coda ($0, 1, \\dots, 9$). Quando il numero supera $n$ la chiamata finisce subito senza stampare. Si risale all'ultimo livello che ha ancora un figlio da provare.",
            steps: [
                "$30291$ è stampato. I suoi figli $302910, 302911, \\dots$ superano $n = 30291$, quindi non stampano nulla.",
                "Si torna a $3029$ (che ha stampato $30290$ e $30291$): i figli successivi $30292, 30293, \\dots, 30299$ superano $n$ e non stampano nulla. Il ciclo di $3029$ finisce.",
                "Si torna a $302$: $3029$ era il suo ultimo figlio ($i = 9$), quindi il ciclo di $302$ finisce. Si torna a $30$: $302$ era il figlio con $i = 2$, il successivo è $i = 3$, cioè $303$.",
                "$303 \\le 30291$, quindi viene stampato. Il numero cercato è <strong>303</strong>. L'opzione $3030$ verrebbe subito dopo, ma non è la prima.",
                "<strong>Metodo generale:</strong> per una funzione ricorsiva che stampa e poi richiama sé stessa, disegna l'albero delle chiamate: il nodo viene stampato prima di scendere nei figli. Quando un ramo si interrompe, risali al nodo padre e prosegui con il suo figlio successivo. Per gli studenti: dopo aver finito un numero, si risale e si prova ad aumentare l'ultima cifra del numero precedente. <em>Per approfondire: si chiama 'visita in profondità' (DFS).</em>"
            ],
            answer: "303"
        },
        {
            id: "12",
            title: "Contatore a Passi di 5 con 12 Giri",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Analisi di Ciclo con Limite Massimo",
            descName: "Capire fino a dove arriva k (al massimo 60, a passi di 5) e quali n coincidono con k",
            problem: "increase(n): k parte da 0; per 12 volte, se k < n allora k += 5. Per quanti valori di n il risultato è uguale a n?",
            fullText: `<strong>Testo integrale e Codice:</strong><br>Considera la seguente funzione, che prende come argomento un intero <strong>positivo</strong> <code>n</code> e ritorna un intero:
<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function increase(n: integer) &rarr; integer
    variable k: integer
    k &larr; 0
    for i in [0 &hellip; 12) do
        if k &lt; n then
            k &larr; k + 5
        end if
    end for
    return k
end function</pre><em>Per quanti valori di</em> <code>n</code> <em>si ha che</em> <code>increase(n)</code> <em>è uguale a</em> <code>n</code><em>?</em><br>• <strong>Opzioni:</strong> <code>12</code> | <code>Infiniti</code> | <code>5</code> | <code>60</code> | <code>1</code>`,
            classification: "Analisi di un ciclo con numero fisso di giri: $k$ cresce a passi di $5$ fino a raggiungere $n$, ma non oltre $12$ passi.",
            logic: "$k$ può assumere solo i valori $0, 5, 10, \\dots, 60$. Si ferma esattamente su $n$ solo se $n$ è un multiplo di $5$ e $n \\le 60$.",
            steps: [
                "Il ciclo gira $12$ volte; a ogni giro, se $k < n$, $k$ aumenta di $5$. Quindi $k$ arriva al massimo a $12 \\times 5 = 60$.",
                "Se $n$ è multiplo di $5$ e $n \\le 60$, $k$ arriva esattamente a $n$ e poi smette di salire (la condizione $k < n$ diventa falsa): il risultato è $n$.",
                "Se $n$ non è multiplo di $5$, $k$ salta oltre $n$ (per $n = 7$ si arriva a $10$) e il risultato è diverso da $n$. Se $n > 60$, i $12$ giri non bastano e si ottiene $60 < n$.",
                "I valori buoni sono $5, 10, 15, \\dots, 60$, cioè $5 \\times 1, 5 \\times 2, \\dots, 5 \\times 12$: sono $12$.",
                "<strong>Metodo generale:</strong> quando un ciclo ripete un'azione un numero fisso di volte, chiediti dove arriva al massimo la variabile (qui $60$) e a quali passi procede (qui $5$). I valori di $n$ per cui il risultato coincide con $n$ sono quelli 'raggiungibili' con quei passi, entro il limite massimo. Scrivi la sequenza $5, 10, 15, \\dots$ e conta i termini fino al limite. <em>Per approfondire: è l'analisi di un ciclo con 'iterazioni limitate'.</em>"
            ],
            answer: "12"
        },
        {
            id: "13.1",
            title: "Barrette di Cioccolato e Maxi Barretta",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Selezione dei k Elementi più Grandi (Greedy)",
            descName: "Capire che il fratello prende sempre la scatola con la maxi barretta e scegliere per sé le 5 barrette normali più pesanti",
            problem: "9 barrette (23, 10, 31, 8, 41, 31, 38, 29, 60) più una maxi barretta da 2022 in due scatole da 5. Il fratello prende la scatola più pesante. Quanto pesa la scatola che resta a te, scegliendo la distribuzione migliore?",
            fullText: `<strong>Testo integrale:</strong><br>Hai comprato $9$ barrette di cioccolato, i cui pesi (in una certa unità di misura) sono i seguenti: $23, 10, 31, 8, 41, 31, 38, 29, 60$. Come premio per il tuo acquisto ingente, ti è stata offerta in regalo una maxi barretta di peso $2022$ (nella stessa unità di misura).<br>Vuoi distribuire le $10$ barrette in due scatole, in modo che ci siano <strong>esattamente</strong> $5$ barrette per scatola. Poi darai una scatola a tuo fratello e terrai l'altra per te. Sai che tuo fratello sceglierà sicuramente la scatola con barrette di peso totale maggiore (se i pesi delle due scatole sono uguali, ne sceglie una qualunque). Ovviamente, vorresti tenere per te il <strong>massimo peso</strong> possibile.<br><em>Se scegli la distribuzione migliore, qual è il peso totale delle barrette di cioccolato nella <strong>scatola che resta a te</strong>?</em> (Risposta aperta numerica).`,
            classification: "Scelta dei $5$ elementi più grandi tra $9$ (algoritmo greedy), dopo aver osservato che la maxi barretta decide quale scatola va al fratello.",
            logic: "La maxi barretta ($2022$) pesa più di qualunque insieme di $5$ barrette normali (al massimo $201$), quindi la scatola che la contiene va sempre al fratello. A te resta una scatola di $5$ barrette normali: conviene scegliere le $5$ più pesanti.",
            steps: [
                "Le $9$ barrette normali pesano in tutto $271$, quindi $5$ di loro pesano molto meno di $2022$. La scatola con la maxi barretta è sempre la più pesante: la prende tuo fratello.",
                "A te resta una scatola con $5$ barrette normali. Per averne il peso massimo scegli le $5$ più pesanti: $60, 41, 38, 31, 31$.",
                "$60 + 41 + 38 + 31 + 31 = 201$. L'altra scatola ha la maxi barretta più $29, 23, 10, 8$, cioè $2022 + 70 = 2092$.",
                "<strong>Metodo generale:</strong> quando un valore è così grande da dominare tutti i confronti, capisci subito quale scatola andrà all'altro giocatore: il problema si riduce a scegliere i $k$ elementi più grandi. Ordina i pesi dal più grande al più piccolo e somma i primi $k$. <em>Per approfondire: è un ragionamento 'greedy' (golosa) con ordinamento.</em>"
            ],
            answer: "201"
        },
        {
            id: "13.2",
            title: "Maxi Barretta: Quanto Posso Mangiarne",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Ottimizzazione & Greedy",
            techName: "Condizione di Confine (Parità tra le Due Scatole)",
            descName: "Trovare il peso minimo della maxi barretta che mantiene la stessa risposta: la scatola con la maxi barretta deve pesare almeno 201",
            problem: "Mangi un pezzo della maxi barretta da 2022 senza cambiare la risposta del quesito 13.1. Qual è il massimo peso del pezzo?",
            fullText: `<strong>Testo integrale:</strong><br>Tuttavia, prima di distribuire le barrette ti viene voglia di cioccolato, e decidi di mangiare un pezzo della maxi barretta di peso $2022$. Per non destare sospetti, vuoi che la risposta alla domanda 1 (quesito 13.1) rimanga la stessa anche dopo aver mangiato parte della maxi barretta.<br><em>Qual è il <strong>massimo peso</strong> di un pezzo di maxi barretta che puoi mangiare senza che la risposta alla domanda precedente cambi?</em> (Risposta aperta numerica).`,
            classification: "Ricerca del valore di confine: la risposta resta $201$ finché la scatola con la maxi barretta pesa almeno quanto la scatola delle $5$ barrette più pesanti.",
            logic: "Se la maxi barretta pesa $w$, la scatola che la contiene pesa $w$ più le $4$ barrette più leggere ($29 + 23 + 10 + 8 = 70$). Per mantenere la risposta $201$ serve $w + 70 \\ge 201$, cioè $w \\ge 131$.",
            steps: [
                "Tieni per te le $5$ barrette più pesanti ($201$) e lascia a tuo fratello la maxi barretta di peso $w$ con le $4$ barrette più leggere ($29, 23, 10, 8$): $w + 70$.",
                "Perché a te resti $201$ serve che la scatola del fratello sia la più pesante (o uguale): $w + 70 \\ge 201$, quindi $w \\ge 131$. Con $w = 131$ le due scatole pesano entrambe $201$ e va bene.",
                "Con $w = 130$ il peso totale è $401$ e la scatola più leggera può pesare al massimo $200$: la risposta cambia. Quindi il peso minimo da lasciare è $131$.",
                "Il pezzo più grande che puoi mangiare è $2022 - 131 = 1891$.",
                "<strong>Metodo generale:</strong> per capire 'fino a dove' una risposta resta valida, cerca il valore di confine in cui le due scatole pesano uguale: scrivi la condizione, ricava il valore minimo e controlla anche il caso appena sotto per verificare che la risposta cambi davvero. <em>Per approfondire: è un'analisi del 'caso limite'.</em>"
            ],
            answer: "1891"
        },
        {
            id: "14.1",
            title: "Piazze di Remontagna (Solo Vie)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Grafi & Percorsi",
            techName: "Componenti Connesse di un Grafo",
            descName: "Tenere solo le strade rosse, raggruppare le piazze collegate e contare le coppie in ogni gruppo con k×(k−1)/2",
            problem: "10 piazze (A–J) con tre tipi di strade: vie (rosse), viali (verdi), sentieri (blu). Quante coppie di piazze distinte sono raggiungibili usando solo vie?",
            fullText: `<strong>Testo integrale:</strong><br>La città di Remontagna ha $10$ piazze collegate da strade a doppio senso.<br>Nella figura qui sotto, le piazze sono rappresentate da cerchi. A ciascuna piazza è associata una lettera dell'alfabeto da A a J, in modo univoco.<br>Le strade sono di tre tipi:<br>• <em>vie</em>, evidenziate in linea continua rossa nella figura;<br>• <em>viali</em>, evidenziati in doppia linea verde nella figura;<br>• <em>sentieri</em>, evidenziati in linea tratteggiata blu nella figura.<br><em>Quante sono le coppie di piazze <strong>distinte</strong> che sono raggiungibili l'una dall'altra <strong>usando solo vie</strong> (strade in linea continua rossa)? Le coppie si intendono <strong>non ordinate</strong>: ad esempio, le coppie (A, B) e (B, A) vanno contate una sola volta.</em> (Risposta aperta numerica).`,
            classification: "Conteggio delle coppie di nodi nella stessa componente connessa del grafo che contiene solo le strade di un tipo.",
            logic: "Si cancellano le strade verdi e blu. Le piazze si dividono in gruppi collegati dalle sole vie: un gruppo con $k$ piazze contribuisce con $k(k-1)/2$ coppie.",
            steps: [
                "Le vie (rosse) sono: A–B, B–I, I–J, C–D, G–H, H–E, G–F, F–E.",
                "Con le sole vie le piazze formano $3$ gruppi: $\\{A, B, I, J\\}$, $\\{C, D\\}$ e $\\{G, H, E, F\\}$. Le piazze sono $4 + 2 + 4 = 10$: nessuna è rimasta fuori.",
                "Coppie per gruppo: $4 \\times 3 / 2 = 6$ per il primo, $1$ per il secondo, $4 \\times 3 / 2 = 6$ per il terzo. Totale: $6 + 1 + 6 = 13$.",
                "<strong>Metodo generale:</strong> per le domande 'quali piazze sono raggiungibili usando solo un tipo di strada', cancella tutte le strade degli altri tipi e guarda i pezzi di grafo che restano. Se un gruppo ha $k$ piazze, contribuisce con $k(k-1)/2$ coppie: somma i contributi di tutti i gruppi. <em>Per approfondire: i gruppi si chiamano 'componenti connesse' e si trovano con una visita del grafo (DFS o BFS).</em>"
            ],
            answer: "13"
        },
        {
            id: "14.2",
            title: "Bel Percorso a Coppie di Strade Uguali",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Grafi & Percorsi",
            techName: "Grafo dei Passi Doppi (Componenti Connesse)",
            descName: "Costruire un nuovo grafo dove ogni 'passo doppio' (due strade dello stesso tipo) è una strada, poi contare le coppie raggiungibili",
            problem: "Un bel percorso ha un numero pari di strade e ogni coppia consecutiva (1ª-2ª, 3ª-4ª, ...) è dello stesso tipo. Quante coppie di piazze distinte sono collegate da un bel percorso?",
            fullText: `<strong>Testo integrale:</strong><br>Un <em>bel percorso</em> è un percorso formato da un numero <strong>pari</strong> di strade con la seguente proprietà: le prime due strade sono dello stesso tipo; la terza e la quarta strada sono dello stesso tipo; e così via, fino alle ultime due strade che sono anch'esse dello stesso tipo. Nota che un <em>bel percorso</em> può passare più volte per alcune strade e piazze.<br>Ad esempio, un bel percorso è <code>JDEBC</code>, ovvero quello che parte dalla piazza J, passa per le piazze D, E, B e arriva alla piazza C. Infatti passa per $4$ strade, delle quali le prime due sono sentieri e le ultime due sono viali.<br>Al contrario, <code>GABIE</code> <strong>non</strong> è un bel percorso, poiché le prime due strade non sono dello stesso tipo.<br><em>Quante sono le coppie di piazze <strong>distinte</strong> che si possono raggiungere l'una dall'altra attraverso un bel percorso? Anche in questo caso, indendiamo le coppie come <strong>non ordinate</strong>. Stavolta si possono usare tutti i tipi di strade.</em> (Risposta aperta numerica, sulla stessa città del quesito 14.1).`,
            classification: "Si costruisce un nuovo grafo in cui due piazze sono collegate se si può passare dall'una all'altra con due strade dello stesso tipo; poi si contano le coppie nelle componenti connesse.",
            logic: "Un bel percorso è una sequenza di 'passi doppi', ognuno fatto da due strade dello stesso tipo. Basta collegare le piazze raggiungibili con un passo doppio e contare le coppie nei gruppi che si formano.",
            steps: [
                "Strade per tipo. Vie (rosse): A–B, B–I, I–J, C–D, G–H, H–E, G–F, F–E. Viali (verdi): A–F, B–E, B–C, C–J. Sentieri (blu): A–G, B–H, I–E, J–D, E–D. L'esempio $JDEBC$ torna: $J$–$D$ e $D$–$E$ sono sentieri, $E$–$B$ e $B$–$C$ sono viali.",
                "Passi doppi che portano a una piazza diversa. Vie: A–I (via B), B–J (via I), G–E (via H o F), H–F (via G o E). Viali: E–C (via B), B–J (via C). Sentieri: I–D (via E), E–J (via D). Un passo doppio può anche tornare indietro sulla stessa strada, ma non cambia piazza.",
                "Con questi collegamenti le piazze si dividono in $3$ gruppi: $\\{A, I, D\\}$, $\\{H, F\\}$ e $\\{B, J, E, C, G\\}$. Le coppie sono $3 + 1 + 10 = 14$.",
                "<strong>Metodo generale:</strong> quando un percorso è fatto di 'blocchi' con una regola (qui due strade dello stesso tipo), costruisci un nuovo grafo dove ogni blocco è una strada singola. Per ogni piazza di mezzo guarda le strade dello stesso tipo che vi arrivano e collega tra loro i due estremi. Poi conta le coppie con $k(k-1)/2$ in ogni gruppo, come nel quesito 14.1. <em>Per approfondire: è una 'trasformazione del grafo' seguita dalle componenti connesse.</em>"
            ],
            answer: "14"
        },
        {
            id: "15.1",
            title: "Intervalli con Differenza Limitata",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Array & Sequenze",
            techName: "Finestra Scorrevole (Sliding Window)",
            descName: "Far crescere un pezzo della fila finché massimo meno minimo resta entro il limite, provando da ogni punto di partenza",
            problem: "12 numeri distinti tra 1 e 1000. L_k è la massima lunghezza di un intervallo (numeri consecutivi) con max − min ≤ k. Quanto vale L_551?",
            fullText: `<strong>Testo integrale:</strong><br>Considera la seguente sequenza formata da $12$ numeri interi distinti compresi tra $1$ e $1000$:<br><code>546, 764, 235, 872, 954, 23, 241, 891, 754, 345, 658, 812</code><br>Un <em>intervallo</em> è una sequenza di numeri consecutivi nella sequenza data (formata da almeno un numero). Dato un intervallo $J$, indichiamo con $\\max(J)$ e $\\min(J)$, rispettivamente, il massimo e minimo valore di $J$. Ad esempio, se $J = [872, 954, 23, 241]$ (l'intervallo dal quarto al settimo numero) si ha $\\max(J) = 954$ e $\\min(J) = 23$.<br>Per ogni $k = 0, \\dots, 1000$, chiamiamo $L_k$ la <strong>massima</strong> lunghezza di un intervallo $J$ tale che $\\max(J) - \\min(J) \\le k$. Nota che $J$ può essere formato anche da un solo numero, nel qual caso $\\max(J) = \\min(J)$.<br><em>Quanto vale $L_{551}$?</em> (Risposta aperta numerica).`,
            classification: "Massima lunghezza di un intervallo con differenza tra massimo e minimo limitata: tecnica della finestra scorrevole.",
            logic: "Per ogni punto di partenza si allunga l'intervallo verso destra finché (massimo − minimo) supera $551$; si tiene la lunghezza più grande trovata.",
            steps: [
                "Partendo da $891$: $891$ (spread $0$), $891, 754$ ($137$), $891, 754, 345$ ($546$), $+658$ ($546$), $+812$ ($546$). Sono $5$ numeri, fine della fila. Aggiungere a sinistra il $241$ darebbe $891 - 241 = 650 > 551$.",
                "Dagli altri punti di partenza si trova: $546 \\to 3$, $764 \\to 2$, $235 \\to 1$, $872 \\to 2$, $954 \\to 1$, $23 \\to 2$, $241 \\to 1$, $754 \\to 4$, $345 \\to 3$, $658 \\to 2$, $812 \\to 1$.",
                "Il massimo è $5$. Con $6$ numeri nessuna finestra funziona: ognuna contiene due valori troppo lontani (ad esempio $23$ e $954$, oppure $241$ e $891$).",
                "<strong>Metodo generale:</strong> per trovare l'intervallo più lungo con 'massimo − minimo ≤ k', fai crescere un pezzo della fila finché la differenza resta nel limite. Quando la supera, fai avanzare il lato sinistro finché torna dentro il limite. Ricorda la lunghezza maggiore trovata. Con pochi numeri puoi anche provare a mano tutti i punti di partenza. <em>Per approfondire: è la tecnica della 'finestra scorrevole' (sliding window).</em>"
            ],
            answer: "5"
        },
        {
            id: "15.2",
            title: "Quanti Valori Diversi Assume L_k",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Array & Sequenze",
            techName: "Funzione a Gradini (Soglia di k per Ogni Lunghezza)",
            descName: "Per ogni lunghezza cercare il k minimo che la rende possibile e contare le soglie diverse",
            problem: "Con la stessa sequenza del quesito 15.1, quanti numeri distinti compaiono tra L_0, L_1, ..., L_1000?",
            fullText: `<strong>Testo integrale:</strong><br>Immagina di scrivere su un foglio i numeri $L_0, L_1, \\dots, L_{1000}$ (definiti nel quesito 15.1, con la sequenza <code>546, 764, 235, 872, 954, 23, 241, 891, 754, 345, 658, 812</code>).<br><em>Quanti numeri <strong>distinti</strong> compaiono sul foglio?</em> (Risposta aperta numerica).`,
            classification: "$L_k$ non diminuisce mai al crescere di $k$: si conta quante volte cambia valore, cioè quante soglie diverse ci sono.",
            logic: "Per ogni lunghezza $n$ si cerca il $k$ minimo che permette un intervallo lungo $n$ (lo spread del migliore). $L_k$ è la massima lunghezza la cui soglia non supera $k$: i valori diversi sono tanti quante le soglie diverse.",
            steps: [
                "Soglia minima di $k$ per ogni lunghezza $n$: $n=1 \\to 0$; $n=2 \\to 82$ ($872, 954$); $n=3 \\to 409$; $n=4 \\to 467$; $n=5 \\to 546$; $n=6 \\to 650$; $n=7 \\to 868$; $n=8, 9, 10, 11, 12 \\to 931$.",
                "Esempio: per $k = 551$ valgono le soglie fino a $546$, quindi $L_{551} = 5$. Per $k = 700$ si arriva a $6$. Per $k \\ge 931$ si ottiene $12$.",
                "Le lunghezze da $8$ a $12$ hanno tutte soglia $931$: ogni gruppo di $8$ o più numeri consecutivi contiene sia $954$ sia $23$, che sono vicini nella fila, e $954 - 23 = 931$. Quindi $L_k$ passa direttamente da $7$ a $12$.",
                "I valori assunti da $L_k$ sono $1, 2, 3, 4, 5, 6, 7, 12$: <strong>8</strong> valori diversi.",
                "<strong>Metodo generale:</strong> quando una grandezza dipende da un parametro $k$ e non diminuisce mai, conta le 'soglie' in cui cambia valore invece di provare ogni $k$. Per ogni lunghezza trova il $k$ minimo che la rende possibile; poi cerca i 'salti': qui $954$ e $23$, molto distanti ma vicini nella fila, bloccano le lunghezze da $8$ a $11$. <em>Per approfondire: è una 'funzione a gradini' (monotona).</em>"
            ],
            answer: "8"
        },
        {
            id: "16.1",
            title: "Rettangoli Interessanti (al Massimo 5 Caselle)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Geometria & Griglie",
            techName: "Enumerazione di Sotto-rettangoli con Massimo ≤ N + 1",
            descName: "Partire dall'1 e allargare il rettangolo di una riga o colonna alla volta controllando che il numero più grande sia al massimo N + 1",
            problem: "Tabella 8×8 con i numeri da 1 a 64. Un rettangolo di N caselle è interessante se contiene tutti i numeri da 1 a N+1 tranne uno. Quanti sono quelli con al massimo 5 caselle?",
            fullText: `<strong>Testo integrale:</strong><br>Ti viene data la tabella $8 \\times 8$ mostrata sotto, che contiene tutti i numeri interi da $1$ a $64$.<br>Un <em>rettangolo</em> è una sotto-tabella ottenuta intersecando un insieme di righe consecutive e un insieme di colonne consecutive. Nota che anche una singola casella è un rettangolo. Diciamo che un rettangolo è <em>interessante</em> se, detto $N$ il numero di caselle da cui è formato, esso contiene tutti i numeri da $1$ a $N + 1$, <strong>tranne uno</strong>.<br>Ad esempio, il rettangolo evidenziato nella seconda figura è interessante: esso è formato da $N = 6$ caselle e contiene i numeri $1, 2, 3, 4, 6, 7$, ovvero tutti i numeri tra $1$ e $N + 1 = 7$ tranne il $5$.<br><em>Quanti sono i rettangoli interessanti formati da <strong>al massimo</strong> $5$ caselle?</em> (Risposta aperta numerica).`,
            classification: "Enumerazione dei sotto-rettangoli: dato che i numeri sono tutti diversi, un rettangolo di $N$ caselle è interessante se il suo numero più grande è al massimo $N + 1$.",
            logic: "I numeri della tabella sono tutti distinti: $N$ numeri distinti, tutti compresi tra $1$ e $N + 1$, sono proprio i numeri da $1$ a $N + 1$ senza uno. Quindi basta controllare il massimo.",
            steps: [
                "Controllo semplice: un rettangolo con $N$ caselle è interessante se il suo numero più grande è $\\le N + 1$ (i numeri sono tutti diversi).",
                "I numeri piccoli stanno attorno all'$1$ (riga $6$, colonna $4$). Partendo da lì, i rettangoli interessanti con $N \\le 5$ sono $6$: $[1]$ (riga 6, colonna 4), $[2]$ (riga 6, colonna 3), $[2, 1]$, $[1; 3]$ (righe 6–7, colonna 4), $[2, 1, 4]$ (riga 6, colonne 3–5) e $[5, 2, 1, 4]$ (riga 6, colonne 2–5).",
                "Ad esempio $[2]$ è interessante: $N = 1$, contiene i numeri tra $1$ e $2$ tranne l'$1$. $[1; 3]$ ($N = 2$) contiene $1$ e $3$: tutti i numeri tra $1$ e $3$ tranne il $2$.",
                "Risultato: <strong>6</strong> rettangoli (verificato anche provando tutti i $1296$ rettangoli possibili con un programma).",
                "<strong>Metodo generale:</strong> provare tutti i rettangoli a mano è troppo lungo. Sfrutta la struttura della tabella: parti dall'$1$ e allarga il rettangolo di una riga o colonna alla volta, controllando che il numero più grande sia al massimo $N + 1$. Quando la regola si rompe, allargare ancora non aiuta. <em>Per approfondire: è una 'enumerazione' limitata dalla struttura dei dati (si potano i casi inutili).</em>"
            ],
            answer: "6"
        },
        {
            id: "16.2",
            title: "Rettangoli Interessanti (almeno 6 Caselle)",
            section: "Sezione 3: Algoritmico (risposta aperta)",
            category: "Geometria & Griglie",
            techName: "Enumerazione di Sotto-rettangoli con Massimo ≤ N + 1",
            descName: "Con la stessa tabella, contare i rettangoli interessanti che crescono attorno all'1 e hanno 6 caselle o più",
            problem: "Stessa tabella 8×8 del quesito 16.1. Quanti sono i rettangoli interessanti formati da almeno 6 caselle?",
            fullText: `<strong>Testo integrale:</strong><br>(Stessa tabella $8 \\times 8$ e stessa definizione di <em>rettangolo interessante</em> del quesito 16.1.)<br><em>Quanti sono i rettangoli interessanti formati da <strong>almeno</strong> $6$ caselle?</em> (Risposta aperta numerica).`,
            classification: "Stessa enumerazione del quesito 16.1, ora per $N \\ge 6$.",
            logic: "Gli $11$ rettangoli interessanti con almeno $6$ caselle sono 'annidati' attorno all'$1$: ognuno contiene il precedente e si ottiene aggiungendo una riga o una colonna.",
            steps: [
                "Si parte dal rettangolo evidenziato nella figura ($N = 6$: righe 6–7, colonne 3–5) e si allarga di una riga o una colonna alla volta, controllando che il massimo sia $\\le N + 1$.",
                "I rettangoli sono: $N = 6$ (righe 6–7, colonne 3–5), $8$ (righe 6–7, colonne 2–5), $12$ (righe 5–7, colonne 2–5), $16$ (righe 4–7, colonne 2–5), $24$ (righe 4–7, colonne 2–7), $28$ (righe 4–7, colonne 1–7), $35$ (righe 4–8, colonne 1–7), $42$ (righe 3–8, colonne 1–7), $48$ (righe 3–8, colonne 1–8), $56$ (righe 2–8, colonne 1–8) e $64$ (tutta la tabella).",
                "Sono $11$ rettangoli. In totale con il quesito 16.1 i rettangoli interessanti sono $6 + 11 = 17$.",
                "<strong>Metodo generale:</strong> come nel quesito 16.1: parti dall'$1$ e allarga il rettangolo di una riga o colonna alla volta, tenendo solo quelli in cui il numero più grande è al massimo $N + 1$. I rettangoli 'a bocciolo' attorno all'$1$ si contano senza passare in rassegna tutti i $1296$ possibili. <em>Per approfondire: è un'enumerazione con potatura.</em>"
            ],
            answer: "11"
        }
    ]
};
