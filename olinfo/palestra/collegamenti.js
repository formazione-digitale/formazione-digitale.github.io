// Collegamenti tra pagine della palestra e quesiti delle edizioni (una sola fonte di dati).
// Regola: al massimo 4 righe per pagina, solo quesiti che si risolvono davvero con quell'algoritmo.
// ATTENZIONE: 2024 e 2025 verranno rifatti con valori diversi: qui niente risultati numerici dei quesiti, solo il metodo.
// Formato quesito: "ANNO/numero" come nel catalogo (es. "2024/7.1").
window.PALESTRA_LEGAMI = {
  hanoi: {
    titolo: 'Torre di Hanoi', area: 'Ricorsione', file: 'hanoi.html',
    descr: 'Sposta i dischi da A a C rispettando le regole: soluzione automatica o prova tu.',
    quesiti: [
      { q: '2022/11, 2023/9',
        riconosci: 'una funzione che richiama sé stessa su un caso più piccolo',
        riconduci: 'si seguono le chiamate una alla volta, come i dischi: prima il caso più piccolo, poi il passo, poi di nuovo il caso più piccolo' }
    ],
    nota: 'Hanoi non compare nei quesiti di queste edizioni: è qui come problema base per capire la ricorsione.'
  },
  'ricerca-binaria': {
    titolo: 'Ricerca binaria', area: 'Ricerca', file: 'ricerca-binaria.html',
    descr: 'Trovare un elemento nascosto dimezzando ogni volta le possibilità: log₂ N domande invece di N.',
    quesiti: [
      { q: '2025/4.2', riconosci: 'trovare l\'unico elemento speciale con una misura che dice se è in un gruppo',
        riconduci: 'ogni misura sul gruppo giusto dimezza i candidati: per N porte bastano ⌈log₂ N⌉ misure' },
      { q: '2025/4.1', riconosci: 'lo stesso problema, ma senza la misura sul gruppo',
        riconduci: 'senza una domanda che dimezza non c\'è nulla da dimezzare: si prova un interruttore alla volta' }
    ]
  },
  kruskal: {
    titolo: 'Algoritmo di Kruskal', area: 'Grafi', file: 'kruskal.html',
    descr: 'Collegare tutte le città spendendo il meno possibile: passo per passo, con pesi casuali.',
    quesiti: [
      { q: '2024/7.1, 2025/2.2', riconosci: '«collegare tutto spendendo il meno possibile»',
        riconduci: 'Kruskal direttamente; le strade già esistenti si prendono gratis' },
      { q: '2023/14.1, 14.2', riconosci: '«quante tubature servono per collegare tutto»',
        riconduci: 'stessa idea dei gruppi, senza i costi: servono gruppi − 1 collegamenti' },
      { q: '2025/2.1', riconosci: '«tutte le città raggiungibili»',
        riconduci: 'solo la parte dei gruppi, senza il costo' }
    ]
  }
};
