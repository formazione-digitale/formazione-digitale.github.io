/* Creatore PDF a blocchi, V1.2. Nessuna dipendenza. Vedi LEGGIMI.md */
(function () {
  'use strict';

  // crea un elemento con proprietà e figli, senza innerHTML
  function el(tag, props, ...figli) {
    const e = Object.assign(document.createElement(tag), props || {});
    e.append(...figli.filter(f => f !== null && f !== undefined && f !== false));
    return e;
  }
  const bottone = (testo, azione, classe) => el('button', { type: 'button', textContent: testo, onclick: azione, className: classe || '' });

  // un disegnatore per ogni tipo di parte; se ne aggiungono con CreatorePdf.registra
  const PARTI = {
    testo: p => el('p', { textContent: p.testo }),
    nota: p => el('p', { className: 'cmp-nota', textContent: p.testo }),
    codice: p => el('pre', { textContent: p.testo }),
    elenco: p => el('ul', null, ...p.voci.map(v => el('li', { textContent: v }))),
    tabella: p => el('table', null,
      el('tr', null, ...p.intestazione.map(c => el('th', { textContent: c }))),
      ...p.righe.map(r => el('tr', null, ...r.map(c => el('td', { textContent: c }))))),
    righe: p => el('div', { className: 'cmp-righe' }, ...Array.from({ length: p.quante }, () => el('div')))
  };

  // --- stato salvato: può mancare per i file aperti da disco ---
  const leggi = chiave => { try { return JSON.parse(localStorage.getItem('creatore-pdf:2:' + chiave)); } catch { return null; } };
  const salva = (chiave, v) => { try { localStorage.setItem('creatore-pdf:2:' + chiave, JSON.stringify(v)); } catch { /* non salvato */ } };

  // ogni spunta è la coppia blocco + sezione
  const chiaveSez = (b, sez) => b.id + '/' + sez.nome;
  const tutteLeSezioni = blocchi => blocchi.flatMap(b => b.sezioni.map(s => chiaveSez(b, s)));

  // ordine e scelta iniziali, fusi con quanto salvato
  function statoIniziale(cfg) {
    const s = leggi(cfg.chiave) || {};
    const noti = new Set(cfg.blocchi.map(b => b.id));
    const ordine = (s.ordine || []).filter(id => noti.has(id));
    ordine.push(...cfg.blocchi.map(b => b.id).filter(id => !ordine.includes(id)));
    const scelti = new Set(s.scelti || tutteLeSezioni(cfg.blocchi.filter(b => !b.opzionale)));
    return { ordine, scelti, titolo: s.titolo ?? cfg.titolo, daCapo: new Set(s.daCapo || []) };
  }
  const memorizza = (cfg, st) => salva(cfg.chiave, { ordine: st.ordine, scelti: [...st.scelti], titolo: st.titolo, daCapo: [...st.daCapo] });

  // sposta un blocco a un indice preciso (frecce)
  function sposta(ordine, id, indiceNuovo) {
    const i = ordine.indexOf(id);
    const n = Math.max(0, Math.min(ordine.length - 1, indiceNuovo));
    ordine.splice(i, 1);
    ordine.splice(n, 0, id);
  }
  // sposta un blocco prima o dopo un altro (trascinamento)
  function accanto(ordine, id, riferimento, dopo) {
    if (id === riferimento || !ordine.includes(id)) return;
    ordine.splice(ordine.indexOf(id), 1);
    ordine.splice(ordine.indexOf(riferimento) + (dopo ? 1 : 0), 0, id);
  }

  // colore di una sezione: segue l'ordine in cui i nomi compaiono
  const tinte = blocchi => [...new Set(blocchi.flatMap(b => b.sezioni.map(s => s.nome)))];
  const classeTinta = (nomi, nome) => 'cmp-t' + (nomi.indexOf(nome) % 4);

  // un nodo per sezione scelta (il titolo sta col primo): così i fogli si riempiono meglio
  function disegnaBlocco(b, st, nomi) {
    const scelte = b.sezioni.filter(s => st.scelti.has(chiaveSez(b, s)));
    return scelte.map((s, i) => el('section', { className: 'cmp-blocco ' + classeTinta(nomi, s.nome) + (i < scelte.length - 1 ? ' cmp-segue' : '') },
      i === 0 && el('h2', { className: classeTinta(nomi, scelte[0].nome), textContent: b.titolo }),
      el('div', { className: 'cmp-sez' }, el('h3', { textContent: i ? s.nome + ' · ' + b.titolo : s.nome }), ...s.parti.map(p => (PARTI[p.tipo] || PARTI.testo)(p)))));
  }

  // distribuisce i blocchi in fogli A4 misurando le altezze
  function impagina(area, titolo, blocchi, daCapo, disegna) {
    area.replaceChildren();
    let corpo;
    const nuovoFoglio = () => {
      corpo = el('div', { className: 'cmp-corpo' });
      area.append(el('div', { className: 'cmp-foglio' }, corpo));
    };
    nuovoFoglio();
    if (titolo.trim()) corpo.append(el('h1', { textContent: titolo }));
    const metti = (nodo, aPaginaNuova) => {
      if (aPaginaNuova && corpo.querySelector('.cmp-blocco')) nuovoFoglio();
      corpo.append(nodo);
      const trabocca = corpo.scrollHeight > corpo.clientHeight + 1;
      if (trabocca && corpo.children.length > 1) { nodo.remove(); nuovoFoglio(); corpo.append(nodo); }
      // sezione più lunga di un foglio: il foglio si allunga e la stampa va a capo da sola
      if (corpo.scrollHeight > corpo.clientHeight + 1) corpo.parentElement.classList.add('cmp-lungo');
    };
    for (const b of blocchi) disegna(b).forEach((nodo, i) => metti(nodo, i === 0 && daCapo.has(b.id)));
    [...area.children].forEach((f, i, tutti) => f.dataset.pagina = (i + 1) + ' / ' + tutti.length);
  }

  // effetto di trascinamento: blocco inclinato e linea colorata dove cadrà
  function trascinabile(ui, li, id) {
    const pulisci = () => li.classList.remove('cmp-sopra', 'cmp-sotto');
    const sotto = e => e.clientY > li.getBoundingClientRect().top + li.offsetHeight / 2;
    li.draggable = true;
    li.ondragstart = e => {
      e.dataTransfer.setData('text/plain', id);
      li.classList.add('cmp-volo'); // inclinato anche nell'immagine che segue il mouse
      setTimeout(() => li.classList.replace('cmp-volo', 'cmp-ombra'));
    };
    li.ondragend = () => li.classList.remove('cmp-volo', 'cmp-ombra');
    li.ondragover = e => { e.preventDefault(); pulisci(); li.classList.add(sotto(e) ? 'cmp-sotto' : 'cmp-sopra'); };
    li.ondragleave = e => { if (!li.contains(e.relatedTarget)) pulisci(); };
    li.ondrop = e => {
      e.preventDefault();
      const preso = e.dataTransfer.getData('text/plain');
      accanto(ui.st.ordine, preso, id, sotto(e));
      ui.ridisegna(preso);
    };
  }

  // spunta di una sezione
  function spunta(ui, b, sez) {
    const k = chiaveSez(b, sez);
    const c = el('input', { type: 'checkbox', checked: ui.st.scelti.has(k) });
    c.onchange = () => { c.checked ? ui.st.scelti.add(k) : ui.st.scelti.delete(k); ui.ridisegna(); };
    return el('label', { className: 'cmp-scelta ' + classeTinta(ui.nomi, sez.nome) }, c, sez.nome);
  }

  function comandi(ui, b) {
    const { st } = ui;
    const muovi = d => { sposta(st.ordine, b.id, st.ordine.indexOf(b.id) + d); ui.ridisegna(b.id); };
    const tasto = (testo, nome, azione) => Object.assign(bottone(testo, azione), { title: nome, ariaLabel: nome });
    const capo = tasto('⤓', 'Inizia a pagina nuova', () => { st.daCapo.has(b.id) ? st.daCapo.delete(b.id) : st.daCapo.add(b.id); ui.ridisegna(); });
    capo.setAttribute('aria-pressed', st.daCapo.has(b.id));
    return el('span', { className: 'cmp-comandi' }, capo, tasto('▲', 'Sposta su', () => muovi(-1)), tasto('▼', 'Sposta giù', () => muovi(1)));
  }

  // riquadro di un argomento nell'elenco laterale
  function voce(ui, b) {
    const usato = b.sezioni.some(s => ui.st.scelti.has(chiaveSez(b, s)));
    const li = el('li', { className: usato ? '' : 'cmp-spento' },
      el('div', { className: 'cmp-riga' }, el('span', { className: 'cmp-presa', textContent: '⠿' }),
        el('strong', { textContent: b.titolo }), comandi(ui, b)),
      el('div', { className: 'cmp-scelte' }, ...b.sezioni.map(s => spunta(ui, b, s))));
    li.dataset.id = b.id;
    trascinabile(ui, li, b.id);
    return li;
  }

  // il nome scelto diventa anche il nome proposto per il file PDF
  function stampa(titolo) {
    const prima = document.title;
    document.title = titolo.trim() || prima;
    window.addEventListener('afterprint', () => { document.title = prima; }, { once: true });
    window.print();
  }

  const AIUTO = ['Spunta che cosa vuoi nel PDF.', 'Trascina i riquadri per ordinarli (⤓ = inizia a pagina nuova).',
    'Premi "Stampa / Salva PDF" e scegli "Salva come PDF".'];

  function testata(ui, cfg, chiudi) {
    const nome = el('input', { type: 'text', value: ui.st.titolo, maxLength: 60 });
    nome.oninput = () => { ui.st.titolo = nome.value; ui.aggiorna(); };
    const tutti = v => { ui.st.scelti = new Set(v ? tutteLeSezioni(cfg.blocchi) : []); ui.ridisegna(); };
    const guida = el('ol', { className: 'cmp-guida', hidden: true }, ...AIUTO.map(t => el('li', { textContent: t })));
    const info = bottone('?', () => { guida.hidden = !guida.hidden; info.setAttribute('aria-expanded', !guida.hidden); }, 'cmp-info');
    info.ariaLabel = 'Come funziona';
    return el('div', { className: 'cmp-testa' },
      el('div', { className: 'cmp-barra' }, el('span', { className: 'cmp-titolone', textContent: cfg.intestazione || 'Crea il tuo PDF' }), info,
        bottone('Tutti', () => tutti(true)), bottone('Nessuno', () => tutti(false)),
        bottone('Stampa / Salva PDF', () => stampa(ui.st.titolo), 'cmp-primo'), bottone('Chiudi', chiudi)),
      el('label', { className: 'cmp-nome' }, 'Nome del PDF:', nome), guida);
  }

  // elenco e anteprima, con le funzioni che li ridisegnano
  function crea(cfg) {
    const st = statoIniziale(cfg);
    const perId = new Map(cfg.blocchi.map(b => [b.id, b]));
    const ui = { st, nomi: tinte(cfg.blocchi), lista: el('ul', { className: 'cmp-lista' }), area: el('div', { className: 'cmp-anteprima' }) };
    ui.aggiorna = () => {
      memorizza(cfg, st);
      const scelti = st.ordine.map(id => perId.get(id)).filter(b => b.sezioni.some(s => st.scelti.has(chiaveSez(b, s))));
      impagina(ui.area, st.titolo, scelti, st.daCapo, b => disegnaBlocco(b, st, ui.nomi));
    };
    ui.ridisegna = mosso => {
      const riga = ui.lista.parentElement ? ui.lista.parentElement.scrollTop : 0;
      ui.lista.replaceChildren(...st.ordine.map(id => voce(ui, perId.get(id))));
      if (ui.lista.parentElement) ui.lista.parentElement.scrollTop = riga;
      if (mosso) ui.lista.querySelector('[data-id="' + mosso + '"]').classList.add('cmp-lampo');
      ui.aggiorna();
    };
    return ui;
  }

  /* cfg = { chiave, titolo, intestazione?, blocchi: [{ id, titolo, opzionale?, sezioni: [{ nome, parti: [{ tipo, ... }] }] }] } */
  function apri(cfg) {
    const ui = crea(cfg);
    const chiudi = () => { radice.remove(); document.body.classList.remove('cmp-aperto'); };
    const radice = el('div', { className: 'cmp', role: 'dialog', ariaLabel: 'Crea il PDF' }, testata(ui, cfg, chiudi),
      el('div', { className: 'cmp-corpo-app' }, el('aside', null, ui.lista), ui.area));
    document.body.append(radice);
    document.body.classList.add('cmp-aperto');
    ui.ridisegna();
    return { chiudi };
  }

  window.CreatorePdf = { apri, registra: (tipo, disegna) => { PARTI[tipo] = disegna; } };
})();
