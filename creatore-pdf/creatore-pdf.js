/* Creatore PDF a blocchi, V1.3. Nessuna dipendenza. Vedi LEGGIMI.md */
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

  // --- trascinamento: il blocco si sgancia, gli altri fanno posto, poi si riaggancia ---
  const durata = ms => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms;

  // sposta il vuoto prima di "riferimento" e fa scorrere i blocchi fino al nuovo posto
  function spostaVuoto(d, riferimento) {
    const altri = [...d.lista.children].filter(x => x !== d.li && x !== d.vuoto);
    const prima = altri.map(x => x.getBoundingClientRect().top);
    d.lista.insertBefore(d.vuoto, riferimento);
    altri.forEach((x, i) => {
      const salto = prima[i] - x.getBoundingClientRect().top;
      if (salto) x.animate([{ transform: 'translateY(' + salto + 'px)' }, { transform: 'none' }], { duration: durata(180), easing: 'ease-out' });
    });
  }

  // il blocco preso segue il puntatore; il vuoto va dove cadrebbe
  function segui(d) {
    d.li.style.left = (d.x - d.dx) + 'px';
    d.li.style.top = (d.y - d.dy) + 'px';
    // offsetTop ignora le animazioni in corso: il bersaglio non "balla"
    const centro = d.y - d.dy + d.li.offsetHeight / 2 - d.lista.getBoundingClientRect().top;
    const sotto = [...d.lista.children].filter(x => x !== d.li && x !== d.vuoto)
      .find(x => centro < x.offsetTop + x.offsetHeight / 2) || null;
    let attuale = d.vuoto.nextElementSibling;
    if (attuale === d.li) attuale = attuale.nextElementSibling;
    if (sotto !== attuale) spostaVuoto(d, sotto);
  }

  // vicino al bordo dell'elenco si scorre da soli
  function scorri(d) {
    if (!d.attivo || !d.li.isConnected) return;
    const r = d.lista.parentElement.getBoundingClientRect();
    const passo = d.y < r.top + 40 ? -8 : d.y > r.bottom - 40 ? 8 : 0;
    if (passo) { d.lista.parentElement.scrollTop += passo; segui(d); }
    requestAnimationFrame(() => scorri(d));
  }

  // sgancio: il blocco esce dall'elenco e lascia il vuoto tratteggiato
  function sgancia(d) {
    const r = d.li.getBoundingClientRect();
    d.attivo = true;
    d.vuoto = el('li', { className: 'cmp-vuoto' });
    d.vuoto.style.height = r.height + 'px';
    d.lista.insertBefore(d.vuoto, d.li);
    Object.assign(d.li.style, { width: r.width + 'px', left: r.left + 'px', top: r.top + 'px' });
    d.li.classList.add('cmp-volo');
    requestAnimationFrame(() => scorri(d));
  }

  // riaggancio: il blocco vola nel vuoto, poi l'ordine nuovo viene salvato
  function riaggancia(ui, d, annullato) {
    d.attivo = false;
    if (annullato) spostaVuoto(d, d.li.nextElementSibling);
    const meta = d.vuoto.getBoundingClientRect();
    const volo = d.li.animate([{ left: d.li.style.left, top: d.li.style.top }, { left: meta.left + 'px', top: meta.top + 'px', transform: 'none' }],
      { duration: durata(260), easing: 'cubic-bezier(.3,1.35,.5,1)', fill: 'forwards' });
    volo.onfinish = () => {
      if (!d.li.isConnected) return;
      ui.st.ordine = [...d.lista.children].filter(x => x !== d.li).map(x => x === d.vuoto ? d.id : x.dataset.id);
      ui.trascina = false;
      ui.ridisegna(annullato ? null : d.id);
    };
  }

  // col dito si prende dalla maniglia (il resto scorre), col mouse da tutto il riquadro
  function trascinabile(ui, li, id) {
    li.onpointerdown = e => {
      const presa = e.pointerType === 'mouse' || e.target.closest('.cmp-presa');
      if (ui.trascina || e.button !== 0 || !presa || e.target.closest('button,input,label')) return;
      const r = li.getBoundingClientRect();
      const d = { li, id, lista: ui.lista, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, attivo: false };
      ui.trascina = true;
      li.setPointerCapture(e.pointerId);
      ascolta(ui, d, e.pointerId);
    };
  }

  // movimento, rilascio, annullamento (anche con Esc) di un singolo trascinamento
  function ascolta(ui, d, puntatore) {
    const { li } = d;
    const fine = annullato => {
      li.onpointermove = li.onpointerup = li.onpointercancel = li.onlostpointercapture = null;
      document.removeEventListener('keydown', esc);
      if (d.attivo) riaggancia(ui, d, annullato); else ui.trascina = false;
    };
    const esc = e => { if (e.key === 'Escape') fine(true); };
    document.addEventListener('keydown', esc);
    li.onpointermove = e => {
      if (e.pointerId !== puntatore) return;
      // sotto i 5 px è un clic, non un trascinamento
      if (!d.attivo && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
      d.x = e.clientX;
      d.y = e.clientY;
      if (!d.attivo) sgancia(d);
      segui(d);
    };
    li.onpointerup = e => { if (e.pointerId === puntatore) fine(false); };
    li.onpointercancel = li.onlostpointercapture = e => { if (e.pointerId === puntatore) fine(true); };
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

  const AIUTO = ['Spunta che cosa vuoi nel PDF.', 'Trascina i riquadri per ordinarli (col dito, dalla maniglia ⠿). ⤓ = inizia a pagina nuova.',
    'Premi "Stampa / Salva PDF" e scegli "Salva come PDF".'];

  // un pulsante per tipo di sezione: acceso, in parte o spento in tutti i blocchi
  function filtriTipo(ui, cfg) {
    const voci = ui.nomi.map(nome => {
      const chiavi = cfg.blocchi.flatMap(b => b.sezioni.filter(s => s.nome === nome).map(s => chiaveSez(b, s)));
      const tasto = bottone(nome, () => {
        const togli = chiavi.every(k => ui.st.scelti.has(k));
        chiavi.forEach(k => togli ? ui.st.scelti.delete(k) : ui.st.scelti.add(k));
        ui.ridisegna();
      }, 'cmp-tipo ' + classeTinta(ui.nomi, nome));
      return { tasto, chiavi };
    });
    ui.segnaTipi = () => voci.forEach(({ tasto, chiavi }) => {
      const n = chiavi.filter(k => ui.st.scelti.has(k)).length;
      tasto.setAttribute('aria-pressed', n === 0 ? 'false' : n === chiavi.length ? 'true' : 'mixed');
    });
    return el('div', { className: 'cmp-tipi', hidden: voci.length < 2 }, el('span', { textContent: 'Per tipo:' }), ...voci.map(v => v.tasto));
  }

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
      el('div', { className: 'cmp-sotto-barra' }, el('label', { className: 'cmp-nome' }, 'Nome del PDF:', nome), filtriTipo(ui, cfg)), guida);
  }

  // rimpicciolisce i fogli quando l'anteprima è più stretta di un A4
  function adatta(area) {
    const foglio = area.querySelector('.cmp-foglio');
    if (!foglio) return;
    const stile = getComputedStyle(area);
    const posto = area.clientWidth - parseFloat(stile.paddingLeft) - parseFloat(stile.paddingRight);
    const mm = 96 / 25.4;
    area.style.setProperty('--cmp-zoom', Math.min(1, posto / (210 * mm)));
  }

  // quale comando dell'elenco ha il fuoco (blocco + nome), per ritrovarlo dopo il ridisegno
  const nomeComando = e => e.ariaLabel || e.parentElement.textContent;
  function fuocoAttuale(lista) {
    const e = document.activeElement;
    if (!lista.contains(e) || !e.matches('button,input')) return null;
    return { id: e.closest('li').dataset.id, nome: nomeComando(e) };
  }
  function ridaiFuoco(lista, f) {
    if (!f) return;
    const li = lista.querySelector('[data-id="' + f.id + '"]');
    [...li.querySelectorAll('button,input')].find(e => nomeComando(e) === f.nome)?.focus();
  }

  // elenco e anteprima, con le funzioni che li ridisegnano
  function crea(cfg) {
    const st = statoIniziale(cfg);
    const perId = new Map(cfg.blocchi.map(b => [b.id, b]));
    const ui = { st, nomi: tinte(cfg.blocchi), lista: el('ul', { className: 'cmp-lista' }), area: el('div', { className: 'cmp-anteprima' }) };
    ui.aggiorna = () => {
      memorizza(cfg, st);
      const scelti = st.ordine.map(id => perId.get(id)).filter(b => b.sezioni.some(s => st.scelti.has(chiaveSez(b, s))));
      ui.area.style.removeProperty('--cmp-zoom');
      impagina(ui.area, st.titolo, scelti, st.daCapo, b => disegnaBlocco(b, st, ui.nomi));
      adatta(ui.area);
    };
    ui.ridisegna = mosso => {
      const riga = ui.lista.parentElement ? ui.lista.parentElement.scrollTop : 0;
      const fuoco = fuocoAttuale(ui.lista);
      ui.lista.replaceChildren(...st.ordine.map(id => voce(ui, perId.get(id))));
      if (ui.lista.parentElement) ui.lista.parentElement.scrollTop = riga;
      ridaiFuoco(ui.lista, fuoco);
      ui.segnaTipi();
      if (mosso) ui.lista.querySelector('[data-id="' + mosso + '"]').classList.add('cmp-lampo');
      ui.aggiorna();
    };
    return ui;
  }

  /* cfg = { chiave, titolo, intestazione?, blocchi: [{ id, titolo, opzionale?, sezioni: [{ nome, parti: [{ tipo, ... }] }] }] } */
  function apri(cfg) {
    const ui = crea(cfg);
    const osserva = new ResizeObserver(() => adatta(ui.area));
    const chiudi = () => { osserva.disconnect(); radice.remove(); document.body.classList.remove('cmp-aperto'); };
    const radice = el('div', { className: 'cmp', role: 'dialog', ariaLabel: 'Crea il PDF' }, testata(ui, cfg, chiudi),
      el('div', { className: 'cmp-corpo-app' }, el('aside', null, ui.lista), ui.area));
    document.body.append(radice);
    document.body.classList.add('cmp-aperto');
    ui.ridisegna();
    osserva.observe(ui.area);
    return { chiudi };
  }

  window.CreatorePdf = { apri, registra: (tipo, disegna) => { PARTI[tipo] = disegna; } };
})();
