/* ==========================================================================
   AlgoSolver Hub — Livelli di prerequisiti (livelli.js)
   Un solo livello per quesito (mutua esclusione). Per cambiare un livello basta
   spostare l'ID nella riga giusta: non serve toccare i file dei quesiti.

   Regola (si risponde in ordine, vince il primo "sì"; si guarda il percorso più
   semplice praticabile con i NUMERI REALI del quesito, non con una versione ridotta):
     1 Esegui      - basta eseguire/leggere alla lettera (circa 50 passi)
     2 Prova       - si arriva provando in modo sistematico, senza un'idea
     3 Scopri      - aritmetica e logica, ma serve trovare regolarità/controesempio
     4 Informatica - serve una tecnica standard (ricorsione, binario, ricerca binaria, grafi, DP)
     5 Matematica  - serve matematica che SIA non fa (combinatoria, ricorrenze, formule di ottimo)
   Spareggio: se servono strumenti di più livelli vale il più alto; se esiste una via
   più bassa praticabile sull'istanza reale, vale quella.
   ========================================================================== */
window.ALGOSOLVER_LEVELS = {
    nomi: {
        1: { nome: "Esegui", descrizione: "Basta eseguire o leggere alla lettera quello che c'è scritto (circa 50 passi), senza dover trovare nulla." },
        2: { nome: "Prova", descrizione: "Si arriva alla risposta provando in modo sistematico (le opzioni, oppure enumerando fino a circa 100 casi), senza dover trovare un'idea." },
        3: { nome: "Scopri", descrizione: "Bastano aritmetica elementare e logica, ma bisogna trovare una regolarità, un controesempio o un ragionamento per casi." },
        4: { nome: "Informatica", descrizione: "Con i numeri veri serve una tecnica di informatica: ricorsione, sistema binario, ricerca binaria, grafi e alberi, programmazione dinamica." },
        5: { nome: "Matematica", descrizione: "Serve matematica che in SIA non si fa: combinatoria, ricorrenze, formule di ottimo." },
    },
    // anno → { ID quesito → livello }
    quesiti: {
        "2021": {
            "1": 3,
            "2": 1,
            "3": 2,
            "4": 2,
            "5": 2,
            "6": 1,
            "7": 3,
            "8": 3,
            "9": 3,
            "10": 4,
            "11": 4,
            "12": 3,
            "13": 3,
            "14": 3,
            "15": 2,
            "16": 4,
            "17": 4,
            "18": 3,
            "19": 3,
            "20": 4
        },
        "2022": {
            "1": 2,
            "2": 3,
            "3": 2,
            "4": 2,
            "5": 2,
            "6": 3,
            "7": 2,
            "8": 3,
            "9": 3,
            "10": 1,
            "11": 4,
            "12": 3,
            "13.1": 3,
            "13.2": 3,
            "14.1": 2,
            "14.2": 3,
            "15.1": 2,
            "15.2": 3,
            "16.1": 2,
            "16.2": 2,
        },
        "2023": {
            "1": 3,
            "2": 3,
            "3": 5,
            "4": 3,
            "5": 2,
            "6": 2,
            "7": 1,
            "8": 3,
            "9": 4,
            "10": 2,
            "11": 1,
            "12": 3,
            "13.1": 3,
            "13.2": 3,
            "14.1": 2,
            "14.2": 3,
            "15.1": 2,
            "15.2": 5,
            "16.1": 3,
            "16.2": 3,
        },
        "2024": {
            "1.1": 2,
            "1.2": 4,
            "2.1": 3,
            "2.2": 5,
            "3.1": 2,
            "3.2": 4,
            "4.1": 2,
            "4.2": 3,
            "5.1": 4,
            "5.2": 4,
            "6.1": 5,
            "6.2": 5,
            "7.1": 4,
            "7.2": 4,
            "8.1": 1,
            "8.2": 3,
            "9.1": 1,
            "9.2": 3,
            "10.1": 1,
            "10.2": 3,
        },
        "2025": {
            "1.1": 3,
            "1.2": 3,
            "2.1": 3,
            "2.2": 4,
            "3.1": 2,
            "3.2": 3,
            "4.1": 3,
            "4.2": 4,
            "5.1": 2,
            "5.2": 3,
            "6.1": 1,
            "6.2": 2,
            "7.1": 1,
            "7.2": 4,
            "8.1": 1,
            "8.2": 3,
            "9.1": 1,
            "9.2": 2,
            "10.1": 2,
            "10.2": 2,
        },
    }
};
