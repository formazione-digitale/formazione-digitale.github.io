// ===== Modulo comune della palestra: tema scuro/chiaro e blocco "Dove lo ritrovi" =====
window.Palestra = (function () {
  let tema = 'dark';
  const richiami = [];                         // funzioni da richiamare quando cambia il tema

  function applica(t) {
    tema = t;
    document.documentElement.setAttribute('data-theme', t);
    const b = document.getElementById('tema');
    if (b) b.textContent = t === 'dark' ? '☀ Chiaro' : '☾ Scuro';
    try { localStorage.setItem('palestra-tema', t); } catch (e) {}
    richiami.forEach(f => f(t));
  }
  // Da chiamare a fine pagina: legge il tema salvato (default scuro) e collega il pulsante
  function init() {
    const nav = document.getElementById('nav');
    if (nav) {
      const inIndice = nav.getAttribute('data-indice') !== null;
      nav.innerHTML = inIndice ? '<a href="../index.html">← Torna alle Olimpiadi</a>'
                               : '<a href="index.html">← Palestra</a><a href="../index.html">Olimpiadi</a>';
    }
    let s = null;
    try { s = localStorage.getItem('palestra-tema'); } catch (e) {}
    const b = document.getElementById('tema');
    if (b) b.onclick = () => applica(tema === 'dark' ? 'light' : 'dark');
    applica(s === 'light' ? 'light' : 'dark');
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

  // Riempie il contenitore con il blocco "Dove lo ritrovi" della pagina indicata (dati in collegamenti.js)
  function legami(idContenitore, pagina) {
    const el = document.getElementById(idContenitore);
    const d = window.PALESTRA_LEGAMI && window.PALESTRA_LEGAMI[pagina];
    if (!el || !d) { if (el) el.classList.add('nascosto'); return; }
    let h = '<h2>Dove lo ritrovi</h2>';
    if (d.quesiti && d.quesiti.length) {
      h += '<table class="tab"><tr><th>Quesito</th><th>Come si riconosce</th><th>Come si riconduce</th></tr>';
      d.quesiti.forEach(q => { h += `<tr><td>${esc(q.q)}</td><td>${esc(q.riconosci)}</td><td>${esc(q.riconduci)}</td></tr>`; });
      h += '</table>';
    }
    if (d.nota) h += `<p class="nota">${esc(d.nota)}</p>`;
    el.innerHTML = h;
  }
  return { init, tema: () => tema, onTema: f => richiami.push(f), legami, esc };
})();
