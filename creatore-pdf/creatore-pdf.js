/* Creatore PDF a blocchi, V1.1. Nessuna dipendenza. Vedi LEGGIMI.md */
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
  const leggi = chiave => { try { return JSON.parse(localStorage.getItem('creatore-pdf:' + chiave)); } catch { return null; } };
  const salva = (chiave, v) => { try { localStorage.setItem('creatore-pdf:' + chiave, JSON.stringify(v)); } catch { /* non salvato */ } };

  // ordine e scelta iniziali, fusi con quanto salvato
  function statoIniziale(cfg) {
    const s = leggi(cfg.chiave) || {};
    const noti = new Set(cfg.blocchi.map(b => b.id));
    const ordine = (s.ordine || []).filter(id => noti.has(id));
    ordine.push(...cfg.blocchi.map(b => b.id).filter(id => !ordine.includes(id)));
    const scelti = new Set(s.scelti || cfg.blocchi.filter(b => !b.opzionale).map(b => b.id));
    return { ordine, scelti, titolo: s.titolo ?? cfg.titolo, daCapo: new Set(s.daCapo || []) };
  }
  const memorizza = (cfg, st) => salva(cfg.chiave, { ordine: st.ordine, scelti: [...st.scelti], titolo: st.titolo, daCapo: [...st.daCapo] });

  // sposta un blocco prima di un altro, oppure di un posto su o giù
  function sposta(ordine, id, indiceNuovo) {
    const i = ordine.indexOf(id);
    const n = Math.max(0, Math.min(ordine.length - 1, indiceNuovo));
    ordine.splice(i, 1);
    ordine.splice(n, 0, id);
  }

  const disegnaBlocco = b => el('section', { className: 'cmp-blocco' }, el('h2', { textContent: b.titolo }),
    ...b.parti.map(p => (PARTI[p.tipo] || PARTI.testo)(p)));

  // distribuisce i blocchi in fogli A4 misurando le altezze
  function impagina(area, titolo, blocchi, daCapo) {
    area.replaceChildren();
    let corpo;
    const nuovoFoglio = () => {
      corpo = el('div', { className: 'cmp-corpo' });
      area.append(el('div', { className: 'cmp-foglio' }, corpo));
    };
    nuovoFoglio();
    if (titolo.trim()) corpo.append(el('h1', { textContent: titolo }));
    for (const b of blocchi) {
      if (daCapo.has(b.id) && corpo.querySelector('.cmp-blocco')) nuovoFoglio();
      const nodo = disegnaBlocco(b);
      corpo.append(nodo);
      const trabocca = corpo.scrollHeight > corpo.clientHeight + 1;
      if (trabocca && corpo.children.length > 1) { nodo.remove(); nuovoFoglio(); corpo.append(nodo); }
      // blocco più lungo di un foglio: il foglio si allunga e la stampa va a capo da sola
      if (corpo.scrollHeight > corpo.clientHeight + 1) corpo.parentElement.classList.add('cmp-lungo');
    }
    [...area.children].forEach((f, i, tutti) => f.dataset.pagina = (i + 1) + ' / ' + tutti.length);
  }

  // riga dell'elenco laterale: spunta, trascinamento, frecce, "a pagina nuova"
  function voce(ui, b) {
    const { st } = ui;
    const spunta = el('input', { type: 'checkbox', checked: st.scelti.has(b.id) });
    spunta.onchange = () => { spunta.checked ? st.scelti.add(b.id) : st.scelti.delete(b.id); ui.aggiorna(); };
    const muovi = d => { sposta(st.ordine, b.id, st.ordine.indexOf(b.id) + d); ui.ridisegna(); };
    const capo = bottone('⤓', () => { st.daCapo.has(b.id) ? st.daCapo.delete(b.id) : st.daCapo.add(b.id); ui.ridisegna(); });
    capo.title = 'Inizia a pagina nuova';
    capo.setAttribute('aria-pressed', st.daCapo.has(b.id));
    const li = el('li', { draggable: true },
      el('span', { className: 'cmp-presa', textContent: '⠿' }),
      el('label', null, spunta, el('span', null, b.titolo, el('small', { textContent: b.gruppo || '' }))),
      capo, bottone('▲', () => muovi(-1)), bottone('▼', () => muovi(1)));
    li.ondragstart = e => e.dataTransfer.setData('text/plain', b.id);
    li.ondragover = e => e.preventDefault();
    li.ondrop = e => {
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      if (st.ordine.includes(id)) { sposta(st.ordine, id, st.ordine.indexOf(b.id)); ui.ridisegna(); }
    };
    return li;
  }

  function barra(ui, chiudi) {
    const titolo = el('input', { type: 'text', value: ui.st.titolo, ariaLabel: 'Titolo del documento', placeholder: 'Titolo del documento' });
    titolo.oninput = () => { ui.st.titolo = titolo.value; ui.aggiorna(); };
    const tutti = v => { ui.st.scelti = new Set(v ? ui.st.ordine : []); ui.ridisegna(); };
    return el('div', { className: 'cmp-barra' }, titolo, bottone('Tutti', () => tutti(true)), bottone('Nessuno', () => tutti(false)),
      bottone('Stampa / Salva PDF', () => window.print(), 'cmp-primo'), bottone('Chiudi', chiudi));
  }

  /* cfg = { chiave, titolo, blocchi: [{ id, titolo, gruppo?, opzionale?, parti: [{ tipo, ... }] }] } */
  function apri(cfg) {
    const st = statoIniziale(cfg);
    const perId = new Map(cfg.blocchi.map(b => [b.id, b]));
    const lista = el('ul', { className: 'cmp-lista' });
    const area = el('div', { className: 'cmp-anteprima' });
    const ui = { st };
    ui.aggiorna = () => {
      memorizza(cfg, st);
      impagina(area, st.titolo, st.ordine.filter(id => st.scelti.has(id)).map(id => perId.get(id)), st.daCapo);
    };
    ui.ridisegna = () => { lista.replaceChildren(...st.ordine.map(id => voce(ui, perId.get(id)))); ui.aggiorna(); };
    const chiudi = () => { radice.remove(); document.body.classList.remove('cmp-aperto'); };
    const radice = el('div', { className: 'cmp', role: 'dialog', ariaLabel: 'Componi il PDF' }, barra(ui, chiudi),
      el('div', { className: 'cmp-corpo-app' }, el('aside', null,
        el('p', { textContent: 'Spunta i blocchi e trascinali per riordinarli. ⤓ = pagina nuova.' }), lista), area));
    document.body.append(radice);
    document.body.classList.add('cmp-aperto');
    ui.ridisegna();
    return { chiudi };
  }

  window.CreatorePdf = { apri, registra: (tipo, disegna) => { PARTI[tipo] = disegna; } };
})();
