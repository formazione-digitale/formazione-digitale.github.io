/* Schede: player (Leggi, Prevedi, Esegui, Confronta), V1.5. I contenuti arrivano come dati. */
(function () {
  'use strict';
  const NOMI = ['Leggi', 'Prevedi', 'Esegui', 'Confronta'];
  const stato = { tab: 0, fase: 0, riga: 0, sbloccata: false, vista: 'teoria' };
  const previsioni = {};
  let cfg;
  const $ = id => document.getElementById(id);

  // crea un elemento con testo e figli, senza usare innerHTML
  function el(tag, props, ...figli) {
    const e = Object.assign(document.createElement(tag), props || {});
    e.append(...figli.filter(f => f !== null && f !== undefined && f !== false));
    return e;
  }
  const bottone = (testo, azione, classe) => el('button', { type: 'button', textContent: testo, onclick: azione, className: classe || '' });
  const scheda = () => cfg.schede[stato.tab];
  const uscita = s => s.passi[s.passi.length - 1].out.replace(/\n$/, '').split('\n');

  function vai(fase) { stato.fase = fase; if (fase === 2) stato.riga = 0; disegna(); }
  function scegli(tab) {
    Object.assign(stato, { tab, fase: 0, riga: 0, sbloccata: false, vista: 'teoria' });
    disegna();
    window.scrollTo(0, 0);
  }
  function listato(codice, attiva) {
    return el('pre', { className: 'codice' }, ...codice.split('\n').map((r, i) => {
      const s = el('span', { className: i + 1 === attiva ? 'l on' : 'l', textContent: r });
      s.dataset.n = i + 1;
      return s;
    }));
  }

  // --- memoria: pila con le variabili di ogni metodo, poi array e oggetti ---
  const voci = v => Object.entries(v).map(([k, x]) => el('span', { className: 'chip', textContent: k + ' = ' + x }));
  function riquadro(classe, titolo, figli) {
    return el('div', { className: 'mem ' + classe }, el('small', { textContent: titolo }),
      el('div', { className: 'vars' }, ...(figli.length ? figli : [el('span', { className: 'muto', textContent: 'vuoto' })])));
  }
  function memoria(p) {
    const pila = (p && p.s) || [];
    const cima = pila[pila.length - 1];
    const sotto = pila.slice(0, -1).reverse();
    const oggetti = Object.entries((p && p.o) || {}).map(([k, x]) => el('span', { className: 'chip', textContent: k + '  ' + x }));
    return [riquadro('loc', cima ? 'METODO IN CORSO: ' + cima.n : 'METODO IN CORSO', cima ? voci(cima.v) : []),
      ...sotto.map(f => riquadro('', 'IN ATTESA: ' + f.n, voci(f.v))),
      oggetti.length ? riquadro('obj', 'ARRAY E OGGETTI (il numero # dice quale)', oggetti) : null];
  }

  // nota scritta a mano sulla riga, altrimenti una spiegazione automatica
  function nota(s, i) {
    const p = s.passi[i];
    const testo = s.codice.split('\n')[p.r - 1];
    const chiave = Object.keys(s.note || {}).find(k => testo.includes(k));
    if (chiave) return s.note[chiave];
    const prima = i ? (s.passi[i - 1].s || []).length : 1;
    const dopo = (p.s || []).length;
    if (p.s && dopo > prima) return 'Chiamata: si entra in ' + p.s[dopo - 1].n + '.';
    if (p.s && dopo < prima) return 'Fine del metodo: le sue variabili spariscono, si torna a chi lo aveva chiamato.';
    return 'Guarda la riga gialla e che cosa cambia qui sotto.';
  }

  // --- linguette Teoria / Esempio (solo nelle schede che hanno la teoria) ---
  const elencoPunti = s => el('ul', null, ...s.punti.map(t => el('li', { textContent: t })));
  function lezione(s) {
    const t = s.teoria;
    const titolo = testo => el('h3', { textContent: testo });
    return el('div', { className: 'lezione' },
      titolo('Che cos’è e a che cosa serve'), ...t.cose.map(c => el('p', { textContent: c })),
      titolo('Come si scrive'), listato(t.sintassi, 0),
      titolo('Da ricordare'), elencoPunti(s),
      titolo('⚠ Errore tipico'), listato(t.erroreCodice, 0), el('p', { textContent: t.errore }));
  }

  function apriVista(vista) {
    stato.vista = vista;
    disegna();
    window.scrollTo(0, 0);
  }
  function linguette() {
    return el('div', { className: 'linguette' }, ...[['teoria', 'Teoria'], ['esempio', 'Esempio']].map(([id, nome]) => {
      const b = bottone(nome, () => apriVista(id));
      b.setAttribute('aria-pressed', stato.vista === id);
      return b;
    }));
  }

  // --- le quattro fasi ---
  function faseLeggi() {
    return [el('h3', { textContent: 'Leggi il codice' }),
      scheda().teoria ? null : elencoPunti(scheda()),
      el('p', { textContent: 'Poi leggi il programma partendo dal main e segui le chiamate.' }),
      bottone('Ho letto, faccio la previsione →', () => vai(1), 'primo')];
  }
  function fasePrevedi() {
    const k = stato.tab;
    const avanti = bottone('Controlla passo passo →', () => { stato.sbloccata = true; vai(2); }, 'primo');
    const campo = el('textarea', { rows: 6, value: previsioni[k] || '', ariaLabel: 'La tua previsione', placeholder: 'una riga per ogni stampa' });
    campo.oninput = () => { previsioni[k] = campo.value; avanti.disabled = !campo.value.trim(); };
    avanti.disabled = !campo.value.trim();
    return [el('h3', { textContent: 'Che cosa stampa il programma?' }), el('p', { textContent: 'Scrivi una riga per ogni stampa.' }), campo,
      el('div', { className: 'row' }, avanti,
        bottone('Non lo so, mostrami', () => { previsioni[k] = ''; stato.sbloccata = true; vai(2); }, 'link'))];
  }
  function faseEsegui() {
    const s = scheda();
    const p = s.passi[stato.riga - 1];
    const muovi = d => { stato.riga += d; disegna(); };
    const indietro = bottone('← Riga precedente', () => muovi(-1));
    indietro.disabled = stato.riga === 0;
    const avanti = stato.riga >= s.passi.length ? bottone('Confronta con la mia previsione →', () => vai(3), 'primo')
      : bottone('Esegui la prossima riga ▶', () => muovi(1), 'primo');
    const fondo = bottone('Vai alla fine ⏭', () => muovi(s.passi.length - stato.riga));
    fondo.disabled = stato.riga >= s.passi.length;
    return [el('h3', { textContent: p ? 'Riga ' + p.r + ' (passo ' + stato.riga + ' di ' + s.passi.length + ')' : 'Esegui una riga alla volta' }),
      el('div', { className: 'nota', ariaLive: 'polite', textContent: p ? nota(s, stato.riga - 1) : 'Premi il pulsante: la riga eseguita si colora di giallo.' }),
      el('div', { className: 'row' }, avanti, indietro, fondo),
      el('p', null, el('strong', { textContent: 'Console' })), el('pre', { className: 'console', textContent: p ? p.out : '' }),
      ...memoria(p)];
  }
  const norma = s => (s || '').trim().replace(/\s+/g, ' ');
  const piatto = s => norma(s).normalize('NFD').replace(/\p{M}/gu, '');
  const giudizio = (a, b) => a === undefined || b === undefined ? 'ko' : norma(a) === norma(b) ? 'ok' : piatto(a) === piatto(b) ? 'quasi' : 'ko';
  function tabellaConfronto(righe) {
    const segni = { ok: '✓', quasi: '≈', ko: '✗' };
    return el('table', null, el('tr', null, ...['Tu', 'Programma', ''].map(t => el('th', { textContent: t }))),
      ...righe.map(([a, b, g]) => el('tr', { className: g }, el('td', { className: 'mono', textContent: a ?? '(niente)' }),
        el('td', { className: 'mono', textContent: b ?? '(niente)' }), el('td', { textContent: segni[g] }))));
  }
  function faseConfronta() {
    const vere = uscita(scheda());
    const scritte = (previsioni[stato.tab] || '').split('\n').filter(t => t.trim());
    const righe = window.allinea(scritte, vere, giudizio);
    const giuste = righe.filter(r => r[2] === 'ok').length;
    const esito = !scritte.length ? 'Ecco che cosa stampa il programma.' : giuste === righe.length ? 'Tutto giusto!'
      : giuste === vere.length ? 'Le righe del programma ci sono tutte, ma ne hai scritte in più.'
      : 'Righe giuste: ' + giuste + ' su ' + vere.length + '. Trova la prima che non torna e spiega perché.';
    return [el('p', { className: 'esito', textContent: esito }),
      scritte.length ? tabellaConfronto(righe) : el('pre', { className: 'console', textContent: vere.join('\n') }),
      el('p', null, el('strong', { textContent: 'Ora scrivi tu, in IntelliJ:' })), el('div', { className: 'hint', textContent: scheda().prova }),
      el('div', { className: 'row' }, bottone('Rifai', () => { stato.sbloccata = false; vai(1); }),
        stato.tab < cfg.schede.length - 1 ? bottone('Scheda successiva →', () => scegli(stato.tab + 1))
        : cfg.poi ? el('a', { className: 'indietro', href: cfg.poi.href, textContent: cfg.poi.testo }) : null)];
  }

  function barraPassi() {
    return el('div', { className: 'passi' }, ...NOMI.map((nome, i) => {
      const b = bottone('', () => vai(i));
      b.append(el('b', { textContent: i + 1 }), el('span', { textContent: nome }));
      if (i === stato.fase) b.setAttribute('aria-current', 'step');
      b.disabled = i > 1 && !stato.sbloccata;
      return b;
    }));
  }
  function disegna() {
    const s = scheda();
    const p = stato.fase === 2 && stato.riga ? s.passi[stato.riga - 1] : null;
    const codice = listato(s.codice, p ? p.r : 0);
    const corpo = [faseLeggi, fasePrevedi, faseEsegui, faseConfronta][stato.fase]();
    const esempio = () => [barraPassi(),
      el('div', { className: 'cols' },
        el('div', { className: 'finestra' }, el('div', { className: 'barra' }, el('i'), el('i'), el('i'), 'Main.java'), codice),
        el('div', { className: 'pannello' }, el('div', { className: 'tag', textContent: 'PASSO ' + (stato.fase + 1) + ' DI 4' }), ...corpo))];
    const teoria = () => [lezione(s), el('div', { className: 'row' }, bottone('Vai all’esempio →', () => apriVista('esempio'), 'primo'))];
    $('scheda').replaceChildren(
      el('div', { className: 'intro' }, el('h2', { textContent: s.titolo }), el('div', { className: 'regola', textContent: s.regola })),
      ...(s.teoria ? [linguette()] : []),
      ...(s.teoria && stato.vista === 'teoria' ? teoria() : esempio()));
    [...$('nav').children].forEach((b, i) => b.setAttribute('aria-pressed', i === stato.tab));
    const on = codice.querySelector('.on');
    if (on && codice.isConnected) codice.scrollTop = on.offsetTop - codice.clientHeight / 2;
  }

  // --- blocchi per il PDF: un argomento per blocco, senza esercizi ---
  function partiSpiegazione(s) {
    const testo = x => ({ tipo: 'testo', testo: x });
    const codice = x => ({ tipo: 'codice', testo: x });
    const base = [testo(s.regola), ...((s.teoria && s.teoria.cose.map(testo)) || [])];
    const punti = { tipo: 'elenco', voci: s.punti };
    if (!s.teoria) return [...base, punti];
    return [...base, testo('Come si scrive:'), codice(s.teoria.sintassi), testo('Da ricordare:'), punti,
      testo('Errore tipico:'), codice(s.teoria.erroreCodice), { tipo: 'nota', testo: s.teoria.errore }];
  }
  function blocchi() {
    const schemi = (cfg.schemi || []).map(b => ({ id: b.id, titolo: b.titolo, opzionale: !!b.opzionale, sezioni: [{ nome: 'Schema', parti: b.parti }] }));
    return schemi.concat(cfg.schede.map(s => ({ id: s.id, titolo: s.titolo, opzionale: !!s.opzionale, sezioni: [
      { nome: 'Spiegazione', parti: partiSpiegazione(s) },
      { nome: 'Esempio', parti: [{ tipo: 'codice', testo: s.codice }, { tipo: 'testo', testo: 'Stampa:' }, { tipo: 'codice', testo: uscita(s).join('\n') }] }] })));
  }

  // --- finestre ---
  function finestra(titolo, ...contenuto) {
    const dlg = $('dlg');
    dlg.replaceChildren(el('div', { className: 'top' }, el('h3', { textContent: titolo }), bottone('Chiudi', () => dlg.close())), ...contenuto);
    dlg.showModal();
  }
  function aiuto() {
    const punti = ['Leggi: guarda la regola e il codice.', 'Prevedi: scrivi che cosa stampa, prima di vederlo.',
      'Esegui: una riga alla volta, guardando console e memoria.', 'Confronta: verde giusto, rosso no. Poi scrivi tu il programma richiesto.'];
    finestra('Come funziona', el('ol', null, ...punti.map(t => el('li', { textContent: t }))),
      el('p', { textContent: '"Crea PDF" compone un ripasso: spunti spiegazioni ed esempi, ordini gli argomenti e salvi in PDF.' }));
  }
  function schema() {
    finestra(cfg.titoloSchema || 'Schema degli operatori', ...cfg.schemi.flatMap(b => [el('h3', { textContent: b.titolo }),
      ...b.parti.map(p => el('table', null, el('tr', null, ...p.intestazione.map(c => el('th', { textContent: c }))),
        ...p.righe.map(r => el('tr', null, ...r.map(c => el('td', { className: 'mono', textContent: c }))))))]));
  }
  function testata() {
    $('azioni').append(el('a', { className: 'indietro', href: cfg.indietro?.href || '../index.html', textContent: cfg.indietro?.testo || '← Java' }),
      cfg.schemi ? bottone(cfg.nomeSchema || 'Schema operatori', schema) : '',
      bottone('⎙ Crea PDF', () => window.CreatorePdf.apri({ chiave: cfg.chiave, titolo: cfg.titoloPdf, intestazione: 'Crea il tuo PDF di ripasso', blocchi: blocchi() }), 'primo'),
      bottone('? Come funziona', aiuto));
    $('nav').style.setProperty('--colonne', cfg.schede.length);
    $('nav').append(...cfg.schede.map((s, i) => {
      const b = bottone('', () => scegli(i), 'tessera l' + (i % 4 + 1));
      b.append(el('span', { className: 'sim', textContent: s.simbolo }), el('span', { textContent: s.breve }));
      b.title = s.titolo;
      return b;
    }));
  }

  window.Schede = { avvia: c => { cfg = c; testata(); scegli(0); } };
})();
