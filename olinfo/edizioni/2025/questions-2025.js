window.ALGOSOLVER_EDITIONS = window.ALGOSOLVER_EDITIONS || {};

window.ALGOSOLVER_EDITIONS["2025"] = {
    year: "2025",
    title: "Olinfo / Fibonacci 2025",
    subtitle: "Selezione Scolastica & Allenamento 2025",
    file: "olinfo-2025.html",
    storageKey: "algosolver_questions_2025_v9", // v9: invalida le copie salvate nei browser (revisione testi e valori da simulazione); incrementare a ogni modifica dei dati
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
            problem: "Due pesate su bilancia squilibrata (sinistra < destra): (1) Fragola + Banana < Anguria + Banana; (2) 2 Angurie < Fragola + Banana. Qual è l'ordine di peso dal più leggero al più pesante?",
            fullText: `<strong>Testo integrale:</strong><br>Oggi hai comprato alcuni frutti e poi hai provato a pesarli sulla tua bilancia, come vedi qui (vedi figura).<br>In tutte e due le prove le bilance sono squilibrate: il peso totale degli oggetti a sinistra è meno del peso totale degli oggetti a destra. Sai che i frutti di tipo uguale pesano tutti uguale. <em>Qual è l'ordine di peso dei frutti (dal più leggero al più pesante)?</em><br>• <strong>Opzioni:</strong> <code>leggero: Banana, medio: Anguria, pesante: Fragola</code> | <code>leggero: Anguria, medio: Banana, pesante: Fragola</code> | <code>leggero: Banana, medio: Fragola, pesante: Anguria</code> | <code>leggero: Fragola, medio: Anguria, pesante: Banana</code> | <code>leggero: Fragola, medio: Banana, pesante: Anguria</code>`,
            classification: "Sistema di disequazioni lineari su pesi strettamente positivi ($A, F, B > 0$).",
            logic: "Sottraiamo il frutto comune nella prima pesata e sostituiamo la disuguaglianza ottenuta nella seconda per determinare l'ordine completo.",
            steps: [
                "Dalla Pesata 1: $F + B < A + B \\implies F < A$ (la Fragola è più leggera dell'Anguria).",
                "Poiché $F < A$, si ha $2A > A + F$. Dalla Pesata 2 ($2A < F + B$) otteniamo $A + F < 2A < F + B \\implies A < B$.",
                "Catena completa dal più leggero al più pesante: <code>Fragola &lt; Anguria &lt; Banana</code>.",
                "<strong>Metodo generale:</strong> scrivi ogni pesata come disuguaglianza e togli da entrambi i piatti ciò che c'è su tutti e due. Quello che resta ti dice chi è più leggero di chi. Poi metti insieme le due informazioni e ordina i frutti."
            ],
            answer: "leggero: Fragola, medio: Anguria, pesante: Banana"
        },
        {
            id: "1.2",
            title: "Bilancia di Verdure",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Algebra & Logica",
            techName: "Simmetria Algebrica & Indecidibilità Parziale",
            descName: "Sommare le due disuguaglianze per trovare la verdura certamente più leggera",
            problem: "Due pesate (sinistra < destra): (1) 1 Carota + 2 Melanzane < 2 Patate + 1 Melanzana; (2) 2 Patate + 1 Carota < 2 Melanzane + 1 Patata. Cosa si può dedurre sul peso delle tre verdure?",
            fullText: `<strong>Testo integrale:</strong><br>Visto che hai anche comprato alcune verdure (patate, carote e melanzane), provi a pesare anche quelle sulla bilancia (vedi figura). In tutte e due le prove il peso degli oggetti a sinistra è minore di quello degli oggetti a destra.<br><em>Da questi risultati, cosa puoi dedurre sul peso di queste tre verdure?</em><br>• <strong>Opzioni:</strong> <code>non si può dedurre niente sui pesi delle tre verdure</code> | <code>la melanzana è la più leggera, la patata è intermedia e la carota è la più pesante</code> | <code>la carota è la più leggera, ma non si può sapere niente sulle altre due verdure</code> | <code>la patata è la più leggera, ma non si può sapere niente sulle altre due verdure</code> | <code>la carota è la più leggera, la patata è intermedia e la melanzana è la più pesante</code>`,
            classification: "Sistemi di disequazioni lineari con simmetria rispetto allo scambio di due variabili ($M \\leftrightarrow P$).",
            logic: "Togliendo da ogni piatto gli oggetti uguali si ottengono due disuguaglianze: la carota risulta più leggera sia della melanzana sia della patata, mentre tra melanzana e patata il sistema è simmetrico e non permette di decidere.",
            steps: [
                "Pesata 1 semplificata (tolgo una melanzana da entrambi i piatti): $C + M < 2P$. Pesata 2 semplificata (tolgo una patata): $C + P < 2M$.",
                "<strong>$C < M$:</strong> se fosse $C \\ge M$, dalla pesata 2 avremmo $2M > C + P \\ge M + P$, quindi $M > P$; ma allora $C + M > P + P = 2P$, contro la pesata 1.",
                "<strong>$C < P$:</strong> se fosse $C \\ge P$, dalla pesata 1 avremmo $2P > C + M \\ge P + M$, quindi $P > M$; ma allora $C + P > M + M = 2M$, contro la pesata 2.",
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
            descName: "Contare i gruppi già collegati dalle strade rosse e sottrarre 1",
            problem: "12 città (0..11) collegate da strade. 6 strade sono già ad alta velocità (rosso tratteggiato): (10,0), (11,8), (0,5), (0,4), (5,4), (4,7). Quante strade normali (nere) vanno potenziate al minimo per raggiungere ogni città da ogni altra viaggiando solo ad alta velocità?",
            fullText: `<strong>Testo integrale:</strong><br>A Olinfolandia ci sono $12$ città collegate da strade. Solo alcune di queste strade, tuttavia, sono ad alta velocità (rosso tratteggiato; vedi schema).<br><em>Qual è il numero minimo di strade normali (nere) che dovrebbero essere potenziate ad alta velocità (colorate di rosso), di modo che sia possibile raggiungere qualsiasi città partendo da qualsiasi altra città percorrendo solo strade ad alta velocità?</em><br>• <strong>Opzioni:</strong> <code>8</code> | <code>11</code> | <code>3</code> | <code>6</code> | <code>9</code>`,
            classification: "Conteggio delle componenti connesse $C$ in un grafo non orientato e calcolo degli archi ponte minimi ($C - 1$).",
            logic: "Ogni strada potenziata può unire al massimo due componenti connesse distinte in una sola: partendo da $C$ componenti servono esattamente $C - 1$ archi.",
            steps: [
                "Strade rosse: $(10,0)$, $(11,8)$, $(0,5)$, $(0,4)$, $(5,4)$, $(4,7)$. Le città collegate tra loro dalle sole strade rosse formano il gruppo $C_1 = \\{0, 4, 5, 7, 10\\}$ e il gruppo $C_2 = \\{8, 11\\}$.",
                "Le altre città non hanno nessuna strada rossa: $C_3 = \\{1\\}$, $C_4 = \\{2\\}$, $C_5 = \\{3\\}$, $C_6 = \\{6\\}$, $C_7 = \\{9\\}$.",
                "Totale gruppi: $C = 7$. Ogni strada potenziata unisce al più due gruppi, quindi servono almeno $7 - 1 = 6$ strade; e bastano, perché la rete delle strade (nere e rosse) è tutta collegata. Risposta: $6$.",
                "I costi scritti sulle strade non servono per questa domanda: contano solo i gruppi. Servono invece nella domanda successiva, dove si chiede il costo minimo.",
                "<strong>Metodo generale:</strong> disegna i gruppi di città già collegate: ogni nuova strada può unire al massimo due gruppi. Quindi se i gruppi sono $C$, servono $C-1$ strade. <em>Per approfondire: componenti connesse.</em>"
            ],
            answer: "6"
        },
        {
            id: "2.2",
            title: "Olinfolandia (Costo Minimo Alta Velocità)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Minimum Spanning Tree (Algoritmo di Kruskal)",
            descName: "Prendere le strade nere più economiche che uniscono gruppi ancora separati, senza formare cicli",
            problem: "Con lo stesso grafo di 12 città e i costi scritti sulle strade nere (le rosse sono già aperte), qual è il costo totale minimo per potenziare le strade nere in modo da collegare tutta Olinfolandia all'alta velocità?",
            fullText: `<strong>Testo integrale:</strong><br>Ora vorresti sapere anche quanto ti <em>costerebbe</em> al minimo collegare tutta Olinfolandia all'alta velocità, sapendo che ogni strada normale ha un diverso costo per essere potenziata (il numero riportato sopra la strada). <em>Qual è il costo totale minimo?</em> (Risposta aperta numerica).`,
            classification: "Minimum Spanning Tree (Albero Ricoprente Minimo) su grafo condensato dei 7 gruppi.",
            logic: "Applichiamo l'<strong>Algoritmo di Kruskal</strong> ordinando gli archi neri per peso crescente e selezionando i 6 archi più economici che uniscono componenti ancora separate.",
            steps: [
                "Partiamo dai $7$ gruppi già collegati dalle strade rosse: $\\{0,4,5,7,10\\}$, $\\{8,11\\}$ e le città singole $1, 2, 3, 6, 9$. Servono $6$ strade nere.",
                "Ordiniamo le strade nere per costo e prendiamo ognuna solo se unisce due gruppi ancora separati: <code>(0,6) = 3</code> unisce $6$ al gruppo grande; <code>(7,2) = 3</code> unisce $2$ al gruppo grande.",
                "<code>(6,3) = 6</code> unisce $3$ al gruppo grande. A parità di costo l'ordine non cambia il totale: <code>(3,4) = 6</code> e <code>(4,2) = 7</code> vanno scartate, perché collegano città già nello stesso gruppo (creerebbero un ciclo).",
                "<code>(1,2) = 8</code> unisce $1$; <code>(8,7) = 9</code> unisce il gruppo $\\{8,11\\}$; <code>(9,0) = 10</code> unisce $9$. Ora tutti i gruppi sono uno solo.",
                "Somma dei $6$ archi scelti: $3 + 3 + 6 + 8 + 9 + 10 = 39$. Controllo: provando tutte le scelte possibili di $6$ strade nere non si trova niente di meno costoso.",
                "<strong>Metodo generale:</strong> ordina le strade dalla più economica alla più cara e prendi una strada solo se unisce due gruppi ancora separati. Fermati quando tutto è collegato e somma i costi. <em>Per approfondire: algoritmo di Kruskal.</em>"
            ],
            answer: "39"
        },
        {
            id: "3.1",
            title: "Allevamento di Conigli (Coppie Raggiungibili)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Teoria dei Grafi",
            techName: "Decomposizione di Albero & Prodotto Cartesiano",
            descName: "Contare conigli liberi e carote libere e moltiplicare (3 × 3)",
            problem: "Un allevamento ad albero ha 3 rami dalla radice; il percorso centrale sotto la radice ha un lucchetto. Quante diverse coppie (coniglio, carota) possono raggiungersi?",
            fullText: `<strong>Testo integrale:</strong><br>Hai appena aperto un allevamento di conigli. L'allevamento comprende diverse aree, collegate da percorsi secondo questa struttura ad albero (vedi schema).<br>Alcune delle aree dell'allevamento contengono conigli, altre contengono dei campi di carote. I percorsi interni invece possono essere bloccati da una recinzione, indicata nello schema da un lucchetto, che i conigli non possono attraversare. <em>Nella configurazione sopra, quante sono le <strong>diverse coppie</strong> (coniglio, carota) per cui il coniglio può raggiungere la carota? Le coppie possono anche avere conigli e carote in comune tra loro.</em><br>• <strong>Opzioni:</strong> <code>3</code> | <code>6</code> | <code>9</code> | <code>20</code> | <code>12</code>`,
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
            problem: "Nell'allevamento dello schema (senza lucchetti), quanti percorsi interni (cerchi bianchi) devi bloccare al minimo di modo che nessun coniglio possa raggiungere nessuna carota?",
            fullText: `<strong>Testo integrale:</strong><br>L'ora del pranzo è terminata, e ora vuoi evitare che i conigli possano raggiungere ancora le carote. Se l'allevamento segue questo schema (vedi sopra):<br><em>Quanti percorsi interni (cerchi bianchi) devi bloccare al minimo di modo che nessun coniglio possa raggiungere nessuna carota?</em><br>• <strong>Opzioni:</strong> <code>5</code> | <code>1</code> | <code>3</code> | <code>4</code> | <code>2</code>`,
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
            title: "WallMars (256 Porte, 1 Interruttore Rotto)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ricerca & Informazione",
            techName: "Analisi nel Caso Peggiore (Ricerca Sequenziale)",
            descName: "Provare 255 porte (2 minuti l'una); la 256-esima si deduce per esclusione",
            problem: "256 porte automatiche inizialmente disattivate; esattamente 1 interruttore è rotto. Ogni minuto puoi (1) azionare un interruttore oppure (2) controllare se una porta è attiva. Quanti minuti servono al minimo, nel caso peggiore, per individuare l'interruttore rotto?",
            fullText: `<strong>Testo integrale:</strong><br>Nel nuovo centro commerciale <em>WallMars</em> ci sono $256$ porte automatiche, inizialmente tutte disattivate, e ognuna collegata ad un interruttore per attivarne il funzionamento. Da una soffiata anonima, hai scoperto che <strong>esattamente uno</strong> degli interruttori è rotto, ma non sai quale e devi scoprirlo!<br>Ogni minuto puoi fare esattamente una di queste 2 azioni:<br>1. azionare un interruttore: se è quello rotto non succede nulla, altrimenti cambia lo stato della porta (da disattiva a attiva oppure da attiva a disattiva, ma senza scoprire se alla fine è attiva o disattiva);<br>2. controllare se una data porta è attiva o disattiva.<br><em>Di quanti minuti hai bisogno al minimo per essere sicuro di capire qual è l'interruttore rotto, anche se sei sfortunato?</em><br>• <strong>Opzioni:</strong> <code>384</code> | <code>510</code> | <code>255</code> | <code>256</code> | <code>512</code>`,
            classification: "Ricerca sequenziale nel caso peggiore con costo $2$ per test e deduzione per esclusione sull'ultimo elemento.",
            logic: "Senza sensori globali, verificare un singolo interruttore richiede $2$ minuti (azionamento + verifica). Dopo $N - 1$ verifiche positive l'ultimo interruttore è noto per esclusione.",
            steps: [
                "Azionare un interruttore non dice nulla da solo: bisogna anche controllare la sua porta. Ogni interruttore provato costa quindi $1 + 1 = 2$ minuti.",
                "Nel caso peggiore (sfortunato) l'interruttore rotto è l'ultimo che si prova. Ma non serve provarli tutti: dopo $256 - 1 = 255$ prove andate a buon fine, l'unico rimasto è per forza quello rotto.",
                "Tempo: $255 \\times 2 = 510$ minuti.",
                "Non si può fare meglio: servono almeno $255$ azionamenti (se ne saltassi $2$, non distinguerei quale dei due è rotto) e, per ogni interruttore azionato, almeno un controllo della sua porta (altrimenti non so se ha funzionato).",
                "<strong>Metodo generale:</strong> ragiona sul caso peggiore con poche porte (es. 4): provi un interruttore alla volta, ogni prova costa $2$ minuti, e l'ultimo lo scopri per esclusione ($3 \\times 2 = 6$). Poi generalizza: $(N-1) \\times 2$."
            ],
            answer: "510"
        },
        {
            id: "4.2",
            title: "WallMars con Sensore di Consumo Elettrico (256 Porte)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ricerca & Informazione",
            techName: "Ricerca Binaria (Divide-et-Impera) con Oracolo",
            descName: "Commutare metà dei sospetti (1 min a interruttore) e leggere il contatore totale (1 min)",
            problem: "Con $256$ porte, aggiungendo la terza azione 'misurare il consumo elettrico totale (sapendo quante porte sono attive)', quanti minuti servono al minimo, nel caso peggiore, per trovare l'interruttore rotto?",
            fullText: `<strong>Testo integrale:</strong><br>Dopo averci pensato meglio, ti sei accorto che c'è una terza azione che puoi fare, sempre nel tempo di un minuto:<br>1. misurare il consumo elettrico totale di <em>WallMars</em>, capendo così esattamente quante porte sono attive in quel momento.<br><em>Con quest'altra possibilità, e le due precedenti, di quanti minuti hai bisogno per capire qual è l'interruttore rotto?</em> (Risposta aperta numerica).`,
            classification: "Ricerca binaria con costo lineare nel numero di commutazioni ($1$ minuto per singolo interruttore) + $1$ minuto per query dell'oracolo.",
            logic: "A ogni iterazione dimezziamo i candidati commutando metà degli interruttori rimasti ($N/2$ minuti) e leggendo il consumo globale ($1$ minuto) per sapere in quale metà si trova l'interruttore che non ha cambiato stato.",
            steps: [
                "Idea: se azioni un gruppo di interruttori e poi misuri il consumo, il contatore sale di quanti ne hai azionati se il rotto non è nel gruppo, di uno in meno se c'è. Una misura dice quindi se il rotto sta nel gruppo o fuori.",
                "Azioni $128$ interruttori ($128$ min) e misuri ($1$ min): i sospetti scendono da $256$ a $128$. Poi $64+1$, $32+1$, $16+1$, $8+1$, $4+1$, $2+1$, $1+1$ minuti, fino a un solo sospetto.",
                "Azionamenti: $128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255$ minuti. Misure: $8$ minuti (si dimezza $8$ volte: $256 = 2^8$). Totale: $255 + 8 = 263$ minuti.",
                "Non si può fare meglio. Servono almeno $255$ azionamenti (se ne saltassi $2$, non distinguerei quale dei due è rotto). Servono almeno $8$ misure, perché ognuna dà una sola informazione sì/no e per scegliere tra $256$ possibilità ne servono $\\log_2 256 = 8$.",
                "<strong>Metodo generale:</strong> con il sensore dimezzi i candidati a ogni giro: azioni metà degli interruttori e leggi il consumo per capire in quale metà sta il guasto. Conta i giri ($\\log_2 N$) e gli azionamenti totali ($N-1$). <em>Per approfondire: 'ricerca binaria'.</em>"
            ],
            answer: "263"
        },
        {
            id: "5.1",
            title: "Pile di Libri (Solo Aggiunta)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ottimizzazione & Greedy",
            techName: "Livellamento Monotono su Array 1D",
            descName: "Portare tutte le 5 pile all'altezza della più alta (4 libri)",
            problem: "5 pile di libri di greco antico con altezze [3, 2, 4, 3, 2]. Quanti libri devi aggiungere al minimo per portarle tutte alla stessa altezza?",
            fullText: `<strong>Testo integrale:</strong><br>Per la verifica di <em>greco antico</em> devi studiare $5$ pile di libri di varie altezze. Mentre li osservi, raccogliendo le forze per iniziare a leggerli, sei un po' infastidito dal fatto che le pile hanno altezze diverse (vedi figura). <em>Quanti libri dovresti <strong>aggiungere</strong> al minimo per portare tutte le pile alla stessa altezza?</em><br>• <strong>Opzioni:</strong> <code>7</code> | <code>2</code> | <code>6</code> | <code>8</code> | <code>4</code>`,
            classification: "Ottimizzazione su array 1D con operazione di solo incremento ($h_i \\leftarrow h_i + 1$).",
            logic: "L'altezza comune minima raggiungibile è il massimo delle altezze iniziali $H = \\max_i h_i = 4$.",
            steps: [
                "Contando i libri di ogni pila nella figura, le altezze sono <code>[3, 2, 4, 3, 2]</code> (massimo = $4$).",
                "Se si possono solo aggiungere libri, nessuna pila può scendere: l'altezza comune è almeno quella della pila più alta, cioè $4$. Scegliere un'altezza maggiore costerebbe di più.",
                "Libri da aggiungere: $(4-3) + (4-2) + (4-4) + (4-3) + (4-2) = 1 + 2 + 0 + 1 + 2 = 6$.",
                "<strong>Metodo generale:</strong> se puoi solo aggiungere libri, tutte le pile devono arrivare alla più alta. Per ogni pila conta quanti libri mancano e somma."
            ],
            answer: "6"
        },
        {
            id: "5.2",
            title: "Pile di Libri (Spostamento o Aggiunta)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Ottimizzazione & Greedy",
            techName: "Bilanciamento di Carico & Quota Minima",
            descName: "Spostare il libro che supera quota 3 e aggiungerne 1 dalla riserva",
            problem: "Con le stesse 5 pile [3, 2, 4, 3, 2], ora puoi sia aggiungere nuovi libri sia spostarli da una pila all'altra. Quanti libri devi spostare o aggiungere al minimo per portarle tutte alla stessa altezza?",
            fullText: `<strong>Testo integrale:</strong><br>Osservando ancora meglio le pile (vedi figura), hai pensato che non solo potresti <strong>aggiungere</strong> nuovi libri prendendoli dalla tua riserva, ma potresti anche <strong>spostare</strong> i libri che ci sono da una pila all'altra. <em>Quanti libri dovresti <strong>spostare o aggiungere</strong> al minimo, per portare tutte le pile alla stessa altezza?</em><br>• <strong>Opzioni:</strong> <code>6</code> | <code>4</code> | <code>2</code> | <code>3</code> | <code>1</code>`,
            classification: "Load balancing con operazione di trasferimento interno e aggiunta esterna.",
            logic: "Non potendo togliere libri dal gioco, l'altezza finale comune deve essere almeno $\\lceil 14 / 5 \\rceil = 3$ ($15$ libri totali). I libri in eccesso sopra $3$ si spostano, quelli che mancano ancora si aggiungono dalla riserva.",
            steps: [
                "Altezze: <code>[3, 2, 4, 3, 2]</code>, totale $14$ libri su $5$ pile. L'altezza comune non può essere $2$ (bisognerebbe eliminare libri) e con $3$ servono $15$ libri.",
                "Altezza $3$: la pila da $4$ ha $1$ libro in eccesso, le due pile da $2$ ne mancano $1$ ciascuna. Spostiamo il libro in eccesso su una delle due pile basse ($1$ mossa).",
                "L'altra pila bassa riceve $1$ libro dalla riserva ($1$ aggiunta). Totale: $1 + 1 = 2$ mosse.",
                "Non si può fare con meno: con altezza $3$ mancano $2$ libri e ogni mossa ne sistema al più $1$; con altezza $4$ servirebbero $6$ libri.",
                "<strong>Metodo generale:</strong> se puoi anche spostare, conviene l'altezza più bassa possibile: il totale dei libri diviso il numero di pile, arrotondato per eccesso. Ogni libro che manca a una pila costa una mossa (spostato o aggiunto)."
            ],
            answer: "2"
        },
        {
            id: "6.1",
            title: "Scart City (Quartiere Stretto 1D)",
            section: "Sezione 1: Logico-Algoritmico",
            category: "Griglie & Array",
            techName: "Copertura di Intervalli Unidimensionali 1D",
            descName: "Segnare gli isolati coperti dal raggio di ciascuna discarica lungo la fila di 18 caselle",
            problem: "Quartiere stretto di 18 isolati in linea: discarica livello 1 in pos. 3, discarica livello 2 in pos. 8, discarica livello 1 in pos. 15, discarica livello 3 in pos. 18. Quante case non sentono alcun odore?",
            fullText: `<strong>Testo integrale:</strong><br>La città di <em>Scart City</em> è famosa per le sue numerose discariche. Ogni discarica ha un <em>livello di odorosità</em> $k$, che vuol dire che se ne sente l'odore in tutte le case fino ad una distanza di $k$. Per esempio, nella configurazione <em>casa – discarica di livello 1 – casa – casa</em>, solo la casa più a destra è abbastanza lontana dalla discarica.<br>Vuoi acquistare alcune case nel <em>quartiere stretto</em>, che è una linea di $18$ isolati come in figura.<br><em>Quante sono le case del quartiere stretto da cui non si sente l'odore di nessuna discarica?</em><br>• <strong>Opzioni:</strong> <code>9</code> | <code>2</code> | <code>5</code> | <code>7</code> | <code>1</code>`,
            classification: "Unione di intervalli chiusi $[p_i - k_i, p_i + k_i]$ su dominio discreto $[1, 18]$.",
            logic: "Calcoliamo l'intervallo $[p_i - k_i, p_i + k_i]$ coperto da ogni discarica e contiamo gli isolati esclusi dall'unione.",
            steps: [
                "Discarica <code>1</code> in pos. 3 $\\implies$ copre $[2, 4]$.",
                "Discarica <code>2</code> in pos. 8 $\\implies$ copre $[6, 10]$.",
                "Discarica <code>1</code> in pos. 15 $\\implies$ copre $[14, 16]$; Discarica <code>3</code> in pos. 18 $\\implies$ copre $[15, 18]$.",
                "Isolati liberi da odori: <code>1, 5, 11, 12, 13</code>. Sono tutte case (le discariche sono agli isolati 3, 8, 15, 18, già coperti) $\\implies$ totale $5$.",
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
            fullText: `<strong>Testo integrale:</strong><br>Sei anche interessato alle case nel <em>quartiere quadro</em>, che è composto da $8 \\times 6$ isolati come in figura.<br>Attenzione che l'odore <strong>a ogni passo</strong> si propaga a tutti gli isolati direttamente adiacenti, ma <strong>non in diagonale</strong> (ma diversi passi di propagazione possono avvenire in direzioni diverse). Per esempio, in una configurazione $5 \\times 4$ con una sola discarica di livello $2$ in terza riga e terza colonna, ci sono $8$ case abbastanza lontane dalla discarica.<br><em>Quante sono le case del quartiere quadro da cui non si sente l'odore di nessuna discarica?</em><br>• <strong>Opzioni:</strong> <code>9</code> | <code>7</code> | <code>1</code> | <code>2</code> | <code>8</code>`,
            classification: "Multi-source BFS / Raggiungibilità in metrica $L_1$ ($|r - r_i| + |c - c_i| \\le k_i$) su griglia $6 \\times 8$.",
            logic: "Una casa $(r, c)$ è priva di odori se e solo se $|r - r_i| + |c - c_i| > k_i$ per ciascuna delle 9 discariche.",
            steps: [
                "<strong>Regola di propagazione:</strong> a ogni passo l'odore va in un isolato adiacente in orizzontale o in verticale, mai in diagonale. Quindi una discarica di livello $k$ si sente in tutti gli isolati a distanza $|\\Delta r| + |\\Delta c| \\le k$. Controllo sull'esempio: griglia $5 \\times 4$ ($20$ isolati), discarica di livello $2$ al centro: la sentono $1 + 4 + 7 = 12$ isolati, restano $20 - 12 = 8$ case, come dice il testo.",
                "La discarica <code>(1,4)</code> con $k=4$ lascia libere solo le celle con $r + |c-4| > 5$.",
                "Le discariche inferiori <code>(5,5)</code> ($k=3$), <code>(6,6)</code> ($k=3$), <code>(4,7)</code> ($k=1$) e <code>(6,8)</code> ($k=1$) coprono la fascia centrale e destra.",
                "Case completamente libere: <code>(2,8)</code>, <code>(3,1)</code>, <code>(3,8)</code>, <code>(4,1)</code>, <code>(4,2)</code>, <code>(5,1)</code>, <code>(6,1)</code>, <code>(6,2)</code> $\\implies$ totale $8$.",
                "<strong>Metodo generale:</strong> per ogni casa calcola quanti passi (orizzontali + verticali) la separano da ciascuna discarica: se per tutte è maggiore del raggio, la casa è senza odori. Conta quelle case. <em>Per approfondire: 'distanza di Manhattan'.</em>"
            ],
            answer: "8"
        },
        {
            id: "7.1",
            title: "Codice Segreto (t = 8, array[6])",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Permutazione Ricorsiva Divide-et-Impera",
            descName: "Ribaltare prima tutto l'array [0..7], poi i blocchi da 4, poi le coppie da 2",
            problem: "Inizializzato array[i] = i per i = 0..7, si esegue while len >= 2: ribalta ogni blocco di lunghezza len, poi len = len / 2. Che numero sarà contenuto in array[6] alla fine?",
            fullText: `<strong>Testo integrale:</strong><br>Un <em>array</em> $a$ di lunghezza $n$ è una sequenza di numeri interi indicizzati da zero, che indichiamo con $a[0], a[1], \\ldots a[n-1]$.<br>Durante una pausa dallo studio del greco antico hai scoperto la funzione <code>ribalta</code>! Questa funzione dato un <code>array</code>, un indice di <code>inizio</code> e una <code>lunghezza</code>, modifica l'array invertendo l'ordine dei suoi primi <code>lunghezza</code> elementi a partire da <code>array[inizio]</code> (pseudocodice e blocchi in figura):<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">function ribalta(array: integer[], inizio: integer, lunghezza: integer)
  fine &larr; inizio + lunghezza - 1
  for i in [0 &hellip; lunghezza / 2) do
    (array[inizio + i], array[fine - i]) &larr; (array[fine - i], array[inizio + i])
  end for
end function</pre>Ora vuoi usare questa funzione per generare un codice segreto! Dato un <code>array</code> di lunghezza totale $t = 8$, esegui questo procedimento (pseudocodice e blocchi in figura):<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">for i in [0 &hellip; t) do
  array[i] &larr; i
end for
len &larr; t
while len &ge; 2 do
  for i in [0 &hellip; t / len) do
    ribalta(array, i &times; len, len)
  end for
  len &larr; len / 2
end while</pre><em>Alla fine del procedimento, che numero sarà contenuto in <code>array[6]</code>?</em><br>• <strong>Opzioni:</strong> <code>7</code> | <code>0</code> | <code>6</code> | <code>2</code> | <code>3</code>`,
            classification: "Composizione di ribaltamenti di blocchi allineati su array 0-based di lunghezza $t = 2^k$: ogni ribaltamento inverte i bit bassi dell'indice.",
            logic: "Ribaltare un blocco di lunghezza $2^j$ trasforma la posizione $p$ del blocco in $2^j - 1 - p$, cioè rovescia le ultime $j$ cifre binarie della posizione. Ripetendo con $j = k, k-1, \\dots, 1$ si rovesciano più gruppi di cifre, e alla fine <code>array[i]</code> vale $i$ con alcune cifre binarie rovesciate (sempre le stesse, per ogni $i$).",
            steps: [
                "Iniziale: <code>[0, 1, 2, 3, 4, 5, 6, 7]</code>.",
                "<code>len = 8</code> (ribalta tutto): <code>[7, 6, 5, 4, 3, 2, 1, 0]</code>.",
                "<code>len = 4</code> (ribalta le due metà): <code>[4, 5, 6, 7, 0, 1, 2, 3]</code>.",
                "<code>len = 2</code> (ribalta le coppie): <code>[5, 4, 7, 6, 1, 0, 3, 2]</code> $\\implies$ <code>array[6] = 3</code>.",
                "Osservazione: alla fine <code>array[i]</code> è l'indice $i$ con la cifra binaria più a sinistra e quella più a destra rovesciate (cioè lo XOR con $5 = 101_2$): $6 = 110_2 \\to 011_2 = 3$ (<code>array[6] = 3</code>), mentre $5 = 101_2 \\to 000_2 = 0$ (<code>array[5] = 0</code>).",
                "<strong>Metodo generale:</strong> scrivi la posizione in binario con poche cifre ($t = 8$ → 3 cifre) e segui cosa fa ogni ribaltamento alle cifre. Quando vedi che l'effetto è sempre lo stesso, lo descrivi con una regola."
            ],
            answer: "3"
        },
        {
            id: "7.2",
            title: "Codice Segreto Scalato (t = 1024, array[619])",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Inversione dei Bit Bassi (XOR con Maschera Alternata)",
            descName: "Scrivere l'indice in binario su 10 cifre e rovesciare una cifra sì e una no (maschera 1010101010)",
            problem: "Ripetendo lo stesso procedimento con un array di lunghezza totale t = 1024, che numero sarà contenuto in array[619] alla fine?",
            fullText: `<strong>Testo integrale:</strong><br>Non essendo soddisfatto di un codice così corto, decidi di ripetere il procedimento con un <em>array</em> di lunghezza totale $t = 1024$. <em>Alla fine del procedimento, che numero sarà contenuto in <code>array[619]</code>?</em> (Risposta aperta numerica). Il procedimento è quello della domanda precedente (con la funzione <code>ribalta</code>), con $t = 1024$ al posto di $t = 8$.`,
            classification: "Composizione di ribaltamenti di blocchi con $t = 2^{10}$: <code>array[i]</code> $= i \\oplus 682$ (XOR con la maschera $682 = 1010101010_2$).",
            logic: "Con $t = 2^{m}$ i ribaltamenti rovesciano le ultime $m, m-1, \\dots, 1$ cifre binarie dell'indice. La cifra in posizione $p$ (contando da sinistra) viene rovesciata $p$ volte: un numero dispari di volte se $p$ è dispari, pari altrimenti. Alla fine <code>array[k]</code> è quindi $k$ con una cifra binaria sì e una no rovesciata, a partire dalla più a sinistra. Per $t = 1024$ ($m = 10$) la maschera è $1010101010_2 = 682$.",
            steps: [
                "<strong>Regola:</strong> scrivi l'indice in binario su $10$ cifre e rovescia ($0 \\leftrightarrow 1$) le cifre in posizione 1, 3, 5, 7, 9 contando da sinistra (cioè sommi mod 2 con $1010101010_2 = 682$).",
                "<strong>Per l'indice $619$:</strong> $619 = 1001101011_2$. Rovesciando le cifre in posizione 1, 3, 5, 7, 9 si ottiene $0011000001_2 = 128 + 64 + 1 = 193$.",
                "<strong>Controllo veloce con $t = 8$</strong> (maschera $101_2 = 5$): $6 = 110_2 \\to 011_2 = 3$, come nella domanda 7.1. Risposta per <code>array[619]</code>: <code>193</code>.",
                "Ho controllato anche eseguendo davvero la procedura su un array di $1024$ elementi: <code>array[619] = 193</code>.",
                "<strong>Metodo generale:</strong> stessa idea del caso piccolo: ogni ribaltamento inverte alcune cifre della posizione scritta in binario, e la cifra in posizione $p$ si inverte $p$ volte. Applica la regola al numero richiesto e riconvertilo in decimale. Controlla con il caso piccolo. <em>Per approfondire: operazione 'XOR'.</em>"
            ],
            answer: "193"
        },
        {
            id: "8.1",
            title: "Passeggiata in Montagna (Simulazione)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Simulazione Condizionale & Bilancio Risorse",
            descName: "Aggiornare i panini tratto per tratto tra chioschi (+2), salite (-1 o -2) e discese",
            problem: "Parti con 3 panini per 10 tratti: chioschi all'inizio dei tratti 3, 7, 9, 10; salite nei tratti 2, 4, 6, 9; discese nei tratti 1, 3, 5, 7, 8, 10. Con quanti panini rimani alla fine?",
            fullText: `<strong>Testo integrale:</strong><br>Vuoi andare a fare una passeggiata in montagna, portandoti dietro $3$ panini (vedi figura).<br>La passeggiata prevede $10$ tratti di percorso e passa per alcuni chioschi del pane. In ogni tratto seguirai questo procedimento, partendo dall'inizio del tratto (pseudocodice e blocchi in figura):<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">if chiosco() then
  compra_panini(2)
  if salita() then
    mangia_panini(2)
  end if
else
  if salita() then
    mangia_panini(1)
  end if
end if
cammina()</pre><em>Con quanti panini rimarrai alla fine del percorso?</em><br>• <strong>Opzioni:</strong> <code>6</code> | <code>non ti rimarrà nessun panino</code> | <code>7</code> | <code>4</code> | <code>3</code>`,
            classification: "Simulazione deterministica passo-passo con diramazioni condizionali annidate.",
            logic: "Calcoliamo la variazione netta in ciascuno dei 10 tratti: chiosco+salita $\\implies 0$ (compri $2$, mangi $2$); chiosco+discesa $\\implies +2$; no chiosco+salita $\\implies -1$; no chiosco+discesa $\\implies 0$.",
            steps: [
                "I chioschi sono disegnati sulle linee che separano i tratti: quello sul picco tra il 2 e il 3 si incontra all'<strong>inizio del tratto 3</strong>, e così per gli altri. Chioschi: tratti $3, 7, 9, 10$. Salite (frecce verso l'alto): tratti $2, 4, 6, 9$.",
                "Tratto 1 (no chiosco, discesa): $3$. Tratto 2 (no chiosco, salita): $3 - 1 = 2$.",
                "Tratto 3 (chiosco, discesa): $2 + 2 = 4$. Tratto 4 (no chiosco, salita): $4 - 1 = 3$. Tratto 5 (discesa): $3$. Tratto 6 (salita): $3 - 1 = 2$.",
                "Tratto 7 (chiosco, discesa): $2 + 2 = 4$. Tratto 8 (no chiosco, discesa): $4$. Tratto 9 (chiosco + salita): $4 + 2 - 2 = 4$. Tratto 10 (chiosco, discesa): $4 + 2 = 6$ panini.",
                "<strong>Metodo generale:</strong> per ogni tratto scrivi cosa succede ai panini (chiosco o no, salita o discesa) in una tabella e segui il totale tratto dopo tratto. Se scendi sotto zero, sei in difficoltà."
            ],
            answer: "6"
        },
        {
            id: "8.2",
            title: "Passeggiata in Montagna (Chioschi Minimi)",
            section: "Sezione 2: Programmazione",
            category: "Ottimizzazione & Greedy",
            techName: "Ottimizzazione Greedy su Profilo Altimetrico",
            descName: "Aprire un chiosco all'inizio del tratto 1 (o del 2) per non restare mai senza panini",
            problem: "Partendo senza panini (0), quanti nuovi chioschi bisogna aggiungere al minimo all'inizio di tratti sprovvisti affinché tu possa completare il percorso senza mai restare senza panini?",
            fullText: `<strong>Testo integrale:</strong><br>Una volta arrivato, ti sei accorto di aver dimenticato i panini! C'è solo una soluzione: sperare che aprano altri chioschi nel frattempo. I chioschi possono aggiungersi all'inizio di ogni tratto (incluso il primo) in cui non c'è già un chiosco. <em>Quanti chioschi dovrebbero aggiungersi <strong>al minimo</strong>, perché tu possa riuscire ad arrivare fino in fondo al percorso rispettando il procedimento, e partendo <strong>senza panini</strong>?</em><br>• <strong>Opzioni:</strong> <code>1</code> | <code>5</code> | <code>non serve aggiungere nessun chiosco</code> | <code>4</code> | <code>2</code>`,
            classification: "Ottimizzazione Greedy del numero minimo di rifornimenti su vincolo di non-negatività.",
            logic: "Un chiosco su un tratto in discesa fa guadagnare $+2$ panini; su un tratto in salita non cambia nulla (compri $2$ e ne mangi $2$) ma evita di mangiarne $1$ senza averlo. Partendo da $0$ non si può mai mangiare un panino che non c'è.",
            steps: [
                "Chioschi già presenti: tratti $3, 7, 9, 10$. Le salite senza chiosco (tratti $2, 4, 6$) costano $1$ panino ciascuna, e il primo chiosco è solo al tratto $3$: già nel tratto $2$ (salita) con $0$ panini ci si blocca. Quindi <strong>non basta non aggiungere nessun chiosco</strong>.",
                "Con un chiosco in più al tratto $1$ (discesa) si guadagnano $2$ panini: $0 \\to 2$ (t.1) $\\to 1$ (t.2) $\\to 3$ (t.3, chiosco in discesa) $\\to 2$ (t.4) $\\to 2$ (t.5) $\\to 1$ (t.6) $\\to 3$ (t.7) $\\to 3$ (t.8) $\\to 3$ (t.9) $\\to 5$ (t.10). Non resta mai senza panini.",
                "Basta quindi $1$ chiosco. Funziona anche aggiungerlo al tratto $2$ (chiosco + salita: compri $2$ e ne mangi $2$, così il tratto $2$ si supera e poi il tratto $3$ ne dà altri $2$). Ho controllato tutte le possibilità: nessun'altra scelta con un solo chiosco funziona.",
                "<strong>Metodo generale:</strong> capisci quali tratti ti fanno perdere panini e quali te ne fanno guadagnare, poi metti i chioschi dove servono di più (all'inizio o nei punti dove rischi di restare senza)."
            ],
            answer: "1"
        },
        {
            id: "9.1",
            title: "Robot Tuttofare (Tracciamento Ciclo)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Simulazione di Automa a Stati Finiti",
            descName: "Ricordare che l'interruttore della stanza i comanda la luce della stanza i+1",
            problem: "10 stanze: robot in stanza 1. Luci accese: 1, 3, 6, 7, 8; spente: 2, 4, 5, 9, 10. Porte chiuse (lastre verticali nel disegno) dopo le stanze 1, 3, 5, 7, 9 e 10; le altre sono aperte. L'interruttore di ogni stanza comanda la luce della stanza successiva. Il ciclo esegue: while luce_accesa() do if porta_chiusa() then premi_interruttore(); apri_porta() end if; avanza(). Dove si ferma?",
            fullText: `<strong>Testo integrale:</strong><br>Hai comprato un nuovo robot tuttofare, e vuoi fargli pulire casa! Il suo appartamento è composto da una sequenza di $10$ stanze una dopo l'altra. Le stanze sono separate da porte, e ciascuna ha un interruttore che regola la luce della <strong>stanza successiva</strong>. Inizialmente, il robot si trova nella stanza $1$, e le luci e porte sono in questo stato (le porte chiuse sono quelle verticali che sbarrano la strada al robot, impedendogli di avanzare): vedi figura.<br>Hai programmato il robot per seguire questo procedimento (in pseudocodice e a blocchi, vedi figura):<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">while luce_accesa() do
  if porta_chiusa() then
    premi_interruttore()
    apri_porta()
  end if
  avanza()
end while</pre><em>Dove si troverà il robot alla fine del procedimento?</em><br>• <strong>Opzioni:</strong> <code>nella stanza 5</code> | <code>nella stanza 2</code> | <code>nella stanza 9</code> | <code>il robot esce dall'appartamento</code> | <code>nella stanza 6</code>`,
            classification: "Tracciamento deterministico di automa con effetto ritardato sulla stanza successiva.",
            logic: "L'interruttore in ogni stanza commuta la luce della stanza successiva: quando il robot apre una porta chiusa, accende automaticamente la stanza in cui sta per entrare.",
            steps: [
                "Stato iniziale (dal disegno): luci accese nelle stanze $1, 3, 6, 7, 8$; porte chiuse dopo le stanze $1, 3, 5, 7, 9, 10$; le altre porte sono aperte. Ricorda: l'interruttore di una stanza accende la luce della <strong>successiva</strong>.",
                "Stanza 1 (luce accesa, porta chiusa): preme l'interruttore, che accende la luce della stanza $2$ (era spenta), apre la porta e avanza in $2$.",
                "Stanza 2 (ora luce accesa, porta già aperta): avanza in $3$. Stanza 3 (luce accesa, porta chiusa): accende la luce della stanza $4$, apre la porta, avanza in $4$.",
                "Stanza 4 (ora luce accesa, porta aperta): avanza in $5$ senza premere nessun interruttore. La stanza $5$ è rimasta buia: la condizione <code>luce_accesa()</code> è falsa e il ciclo termina. Il robot si ferma nella <strong>stanza 5</strong>.",
                "<strong>Metodo generale:</strong> esegui il programma a mano con una tabella: per ogni giro scrivi dove si trova il robot, lo stato della porta e delle luci (ricordando che l'interruttore agisce sulla stanza dopo). Va avanti finché non arriva al punto in cui si ferma."
            ],
            answer: "nella stanza 5"
        },
        {
            id: "9.2",
            title: "Robot Tuttofare (Sintesi Programma Più Corto)",
            section: "Sezione 2: Programmazione",
            category: "Algoritmi & Coding",
            techName: "Sintesi di Programma & Invariante di Ciclo",
            descName: "Aprire la porta se chiusa (3), avanzare (2) e, se la nuova stanza è buia, tornare indietro ad accenderla (5)",
            problem: "Componi la sequenza più corta (meno istruzioni) di blocchi tra 1..5 (1: se buio premi interruttore; 2: avanza; 3: se porta chiusa apri porta; 4: se porta chiusa premi interruttore e apri porta; 5: se buio arretra, premi interruttore, avanza) dentro 'ripeti mentre luce_accesa()', così che il robot arrivi sempre in fondo qualunque sia lo stato iniziale di luci e porte (con luce 1 accesa).",
            fullText: `<strong>Testo integrale:</strong><br>Non sei molto convinto del procedimento che hai programmato prima, allora hai deciso di modificarlo di modo che <strong>qualunque</strong> sia lo stato delle porte e delle luci, il robot arrivi sempre fino alla fine dell'appartamento, <strong>a patto che la luce nella stanza iniziale sia accesa</strong>. Purtroppo però il robot ha una programmazione molto vincolata! Devi per forza tenere il ciclo "ripeti mentre" più esterno, mentre al suo interno puoi mettere in sequenza i blocchi di istruzioni che preferisci, scegliendo tra questi $5$ possibili (vedi figura, a blocchi e in pseudocodice).<br>Per riportare la programmazione al robot, devi quindi scrivere una sequenza di numeri da $1$ a $5$ (anche ripetuti), che corrisponde ai blocchi di istruzioni da eseguire nel ciclo. Per esempio, il programma riportato nella domanda precedente corrisponde al programma <strong>42</strong>, ma purtroppo non sempre consente al robot di arrivare in fondo all'appartamento. <em>Quale sarebbe invece un programma corretto?</em> Tieni conto che il robot non può avanzare se la porta è chiusa, e in caso di più programmi corretti, riporta <strong>quello più corto (con meno istruzioni)</strong>. (Risposta aperta numerica).`,
            classification: "Sintesi di programma con mantenimento dell'invariante di ciclo (<code>luce_accesa() == true</code>) e conteggio delle istruzioni.",
            logic: "Ad ogni giro del ciclo il robot deve poter attraversare la porta davanti a sé (blocco <code>3</code>, se è chiusa), avanzare (blocco <code>2</code>) e, se la nuova stanza è buia, tornare indietro ad accenderla (blocco <code>5</code>): così il ciclo non termina mai finché non si è usciti.",
            steps: [
                "Perché <code>42</code> non basta: se la porta è già aperta e la luce della stanza successiva è spenta, il blocco <code>4</code> non fa niente (agisce solo con la porta chiusa), il robot avanza nella stanza buia e il ciclo termina.",
                "Servono tre cose: avanzare (blocco <code>2</code>), aprire le porte chiuse (blocco <code>3</code> o <code>4</code>) e accendere le stanze buie in cui si entra. Il blocco <code>1</code> non serve a nulla: il ciclo gira solo se la stanza corrente è accesa, e l'interruttore accende la stanza <em>successiva</em>. L'unico blocco che accende la stanza buia dopo averci messo piede è il <code>5</code> (arretra, premi, avanza).",
                "Contando le istruzioni (anche gli <code>if</code>): blocco <code>2</code> = $1$, blocco <code>3</code> = $2$, blocco <code>5</code> = $4$: in tutto $7$. Con il blocco <code>4</code> invece del <code>3</code> si arriverebbe a $8$.",
                "Un programma corretto di $7$ istruzioni è <code>325</code>: apre la porta se chiusa, avanza, e se la nuova stanza è buia torna indietro, accende la luce e avanza di nuovo. Funzionano anche <code>235</code> e <code>253</code>, che hanno lo stesso numero di istruzioni.",
                "Verifica: ho provato in codice ogni sequenza di al più $5$ blocchi su tutte le combinazioni di luci e porte (appartamenti da $4$ e $5$ stanze): nessun programma con meno di $7$ istruzioni è sempre corretto.",
                "<strong>Metodo generale:</strong> scrivi a parole cosa deve succedere in un giro (aprire, avanzare, accendere se serve), poi cerca l'ordine delle istruzioni che lo fa nel modo più corto. Prova a mano le possibilità più brevi e controlla i casi difficili (porta aperta ma stanza buia, porta chiusa ma stanza accesa)."
            ],
            answer: "325 (vanno bene anche 235 e 253)"
        },
        {
            id: "10.1",
            title: "Doppio Array Nero/Rosso (Terminazione)",
            section: "Sezione 2: Programmazione",
            category: "Grafi Funzionali",
            techName: "Raggiungibilità su Grafo Funzionale (Out-Degree 1)",
            descName: "Seguire la passeggiata dal nodo 0: contare le y per cui la freccia rossa porta fuori dal primo ciclo",
            problem: "nero = [1, 2, 3, 4, 5, 0, 7, 8, 9, 6], rosso = [9, 9, 5, 6, 5, 7, 9, 9, 6, 7]. Partendo da x = 0, si segue rosso[x] solo quando x == y, altrimenti nero[x], finché x != 9. Per quanti valori di y in 0..9 la passeggiata termina?",
            fullText: `<strong>Testo integrale:</strong><br>Un <em>array</em> $a$ di lunghezza $n$ è una sequenza di numeri interi indicizzati da zero, che indichiamo con $a[0], a[1], \\ldots a[n-1]$.<br>Durante la tua ultima passeggiata in montagna, hai trovato due array lungo il percorso: <code>nero</code> e <code>rosso</code>, entrambi della stessa lunghezza $n = 10$. Rappresentando <code>nero[x]</code> con una freccia nera da <code>x</code> a <code>nero[x]</code>, e <code>rosso[x]</code> con una freccia rossa tratteggiata da <code>x</code> a <code>rosso[x]</code>, gli array sono quelli della figura.<br>Vorresti ora passeggiare lungo i due array seguendo questo procedimento, dato un certo valore $y$ che devi scegliere (in pseudocodice e a blocchi, vedi figura):<pre class="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">x &larr; 0
while x &ne; n - 1 do
  if x == y then
    x &larr; rosso[x]
  else
    x &larr; nero[x]
  end if
end while</pre><em>Quanti diversi valori di $y$ tra $0$ e $9$ potresti scegliere di modo che la passeggiata termini, senza andare avanti all'infinito?</em><br>• <strong>Opzioni:</strong> <code>3</code> | <code>1</code> | <code>5</code> | <code>4</code> | <code>non ce ne sono, la passeggiata va sempre avanti all'infinito</code>`,
            classification: "Analisi di orbite su grafo funzionale con una sola deviazione ($x = y$ usa l'array rosso): si cerca in quali casi la camminata esce dal ciclo iniziale.",
            logic: "Senza usare <code>rosso</code> la passeggiata da $0$ gira nel ciclo $0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$ e non arriva mai a $9$. Si può uscire solo con <code>rosso[y]</code>, e solo se $y$ è un nodo del ciclo e la freccia rossa porta fuori dal ciclo (verso $6$–$9$): da lì la catena nera $6 \\to 7 \\to 8 \\to 9$ termina.",
            steps: [
                "Le frecce nere formano due percorsi: il ciclo $0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$ e il ciclo $6 \\to 7 \\to 8 \\to 9 \\to 6$. Partendo da $0$ si cammina nel primo; si arriva a $9$ solo uscendo con una freccia rossa.",
                "Se $y \\in \\{6, 7, 8, 9\\}$ non si usa mai <code>rosso</code> (a $y$ non si arriva mai): si gira all'infinito.",
                "<code>y = 0</code>: $0 \\xrightarrow{\\text{rosso}} 9$, termina. <code>y = 1</code>: $0 \\to 1 \\xrightarrow{\\text{rosso}} 9$, termina.",
                "<code>y = 2</code>: $0 \\to 1 \\to 2 \\xrightarrow{\\text{rosso}} 5 \\to 0$ (con nero), torno a $2$ e riparto all'infinito. <code>y = 4</code>: $\\ldots 4 \\xrightarrow{\\text{rosso}} 5 \\to 0 \\to \\ldots$, stesso problema.",
                "<code>y = 3</code>: $\\ldots 3 \\xrightarrow{\\text{rosso}} 6 \\to 7 \\to 8 \\to 9$, termina. <code>y = 5</code>: $\\ldots 5 \\xrightarrow{\\text{rosso}} 7 \\to 8 \\to 9$, termina.",
                "I valori validi sono $y = 0, 1, 3, 5$: sono $4$.",
                "<strong>Metodo generale:</strong> segui le frecce con una matita partendo da $0$ e segna i nodi visitati. Se rivisiti un nodo senza averlo cambiato, giri in tondo. Per ogni $y$ possibile, cerca se la freccia rossa ti porta fuori dal giro."
            ],
            answer: "4"
        },
        {
            id: "10.2",
            title: "Doppio Array Nero/Rosso (Visita Completa AB)",
            section: "Sezione 2: Programmazione",
            category: "Grafi Funzionali",
            techName: "Cammino Hamiltoniano su Grafo Funzionale",
            descName: "Percorrere tutto il primo ciclo fino al nodo 5 e uscire verso il nodo 6",
            problem: "Con gli stessi array nero e rosso, modificando un solo valore rosso[y] = B e scegliendo y = A, per quale coppia AB riesci a visitare tutte e 10 le posizioni tra 0 e 9 prima di fermarti in 9?",
            fullText: `<strong>Testo integrale:</strong><br>Oltre a non voler passeggiare all'infinito, vorresti anche assicurarti di visitare <strong>tutte le posizioni</strong> tra $0$ e $9$. Per fortuna, ti sei accorto che potresti anche modificare un valore dell'array <code>rosso</code>! <em>Per quale coppia di valori $y$ e <code>rosso[y]</code> riusciresti a visitare tutti i numeri?</em><br>Indica la risposta come <code>AB</code>, dove <code>A</code> è il valore di $y$ e <code>B</code> è il nuovo valore da assegnare a <code>rosso[y]</code>. (Risposta aperta numerica).`,
            classification: "Costruzione di un cammino che tocca tutti i nodi di $0$ a $9$ modificando una sola freccia rossa.",
            logic: "Le frecce nere formano il ciclo $0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$ e il ciclo $6 \\to 7 \\to 8 \\to 9 \\to 6$. Per toccare tutti i nodi bisogna percorrere intero il primo ciclo, fino al nodo $5$, e da lì saltare al nodo $6$: poi la catena nera arriva a $9$ passando per $7$ e $8$.",
            steps: [
                "Solo i nodi del primo ciclo si visitano partendo da $0$; per vedere $6, 7, 8, 9$ bisogna saltare dal primo ciclo al secondo con la freccia rossa, e per aver visto prima $0, 1, 2, 3, 4, 5$ il salto deve avvenire dopo il nodo $5$: quindi <code>A = 5</code>.",
                "Il salto deve arrivare esattamente a $6$: se arrivasse a $7$, $8$ o $9$ salteremmo qualche nodo; se tornasse nel primo ciclo non se ne uscirebbe. Quindi <code>B = 6</code>, cioè si pone <code>rosso[5] = 6</code> (prima valeva $7$).",
                "Percorso: $0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\xrightarrow{\\text{rosso}} 6 \\to 7 \\to 8 \\to 9$: tocca tutti i $10$ numeri. Risposta: <code>56</code>.",
                "Ho controllato ogni coppia possibile (A, B): questa è l'unica.",
                "<strong>Metodo generale:</strong> segui le frecce nere partendo da $0$ e vedi quali nodi tocchi prima di girare in tondo. Per toccare anche gli altri devi saltare fuori dal giro nel punto giusto: l'ultimo nodo del giro (così non ne perdi nessuno), verso l'inizio del gruppo ancora da visitare."
            ],
            answer: "56"
        }
    ]
};