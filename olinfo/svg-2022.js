/* ==========================================================================
   AlgoSolver Hub — Modulo Grafico Vettoriale Edizione 2022 (svg-2022.js)
   Figure ricostruite dagli screenshot originali — Auto-iniezione su window.ALGOSOLVER_EDITIONS["2022"]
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

    // ------------------------------------------------------------------
    // Quesito 3 — Tessere del domino (pallini da 1 a 6)
    // ------------------------------------------------------------------
    // Posizioni dei pallini in una casella: coordinate relative (0..1), come nelle figure originali
    const PIPS = {
        1: [[0.5, 0.5]],
        2: [[0.25, 0.75], [0.75, 0.25]],
        3: [[0.25, 0.75], [0.5, 0.5], [0.75, 0.25]],
        4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]],
        5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
        6: [[0.2, 0.28], [0.5, 0.28], [0.8, 0.28], [0.2, 0.72], [0.5, 0.72], [0.8, 0.72]]
    };

    const TILE_W = 100, TILE_H = 50;

    // Disegna una tessera [a | b] con l'angolo in alto a sinistra in (x, y)
    const domino = (x, y, a, b) => {
        const half = TILE_W / 2;
        const dots = (n, ox) => PIPS[n].map(([px, py]) =>
            `<circle cx="${x + ox + px * half}" cy="${y + py * TILE_H}" r="4.2" fill="#0f172a"/>`).join("");
        return `
            <rect x="${x}" y="${y}" width="${TILE_W}" height="${TILE_H}" rx="6" fill="#fef9c3" stroke="#0f172a" stroke-width="2"/>
            <line x1="${x + half}" y1="${y + 6}" x2="${x + half}" y2="${y + TILE_H - 6}" stroke="#0f172a" stroke-width="2"/>
            ${dots(a, 0)}${dots(b, half)}`;
    };

    // Posto vuoto: tre caselle da riempire tra le due tessere fisse
    const slotVuoto = (x, y) => `
        <rect x="${x}" y="${y}" width="${TILE_W}" height="${TILE_H}" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="${x + TILE_W / 2}" y1="${y + 6}" x2="${x + TILE_W / 2}" y2="${y + TILE_H - 6}" stroke="#cbd5e1" stroke-width="2"/>`;

    const SVG_DOMINO = (() => {
        const gap = 4, y1 = 12, y2 = 118;
        const xs = [0, 1, 2, 3, 4].map(i => 10 + i * (TILE_W + gap));
        // Parentesi grigia sotto la coppia di quadrati adiacenti tra due tessere diverse
        const parentesi = [0, 1, 2, 3].map(i => {
            const cx = xs[i] + TILE_W + gap / 2;
            return `<path d="M${cx - 26},${y2 + TILE_H + 8} v8 h52 v-8" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>`;
        }).join("");
        const esempio = [[4, 3], [3, 2], [2, 5], [5, 1], [1, 6]];
        return wrapSVG("Quesito 3: le due tessere sul tavolo (con tre posti vuoti in mezzo) e un esempio di sistemazione", `
        <svg viewBox="0 0 530 205" class="w-full max-w-2xl mx-auto h-auto select-none">
            ${domino(xs[0], y1, 4, 3)}
            ${slotVuoto(xs[1], y1)}${slotVuoto(xs[2], y1)}${slotVuoto(xs[3], y1)}
            ${domino(xs[4], y1, 1, 6)}
            <text x="265" y="${y1 + TILE_H + 22}" text-anchor="middle" font-size="12" fill="#475569">tessere sul tavolo</text>
            ${esempio.map(([a, b], i) => domino(xs[i], y2, a, b)).join("")}
            ${parentesi}
            <text x="265" y="${y2 - 6}" text-anchor="middle" font-size="12" fill="#475569">esempio: 4|3, 3|2, 2|5, 5|1, 1|6</text>
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Quesiti 14.1 e 14.2 — Città di Remontagna (10 piazze, 3 tipi di strade)
    // ------------------------------------------------------------------
    const SVG_REMONTAGNA = (() => {
        const nodes = {
            A: [34, 34], B: [288, 34], C: [536, 34],
            G: [98, 131], H: [222, 131], I: [351, 131], J: [475, 131],
            F: [34, 224], E: [288, 224], D: [536, 224]
        };
        const vie = [["A", "B"], ["B", "I"], ["I", "J"], ["C", "D"], ["G", "H"], ["H", "E"], ["G", "F"], ["F", "E"]];
        const viali = [["A", "F"], ["B", "E"], ["B", "C"], ["C", "J"]];
        const sentieri = [["A", "G"], ["B", "H"], ["I", "E"], ["J", "D"], ["E", "D"]];
        const seg = ([a, b], extra) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" ${extra}/>`;
        // Via: linea rossa continua; viale: doppia linea verde (verde spesso + filo bianco in mezzo); sentiero: blu tratteggiato
        const lVie = vie.map(e => seg(e, 'stroke="#dc2626" stroke-width="3" stroke-linecap="round"')).join("");
        const lViali = viali.map(e => seg(e, 'stroke="#16a34a" stroke-width="8" stroke-linecap="round"') + seg(e, 'stroke="#ffffff" stroke-width="3"')).join("");
        const lSent = sentieri.map(e => seg(e, 'stroke="#2563eb" stroke-width="3" stroke-dasharray="9 7"')).join("");
        const cerchi = Object.entries(nodes).map(([id, p]) => `
            <circle cx="${p[0]}" cy="${p[1]}" r="18" fill="#ffffff" stroke="#374151" stroke-width="3"/>
            <text x="${p[0]}" y="${p[1] + 6}" text-anchor="middle" font-size="17" font-weight="800" font-family="sans-serif" fill="#111827">${id}</text>`).join("");
        const legenda = `
            <line x1="40" y1="266" x2="80" y2="266" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
            <text x="86" y="270" font-size="12" fill="#475569">vie (rosse)</text>
            <line x1="180" y1="266" x2="220" y2="266" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/>
            <line x1="180" y1="266" x2="220" y2="266" stroke="#ffffff" stroke-width="3"/>
            <text x="226" y="270" font-size="12" fill="#475569">viali (verdi, doppia linea)</text>
            <line x1="396" y1="266" x2="436" y2="266" stroke="#2563eb" stroke-width="3" stroke-dasharray="9 7"/>
            <text x="442" y="270" font-size="12" fill="#475569">sentieri (blu, tratteggiati)</text>`;
        return wrapSVG("Città di Remontagna: 10 piazze (A–J) e strade di tre tipi (vie, viali e sentieri)", `
        <svg viewBox="-6 0 590 285" class="w-full max-w-2xl mx-auto h-auto select-none">
            ${lVie}${lViali}${lSent}${cerchi}${legenda}
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Quesiti 15.1 e 15.2 — Sequenza di 12 numeri (grafico a barre neutro, serve solo a leggere i valori)
    // ------------------------------------------------------------------
    const SVG_SEQUENZA = (() => {
        const seq = [546, 764, 235, 872, 954, 23, 241, 891, 754, 345, 658, 812];
        const bw = 36, gap = 12, ox = 20, base = 190, scala = 160 / 954;
        const barre = seq.map((v, i) => {
            const x = ox + i * (bw + gap), h = Math.max(2, v * scala);
            return `
            <rect x="${x}" y="${base - h}" width="${bw}" height="${h}" fill="#a5b4fc" stroke="#4338ca" stroke-width="1.5" rx="2"/>
            <text x="${x + bw / 2}" y="${base - h - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${v}</text>
            <text x="${x + bw / 2}" y="${base + 15}" text-anchor="middle" font-size="10" fill="#64748b">${i + 1}</text>`;
        }).join("");
        return wrapSVG("La sequenza dei 12 numeri (altezza della barra = valore; sotto, la posizione)", `
        <svg viewBox="0 0 ${ox * 2 + seq.length * (bw + gap) - gap} 222" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            <line x1="${ox - 6}" y1="${base}" x2="${ox + seq.length * (bw + gap)}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>
            ${barre}
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Quesiti 16.1 e 16.2 — Tabella 8 × 8 con i numeri da 1 a 64
    // ------------------------------------------------------------------
    const TABELLA = [
        [60, 61, 56, 63, 62, 58, 64, 59],
        [47, 51, 54, 57, 53, 55, 52, 50],
        [43, 41, 39, 38, 40, 28, 42, 49],
        [27, 16, 8, 17, 14, 21, 20, 44],
        [25, 10, 13, 12, 11, 18, 23, 37],
        [29, 5, 2, 1, 4, 15, 19, 48],
        [26, 9, 7, 3, 6, 24, 22, 45],
        [34, 30, 36, 32, 35, 33, 31, 46]
    ];

    // Disegna la tabella; evidenzia opzionalmente un rettangolo [riga0, riga1, col0, col1] (indici da 0)
    const tabella8 = (evidenzia) => {
        const cell = 44, ox = 12, oy = 12;
        const celle = TABELLA.map((riga, r) => riga.map((v, c) => {
            const dentro = evidenzia && r >= evidenzia[0] && r <= evidenzia[1] && c >= evidenzia[2] && c <= evidenzia[3];
            return `
            <rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell}" height="${cell}" fill="${dentro ? "#cbd5e1" : "#ffffff"}" stroke="#334155" stroke-width="1.2"/>
            <text x="${ox + c * cell + cell / 2}" y="${oy + r * cell + cell / 2 + 6}" text-anchor="middle" font-size="18" font-family="serif" fill="#0f172a">${v}</text>`;
        }).join("")).join("");
        const bordo = evidenzia ? `
            <rect x="${ox + evidenzia[2] * cell}" y="${oy + evidenzia[0] * cell}" width="${(evidenzia[3] - evidenzia[2] + 1) * cell}" height="${(evidenzia[1] - evidenzia[0] + 1) * cell}" fill="none" stroke="#0f172a" stroke-width="3"/>` : "";
        const lato = ox * 2 + 8 * cell;
        return `<svg viewBox="0 0 ${lato} ${lato}" class="w-full max-w-sm mx-auto h-auto select-none">${celle}${bordo}</svg>`;
    };

    const SVG_TABELLA = wrapSVG("Tabella 8 × 8 del quesito 16.1 (contiene tutti i numeri da 1 a 64)", tabella8(null));
    const SVG_TABELLA_ESEMPIO = wrapSVG("Rettangolo interessante d'esempio: N = 6 caselle (righe 6–7, colonne 3–5) con i numeri 1, 2, 3, 4, 6, 7", tabella8([5, 6, 2, 4]));

    // ------------------------------------------------------------------
    // Mappa quesito -> figura
    // ------------------------------------------------------------------
    window.SVG_2022 = {
        "3": SVG_DOMINO,
        "14.1": SVG_REMONTAGNA,
        "14.2": SVG_REMONTAGNA,
        "15.1": SVG_SEQUENZA,
        "15.2": SVG_SEQUENZA,
        "16.1": SVG_TABELLA + SVG_TABELLA_ESEMPIO,
        "16.2": SVG_TABELLA
    };

    function applySvgBlock(q) {
        const svgHtml = window.SVG_2022[q.id];
        if (!q.fullText) return false;
        const marker = '<div class="my-3.5 p-3 sm:p-4 rounded-xl bg-white';
        const idx = q.fullText.indexOf(marker);
        if (idx !== -1) {
            q.fullText = q.fullText.slice(0, idx) + (svgHtml || "");
            return true;
        }
        if (svgHtml && !q.fullText.includes("<svg")) {
            q.fullText += svgHtml;
            return true;
        }
        return false;
    }

    function inject2022SVGs() {
        const ed = window.ALGOSOLVER_EDITIONS?.["2022"];
        if (!ed || !Array.isArray(ed.questions)) return;

        ed.questions.forEach(applySvgBlock);

        const key = ed.storageKey || "algosolver_questions_2022_v1";
        try {
            const raw = localStorage.getItem(key);
            if (raw) {
                const stored = JSON.parse(raw);
                if (Array.isArray(stored)) {
                    let changed = false;
                    stored.forEach(q => {
                        if (applySvgBlock(q)) changed = true;
                    });
                    if (changed) {
                        localStorage.setItem(key, JSON.stringify(stored));
                    }
                }
            }
        } catch (e) {
            console.warn("Sincronizzazione SVG 2022 su localStorage saltata:", e);
        }
    }

    inject2022SVGs();
})();
