/* ==========================================================================
   AlgoSolver Hub — Generatore di blocchi stile Scratch (comune/blocchi.js)
   Disegna un programma a blocchi in SVG. Usato dalle domande di programmazione.
   Uso:  const { disegnaProgramma, T, V, N, E, C } = window.Blocchi;
   Parti:   T(testo) | V(variabile) | N(numero) | E(...parti) espressione | C(...parti) condizione
            { k: "b", p: [...] } riquadro blu (es. elemento di vettore)
   Blocchi: { t: "cmd", p } | { t: "while", c, body } | { t: "for", h, body } | { t: "def", h, body }
            { t: "if", c, then, else }       (h = intestazione personalizzata, lista di parti)
   ========================================================================== */
(function () {
    const wrapSVG = (title, svgBody) => `
        <div class="my-3.5 p-3 sm:p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 shadow-sm overflow-x-auto">
            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <i class="fa-solid fa-vector-square text-indigo-500"></i>
                <span>${title}</span>
            </div>
            ${svgBody}
        </div>`;

    // ----------------------------------------------------------------------
    // GENERATORE DI BLOCCHI (STILE SCRATCH) — usato da tutte le domande di programmazione
    // Parti: {k:"t",s} testo | {k:"v",s} variabile | {k:"n",s} numero | {k:"e",p:[..]} espressione | {k:"c",p:[..]} condizione
    // Blocchi: {t:"cmd",p} | {t:"while",c,body} | {t:"if",c,then,else}
    // ----------------------------------------------------------------------
    const BLK = { font: 13, ch: 7.4, gap: 6 };
    const misuraParti = (parti) => parti.reduce((w, q, i) => w + (i ? BLK.gap : 0) + misuraParte(q), 0);
    function misuraParte(q) {
        if (q.k === "t") return q.s.length * BLK.ch;
        if (q.k === "b") return misuraParti(q.p) + 16;
        if (q.k === "v") return q.s.length * BLK.ch + 14;
        if (q.k === "n") return Math.max(22, q.s.length * BLK.ch + 14);
        const inner = misuraParti(q.p);
        return inner + (q.k === "c" ? 38 : 16);
    }
    // Disegna una riga di parti con centro verticale cy; restituisce {svg, w}
    function disegnaParti(parti, x, cy) {
        let out = "", cx = x;
        parti.forEach((q, i) => {
            if (i) cx += BLK.gap;
            const w = misuraParte(q);
            if (q.k === "t") {
                out += `<text x="${cx}" y="${cy + 4.5}" font-size="${BLK.font}" fill="#1e293b">${q.s}</text>`;
            } else if (q.k === "v") {
                out += `<rect x="${cx}" y="${cy - 11}" width="${w}" height="22" rx="3" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.4"/>`
                    + `<text x="${cx + w / 2}" y="${cy + 4.5}" text-anchor="middle" font-size="${BLK.font}" font-style="italic" fill="#1e293b">${q.s}</text>`;
            } else if (q.k === "n") {
                out += `<rect x="${cx}" y="${cy - 11}" width="${w}" height="22" rx="11" fill="#e8b4b4" stroke="#7f1d1d" stroke-width="1.4"/>`
                    + `<text x="${cx + w / 2}" y="${cy + 4.5}" text-anchor="middle" font-size="${BLK.font}" fill="#1e293b">${q.s}</text>`;
            } else if (q.k === "b") {
                out += `<rect x="${cx}" y="${cy - 13}" width="${w}" height="26" rx="3" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5"/>`
                    + disegnaParti(q.p, cx + 8, cy).svg;
            } else if (q.k === "e") {
                out += `<rect x="${cx}" y="${cy - 12}" width="${w}" height="24" rx="12" fill="#e8b4b4" stroke="#7f1d1d" stroke-width="1.4"/>`
                    + disegnaParti(q.p, cx + 8, cy).svg;
            } else {
                const h = 26, pt = 11;
                out += `<polygon points="${cx + pt},${cy - h / 2 - 3} ${cx + w - pt},${cy - h / 2 - 3} ${cx + w},${cy} ${cx + w - pt},${cy + h / 2 + 3} ${cx + pt},${cy + h / 2 + 3} ${cx},${cy}" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.6"/>`
                    + disegnaParti(q.p, cx + 19, cy).svg;
            }
            cx += w;
        });
        return { svg: out, w: cx - x };
    }
    const PAD = 12, RIGA = 40, CODA = 12;
    function misuraBlocco(b) {
        if (b.t === "cmd") return misuraParti(b.p) + 2 * PAD;
        const testa = misuraParti(b.h || [{ k: "t", s: b.t === "while" ? "ripeti mentre" : "se" }, b.c, { k: "t", s: b.t === "while" ? ":" : "fai:" }]) + 2 * PAD;
        const figli = [].concat(b.body || [], b.then || [], b.else || []).map(misuraBlocco);
        return Math.max(testa, 2 * PAD + (figli.length ? Math.max(...figli) : 0));
    }
    function altezzaBlocco(b) {
        if (b.t === "cmd") return RIGA;
        const seq = l => (l || []).reduce((h, f) => h + altezzaBlocco(f) + 4, 0);
        if (b.t !== "if") return RIGA + seq(b.body) + CODA;
        return RIGA + seq(b.then) + (b.else ? 28 + seq(b.else) : 0) + CODA;
    }
    function disegnaBlocco(b, x, y, w) {
        const h = altezzaBlocco(b);
        const col = b.col ? b.col : b.t === "cmd" ? ["#fed7aa", "#ea580c"] : b.t === "while" || b.t === "for" ? ["#f5d0fe", "#c026d3"] : b.t === "def" ? ["#a5f3fc", "#06b6d4"] : ["#fef9c3", "#ca8a04"];
        let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.8"/>`;
        const seq = (lista, yy) => { (lista || []).forEach(f => { out += disegnaBlocco(f, x + PAD, yy, w - 2 * PAD); yy += altezzaBlocco(f) + 4; }); return yy; };
        if (b.t === "cmd") { out += disegnaParti(b.p, x + PAD, y + RIGA / 2).svg; return out; }
        const intro = b.h || [{ k: "t", s: b.t === "while" ? "ripeti mentre" : "se" }, b.c, { k: "t", s: b.t === "while" ? ":" : "fai:" }];
        out += disegnaParti(intro, x + PAD, y + RIGA / 2).svg;
        let yy = y + RIGA;
        if (b.t !== "if") { seq(b.body, yy); return out; }
        yy = seq(b.then, yy);
        if (b.else) {
            out += `<text x="${x + PAD - 4}" y="${yy + 18}" font-size="${BLK.font}" fill="#1e293b">altrimenti:</text>`;
            seq(b.else, yy + 28);
        }
        return out;
    }
    // Blocchi in sequenza -> SVG completo (programma = lista di blocchi)
    const disegnaProgramma = (titolo, prog) => {
        const w = Math.max(...prog.map(misuraBlocco)) + 8;
        const h = prog.reduce((t, b) => t + altezzaBlocco(b) + 4, 0);
        let out = "", y = 8;
        prog.forEach(b => { out += disegnaBlocco(b, 8, y, w); y += altezzaBlocco(b) + 4; });
        return wrapSVG(titolo, `<svg viewBox="0 0 ${w + 16} ${h + 14}" class="w-full mx-auto h-auto select-none font-sans" style="max-width:${Math.round(w + 40)}px">${out}</svg>`);
    };
    const T = s => ({ k: "t", s }), V = s => ({ k: "v", s }), N = s => ({ k: "n", s });
    const E = (...p) => ({ k: "e", p }), C = (...p) => ({ k: "c", p });

    window.Blocchi = { wrapSVG, disegnaProgramma, T, V, N, E, C };
})();
