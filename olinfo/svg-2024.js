/* ==========================================================================
   AlgoSolver Hub — Modulo Grafico Vettoriale Edizione 2024 (svg-2024.js)
   Versione definitiva 1:1 — Auto-iniezione su window.ALGOSOLVER_EDITIONS["2024"]
   ========================================================================== */

(function () {
    const wrapSVG = (title, svgBody) => `
        <div class="my-3.5 p-3 sm:p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 shadow-sm overflow-x-auto">
            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <i class="fa-solid fa-vector-square text-emerald-500"></i>
                <span>${title}</span>
            </div>
            ${svgBody}
        </div>`;

    // Helper linea numerata 0..25 (Domande 2.1 e 2.2)
    const renderLine0to25 = (segments = []) => {
        const w = 680;
        const pad = 22;
        const step = (w - pad * 2) / 25;
        let ticks = "";
        for (let i = 0; i <= 25; i++) {
            const x = pad + i * step;
            ticks += `<line x1="${x}" y1="34" x2="${x}" y2="42" stroke="#1e293b" stroke-width="1.3"/>`;
            ticks += `<text x="${x}" y="58" text-anchor="middle" font-size="11" font-family="serif" fill="#0f172a">${i}</text>`;
        }
        let segs = "";
        segments.forEach(([a, b, level]) => {
            const x1 = pad + a * step;
            const x2 = pad + b * step;
            const y = level === 2 ? 15 : 23;
            segs += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#2563eb" stroke-width="2.6"/>`;
            segs += `<circle cx="${x1}" cy="${y}" r="3.2" fill="#2563eb"/>`;
            segs += `<circle cx="${x2}" cy="${y}" r="3.2" fill="#2563eb"/>`;
        });
        return `
            <svg viewBox="0 0 ${w} 70" class="w-full max-w-2xl mx-auto h-auto select-none">
                <line x1="${pad}" y1="38" x2="${w - pad}" y2="38" stroke="#1e293b" stroke-width="1.5"/>
                ${ticks}
                ${segs}
            </svg>`;
    };

    // Helper lista celle quaderni / array (Domande 3.1, 3.2, 9.1)
    const renderBoxes = (arr) => {
        const cellW = Math.min(44, Math.floor(620 / arr.length));
        const totalW = arr.length * cellW + 20;
        let out = "";
        arr.forEach((v, idx) => {
            const x = 10 + idx * cellW;
            out += `<rect x="${x}" y="8" width="${cellW}" height="38" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>`;
            out += `<text x="${x + cellW / 2}" y="32" text-anchor="middle" font-size="15" font-family="serif" fill="#0f172a">${v}</text>`;
        });
        return `<svg viewBox="0 0 ${totalW} 54" class="w-full max-w-xl mx-auto h-auto select-none">${out}</svg>`;
    };

    // Helper singola griglia 4x4 (Domande 4.1 e 4.2)
    const renderGrid4x4 = (matrix, label = "") => {
        const s = 22;
        const w = s * 4 + 8;
        const h = label ? s * 4 + 30 : s * 4 + 8;
        let cells = "";
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                const fill = matrix[r][c] === 1 ? "#09090b" : "#ffffff";
                cells += `<rect x="${4 + c * s}" y="${4 + r * s}" width="${s}" height="${s}" fill="${fill}" stroke="#71717a" stroke-width="1"/>`;
            }
        }
        if (label) {
            cells += `<text x="${w / 2}" y="${s * 4 + 24}" text-anchor="middle" font-size="16" font-family="serif" font-weight="700" fill="#0f172a">${label}</text>`;
        }
        return `<svg viewBox="0 0 ${w} ${h}" class="w-24 sm:w-28 h-auto mx-auto select-none">${cells}</svg>`;
    };

    // Helper griglia 5x5 con nodi A, B, C e percorso (Domande 6.1 e 6.2)
    const renderManhattanGrid5x5 = (mode) => {
        const s = 34;
        const ox = 24, oy = 22;
        let grid = "";
        for (let i = 0; i <= 4; i++) {
            grid += `<line x1="${ox}" y1="${oy + i * s}" x2="${ox + 4 * s}" y2="${oy + i * s}" stroke="#94a3b8" stroke-width="1.2"/>`;
            grid += `<line x1="${ox + i * s}" y1="${oy}" x2="${ox + i * s}" y2="${oy + 4 * s}" stroke="#94a3b8" stroke-width="1.2"/>`;
        }
        const pt = (c, r) => [ox + c * s, oy + r * s];
        const pathPts = mode === "6.1"
            ? [[2,4],[2,3],[1,3],[1,2],[1,1],[1,0],[2,0],[3,0],[3,1],[4,1],[4,2]]
            : [[1,0],[2,0],[3,0],[3,1],[4,1],[4,2],[3,2],[2,2],[2,3],[2,4]];

        let arrows = "";
        for (let i = 0; i < pathPts.length - 1; i++) {
            const [x1, y1] = pt(pathPts[i][0], pathPts[i][1]);
            const [x2, y2] = pt(pathPts[i + 1][0], pathPts[i + 1][1]);
            arrows += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#09090b" stroke-width="3.2" stroke-linecap="round"/>`;
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
            arrows += `<polygon points="5,0 -4,-3.5 -4,3.5" fill="#09090b" transform="translate(${mx},${my}) rotate(${angle})"/>`;
        }
        const nodes = [
            { id: "B", c: 1, r: 0 },
            { id: "C", c: 4, r: 2 },
            { id: "A", c: 2, r: 4 }
        ];
        let circles = "";
        nodes.forEach(n => {
            const [cx, cy] = pt(n.c, n.r);
            circles += `<circle cx="${cx}" cy="${cy}" r="13" fill="#fca5a5" stroke="#7f1d1d" stroke-width="2"/>`;
            circles += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-family="serif" font-weight="700" fill="#09090b">${n.id}</text>`;
        });
        return `<svg viewBox="0 0 185 182" class="w-44 h-auto mx-auto select-none">${grid}${arrows}${circles}</svg>`;
    };

    // Helper casetta stilizzata per Olinfolandia (7.1 e 7.2)
    const drawHouse = (x, y, fill, stroke) => `
        <g transform="translate(${x}, ${y})">
            <polygon points="-13,0 0,-12 13,0" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
            <rect x="-10" y="0" width="20" height="14" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
            <rect x="-6" y="4" width="12" height="10" fill="#ffffff" stroke="${stroke}" stroke-width="1"/>
            <line x1="0" y1="4" x2="0" y2="14" stroke="${stroke}" stroke-width="1"/>
            <line x1="-6" y1="4" x2="6" y2="14" stroke="${stroke}" stroke-width="0.9"/>
            <line x1="6" y1="4" x2="-6" y2="14" stroke="${stroke}" stroke-width="0.9"/>
        </g>`;

    // ----------------------------------------------------------------------
    // DEFINIZIONE SVG PER TUTTI I QUESITI CON IMMAGINE DEL 2024
    // ----------------------------------------------------------------------
    const SVG_2_1 = wrapSVG("Linea delle Coordinate 0–25 & Esempio Valido ([0,1] e [10,11])", renderLine0to25([[0, 1, 1], [10, 11, 1]]));
    const SVG_2_2 = wrapSVG("Esempio NON Valido di Sovrapposizione ([4,6] e [5,7] su Linea 0–25)", renderLine0to25([[4, 6, 1], [5, 7, 2]]));

    const SVG_3_1 = wrapSVG("Lista dei Valori dei Quaderni — Domanda 3.1", renderBoxes([0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0]));
    const SVG_3_2 = wrapSVG("Lista dei Valori dei Quaderni — Domanda 3.2", renderBoxes([10, 9, 0, 18, 19, 6, 2, 6, 3, 17, 14, 12, 2, 3]));

    const G0 = [[0,1,1,0],[0,0,0,0],[0,0,1,0],[1,1,1,1]];
    const G_R3 = [[0,1,1,0],[0,0,0,0],[1,1,0,1],[1,1,1,1]];
    const CAND_GRIDS = [
        // Matrici lette dai pixel dello screenshot originale (1 = nero, 0 = bianco).
        // Nota: nell'originale la griglia 6 è identica alla 3 e alla griglia iniziale.
        { label: "1", m: [[1,1,1,1],[1,0,0,1],[0,1,0,0],[1,0,0,1]] },
        { label: "2", m: [[1,0,0,0],[0,0,1,1],[0,1,0,1],[1,1,1,1]] },
        { label: "3", m: [[0,1,1,0],[0,0,0,0],[0,0,1,0],[1,1,1,1]] },
        { label: "4", m: [[0,1,1,0],[1,1,1,1],[1,1,0,1],[1,1,1,1]] },
        { label: "5", m: [[1,0,1,1],[1,1,1,0],[0,0,0,1],[1,1,0,1]] },
        { label: "6", m: [[0,1,1,0],[0,0,0,0],[0,0,1,0],[1,1,1,1]] },
        { label: "7", m: [[1,0,1,0],[1,1,1,1],[1,0,1,0],[0,1,0,0]] }
    ];

    const SVG_4_1 = wrapSVG("Griglia Magica 4×4 — Stato Iniziale, Esempio Riga 3 e 7 Griglie Candidate", `
        <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4 max-w-xs mx-auto text-center">
                <div>
                    <div class="text-[11px] font-semibold text-slate-500 mb-1">Griglia Iniziale</div>
                    ${renderGrid4x4(G0)}
                </div>
                <div>
                    <div class="text-[11px] font-semibold text-slate-500 mb-1">Dopo Inversione Riga 3</div>
                    ${renderGrid4x4(G_R3)}
                </div>
            </div>
            <div class="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-2 border-t border-slate-100">
                ${CAND_GRIDS.map(g => renderGrid4x4(g.m, g.label)).join("")}
            </div>
        </div>`);

    const SVG_4_2 = wrapSVG("Griglie Candidate 1..7 (Inversione di Righe e Colonne)", `
        <div class="grid grid-cols-4 sm:grid-cols-7 gap-2">
            ${CAND_GRIDS.map(g => renderGrid4x4(g.m, g.label)).join("")}
        </div>`);

    const SVG_6_1 = wrapSVG("Esempio Percorso A → B → C su Griglia 5×5 (Lunghezza 10 Unità)", renderManhattanGrid5x5("6.1"));
    const SVG_6_2 = wrapSVG("Esempio Percorso Ottimale B → C → A su Griglia 5×5 (Lunghezza 9 Unità)", renderManhattanGrid5x5("6.2"));

    const SVG_7_1 = wrapSVG("Esempio Olinfolandia Bidirezionale — 3 Stati × 2 Città (Costo 2×4 + 1×2 = 10)", `
        <svg viewBox="0 0 620 260" class="w-full max-w-xl mx-auto h-auto select-none">
            <polygon points="35,28 210,24 235,95 205,175 225,235 42,238 25,135" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>
            <polygon points="210,24 405,28 388,110 412,185 395,236 225,235 205,175 235,95" fill="#fecdd3" stroke="#0f172a" stroke-width="3"/>
            <polygon points="405,28 585,22 595,135 580,238 395,236 412,185 388,110" fill="#d9f99d" stroke="#0f172a" stroke-width="3"/>
            <!-- Strade interne blu (costo 1) -->
            <line x1="295" y1="158" x2="345" y2="128" stroke="#1d4ed8" stroke-width="3.2"/>
            <line x1="510" y1="76" x2="525" y2="188" stroke="#1d4ed8" stroke-width="3.2"/>
            <!-- Strade inter-statali rosse tratteggiate (costo 2) -->
            <line x1="145" y1="74" x2="495" y2="76" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" stroke-linecap="round"/>
            <line x1="92" y1="176" x2="282" y2="160" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" stroke-linecap="round"/>
            <!-- Nell'originale ci sono 4 strade rosse (costo 2): la città grigia in basso si collega alla città blu in alto, che a sua volta va alla città verde in alto -->
            <line x1="92" y1="174" x2="334" y2="130" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" stroke-linecap="round"/>
            <line x1="356" y1="122" x2="495" y2="79" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" stroke-linecap="round"/>
            ${drawHouse(145, 74, "#65a30d", "#365314")}
            ${drawHouse(82, 176, "#65a30d", "#365314")}
            ${drawHouse(295, 160, "#1d4ed8", "#1e3a8a")}
            ${drawHouse(345, 128, "#1d4ed8", "#1e3a8a")}
            ${drawHouse(510, 76, "#06b6d4", "#164e63")}
            ${drawHouse(525, 190, "#06b6d4", "#164e63")}
        </svg>`);

    const SVG_7_2 = wrapSVG("Esempio Olinfolandia Unidirezionale — Ciclo Orientato (Costo 3×2 + 2×1 = 8)", `
        <svg viewBox="0 0 460 260" class="w-full max-w-md mx-auto h-auto select-none">
            <defs>
                <marker id="arr-blue-72" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0,0 6,3 0,6" fill="#1d4ed8"/>
                </marker>
                <marker id="arr-red-72" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0,0 6,3 0,6" fill="#dc2626"/>
                </marker>
            </defs>
            <polygon points="45,28 228,24 235,135 215,238 40,235 28,130" fill="#fecdd3" stroke="#0f172a" stroke-width="3"/>
            <polygon points="228,24 415,28 428,135 410,238 215,238 235,135" fill="#d9f99d" stroke="#0f172a" stroke-width="3"/>
            <!-- Frecce blu interne (costo 1) -->
            <line x1="145" y1="104" x2="106" y2="82" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr-blue-72)"/>
            <line x1="335" y1="172" x2="324" y2="96" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr-blue-72)"/>
            <!-- Frecce rosse inter-statali (costo 2) -->
            <line x1="108" y1="74" x2="302" y2="74" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" marker-end="url(#arr-red-72)"/>
            <line x1="305" y1="79" x2="176" y2="106" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" marker-end="url(#arr-red-72)"/>
            <line x1="174" y1="115" x2="316" y2="176" stroke="#dc2626" stroke-width="3" stroke-dasharray="3,6" marker-end="url(#arr-red-72)"/>
            ${drawHouse(92, 74, "#1d4ed8", "#1e3a8a")}
            ${drawHouse(160, 110, "#1d4ed8", "#1e3a8a")}
            ${drawHouse(322, 74, "#06b6d4", "#164e63")}
            ${drawHouse(336, 185, "#06b6d4", "#164e63")}
        </svg>`);

    const SVG_9_1 = wrapSVG("Array a in Ingresso — Domanda 9.1", renderBoxes([3, 4, 1, 6, 7, 2, 1, 1, 1, 0]));

    window.SVG_2024 = {
        "2.1": SVG_2_1,
        "2.2": SVG_2_2,
        "3.1": SVG_3_1,
        "3.2": SVG_3_2,
        "4.1": SVG_4_1,
        "4.2": SVG_4_2,
        "6.1": SVG_6_1,
        "6.2": SVG_6_2,
        "7.1": SVG_7_1,
        "7.2": SVG_7_2,
        "9.1": SVG_9_1
    };

    function applySvgBlock(q) {
        const svgHtml = window.SVG_2024[q.id];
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

    function inject2024SVGs() {
        const ed = window.ALGOSOLVER_EDITIONS?.["2024"];
        if (!ed || !Array.isArray(ed.questions)) return;

        ed.questions.forEach(applySvgBlock);

        const key = ed.storageKey || "algosolver_questions_2024_v5";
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
            console.warn("Sincronizzazione SVG 2024 su localStorage saltata:", e);
        }
    }

    inject2024SVGs();
})();
