window.ALGOSOLVER_EDITIONS = window.ALGOSOLVER_EDITIONS || {};

window.ALGOSOLVER_EDITIONS["2024"] = {
    year: "2024",
    title: "Olinfo / Fibonacci 2024",
    subtitle: "Selezione Scolastica & Allenamento 2024",
    file: "olinfo-2024.html",
    storageKey: "algosolver_questions_2024_v4",
    accent: "emerald",
    description: "20 quesiti completi con focus su combinatoria discreta, programmazione dinamica su cammino, invarianza XOR su griglie 4×4, distanza di Manhattan, grafi di Olinfolandia e analisi di algoritmi.",
    highlights: ["Combinatoria & Binomiali", "Programmazione Dinamica", "Invariante XOR Griglie", "Distanza di Manhattan"],
    questions: [
        {
            id: "1.1",
            title: "Riduzione a Zero con 10^k o b (Caso Grande)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Aritmetica & Greedy",
            techName: "Cammino Minimo su Grafo Aritmetico (10^k e b)",
            descName: "Togliere il blocco b più grande possibile e poi ridurre le singole cifre una a una",
            problem: "Hai due numeri a e b. Puoi diminuire a di 10^k (per qualche intero k >= 0) oppure diminuire a di b. Se a = 7198 e b = 2691, quante mosse servono al minimo per rendere a = 0?",
            fullText: `<strong>Testo integrale:</strong><br>Hai due numeri $a$ e $b$, puoi fare due tipi di operazioni: diminuire $a$ di $10^k$ ($1, 10, 100, 1000, \\dots$) oppure diminuire $a$ di $b$. <em>Se $a = 7198$ e $b = 2691$, quante mosse servono al minimo per rendere $a = 0$?</em> (Risposta aperta numerica).`,
            classification: "Cammino minimo su grafo degli stati aritmetici.",
            logic: "Sottrarre potenze di $10$ equivale a ridurre le singole cifre decimali al costo della somma delle sue cifre. Testiamo i possibili multipli $m \\cdot b \\le a$ calcolando $m + \\text{sommaCifre}(a - m \\cdot b)$.",
            steps: [
                "$m = 0$: $7198 \\to 7 + 1 + 9 + 8 = 25$ mosse.",
                "$m = 1$: $7198 - 2691 = 4507 \\to 1 + (4 + 5 + 0 + 7) = 17$ mosse.",
                "$m = 2$: $7198 - 5382 = 1816 \\to 2 + (1 + 8 + 1 + 6) = 18$ mosse. Minimo assoluto: $17$."
            ],
            answer: "17"
        },
        {
            id: "1.2",
            title: "Riduzione a Zero con 10^k o b (Caso Piccolo)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Aritmetica & Greedy",
            techName: "Programmazione Dinamica / Resto Modulare",
            descName: "Combinare salti di 1000 e 100 con multipli esatti del passo fisso b = 19",
            problem: "Se invece a = 7198 e b = 19, quante mosse servono al minimo per rendere a = 0?",
            fullText: `<strong>Testo integrale:</strong><br><em>Se invece $a = 7198$ e $b = 19$, quante mosse servono al minimo per rendere $a = 0$?</em> (Risposta aperta numerica).`,
            classification: "Programmazione Dinamica / Cammino Minimo aritmetico con passo $b = 19$.",
            logic: "Combiniamo sottrazioni grandi di $10^k$ con multipli esatti di $b$ per azzerare il resto nel minor numero di passi.",
            steps: [
                "Partiamo da $7198$: con $7$ sottrazioni da $1000$ scendiamo a $198$ ($7$ mosse).",
                "Con $1$ sottrazione da $100$ scendiamo a $98$ ($1$ mossa).",
                "Con $5$ sottrazioni da $19$ ($5 \\times 19 = 95$) scendiamo a $3$, poi $3$ mosse da $1$: totale $7 + 1 + 5 + 3 = 16$ mosse."
            ],
            answer: "16"
        },
        {
            id: "2.1",
            title: "Segmenti Lunghi 1 su Linea 0–25",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Combinatoria & Conteggio",
            techName: "Combinazioni Semplici & Coefficiente Binomiale",
            descName: "Scegliere 2 posizioni distinte tra le 25 disponibili senza contare l'ordine",
            problem: "Hai davanti a te una linea di coordinate da 0 a 25. Vuoi disegnare 2 segmenti lunghi 1 (a coordinate intere) in modo che non si sovrappongano (possono toccarsi alle estremità). In quanti modi puoi farlo?",
            fullText: `<strong>Testo integrale:</strong><br>Hai davanti a te una linea di coordinate da $0$ a $25$. Vuoi disegnare $2$ segmenti lunghi $1$ (a coordinate intere) su questa linea, in modo che non si sovrappongano (ma possono toccarsi alle estremità).<br><em>In quanti modi puoi farlo?</em><br>• <strong>Opzioni:</strong> <code>50</code> | <code>625</code> | <code>312</code> | <code>325</code> | <code>300</code>`,
            classification: "Conteggio combinatorio: scelta di $2$ sotto-intervalli unitari disgiunti tra $25$ disponibili.",
            logic: "Su una linea da $0$ a $N$ ci sono $N$ segmenti elementari di lunghezza $1$. Poiché due segmenti diversi di lunghezza $1$ non possono mai sovrapporsi se non coincidendo, basta contare quante coppie diverse si possono scegliere tramite il <strong>coefficiente binomiale</strong> $\\binom{N}{2} = \\frac{N(N-1)}{2}$.",
            steps: [
                "Individuiamo i segmenti unitari possibili: $[0,1], [1,2], \\dots, [24,25]$, in totale $25$ posizioni.",
                "Dobbiamo scegliere $2$ posizioni distinte senza contare l'ordine.",
                "Applichiamo $\\binom{25}{2} = \\frac{25 \\times 24}{2} = 300$."
            ],
            answer: "300"
        },
        {
            id: "2.2",
            title: "Segmenti Lunghi 2 su Linea 0–25",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Combinatoria & Conteggio",
            techName: "Combinazioni con Vincolo di Distanza",
            descName: "Scegliere 2 posizioni lasciando almeno 1 spazio vuoto in mezzo per non sovrapporle",
            problem: "In quanti modi puoi disegnare 2 segmenti lunghi 2 (a coordinate intere) su questa linea da 0 a 25, in modo che non si sovrappongano (ma possono toccarsi alle estremità)?",
            fullText: `<strong>Testo integrale:</strong><br><em>In quanti modi puoi disegnare $2$ segmenti lunghi $2$ (a coordinate intere) su questa linea, in modo che non si sovrappongano (ma possono toccarsi alle estremità)?</em> Ad esempio $[4,6]$ e $[5,7]$ è un modo <strong>non</strong> valido dato che i segmenti si sovrappongono.<br>• <strong>Opzioni:</strong> <code>312</code> | <code>253</code> | <code>231</code> | <code>50</code> | <code>325</code>`,
            classification: "Conteggio combinatorio di sotto-intervalli disgiunti di lunghezza $L = 2$ su $[0, 25]$.",
            logic: "Un segmento lungo $L$ su una linea $[0, N]$ ha $N - L + 1$ posizioni iniziali valide. Affinché due segmenti non si sovrappongano, deve valere $x_2 \\ge x_1 + L$, riducendo il conteggio a $\\binom{N - 2L + 2}{2}$.",
            steps: [
                "Le posizioni iniziali valide per un singolo segmento lungo $2$ vanno da $0$ a $23$ ($24$ posizioni).",
                "Escludendo le coppie con inizio consecutivo ($x_2 = x_1 + 1$), usiamo $\\binom{23}{2} = \\frac{23 \\times 22}{2}$.",
                "Calcoliamo: $\\frac{23 \\times 22}{2} = 253$."
            ],
            answer: "253"
        },
        {
            id: "3.1",
            title: "Quaderni di Elia (Valori Binari 0/1)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Programmazione Dinamica",
            techName: "Maximum Independent Set su Cammino (Pesi 0/1)",
            descName: "Prendere la metà arrotondata per eccesso di ogni blocco contiguo di 1",
            problem: "Elia ha una fila di quaderni con valori 0 e 1. Vuole comprare alcuni di essi senza mai prenderne 2 adiacenti. Qual è la somma massima per [0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0]?",
            fullText: `<strong>Testo integrale:</strong><br>Elia non vuole comprare $2$ quaderni che si trovano vicini. <em>Qual è la massima somma dei valori dei quaderni che può comprare</em> per la lista <code>[0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0]</code>? (Risposta aperta numerica).`,
            classification: "Maximum Weight Independent Set su grafo cammino con pesi in $\\{0, 1\\}$.",
            logic: "Gli zeri separano la sequenza in blocchi contigui di $1$: da un blocco lungo $L$ si prendono al massimo $\\lceil L / 2 \\rceil$ elementi.",
            steps: [
                "Blocchi di <code>1</code>: <code>[1, 1, 1]</code> ($L=3$), <code>[1]</code> ($L=1$), <code>[1, 1, 1, 1]</code> ($L=4$).",
                "Contributo massimo: $\\lceil 3/2 \\rceil + \\lceil 1/2 \\rceil + \\lceil 4/2 \\rceil = 2 + 1 + 2 = 5$."
            ],
            answer: "5"
        },
        {
            id: "3.2",
            title: "Quaderni di Elia (Valori Generali)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Programmazione Dinamica",
            techName: "Programmazione Dinamica Lineare 1D (House Robber)",
            descName: "Scegliere il massimo tra 'salto questo quaderno' e 'lo prendo + il meglio di due posti fa'",
            problem: "Quale sarebbe invece la massima somma senza prendere 2 quaderni adiacenti se i valori fossero [10, 9, 0, 18, 19, 6, 2, 6, 3, 17, 14, 12, 2, 3]?",
            fullText: `<strong>Testo integrale:</strong><br><em>Quale sarebbe invece la massima somma se i valori fossero questi?</em><br><code>[10, 9, 0, 18, 19, 6, 2, 6, 3, 17, 14, 12, 2, 3]</code> (Risposta aperta numerica).`,
            classification: "Programmazione Dinamica Lineare 1D ($dp[i] = \\max(dp[i-1], dp[i-2] + v[i])$).",
            logic: "Ad ogni passo decidiamo se saltare il quaderno corrente mantenendo $dp[i-1]$ oppure prenderlo sommandolo a $dp[i-2]$.",
            steps: [
                "Sequenza $dp$: $[10, 10, 10, 28, 29, 34, 34, 40, 40, 57, 57, 69, 69, 72]$ — attenzione: controlliamo ogni coppia!",
                "Scelta ottimale: $10 + 19 + 6 + 17 + 12 + 3 = 67$ ($10$ (idx 0), $19$ (idx 4), $6$ (idx 7), $17$ (idx 9), $12$ (idx 11), $3$ (idx 13))."
            ],
            answer: "67"
        },
        {
            id: "4.1",
            title: "Griglia Magica 4×4 (Solo Inversione Righe)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra Lineare & Bitwise",
            techName: "Spazio Vettoriale Binario F2 sulle Righe",
            descName: "Controllare che ogni riga sia identica oppure completamente opposta a quella iniziale",
            problem: "Griglia 4×4 bianca/nera. Puoi invertire tutte le celle di una riga (bianco <-> nero). Quali delle 7 griglie proposte puoi ottenere? Inserisci le cifre in ordine senza spazi.",
            fullText: `<strong>Testo integrale:</strong><br>Mentre andava a scuola, Francesco è inciampato su una griglia magica $4 \\times 4$ formata da caselle bianche e nere. Può invertire tutte le celle in una riga, facendo sì che le caselle nere diventino bianche e viceversa.<br><em>Quali delle seguenti griglie può ottenere se applica questa operazione in modo opportuno?</em>`,
            classification: "Spazio vettoriale su campo binario $\\mathbb{F}_2$ generato dalle sole operazioni di riga.",
            logic: "Invertire una riga sostituisce il vettore riga $r_i$ con il suo complemento $\\overline{r_i}$. Ogni riga della griglia finale deve quindi essere identica oppure completamente opposta a quella iniziale.",
            steps: [
                "Griglia iniziale: R1=<code>[0,1,1,0]</code>, R2=<code>[0,0,0,0]</code>, R3=<code>[0,0,1,0]</code>, R4=<code>[1,1,1,1]</code>.",
                "<strong>Griglia 3</strong> coincide esattamente con la griglia iniziale (0 inversioni); <strong>Griglia 6</strong> si ottiene invertendo la riga 3.",
                "Tutte le altre griglie alterano singole celle all'interno di una riga. Risposta: <code>36</code>."
            ],
            answer: "36"
        },
        {
            id: "4.2",
            title: "Griglia Magica 4×4 (Inversione Righe e Colonne)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra Lineare & Bitwise",
            techName: "Invariante di Parità su Sottomatrici 2×2 (XOR)",
            descName: "In ogni quadrato 2×2 il numero di caselle nere mantiene sempre la stessa parità",
            problem: "Il giorno dopo Francesco si accorge che può anche invertire una colonna della griglia. Sapendo quindi che può invertire sia righe che colonne, quali delle 7 griglie può ottenere?",
            fullText: `<strong>Testo integrale:</strong><br>Il giorno dopo Francesco si accorge che può anche invertire una colonna della griglia. <em>Sapendo quindi che può invertire sia righe che colonne, quali delle seguenti griglie può ottenere?</em>`,
            classification: "Invariante di parità sulle sottomatrici $2 \\times 2$ sotto inversioni di righe e colonne.",
            logic: "Invertire una riga o una colonna cambia contemporaneamente $2$ celle in ogni blocco $2 \\times 2$, lasciando invariato lo XOR di ogni sottomatrice $2 \\times 2$.",
            steps: [
                "Oltre alle griglie <strong>3</strong> e <strong>6</strong>, partendo dall'iniziale e invertendo le colonne 2 e 3 (ottenendo R1=<code>[0,0,0,0]</code>, R2=<code>[0,1,1,0]</code>, R3=<code>[0,1,0,0]</code>, R4=<code>[1,0,0,1]</code>) e poi invertendo R2, R3 e R4 si ottiene esattamente la <strong>Griglia 4</strong>.",
                "Le griglie 1, 2, 5 e 7 violano l'invariante di parità $2 \\times 2$. Risposta: <code>346</code>."
            ],
            answer: "346"
        },
        {
            id: "5.1",
            title: "Carlo la Cavalletta (Salti o Fermo)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra & Rappresentazione Binaria",
            techName: "Rappresentazione in Base 2 con Cifre {-1, 0, +1}",
            descName: "Sommare, sottrarre o saltare potenze di 2 per raggiungere tutti gli interi dell'intervallo",
            problem: "Carlo parte da 0. Per ogni k = 0, 1, ..., 16 può saltare avanti di 2^k, indietro di 2^k oppure stare fermo. Quanti interi x in [-2024, 2023] può raggiungere alla fine?",
            fullText: `<strong>Testo integrale:</strong><br><em>Carlo la cavalletta</em> parte da $0$ e per ogni $k = 0, 1, \\dots, 16$ sceglie se saltare avanti di $2^k$, indietro di $2^k$ oppure stare fermo. <em>In quanti interi $x$ tali che $-2024 \\le x \\le 2023$ può trovarsi alla fine?</em><br>• <strong>Opzioni:</strong> <code>4048</code> | <code>4047</code> | <code>2023</code> | <code>1349</code> | <code>2024</code>`,
            classification: "Rappresentazione numerica in base binaria con cifre $\\{-1, 0, +1\\}$.",
            logic: "Potendo anche stare fermo, Carlo può rappresentare in binario puro tutti gli interi tra $-(2^{17}-1)$ e $+(2^{17}-1)$, coprendo l'intero intervallo richiesto.",
            steps: [
                "Ogni intero positivo in $[0, 2023]$ e negativo in $[-2024, -1]$ è raggiungibile.",
                "Numero totale di interi nell'intervallo: $2023 - (-2024) + 1 = 4048$."
            ],
            answer: "4048"
        },
        {
            id: "5.2",
            title: "Carlo la Cavalletta (Mai Fermo)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra & Rappresentazione Binaria",
            techName: "Invariante di Parità su Somma di Potenze di 2",
            descName: "Al primo passo salta di 1 (dispari), poi sempre numeri pari: arriva solo su numeri dispari",
            problem: "Se invece Carlo non potesse mai stare fermo (deve sempre saltare +2^k o -2^k per k = 0..16), quanti interi in [-2024, 2023] potrebbe raggiungere?",
            fullText: `<strong>Testo integrale:</strong><br><em>Se invece Carlo non potesse mai stare fermo, quanti ne potrebbe raggiungere?</em><br>• <strong>Opzioni:</strong> <code>4048</code> | <code>2024</code> | <code>1349</code> | <code>4047</code> | <code>2023</code>`,
            classification: "Invariante di parità su combinazioni lineari di potenze di $2$.",
            logic: "Al passo $k = 0$ salta di $\\pm 1$ (dispari) e poi sempre di potenze pari $\\pm 2^k$: la posizione finale è sempre dispari.",
            steps: [
                "Nell'intervallo $[-2024, 2023]$ ci sono $4048$ interi consecutivi, metà pari e metà dispari.",
                "I numeri dispari raggiungibili sono $4048 / 2 = 2024$."
            ],
            answer: "2024"
        },
        {
            id: "6.1",
            title: "Percorso Pessimo A → B → C su Griglia 2136×2136",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Geometria & Griglie",
            techName: "Massimizzazione Distanza di Manhattan (Metrica L1)",
            descName: "Sommare i passi orizzontali e verticali tra A e B, poi tra B e C agli angoli opposti",
            problem: "Valerio sceglie tre punti distinti A, B, C su una griglia 2136 × 2136. Davide deve fare il percorso più corto possibile A → B → C solo in orizzontale e verticale. Qual è la lunghezza massima che Valerio può imporgli?",
            fullText: `<strong>Testo integrale:</strong><br>Valerio sceglie tre punti <strong>distinti</strong> $A, B$ e $C$ su una griglia $2136 \\times 2136$. Davide deve scegliere il percorso più corto possibile che parte dal punto $A$, attraversa il punto $B$ e termina nel punto $C$, composto solo da righe orizzontali e verticali.<br><em>Qual è la lunghezza del percorso più lungo che potrebbe dover scegliere Davide su una griglia $2136 \\times 2136$?</em><br>• <strong>Opzioni:</strong> <code>8543</code> | <code>5696</code> | <code>4272</code> | <code>8544</code> | <code>5340</code>`,
            classification: "Massimizzazione della somma di due distanze di Manhattan $d(A,B) + d(B,C)$ su un quadrato discreto $N \\times N$.",
            logic: "Su una griglia di lato $N$, la massima distanza di Manhattan tra due punti è $2N$. Poiché $A, B, C$ devono essere distinti, il massimo di $d(A,B) + d(B,C)$ si ottiene ponendo $A$ e $B$ su due vertici opposti ($2N$) e $C$ adiacente ad $A$ ($2N - 1$), per un totale di $4N - 1$.",
            steps: [
                "Mettiamo $A=(0,0)$ e $B=(2136, 2136)$, ottenendo $d(A,B) = 2136 + 2136 = 4272$.",
                "Poiché $A, B, C$ devono essere <strong>distinti</strong>, mettiamo $C=(1,0)$ subito accanto ad $A$.",
                "La distanza $d(B,C)$ vale $(2136 - 1) + 2136 = 4271$. Somma totale: $4272 + 4271 = 8543$."
            ],
            answer: "8543"
        },
        {
            id: "6.2",
            title: "Percorso con Ordine Ottimale su Griglia 2136×2136",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Geometria & Griglie",
            techName: "Min-Max TSP su 3 Punti in Metrica L1",
            descName: "Scegliere l'ordine migliore tra A, B e C per fare meno strada possibile nel caso peggiore",
            problem: "Valerio ora permette a Davide di scegliere l'ordine in cui attraversare i 3 punti A, B, C su una griglia 2136 × 2136 per rendere il percorso il più corto possibile. Qual è la massima lunghezza che Valerio riesce comunque a imporgli?",
            fullText: `<strong>Testo integrale:</strong><br>Valerio ora permette a Davide di scegliere l'ordine in cui attraversare i punti, che lo sceglie in modo che il percorso risultante sia il più corto possibile. <em>Qual è la lunghezza del percorso più lungo che potrebbe dover scegliere Davide su una griglia $2136 \\times 2136$, scegliendo in modo ottimale l'ordine in cui attraversare i punti?</em><br>• <strong>Opzioni:</strong> <code>5340</code> | <code>8543</code> | <code>8544</code> | <code>4272</code> | <code>5696</code>`,
            classification: "Problema Min-Max (Traveling Salesperson Path su 3 punti in metrica $L_1$).",
            logic: "Nel caso peggiore su quadrato $[0, N]^2$, due punti stanno agli estremi di un lato e il terzo al centro del lato opposto, imponendo un percorso minimo pari a $\\frac{5}{2} N$.",
            steps: [
                "Configurazione peggiore su $[0, N]^2$ con $N = 2136$: $P_1 = (0, 0)$, $P_2 = (0, 2136)$, $P_3 = (2136, 1068)$.",
                "Distanze: $d(P_1, P_2) = 2136$; $d(P_1, P_3) = 3204$; $d(P_2, P_3) = 3204$.",
                "Percorso minimo su qualsiasi ordine: $2136 + 3204 = 5340$."
            ],
            answer: "5340"
        },
        {
            id: "7.1",
            title: "Olinfolandia 2024 (Strade Bidirezionali)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Minimum Spanning Tree (Algoritmo di Kruskal)",
            descName: "Collegare prima tutte le città dentro ogni Stato a costo 1, poi gli Stati tra loro a costo 2",
            problem: "120 Stati, ciascuno con 10 città (1200 città totali). Strade bidirezionali: costo 1 dentro lo stesso Stato, costo 2 tra Stati diversi. Spesa minima per collegare tutte le città?",
            fullText: `<strong>Testo integrale:</strong><br>A <em>Olinfolandia</em> ci sono $120$ Stati e ognuno di essi ha al suo interno $10$ città. Può costruire una strada che connette due città dello stesso Stato con costo $1$ e città di Stati diversi con costo $2$. <em>Ricordando che a Olinfolandia ci sono $120$ Stati con $10$ città, se Valerio costruisce strade bidirezionali, quanto deve spendere al minimo per fare in modo che da ogni città si possa raggiungere ogni altra città?</em> (Risposta aperta numerica).`,
            classification: "Minimum Spanning Tree su grafo pesato con pesi $w \\in \\{1, 2\\}$.",
            logic: "Con $S$ Stati da $C$ città ciascuno, servono $S(C-1)$ strade interne a costo $1$ e $(S-1)$ strade tra Stati a costo $2$.",
            steps: [
                "Costo interno: $120 \\times 9 \\times 1 = 1080$.",
                "Costo tra Stati: $119 \\times 2 = 238$.",
                "Spesa totale: $1080 + 238 = 1318$."
            ],
            answer: "1318"
        },
        {
            id: "7.2",
            title: "Olinfolandia 2024 (Strade Unidirezionali)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Minimum Strongly Connected Spanning Subgraph",
            descName: "Creare un unico grande anello orientato che attraversa tutti gli Stati e tutte le città",
            problem: "Con gli stessi 120 Stati da 10 città (costo 1 interna, costo 2 tra Stati diversi), ora le strade sono unidirezionali. Quanto deve spendere al minimo perché da ogni città si possa raggiungere ogni altra?",
            fullText: `<strong>Testo integrale:</strong><br><em>Mettiamo ora che le strade che Valerio costruisce siano unidirezionali. Ricordando che a Olinfolandia ci sono $120$ Stati con $10$ città, se Valerio costruisce strade unidirezionali, quanto deve spendere al minimo per fare in modo che da ogni città si possa raggiungere ogni altra città?</em> (Risposta aperta numerica).`,
            classification: "Minimum Strongly Connected Spanning Subgraph.",
            logic: "Formiamo un unico ciclo Hamiltoniano orientato che attraversa tutte le $C$ città di ciascuno degli $S$ Stati ($S(C-1)$ archi interni a costo $1$) e chiude l'anello tra gli Stati ($S$ archi esterni a costo $2$).",
            steps: [
                "Strade interne: $120 \\times 9 \\times 1 = 1080$.",
                "Strade tra Stati (anello di 120 archi): $120 \\times 2 = 240$.",
                "Spesa totale: $1080 + 240 = 1320$."
            ],
            answer: "1320"
        },
        {
            id: "8.1",
            title: "Analisi Funzione f(n) — Caso Piccolo f(8)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Tracciamento Array & Massimi Prefissi",
            descName: "Simulare i cicli multipli di 2 e 3, propagare il massimo da sinistra e sommare gli scarti",
            problem: "Considera la funzione f(n) che riempie arr con multipli di 2 e poi di 3 (fino a i < n), calcola il massimo prefisso arr[i] = max(arr[i-1], arr[i]) e restituisce sum(i - arr[i]). Cosa restituisce f(8)?",
            fullText: `<strong>Testo integrale e Codice:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function f(n: integer) -> integer
  for i in [1..n] do arr[i] &larr; 0
  i &larr; 0; while i &lt; n do arr[i] &larr; i; i &larr; i + 2
  i &larr; 0; while i &lt; n do arr[i] &larr; i; i &larr; i + 3
  for i in [1..n] do arr[i] &larr; max(arr[i-1], arr[i])
  sum &larr; 0
  for i in [0..n] do sum &larr; sum + i - arr[i]
  return sum
end function</pre><br><em>Cosa viene restituito da <code>f(8)</code>?</em><br>• <strong>Opzioni:</strong> <code>4</code> | <code>8</code> | <code>3</code> | <code>28</code> | <code>1</code>`,
            classification: "Analisi esatta di funzione su array con massimi prefissi.",
            logic: "Tracciamo i valori di <code>arr[0..n]</code> dopo i cicli di marcatura dei multipli ($i < n$) e dopo il massimo prefisso.",
            steps: [
                "Dopo i cicli multipli ($i < 8$): <code>arr[0..8] = [0, 0, 2, 3, 4, 0, 6, 0, 0]</code>.",
                "Dopo il massimo prefisso: <code>arr[0..8] = [0, 0, 2, 3, 4, 4, 6, 6, 6]</code>.",
                "Differenze $i - \\text{arr}[i]$: $(0-0)+(1-0)+(2-2)+(3-3)+(4-4)+(5-4)+(6-6)+(7-6)+(8-6) = 1 + 1 + 2 = 4$."
            ],
            answer: "4"
        },
        {
            id: "8.2",
            title: "Analisi Funzione f(n) — Caso Scalato f(690)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Aritmetica Modulare & Periodicità mcm(2,3)=6",
            descName: "Sfruttare il fatto che ogni gruppo di 6 numeri consecutivi produce sempre lo stesso contributo",
            problem: "Cosa viene restituito da f(690) usando la stessa funzione della Domanda 8.1?",
            fullText: `<strong>Testo integrale:</strong><br><em>Cosa viene restituito da <code>f(690)</code>?</em><br>• <strong>Opzioni:</strong> <code>690</code> | <code>230</code> | <code>237705</code> | <code>345</code> | <code>115</code>`,
            classification: "Periodicità aritmetica modulo $\\text{mcm}(2, 3) = 6$.",
            logic: "In ogni blocco di $6$ numeri consecutivi $[6k .. 6k+5]$, solo gli indici $6k+1$ e $6k+5$ non sono multipli né di $2$ né di $3$ ($+1$ ciascuno, $+2$ per blocco).",
            steps: [
                "$690$ è divisibile per $6$: ci sono $690 / 6 = 115$ blocchi completi $[0..689]$.",
                "Ogni blocco contribuisce con $+2 \\implies 115 \\times 2 = 230$."
            ],
            answer: "230"
        },
        {
            id: "9.1",
            title: "Funzione conta(a, n) — Somma Telescopica",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Somma Telescopica & Differenze Adiacenti",
            descName: "Le differenze a[i+1] - a[i] si cancellano tra loro lasciando ultimo meno primo più gli uguali",
            problem: "La funzione conta(a, n) scorre i da 0 a n-2: se a[i] == a[i+1] aggiunge 1 ad ans, altrimenti aggiunge a[i+1] - a[i]. Che valore restituisce per a = [3, 4, 1, 6, 7, 2, 1, 1, 1, 0] (n = 10)?",
            fullText: `<strong>Testo integrale e Codice:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function conta(a: integer[], n: integer) -> integer
  ans &larr; 0
  for i in [0..n-1) do
    if a[i] == a[i + 1] then ans &larr; ans + 1
    else ans &larr; ans + a[i + 1] - a[i]
  end for
  return ans
end function</pre><br><em>Che valore viene restituito da <code>conta([3, 4, 1, 6, 7, 2, 1, 1, 1, 0], 10)</code>?</em> (Risposta aperta numerica).`,
            classification: "Somma telescopica su array.",
            logic: "La somma restituita equivale sempre a $(a[n-1] - a[0]) + E$, dove $E$ è il numero di coppie adiacenti uguali.",
            steps: [
                "$a[9] - a[0] = 0 - 3 = -3$.",
                "Ci sono $2$ coppie adiacenti uguali (<code>1 == 1</code> e <code>1 == 1</code>) $\\implies E = 2$. Risultato: $-3 + 2 = -1$."
            ],
            answer: "-1"
        },
        {
            id: "9.2",
            title: "Valori Distinti di conta(a, 11)",
            section: "Sezione 2: Programmazione",
            category: "Combinatoria & Conteggio",
            techName: "Analisi del Codominio di Funzione Discreta",
            descName: "Trovare il valore minimo e massimo ottenibile e verificare che tutti gli interi intermedi esistano",
            problem: "Quanti valori distinti può ritornare la funzione conta se n vale 11 e l'array a è composto da 11 valori tra 0 e 9?",
            fullText: `<strong>Testo integrale:</strong><br><em>Quanti valori distinti può ritornare la funzione <code>conta</code> se $n$ vale $11$ e l'array $a$ è composto da $11$ valori tra $0$ e $9$?</em> (Risposta aperta numerica).`,
            classification: "Determinazione dell'immagine (codominio) di $\\text{ans} = (a[n-1] - a[0]) + E$.",
            logic: "Con cifre in $[0, 9]$ su $n = 11$ elementi ($10$ coppie adiacenti), il minimo è $(0 - 9) + 0 = -9$ e il massimo è $(9 - 0) + 9 = 18$.",
            steps: [
                "Minimo: $-9$; Massimo: $+18$.",
                "Tutti gli interi compresi sono realizzabili: $18 - (-9) + 1 = 28$ valori distinti."
            ],
            answer: "28"
        },
        {
            id: "10.1",
            title: "Funzione calcola(l, r) — Caso Piccolo (8, 12)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Analisi Predicato Booleano & Cicli Annidati",
            descName: "Ogni numero maggiore di 1 entra nel ciclo while e imposta la cella a 1",
            problem: "La funzione calcola(l, r) inizializza a[i] = 0 per i in [l..r], poi per ogni i divide j = i per 2 finché j > 1 impostando a[i] = 1. Restituisce la somma di a[l..r]. Che valore restituisce calcola(8, 12)?",
            fullText: `<strong>Testo integrale e Codice:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function calcola(l: integer, r: integer) -> integer
  for i in [l..r] do a[i] &larr; 0
  for i in [l..r] do
    j &larr; i
    while j > 1 do a[i] &larr; 1; j &larr; j / 2
  end for
  sum &larr; 0
  for i in [l..r] do sum &larr; sum + a[i]
  return sum
end function</pre><br><em>Che valore viene restituito da <code>calcola(8, 12)</code>?</em><br>• <strong>Opzioni:</strong> <code>5</code> | <code>10</code> | <code>13</code> | <code>8</code> | <code>11</code>`,
            classification: "Analisi di codice e predicato booleano su intervallo discreto.",
            logic: "Poiché non c'è alcuna condizione sul resto dentro il ciclo <code>while j > 1</code>, <code>a[i]</code> diventa $1$ per qualunque $i > 1$.",
            steps: [
                "Nell'intervallo $[8, 12]$ ci sono $5$ numeri ($8, 9, 10, 11, 12$), tutti $> 1$.",
                "La somma finale è $5$."
            ],
            answer: "5"
        },
        {
            id: "10.2",
            title: "Funzione calcola(l, r) — Caso Grande (512, 836)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Conteggio Cardinalità su Intervallo Discreto",
            descName: "Calcolare la cardinalità inclusiva r - l + 1 senza farsi ingannare dal ciclo interno",
            problem: "Che valore viene restituito da calcola(512, 836) usando la stessa funzione della Domanda 10.1?",
            fullText: `<strong>Testo integrale:</strong><br><em>Che valore viene restituito da <code>calcola(512, 836)</code>?</em>`,
            classification: "Conteggio cardinalità su intervallo chiuso $[l, r]$ con $l \\ge 2$.",
            logic: "Ogni elemento maggiore di $1$ contribuisce con $+1$ alla somma: nell'intervallo chiuso $[l, r]$ ci sono esattamente $r - l + 1$ interi.",
            steps: [
                "Tutti gli interi in $[512, 836]$ sono maggiori di $1$.",
                "Cardinalità dell'intervallo chiuso: $836 - 512 + 1 = 325$."
            ],
            answer: "325"
        }
    ]
};
