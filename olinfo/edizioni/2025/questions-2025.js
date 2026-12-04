window.ALGOSOLVER_EDITIONS = window.ALGOSOLVER_EDITIONS || {};

window.ALGOSOLVER_EDITIONS["2025"] = {
    year: "2025",
    title: "Olinfo / Fibonacci 2025",
    subtitle: "Selezione Scolastica & Allenamento 2025",
    file: "olinfo-2025.html",
    storageKey: "algosolver_questions_2025_v8", // v8: invalida le copie salvate nei browser con le vecchie risposte errate
    accent: "indigo",
    description: "20 quesiti completi con bilance logiche, grafi ad alta velocità (Kruskal), alberi e tagli minimi, ricerca con oracolo, propagazione 1D/2D, bit-reversal, robotica e grafi funzionali.",
    highlights: ["Bilance & Disequazioni", "Componenti Connesse & Kruskal", "Distanza di Manhattan 1D/2D", "Bit-Reversal & Grafi Funzionali"],
    questions: [
        {
            id: "1.1",
            title: "Bilancia di Frutti",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra & Logica",
            techName: "Sistemi di Disequazioni Lineari",
            descName: "Eliminare gli oggetti uguali sui due piatti per ordinare i pesi",
            problem: "Due pesate su bilancia squilibrata (sinistra < destra): (1) Anguria + Banana < Fragola + Banana; (2) 2 Fragole < Anguria + Banana. Qual è l'ordine di peso dal più leggero al più pesante?",
            fullText: `<strong>Testo integrale:</strong><br>In tutte e due le prove le bilance sono squilibrate: il peso totale degli oggetti a sinistra è meno del peso totale degli oggetti a destra.<br>• <strong>Pesata 1:</strong> $\\text{Anguria} + \\text{Banana} < \\text{Fragola} + \\text{Banana}$<br>• <strong>Pesata 2:</strong> $2\\,\\text{Fragole} < \\text{Anguria} + \\text{Banana}$<br><em>Qual è l'ordine di peso dei frutti (dal più leggero al più pesante)?</em>`,
            classification: "Sistema di disequazioni lineari su pesi strettamente positivi ($A, F, B > 0$).",
            logic: "Sottraiamo il frutto comune nella prima pesata e sostituiamo la disuguaglianza ottenuta nella seconda per determinare l'ordine completo.",
            steps: [
                "Dalla Pesata 1: $A + B < F + B \\implies A < F$ (l'Anguria è più leggera della Fragola).",
                "Poiché $A < F$, si ha $A + F < 2F$. Combinando con la Pesata 2 ($2F < A + B$) otteniamo $A + F < A + B \\implies F < B$.",
                "Catena completa dal più leggero al più pesante: <code>Anguria &lt; Fragola &lt; Banana</code>.",
                "<strong>Metodo generale:</strong> scrivi ogni pesata come disuguaglianza e togli da entrambi i piatti ciò che c'è su tutti e due. Quello che resta ti dice chi è più leggero di chi. Poi metti insieme le due informazioni e ordina i frutti."
            ],
            answer: "leggero: Anguria, medio: Fragola, pesante: Banana"
        },
        {
            id: "1.2",
            title: "Bilancia di Verdure",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra & Logica",
            techName: "Simmetria Algebrica & Indecidibilità Parziale",
            descName: "Sommare le due disuguaglianze per trovare la verdura certamente più leggera",
            problem: "Due pesate (sinistra < destra): (1) 1 Carota + 2 Patate < 2 Melanzane + 1 Patata; (2) 2 Melanzane + 1 Carota < 2 Patate + 1 Melanzana. Cosa si può dedurre sul peso delle tre verdure?",
            fullText: `<strong>Testo integrale:</strong><br>Visto che hai anche comprato alcune verdure (patate, carote e melanzane), provi a pesare anche quelle sulla bilancia (sinistra &lt; destra):<br>• <strong>Pesata 1:</strong> $C + 2P < 2M + P$<br>• <strong>Pesata 2:</strong> $2M + C < 2P + M$<br><em>Da questi risultati, cosa puoi dedurre sul peso di queste tre verdure?</em>`,
            classification: "Sistemi di disequazioni lineari con simmetria rispetto allo scambio di due variabili ($M \\leftrightarrow P$).",
            logic: "Togliendo da ogni piatto gli oggetti uguali si ottengono due disuguaglianze: la carota risulta più leggera sia della melanzana sia della patata, mentre tra melanzana e patata il sistema è simmetrico e non permette di decidere.",
            steps: [
                "Pesata 1 semplificata (tolgo una patata da entrambi i piatti): $C + P < 2M$. Pesata 2 semplificata (tolgo una melanzana): $C + M < 2P$.",
                "<strong>$C < M$:</strong> se fosse $C \\ge M$, dalla pesata 2 avremmo $2P > C + M \\ge 2M$, quindi $P > M$; ma allora $C + P > M + M = 2M$, contro la pesata 1.",
                "<strong>$C < P$:</strong> se fosse $C \\ge P$, dalla pesata 1 avremmo $2M > C + P \\ge 2P$, quindi $M > P$; ma allora $C + M > P + P = 2P$, contro la pesata 2.",
                "Tra melanzana e patata non si può decidere: $C=1, M=3, P=4$ e $C=1, M=4, P=3$ rispettano entrambe le pesate. <strong>La carota è la più leggera, ma non si può sapere niente sulle altre due verdure</strong>.",
                "<strong>Metodo generale:</strong> togli dai due piatti ciò che è uguale, poi metti alla prova ogni ipotesi: 'se fosse vero il contrario, le due pesate si contraddirebbero?'. Per ciò che non riesci a dimostrare, cerca due esempi con numeri che rispettano le pesate e danno risposte diverse: se esistono, non si può sapere. <em>Per approfondire: 'dimostrazione per assurdo'.</em>"
            ],
            answer: "la carota è la più leggera, ma non si può sapere niente sulle altre due verdure"
        },
        {
            id: "2.1",
            title: "Olinfolandia (Connettività Alta Velocità)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Componenti Connesse su Grafo Non Orientato",
            descName: "Contare le isole già collegate dai binari rossi e sottrarre 1",
            problem: "12 città (0..11) collegate da strade. 5 strade sono già ad alta velocità (rosso tratteggiato): (0,8), (0,5), (5,8), (3,4), (2,7). Quante strade normali (nere) vanno potenziate al minimo per collegare tutta Olinfolandia?",
            fullText: `<strong>Testo integrale:</strong><br>A Olinfolandia ci sono 12 città (<code>0..11</code>) collegate da strade. Solo 5 strade sono già ad alta velocità: <code>(0,8)</code>, <code>(0,5)</code>, <code>(5,8)</code>, <code>(3,4)</code>, <code>(2,7)</code>.<br><em>Qual è il numero minimo di strade normali (nere) che dovrebbero essere potenziate ad alta velocità (colorate di rosso), di modo che sia possibile raggiungere qualsiasi città partendo da qualsiasi altra città percorrendo solo strade ad alta velocità?</em><br>• <strong>Opzioni:</strong> <code>4</code> | <code>12</code> | <code>11</code> | <code>7</code> | <code>8</code>`,
            classification: "Conteggio delle componenti connesse $C$ in un grafo non orientato e calcolo degli archi ponte minimi ($C - 1$).",
            logic: "Ogni strada potenziata può unire al massimo due componenti connesse distinte in una sola: partendo da $C$ componenti servono esattamente $C - 1$ archi.",
            steps: [
                "Componenti già collegate da strade rosse: $C_1 = \\{0, 5, 8\\}$, $C_2 = \\{3, 4\\}$, $C_3 = \\{2, 7\\}$.",
                "Città isolate (senza strade rosse): $C_4 = \\{1\\}$, $C_5 = \\{6\\}$, $C_6 = \\{9\\}$, $C_7 = \\{10\\}$, $C_8 = \\{11\\}$.",
                "Totale componenti: $C = 8 \\implies$ numero minimo di strade da potenziare: $8 - 1 = 7$.",
                "<strong>Metodo generale:</strong> disegna i gruppi di città già collegate: ogni nuova strada può unire al massimo due gruppi. Quindi se i gruppi sono $C$, servono $C-1$ strade. <em>Per approfondire: componenti connesse.</em>"
            ],
            answer: "7"
        },
        {
            id: "2.2",
            title: "Olinfolandia (Costo Minimo Alta Velocità)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Minimum Spanning Tree (Algoritmo di Kruskal)",
            descName: "Scegliere i 7 collegamenti più economici che uniscono le componenti senza formare cicli",
            problem: "Con lo stesso grafo di 12 città e costi sulle strade nere, qual è il costo totale minimo per collegare tutta Olinfolandia all'alta velocità?",
            fullText: `<strong>Testo integrale:</strong><br>Ora vorresti sapere anche quanto ti <em>costerebbe</em> al minimo collegare tutta Olinfolandia all'alta velocità, sapendo che ogni strada normale ha un diverso costo per essere potenziata (il numero riportato sopra la strada). <em>Qual è il costo totale minimo?</em> (Risposta aperta numerica).<br>• <strong>Archi neri principali:</strong> <code>(0,6):3</code>, <code>(8,11):4</code>, <code>(5,4):5</code>, <code>(6,3):6</code>, <code>(0,4):7</code>, <code>(4,2):7</code>, <code>(2,1):8</code>, <code>(8,7):9</code>, <code>(0,9):10</code>, <code>(4,7):11</code>, <code>(9,11):11</code>, <code>(0,10):12</code>, <code>(9,8):12</code>, <code>(5,7):13</code>, <code>(11,7):14</code>, <code>(6,4):15</code>, <code>(10,9):18</code>, <code>(3,1):25</code>.`,
            classification: "Minimum Spanning Tree (Albero Ricoprente Minimo) su grafo condensato delle 8 componenti.",
            logic: "Applichiamo l'<strong>Algoritmo di Kruskal</strong> ordinando gli archi neri per peso crescente e selezionando i 7 archi più economici che uniscono componenti ancora separate.",
            steps: [
                "<code>(0,6) = 3</code> unisce $\\{0,5,8\\}$ con $\\{6\\}$; <code>(8,11) = 4</code> unisce $\\{0,5,8,6\\}$ con $\\{11\\}$.",
                "<code>(5,4) = 5</code> unisce la componente principale con $\\{3,4\\}$ (scartiamo <code>(6,3)=6</code> e <code>(0,4)=7</code> perché creano ciclo).",
                "<code>(4,2) = 7</code> unisce con $\\{2,7\\}$; <code>(2,1) = 8</code> unisce con $\\{1\\}$ (scartiamo <code>(8,7)=9</code> perché crea ciclo).",
                "<code>(0,9) = 10</code> unisce con $\\{9\\}$; <code>(0,10) = 12</code> unisce con $\\{10\\}$.",
                "Somma dei 7 archi scelti: $3 + 4 + 5 + 7 + 8 + 10 + 12 = 49$.",
                "<strong>Metodo generale:</strong> ordina le strade dalla più economica alla più cara e prendi una strada solo se unisce due gruppi ancora separati. Fermati quando tutto è collegato e somma i costi. <em>Per approfondire: algoritmo di Kruskal.</em>"
            ],
            answer: "49"
        },
        {
            id: "3.1",
            title: "Allevamento di Conigli (Coppie Raggiungibili)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Decomposizione di Albero & Prodotto Cartesiano",
            descName: "Contare conigli liberi e carote libere e moltiplicare (3 × 3)",
            problem: "Un allevamento ad albero ha 3 rami dalla radice; il percorso centrale sotto la radice ha un lucchetto. Quante diverse coppie (coniglio, carota) possono raggiungersi?",
            fullText: `<strong>Testo integrale:</strong><br>Alcune delle aree dell'allevamento contengono conigli, altre contengono dei campi di carote. I percorsi interni invece possono essere bloccati da una recinzione, indicata nello schema da un lucchetto, che i conigli non possono attraversare. <em>Nella configurazione sopra, quante sono le <strong>diverse coppie</strong> (coniglio, carota) per cui il coniglio può raggiungere la carota?</em><br>• <strong>Opzioni:</strong> <code>3</code> | <code>20</code> | <code>12</code> | <code>9</code> | <code>6</code>`,
            classification: "Conteggio di coppie bipartito per componente connessa in una foresta.",
            logic: "I conigli non possono passare dal nodo con il lucchetto. Quindi ciò che sta sotto il lucchetto resta isolato dal resto dell'albero, mentre tutti i conigli e le carote che non dipendono da quel nodo possono raggiungersi tra loro: si contano i conigli liberi, le carote libere e si moltiplicano.",
            steps: [
                "Nel disegno ci sono $4$ conigli e $5$ carote. Il lucchetto è sul nodo centrale sotto la radice.",
                "Il coniglio appeso al nodo con il lucchetto non può uscire (per andare ovunque deve passare dal nodo bloccato): $0$ coppie. Le $2$ carote che stanno sotto il lucchetto non sono raggiungibili da nessun altro coniglio.",
                "Restano $3$ conigli liberi (due nel ramo sinistro, uno nel ramo destro) e $3$ carote libere (una a sinistra, due a destra). Ognuno dei $3$ conigli può arrivare a ognuna delle $3$ carote senza passare dal lucchetto: $3 \\times 3 = 9$ coppie.",
                "<strong>Metodo generale:</strong> i conigli non passano dal lucchetto: segna conigli e carote che restano 'liberi'. Ogni coniglio libero raggiunge ogni carota libera, quindi si moltiplica il numero dei conigli per quello delle carote."
            ],
            answer: "9"
        },
        {
            id: "3.2",
            title: "Allevamento di Conigli (Taglio Minimo)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Minimum Vertex Cut su Albero (Post-Order Greedy)",
            descName: "Bloccare il cerchio a cui è attaccata ogni carota: 3 carote, 3 cerchi diversi",
            problem: "Senza il lucchetto iniziale, quanti percorsi interni (cerchi bianchi) devi bloccare al minimo di modo che nessun coniglio possa raggiungere nessuna carota?",
            fullText: `<strong>Testo integrale:</strong><br>L'ora del pranzo è terminata, e ora vuoi evitare che i conigli possano raggiungere ancora le carote. <em>Quanti percorsi interni (cerchi bianchi) devi bloccare al minimo di modo che nessun coniglio possa raggiungere nessuna carota?</em><br>• <strong>Opzioni:</strong> <code>1</code> | <code>4</code> | <code>3</code> | <code>5</code> | <code>2</code>`,
            classification: "Minimum Vertex Cut bipartito su albero.",
            logic: "Ogni carota è attaccata a un solo cerchio. Per proteggere una carota bisogna bloccare un cerchio che si trova su ogni percorso tra lei e un coniglio. Se un coniglio è attaccato allo stesso cerchio della carota, l'unica scelta è bloccare proprio quel cerchio.",
            steps: [
                "Ci sono $3$ carote. Quella al centro e quella a destra hanno un coniglio attaccato allo <strong>stesso</strong> cerchio: per separarli l'unica possibilità è bloccare quel cerchio. Sono $2$ cerchi diversi, quindi servono almeno $2$ blocchi.",
                "La carota di sinistra è attaccata a un terzo cerchio, diverso dai primi due: per proteggerla serve un blocco in più (quel cerchio, oppure il cerchio sopra di lui).",
                "I tre blocchi sono in posti diversi e ognuno protegge una sola carota: meno di $3$ non basta, e con $3$ blocchi nessun coniglio raggiunge nessuna carota. Risposta: $3$.",
                "<strong>Metodo generale:</strong> guarda ogni carota e chiediti: qual è il punto più vicino dove posso fermare i conigli? Se un coniglio è attaccato alla stessa carota, devi bloccare proprio quel cerchio. Conta quanti blocchi diversi servono."
            ],
            answer: "3"
        },
        {
            id: "4.1",
            title: "WallMars (512 Porte, 1 Interruttore Rotto)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ricerca & Informazione",
            techName: "Analisi nel Caso Peggiore (Ricerca Sequenziale)",
            descName: "Provare 511 porte (2 minuti l'una); la 512-esima si deduce per esclusione",
            problem: "512 porte automatiche inizialmente disattivate; esattamente 1 interruttore è rotto. Ogni minuto puoi (1) azionare un interruttore oppure (2) controllare una porta. Quanti minuti servono al minimo nel caso peggiore?",
            fullText: `<strong>Testo integrale:</strong><br>Nel nuovo centro commerciale <em>WallMars</em> ci sono 512 porte automatiche, inizialmente tutte disattivate, e ognuna collegata ad un interruttore per attivarne il funzionamento. Da una soffiatata anonima, hai scoperto che <strong>esattamente uno</strong> degli interruttori è rotto.<br>Ogni minuto puoi fare esattamente una di queste 2 azioni: (1) azionare un interruttore; (2) controllare se una data porta è attiva o disattiva.<br><em>Di quanti minuti hai bisogno al minimo per essere sicuro di capire qual è l'interruttore rotto, anche se sei sfortunato?</em><br>• <strong>Opzioni:</strong> <code>512</code> | <code>1022</code> | <code>768</code> | <code>1024</code> | <code>511</code>`,
            classification: "Ricerca sequenziale nel caso peggiore con costo $2$ per test e deduzione per esclusione sull'ultimo elemento.",
            logic: "Senza sensori globali, verificare un singolo interruttore richiede $2$ minuti (azionamento + verifica). Dopo $N - 1$ verifiche positive l'ultimo interruttore è noto per esclusione.",
            steps: [
                "Per ogni porta testata: $1$ minuto per premere l'interruttore + $1$ minuto per controllare la porta = $2$ minuti.",
                "Nel caso peggiore testiamo $512 - 1 = 511$ porte: $511 \\times 2 = 1022$ minuti.",
                "Se tutte e $511$ risultano attive, l'unica rimasta è certamente quella rotta.",
                "<strong>Metodo generale:</strong> ragiona sul caso peggiore con poche porte (es. 4): provi un interruttore alla volta, ogni prova costa $2$ minuti, e l'ultimo lo scopri per esclusione. Poi generalizza al numero vero."
            ],
            answer: "1022"
        },
        {
            id: "4.2",
            title: "WallMars con Sensore di Consumo Elettrico",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ricerca & Informazione",
            techName: "Ricerca Binaria (Divide-et-Impera) con Oracolo",
            descName: "Commutare metà dei sospetti (1 min a interruttore) e leggere il contatore totale (1 min)",
            problem: "Aggiungendo la terza azione 'misurare il consumo elettrico totale (sapendo quante porte sono attive)', quanti minuti servono nel caso peggiore per trovare l'interruttore rotto tra 512?",
            fullText: `<strong>Testo integrale:</strong><br>Dopo averci pensato meglio, ti sei accorto che c'è una terza azione che puoi fare, sempre nel tempo di un minuto: <em>misurare il consumo elettrico totale di WallMars, capendo così esattamente quante porte sono attive in quel momento.</em><br><em>Con quest'altra possibilità, e le due precedenti, di quanti minuti hai bisogno per capire qual è l'interruttore rotto?</em> (Risposta aperta numerica).`,
            classification: "Ricerca binaria con costo lineare nel numero di commutazioni ($1$ minuto per singolo interruttore) + $1$ minuto per query dell'oracolo.",
            logic: "A ogni iterazione dimezziamo i candidati commutando metà degli interruttori rimasti ($N/2$ minuti) e leggendo il consumo globale ($1$ minuto) per sapere in quale metà si trova l'interruttore che non ha cambiato stato.",
            steps: [
                "Passo 1: azioniamo $256$ interruttori ($256$ min) + misura consumo ($1$ min) $\\implies$ restano $256$ sospetti.",
                "Passi successivi: $128+1$, $64+1$, $32+1$, $16+1$, $8+1$, $4+1$, $2+1$, $1+1$ minuti.",
                "Tempo totale nel caso peggiore: $(256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1) + 9 = 511 + 9 = 520$ minuti.",
                "<strong>Metodo generale:</strong> con il sensore dimezzi i candidati a ogni prova: azioni metà degli interruttori e leggi il consumo per capire in quale metà sta il guasto. Conta i giri (quante volte puoi dimezzare) e il costo di ciascuno. <em>Per approfondire: 'ricerca binaria'.</em>"
            ],
            answer: "520"
        },
        {
            id: "5.1",
            title: "Pile di Libri (Solo Aggiunta)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ottimizzazione & Greedy",
            techName: "Livellamento Monotono su Array 1D",
            descName: "Portare tutte le 5 pile all'altezza della colonna più alta (6 libri)",
            problem: "5 pile di libri di greco antico con altezze [3, 6, 4, 6, 3]. Quanti libri devi aggiungere al minimo per portarle tutte alla stessa altezza?",
            fullText: `<strong>Testo integrale:</strong><br>Per la verifica di <em>greco antico</em> devi studiare 5 pile di libri di varie altezze: <code>[3, 6, 4, 6, 3]</code>. <em>Quanti libri dovresti <strong>aggiungere</strong> al minimo per portare tutte le pile alla stessa altezza?</em><br>• <strong>Opzioni:</strong> <code>7</code> | <code>8</code> | <code>10</code> | <code>3</code> | <code>6</code>`,
            classification: "Ottimizzazione su array 1D con operazione di solo incremento ($h_i \\leftarrow h_i + 1$).",
            logic: "L'altezza comune minima raggiungibile è il massimo delle altezze iniziali $H = \\max_i h_i = 6$.",
            steps: [
                "Altezze iniziali: <code>[3, 6, 4, 6, 3]</code> (somma = $22$, massimo = $6$).",
                "Libri da aggiungere: $(6-3) + (6-6) + (6-4) + (6-6) + (6-3) = 3 + 0 + 2 + 0 + 3 = 8$.",
                "<strong>Metodo generale:</strong> se puoi solo aggiungere libri, tutte le pile devono arrivare alla più alta. Per ogni pila conta quanti libri mancano e somma."
            ],
            answer: "8"
        },
        {
            id: "5.2",
            title: "Pile di Libri (Spostamento o Aggiunta)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ottimizzazione & Greedy",
            techName: "Bilanciamento di Carico & Quota Minima",
            descName: "Spostare i 2 libri che superano quota 5 e aggiungerne 3 dalla riserva",
            problem: "Con le stesse 5 pile [3, 6, 4, 6, 3], ora puoi sia aggiungere nuovi libri sia spostarli da una pila all'altra. Quanti libri devi spostare o aggiungere al minimo per portarle tutte alla stessa altezza?",
            fullText: `<strong>Testo integrale:</strong><br>Osservando ancora meglio le pile, hai pensato che non solo potresti <strong>aggiungere</strong> nuovi libri prendendoli dalla tua riserva, ma potresti anche <strong>spostare</strong> i libri che ci sono da una pila all'altra. <em>Quanti libri dovresti <strong>spostare o aggiungere</strong> al minimo, per portare tutte le pile alla stessa altezza?</em><br>• <strong>Opzioni:</strong> <code>8</code> | <code>4</code> | <code>3</code> | <code>6</code> | <code>5</code>`,
            classification: "Load balancing con operazione di trasferimento interno e aggiunta esterna.",
            logic: "Non potendo rimuovere libri, l'altezza finale comune deve essere almeno $\\lceil 22 / 5 \\rceil = 5$ ($25$ libri totali). Spostiamo i libri in eccesso sopra $5$ e aggiungiamo i rimanenti.",
            steps: [
                "Altezza comune ottima: $H = \\lceil 22 / 5 \\rceil = 5$ ($5 \\times 5 = 25$ libri finali).",
                "Le due pile alte $6$ hanno $1$ libro in eccesso ciascuna $\\implies 2$ spostamenti verso le pile basse.",
                "Libri mancanti dalla riserva: $25 - 22 = 3$ aggiunte. Mosse totali: $2 + 3 = 5$.",
                "<strong>Metodo generale:</strong> se puoi anche spostare, l'altezza finale dipende dal totale dei libri diviso il numero di pile, arrotondato per eccesso. Sposta i libri in eccesso e aggiungi quelli che mancano."
            ],
            answer: "5"
        },
        {
            id: "6.1",
            title: "Scart City (Quartiere Stretto 1D)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Griglie & Array",
            techName: "Copertura di Intervalli Unidimensionali 1D",
            descName: "Segnare gli isolati coperti dal raggio di ciascuna discarica lungo la fila di 18 caselle",
            problem: "Quartiere stretto di 18 isolati in linea: discarica livello 1 in pos. 3, discarica livello 2 in pos. 8, discarica livello 1 in pos. 15, discarica livello 3 in pos. 18. Quante case non sentono alcun odore?",
            fullText: `<strong>Testo integrale:</strong><br>Vuoi acquistare alcune case nel <em>quartiere stretto</em>, che è una linea di 18 isolati: discarica <code>1</code> all'isolato 3, discarica <code>2</code> all'isolato 8, discarica <code>1</code> all'isolato 15 e discarica <code>3</code> all'isolato 18.<br><em>Quante sono le case del quartiere stretto da cui non si sente l'odore di nessuna discarica?</em><br>• <strong>Opzioni:</strong> <code>7</code> | <code>2</code> | <code>5</code> | <code>9</code> | <code>1</code>`,
            classification: "Unione di intervalli chiusi $[p_i - k_i, p_i + k_i]$ su dominio discreto $[1, 18]$.",
            logic: "Calcoliamo l'intervallo $[p_i - k_i, p_i + k_i]$ coperto da ogni discarica e contiamo gli isolati esclusi dall'unione.",
            steps: [
                "Discarica <code>1</code> in pos. 3 $\\implies$ copre $[2, 4]$.",
                "Discarica <code>2</code> in pos. 8 $\\implies$ copre $[6, 10]$.",
                "Discarica <code>1</code> in pos. 15 $\\implies$ copre $[14, 16]$; Discarica <code>3</code> in pos. 18 $\\implies$ copre $[15, 18]$.",
                "Isolati liberi da odori: <code>1, 5, 11, 12, 13</code> $\\implies$ totale $5$.",
                "<strong>Metodo generale:</strong> disegna la strada e colora gli isolati coperti da ogni discarica (raggio $k$ a destra e a sinistra). Conta quelli non colorati."
            ],
            answer: "5"
        },
        {
            id: "6.2",
            title: "Scart City (Quartiere Quadro 6×8)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Griglie & Array",
            techName: "Raggiungibilità in Metrica di Manhattan / BFS 2D",
            descName: "Contare le celle a distanza ortogonale > k da tutte le discariche nella griglia 6×8",
            problem: "Griglia 6×8 (48 isolati) con 9 discariche di vario livello k (propagazione ortogonale, non diagonale). Quante sono le case da cui non si sente l'odore di nessuna discarica?",
            fullText: `<strong>Testo integrale:</strong><br>Griglia $6 \\times 8$ (righe $1..6$, colonne $1..8$) con discariche: <code>(1,4)</code> liv. 4, <code>(2,4)</code> liv. 1, <code>(3,4)</code> liv. 2, <code>(4,5)</code> liv. 1, <code>(4,7)</code> liv. 1, <code>(5,5)</code> liv. 3, <code>(5,6)</code> liv. 1, <code>(6,6)</code> liv. 3, <code>(6,8)</code> liv. 1.<br><em>Quante sono le case del quartiere quadro da cui non si sente l'odore di nessuna discarica?</em><br>• <strong>Opzioni:</strong> <code>1</code> | <code>8</code> | <code>7</code> | <code>2</code> | <code>9</code>`,
            classification: "Multi-source BFS / Raggiungibilità in metrica $L_1$ ($|r - r_i| + |c - c_i| \\le k_i$) su griglia $6 \\times 8$.",
            logic: "Una casa $(r, c)$ è priva di odori se e solo se $|r - r_i| + |c - c_i| > k_i$ per ciascuna delle 9 discariche.",
            steps: [
                "La discarica <code>(1,4)</code> con $k=4$ lascia libere solo le celle con $r + |c-4| > 5$.",
                "Le discariche inferiori <code>(5,5)</code> ($k=3$), <code>(6,6)</code> ($k=3$), <code>(4,7)</code> ($k=1$) e <code>(6,8)</code> ($k=1$) coprono la fascia centrale e destra.",
                "Case completamente libere: <code>(2,8)</code>, <code>(3,1)</code>, <code>(3,8)</code>, <code>(4,1)</code>, <code>(4,2)</code>, <code>(5,1)</code>, <code>(6,1)</code>, <code>(6,2)</code> $\\implies$ totale $8$.",
                "<strong>Metodo generale:</strong> per ogni casa calcola quanti passi (orizzontali + verticali) la separano da ciascuna discarica: se per tutte è maggiore del raggio, la casa è senza odori. Conta quelle case. <em>Per approfondire: 'distanza di Manhattan'.</em>"
            ],
            answer: "8"
        },
        {
            id: "7.1",
            title: "Codice Segreto (t = 8)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Permutazione Ricorsiva Divide-et-Impera",
            descName: "Ribaltare prima tutto l'array [0..7], poi i blocchi da 4, poi le coppie da 2",
            problem: "Inizializzato array[i] = i per i = 0..7, si esegue while len >= 2: ribalta ogni blocco di lunghezza len, poi len = len / 2. Che numero sarà contenuto in array[5] alla fine?",
            fullText: `<strong>Testo integrale & Codice:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">for i in [0 .. t) do
  array[i] &larr; i
end for
len &larr; t
while len &ge; 2 do
  for i in [0 .. t / len) do
    ribalta(array, i * len, len)
  end for
  len &larr; len / 2
end while</pre><br><em>Dato $t = 8$, alla fine del procedimento, che numero sarà contenuto in <code>array[5]</code>?</em><br>• <strong>Opzioni:</strong> <code>5</code> | <code>4</code> | <code>1</code> | <code>2</code> | <code>0</code>`,
            classification: "Composizione di ribaltamenti di blocchi allineati su array 0-based di lunghezza $t = 2^k$: ogni ribaltamento inverte i bit bassi dell'indice.",
            logic: "Ribaltare un blocco di lunghezza $2^j$ trasforma la posizione $p$ del blocco in $2^j - 1 - p$, cioè rovescia le ultime $j$ cifre binarie della posizione. Ripetendo con $j = k, k-1, \\dots, 1$ si rovesciano più gruppi di cifre, e alla fine <code>array[i]</code> vale $i$ con alcune cifre binarie rovesciate (sempre le stesse, per ogni $i$).",
            steps: [
                "Iniziale: <code>[0, 1, 2, 3, 4, 5, 6, 7]</code>.",
                "<code>len = 8</code> (ribalta tutto): <code>[7, 6, 5, 4, 3, 2, 1, 0]</code>.",
                "<code>len = 4</code> (ribalta metà): <code>[4, 5, 6, 7, 0, 1, 2, 3]</code>.",
                "<code>len = 2</code> (ribalta coppie): <code>[5, 4, 7, 6, 1, 0, 3, 2]</code> $\\implies$ <code>array[5] = 0</code>.",
                "Osservazione: ogni elemento è l'indice con la cifra binaria più a sinistra e quella più a destra rovesciate (cioè lo XOR con $5 = 101_2$): $5 = 101_2 \\to 000_2 = 0$ (<code>array[5] = 0</code>) e $2 = 010_2 \\to 111_2 = 7$ (<code>array[2] = 7</code>).",
                "<strong>Metodo generale:</strong> scrivi la posizione in binario con poche cifre ($t = 8$ → 3 cifre) e segui cosa fa ogni ribaltamento alle cifre. Quando vedi che l'effetto è sempre lo stesso, lo descrivi con una regola."
            ],
            answer: "0"
        },
        {
            id: "7.2",
            title: "Codice Segreto Scalato (t = 1024)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Inversione dei Bit Bassi (XOR con Maschera Alternata)",
            descName: "Scrivere l'indice in binario su 10 cifre e rovesciare una cifra sì e una no (maschera 1010101010)",
            problem: "Ripetendo lo stesso procedimento con un array di lunghezza totale t = 1024, che numero sarà contenuto in array[556] alla fine?",
            fullText: `<strong>Testo integrale:</strong><br>Non essendo soddisfatto di un codice così corto, decidi di ripetere il procedimento con un <em>array</em> di lunghezza totale $t = 1024$. <em>Alla fine del procedimento, che numero sarà contenuto in <code>array[556]</code>?</em> (Risposta aperta numerica).`,
            classification: "Composizione di ribaltamenti di blocchi con $t = 2^{10}$: <code>array[i]</code> $= i \\oplus 682$ (XOR con la maschera $682 = 1010101010_2$).",
            logic: "Con $t = 2^{m}$ i ribaltamenti rovesciano le ultime $m, m-1, \\dots, 1$ cifre binarie dell'indice. La cifra in posizione $p$ (contando da sinistra) viene rovesciata $p$ volte: un numero dispari di volte se $p$ è dispari, pari altrimenti. Alla fine <code>array[k]</code> è quindi $k$ con una cifra binaria sì e una no rovesciata, a partire dalla più a sinistra. Per $t = 1024$ ($m = 10$) la maschera è $1010101010_2 = 682$. Il tester ufficiale cambia i numeri a ogni esecuzione: conta la regola, non il valore.",
            steps: [
                "<strong>Regola:</strong> scrivi l'indice in binario su $10$ cifre e rovescia ($0 \\leftrightarrow 1$) le cifre in posizione 1, 3, 5, 7, 9 contando da sinistra (cioè sommi mod 2 con $1010101010_2 = 682$).",
                "<strong>Esempio con l'indice $556$:</strong> $556 = 1000101100_2 \\to 0010000110_2 = 128 + 4 + 2 = 134$.",
                "<strong>Esempio con un altro indice ($635$):</strong> $635 = 1001111011_2 \\to 0011010001_2 = 128 + 64 + 16 + 1 = 209$.",
                "<strong>Controllo veloce con $t = 8$</strong> (maschera $101_2 = 5$): $5 = 101_2 \\to 000_2 = 0$, come nella domanda 7.1. Risposta per <code>array[556]</code>: <code>134</code>.",
                "<strong>Metodo generale:</strong> stessa idea del caso piccolo: ogni ribaltamento inverte alcune cifre della posizione scritta in binario, e la cifra in posizione $p$ si inverte $p$ volte. Applica la regola al numero richiesto e riconvertilo in decimale. Controlla con il caso piccolo. <em>Per approfondire: operazione 'XOR'.</em>"
            ],
            answer: "134"
        },
        {
            id: "8.1",
            title: "Passeggiata in Montagna (Simulazione)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Simulazione Condizionale & Bilancio Risorse",
            descName: "Aggiornare i panini tratto per tratto tra chioschi (+2), salite (-1 o -2) e discese",
            problem: "Parti con 7 panini per 10 tratti: chioschi all'inizio dei tratti 6, 8, 9, 10 (nel disegno sono sulle linee di separazione 5|6, 7|8, 8|9, 9|10); salite nei tratti 2, 3, 5, 6, 7; discese nei tratti 1, 4, 8, 9, 10. Con quanti panini rimani alla fine?",
            fullText: `<strong>Testo integrale & Codice:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">if chiosco() then
  compra_panini(2)
  if salita() then
    mangia_panini(2)
  end if
else
  if salita() then
    mangia_panini(1)
  end if
end if
cammina()</pre><br><em>Partendo con 7 panini, con quanti panini rimarrai alla fine del percorso?</em><br>• <strong>Opzioni:</strong> <code>8</code> | <code>10</code> | <code>11</code> | <code>9</code> | <code>non ti rimarrà nessun panino</code>`,
            classification: "Simulazione deterministica passo-passo con diramazioni condizionali annidate.",
            logic: "Calcoliamo la variazione netta in ciascuno dei 10 tratti: chiosco+salita $\\implies 0$; chiosco+discesa $\\implies +2$; no chiosco+salita $\\implies -1$; no chiosco+discesa $\\implies 0$.",
            steps: [
                "I chioschi sono disegnati sulle linee che separano i tratti: quello sulla linea tra il 5 e il 6 si incontra all'<strong>inizio del tratto 6</strong>, e così per gli altri. Chioschi: tratti $6, 8, 9, 10$.",
                "Tratti 1..4 (nessun chiosco; discesa, salita, salita, discesa): $7 + 0 - 1 - 1 + 0 = 5$ panini.",
                "Tratto 5 (no chiosco + salita): $5 - 1 = 4$; Tratto 6 (chiosco + salita): $4 + 2 - 2 = 4$; Tratto 7 (no chiosco + salita): $4 - 1 = 3$.",
                "Tratti 8, 9, 10 (chiosco + discesa): $3 + 2 + 2 + 2 = 9$ panini.",
                "<strong>Metodo generale:</strong> per ogni tratto scrivi cosa succede ai panini (chiosco o no, salita o discesa) in una tabella e segui il totale tratto dopo tratto. Se scendi sotto zero, sei in difficoltà."
            ],
            answer: "9"
        },
        {
            id: "8.2",
            title: "Passeggiata in Montagna (Chioschi Minimi)",
            section: "Sezione 2: Programmazione",
            category: "Ottimizzazione & Greedy",
            techName: "Ottimizzazione Greedy su Profilo Altimetrico",
            descName: "Aprire un chiosco al tratto 1 e uno al tratto 4 per non restare mai senza panini",
            problem: "Partendo senza panini (0), quanti nuovi chioschi bisogna aggiungere al minimo all'inizio di tratti sprovvisti affinché tu possa completare il percorso senza mai restare senza panini?",
            fullText: `<strong>Testo integrale:</strong><br>Una volta arrivato, ti sei accorto di aver dimenticato i panini! I chioschi possono aggiungersi all'inizio di ogni tratto (incluso il primo) in cui non c'è già un chiosco. <em>Quanti chioschi dovrebbero aggiungersi <strong>al minimo</strong>, perché tu possa riuscire ad arrivare fino in fondo al percorso rispettando il procedimento, e partendo <strong>senza panini</strong>?</em><br>• <strong>Opzioni:</strong> <code>2</code> | <code>non serve aggiungere nessun chiosco</code> | <code>5</code> | <code>4</code> | <code>3</code>`,
            classification: "Ottimizzazione Greedy del numero minimo di rifornimenti su vincolo di non-negatività.",
            logic: "Un chiosco su un tratto in discesa fa guadagnare $+2$ panini; su un tratto in salita fa risparmiare $1$ panino (compri $2$ e ne mangi $2$ invece di mangiarne $1$ senza averli comprati). Partendo da $0$ bisogna non scendere mai sotto $0$ prima di arrivare ai chioschi del tratto 8.",
            steps: [
                "Chioschi già presenti: tratti $6, 8, 9, 10$. Partendo da $0$ panini, i tratti in salita senza chiosco (2, 3, 5, 7) costano $1$ panino ciascuno: servono $4$ panini prima di arrivare al tratto 8.",
                "Con un solo chiosco in più non basta: al tratto 1 dà $+2$ (arrivi a $0$ dopo i tratti 2 e 3) ma poi il tratto 5 ti lascia senza panino; se il chiosco in più non è al tratto 1, già il tratto 2 o il tratto 3 ti lascia senza panini.",
                "Con due chioschi in più (tratti $1$ e $4$): $0 \\to 2$ (t.1) $\\to 1 \\to 0$ (t.2, t.3) $\\to 2$ (t.4) $\\to 1$ (t.5) $\\to 1$ (t.6) $\\to 0$ (t.7), e poi i chioschi 8, 9, 10 ti rimettono in carreggiata. Bastano $2$ chioschi.",
                "<strong>Metodo generale:</strong> capisci quali tratti ti fanno perdere panini e quali te ne fanno guadagnare, poi metti i chioschi dove servono di più (all'inizio o nei punti dove rischi di restare senza)."
            ],
            answer: "2"
        },
        {
            id: "9.1",
            title: "Robot Tuttofare (Tracciamento Ciclo)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Simulazione di Automa a Stati Finiti",
            descName: "Ricordare che l'interruttore della stanza i comanda la luce della stanza i+1",
            problem: "10 stanze: robot in stanza 1. Luci accese: 1, 2, 4, 8, 9, 10; spente: 3, 5, 6, 7. Porte chiuse (lastre verticali nel disegno) tra 2-3, 4-5, 7-8, 8-9 e 10-uscita; le altre sono aperte. Il ciclo esegue: while luce_accesa() do if porta_chiusa() then premi_interruttore(); apri_porta() end if; avanza(). Dove si ferma?",
            fullText: `<strong>Testo integrale & Codice:</strong><br><pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">while luce_accesa() do
  if porta_chiusa() then
    premi_interruttore()
    apri_porta()
  end if
  avanza()
end while</pre><br><em>Dove si troverà il robot alla fine del procedimento?</em><br>• <strong>Opzioni:</strong> <code>nella stanza 3</code> | <code>nella stanza 7</code> | <code>nella stanza 8</code> | <code>nella stanza 6</code> | <code>il robot esce dall'appartamento</code>`,
            classification: "Tracciamento deterministico di automa con effetto ritardato sulla stanza successiva.",
            logic: "L'interruttore in ogni stanza commuta la luce della stanza successiva: quando il robot apre una porta chiusa, accende automaticamente la stanza in cui sta per entrare.",
            steps: [
                "Stanza 1 (luce ON, porta aperta) $\\implies$ avanza in 2. Stanza 2 (luce ON, porta chiusa) $\\implies$ accende luce 3, apre porta, avanza in 3.",
                "Stanza 3 (ora luce ON, porta aperta) $\\implies$ avanza in 4. Stanza 4 (luce ON, porta chiusa) $\\implies$ accende luce 5, apre porta, avanza in 5.",
                "Stanza 5 (ora luce ON, porta aperta) $\\implies$ avanza in 6. Nella stanza 6 la luce è OFF $\\implies$ il ciclo termina nella stanza 6.",
                "<strong>Metodo generale:</strong> esegui il programma a mano con una tabella: per ogni istruzione scrivi dove si trova il robot, lo stato della porta e delle luci. Va avanti finché non arriva al punto in cui si ferma."
            ],
            answer: "nella stanza 6"
        },
        {
            id: "9.2",
            title: "Robot Tuttofare (Sintesi Programma Più Corto)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Sintesi di Programma & Invariante di Ciclo",
            descName: "Aprire la porta se chiusa (2), avanzare (4), e se la nuova stanza è buia accenderla (3)",
            problem: "Componi la sequenza più corta di blocchi (1: se buio premi interruttore; 2: se porta chiusa apri porta; 3: se buio arretra, premi interruttore, avanza; 4: avanza; 5: se porta chiusa premi interruttore e apri porta) dentro 'ripeti mentre luce_accesa()' per arrivare sempre in fondo.",
            fullText: `<strong>Testo integrale:</strong><br>Devi tenere il ciclo <code>while luce_accesa()</code> più esterno e inserire al suo interno la sequenza più corta di numeri tra <code>1..5</code> affinché il robot arrivi sempre in fondo qualunque sia lo stato di luci e porte (con luce 1 accesa). <em>Qual è la sequenza più corta?</em> (Risposta aperta numerica).`,
            classification: "Sintesi di programma con mantenimento dell'invariante di ciclo (<code>luce_accesa() == true</code>).",
            logic: "Ad ogni iterazione dobbiamo aprire la porta davanti al robot se è chiusa (blocco <code>2</code>), avanzare nella stanza successiva (blocco <code>4</code>) e, se quest'ultima è buia, accenderla tramite l'interruttore della stanza appena lasciata (blocco <code>3</code>).",
            steps: [
                "Blocco <code>2</code>: <code>if porta_chiusa() then apri_porta()</code> garantisce di poter attraversare il varco.",
                "Blocco <code>4</code>: <code>avanza()</code> sposta il robot nella stanza successiva.",
                "Blocco <code>3</code>: <code>if not luce_accesa() then arretra(); premi_interruttore(); avanza()</code> ripristina l'invariante di luce accesa nella nuova stanza.",
                "Sequenza minima di 3 blocchi: <code>243</code>.",
                "Altre sequenze corrette di 3 blocchi con lo stesso numero di istruzioni ($7$, contando anche gli <code>if</code>): <code>423</code> e <code>432</code>. Anche <code>543</code> funziona, ma ha $8$ istruzioni, quindi non è la più corta.",
                "<strong>Metodo generale:</strong> scrivi a parole cosa deve succedere in un giro (aprire, avanzare, accendere se serve), poi cerca l'ordine delle istruzioni che lo fa nel modo più corto. Prova a mano le possibilità più brevi."
            ],
            answer: "243 (vanno bene anche 423 e 432)"
        },
        {
            id: "10.1",
            title: "Doppio Array Nero/Rosso (Terminazione)",
            section: "Sezione 2: Programmazione",
            category: "Grafi Funzionali",
            techName: "Raggiungibilità su Grafo Funzionale (Out-Degree 1)",
            descName: "Contare quanti nodi y del primo ciclo saltano tramite rosso nel bacino del 9",
            problem: "nero = [1, 2, 3, 0, 5, 6, 7, 8, 9, 4], rosso = [7, 0, 6, 2, 6, 3, 5, 3, 6, 7]. Partendo da x = 0, si segue rosso[x] solo quando x == y, altrimenti nero[x], finché x != 9. Per quanti valori di y in 0..9 la passeggiata termina?",
            fullText: `<strong>Testo integrale & Array:</strong><br><code>nero  = [1, 2, 3, 0, 5, 6, 7, 8, 9, 4]</code><br><code>rosso = [7, 0, 6, 2, 6, 3, 5, 3, 6, 7]</code><br>Partendo da $x = 0$, finché $x \\ne 9$: se $x = y$ allora $x \\leftarrow \\text{rosso}[x]$, altrimenti $x \\leftarrow \\text{nero}[x]$.<br><em>Quanti diversi valori di $y$ tra 0 e 9 potresti scegliere di modo che la passeggiata termini, senza andare avanti all'infinito?</em><br>• <strong>Opzioni:</strong> <code>2</code> | <code>non ce ne sono, la passeggiata va sempre avanti all'infinito</code> | <code>1</code> | <code>5</code> | <code>4</code>`,
            classification: "Analisi di orbite e bacini di attrazione su grafo funzionale con singola deviazione.",
            logic: "Senza usare <code>rosso</code>, partendo da $0$ si resta intrappolati nel ciclo $0 \\to 1 \\to 2 \\to 3 \\to 0$. Per terminare occorre scegliere $y \\in \\{0, 1, 2, 3\\}$ tale che <code>rosso[y]</code> atterri nella catena $4 \\to 5 \\to 6 \\to 7 \\to 8 \\to 9$.",
            steps: [
                "<code>y = 0</code>: $0 \\xrightarrow{\\text{rosso}} 7 \\xrightarrow{\\text{nero}} 8 \\xrightarrow{\\text{nero}} 9$ (termina).",
                "<code>y = 1</code>: $0 \\to 1 \\xrightarrow{\\text{rosso}} 0$ (ciclo infinito); <code>y = 3</code>: $0 \\to 1 \\to 2 \\to 3 \\xrightarrow{\\text{rosso}} 2$ (ciclo infinito).",
                "<code>y = 2</code>: $0 \\to 1 \\to 2 \\xrightarrow{\\text{rosso}} 6 \\xrightarrow{\\text{nero}} 7 \\to 8 \\to 9$ (termina).",
                "I valori validi di $y$ sono esattamente $2$ ($y = 0$ e $y = 2$).",
                "<strong>Metodo generale:</strong> segui le frecce con una matita: parti da 0 e vedi dove arrivi. Se giri in tondo non termini mai: cerca la scelta che ti porta fuori dal giro."
            ],
            answer: "2"
        },
        {
            id: "10.2",
            title: "Doppio Array Nero/Rosso (Visita Completa AB)",
            section: "Sezione 2: Programmazione",
            category: "Grafi Funzionali",
            techName: "Cammino Hamiltoniano su Grafo Funzionale",
            descName: "Uscire dall'ultimo nodo del primo ciclo (3) puntando all'inizio della seconda catena (4)",
            problem: "Modificando un solo valore rosso[y] = B e scegliendo y = A, per quale coppia AB riesci a visitare tutte e 10 le posizioni tra 0 e 9 prima di fermarti in 9?",
            fullText: `<strong>Testo integrale:</strong><br>Oltre a non voler passeggiare all'infinito, vorresti anche assicurarti di visitare <strong>tutte le posizioni</strong> tra 0 e 9. Per fortuna, ti sei accorto che potresti anche modificare un valore dell'array <em>rosso</em>! <em>Per quale coppia di valori $y$ e $\\text{rosso}[y]$ riusciresti a visitare tutti i numeri? Indica la risposta come <code>AB</code>, dove <code>A</code> è il valore di $y$ e <code>B</code> è il nuovo valore da assegnare a <code>rosso[y]</code>.</em> (Risposta aperta numerica).`,
            classification: "Costruzione di cammino hamiltoniano $0 \\leadsto 9$ mediante modifica di un arco.",
            logic: "Il grafo nero è composto dal ciclo $0 \\to 1 \\to 2 \\to 3 \\to 0$ e dalla catena $4 \\to 5 \\to 6 \\to 7 \\to 8 \\to 9$. L'unico modo per attraversare tutti i 10 nodi è percorrere per intero il primo ciclo fino a $3$ e poi saltare al nodo iniziale $4$ della seconda catena.",
            steps: [
                "Partendo da $0$ con $y = 3$ (<code>A = 3</code>), seguiamo gli archi neri $0 \\to 1 \\to 2 \\to 3$ visitando i primi 4 nodi.",
                "Dal nodo $3$, impostando <code>rosso[3] = 4</code> (<code>B = 4</code>), saltiamo sul nodo $4$.",
                "Da $4$ gli archi neri attraversano in sequenza $4 \\to 5 \\to 6 \\to 7 \\to 8 \\to 9$, toccando tutti i 10 numeri: codice <code>34</code>.",
                "<strong>Metodo generale:</strong> segui le frecce nodo per nodo e segna quali hai visitato. Per toccarli tutti devi decidere dove 'saltare' da un gruppo all'altro, e contare i passi totali."
            ],
            answer: "34"
        }
    ]
};