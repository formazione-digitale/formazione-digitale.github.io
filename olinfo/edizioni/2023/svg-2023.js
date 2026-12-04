/* ==========================================================================
   AlgoSolver Hub — Modulo Grafico Vettoriale Edizione 2023 (svg-2023.js)
   Figure ricostruite dagli screenshot originali — Auto-iniezione su window.ALGOSOLVER_EDITIONS["2023"]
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
    // Quesito 1 — Bacheca d'esempio 9 × 11 con le 5 cartoline sovrapposte
    // ------------------------------------------------------------------
    const SVG_BACHECA = (() => {
        const cell = 28, ox = 20, oy = 14, W = 9, H = 11;
        // [colonna, riga, larghezza, altezza, colore, bordo, etichetta]
        const cards = [
            [0, 0, 9, 1, "#f9a8d4", "#ec4899", "9×1"],
            [6, 0, 3, 10, "#fde047", "#eab308", "3×10"],
            [0, 3, 4, 8, "#f87171", "#dc2626", "8×4"],
            [2, 4, 6, 4, "#86efac", "#22c55e", "4×6"],
            [0, 5, 5, 5, "#60a5fa", "#2563eb", "5×5"]
        ];
        let grid = "";
        for (let c = 0; c <= W; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + H * cell}" stroke="#cbd5e1" stroke-width="1"/>`;
        for (let r = 0; r <= H; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + W * cell}" y2="${oy + r * cell}" stroke="#cbd5e1" stroke-width="1"/>`;
        const rects = cards.map(([c, r, w, h, fill, stroke, label]) => `
            <rect x="${ox + c * cell}" y="${oy + r * cell}" width="${w * cell}" height="${h * cell}" fill="${fill}" fill-opacity="0.55" stroke="${stroke}" stroke-width="3"/>
            <text x="${ox + c * cell + 6}" y="${oy + r * cell + 16}" font-size="11" font-weight="800" fill="#0f172a">${label}</text>`).join("");
        return wrapSVG("Esempio del quesito: bacheca 9 × 11 = 99 con cartoline sovrapposte e ruotate (non sono quelle di Francesco)", `
        <svg viewBox="0 0 ${ox * 2 + W * cell} ${oy * 2 + H * cell}" class="w-full max-w-xs mx-auto h-auto select-none font-mono">
            <rect x="${ox - 10}" y="${oy - 8}" width="${W * cell + 20}" height="${H * cell + 16}" rx="6" fill="#d6b27a" stroke="#92400e" stroke-width="3"/>
            <rect x="${ox}" y="${oy}" width="${W * cell}" height="${H * cell}" fill="#ffffff"/>
            ${grid}
            ${rects}
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Quesito 4 — Palline rosse e blu e secchio di vernice verde
    // ------------------------------------------------------------------
    const SVG_PALLINE = (() => {
        const ball = (x, y, fill, dark) => `
            <circle cx="${x}" cy="${y}" r="15" fill="${fill}" stroke="${dark}" stroke-width="1.5"/>
            <ellipse cx="${x - 5}" cy="${y - 6}" rx="5" ry="3" fill="#ffffff" fill-opacity="0.55"/>`;
        return wrapSVG("Amy: palline rosse, palline blu e un secchio di vernice verde (dipingere è gratis)", `
        <svg viewBox="0 0 360 160" class="w-full max-w-sm mx-auto h-auto select-none">
            <ellipse cx="180" cy="40" rx="30" ry="9" fill="#e5e7eb" stroke="#374151" stroke-width="1.5"/>
            <path d="M150,40 L154,98 Q180,108 206,98 L210,40" fill="#d1d5db" stroke="#374151" stroke-width="1.5"/>
            <ellipse cx="180" cy="42" rx="25" ry="6" fill="#22c55e"/>
            <path d="M196,45 L198,66 Q200,72 203,66 L202,45 Z" fill="#22c55e"/>
            <ellipse cx="228" cy="116" rx="9" ry="3" fill="#22c55e"/>
            <ellipse cx="240" cy="121" rx="4" ry="2" fill="#22c55e"/>
            ${ball(62, 98, "#ef4444", "#7f1d1d")}
            ${ball(84, 110, "#3b82f6", "#1e3a8a")}
            ${ball(158, 138, "#ef4444", "#7f1d1d")}
            ${ball(292, 112, "#3b82f6", "#1e3a8a")}
            ${ball(322, 88, "#ef4444", "#7f1d1d")}
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Quesito 5 — Parole di 6 lettere: nome valido e nome non valido
    // ------------------------------------------------------------------
    const SVG_PAROLE = (() => {
        const row = (x0, letters) => letters.split("").map((ch, i) => `
            <rect x="${x0 + i * 44}" y="30" width="44" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
            <text x="${x0 + i * 44 + 22}" y="60" text-anchor="middle" font-size="22" font-family="serif" fill="#0f172a">${ch}</text>`).join("");
        return wrapSVG("Esempio: un nome valido e uno non valido (contiene OII nelle lettere 3-4-5)", `
        <svg viewBox="0 0 640 140" class="w-full max-w-2xl mx-auto h-auto select-none">
            ${row(10, "OIOIOI")}
            ${row(340, "OIOIIO")}
            <ellipse cx="${340 + 44 * 3.5}" cy="52" rx="${44 * 1.5 + 6}" ry="30" fill="none" stroke="#b91c1c" stroke-width="3.5"/>
            <text x="${10 + 132}" y="108" text-anchor="middle" font-size="16" font-family="serif" fill="#0f172a">nome valido</text>
            <text x="${340 + 132}" y="108" text-anchor="middle" font-size="16" font-family="serif" fill="#b91c1c">nome non valido</text>
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Helper per i grafi (14.1 e 14.2)
    // ------------------------------------------------------------------
    const drawGraph = (nodes, edges, w, h, r) => {
        const lines = edges.map(([a, b]) => {
            const p = nodes[a], q = nodes[b];
            return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round"/>`;
        }).join("");
        const circles = Object.entries(nodes).map(([id, p]) => `
            <circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#fef08a" stroke="#0f172a" stroke-width="3.5"/>
            <text x="${p[0]}" y="${p[1] + 6}" text-anchor="middle" font-size="${r > 18 ? 20 : 17}" font-family="serif" fill="#0f172a">${id}</text>`).join("");
        return `<svg viewBox="0 0 ${w} ${h}" class="w-full max-w-xl mx-auto h-auto select-none">${lines}${circles}</svg>`;
    };

    const SVG_RETE_1 = wrapSVG("Rete idrica del quesito 14.1: 7 snodi (0–6) e 5 tubature", drawGraph(
        { 5: [324, 46], 3: [84, 126], 6: [400, 164], 0: [437, 244], 2: [46, 323], 4: [360, 401], 1: [162, 439] },
        [[5, 2], [3, 1], [3, 4], [3, 0], [6, 4]], 484, 485, 22));

    const SVG_RETE_2 = wrapSVG("Rete idrica del quesito 14.2: 20 snodi (0–19) e 15 tubature", drawGraph(
        {
            0: [174, 39], 3: [345, 71], 4: [648, 39], 14: [513, 108], 15: [174, 141], 6: [377, 173],
            1: [38, 208], 5: [682, 208], 13: [614, 277], 16: [412, 277], 12: [139, 310], 2: [274, 310],
            9: [648, 342], 18: [39, 379], 10: [412, 379], 8: [581, 379], 17: [243, 413], 11: [509, 446],
            7: [106, 480], 19: [412, 480]
        },
        [[0, 1], [0, 6], [1, 6], [6, 2], [15, 12], [15, 16], [16, 5], [3, 14], [14, 13], [4, 9],
         [18, 17], [7, 17], [17, 11], [10, 8], [10, 19]], 720, 520, 20));

    // ------------------------------------------------------------------
    // Tabelle (15.1 e 15.2)
    // ------------------------------------------------------------------
    const tableSvg = (rows, ox, oy, cell, fontSize) => rows.map((row, r) => row.map((v, c) => `
        <rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell}" height="${cell}" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
        <text x="${ox + c * cell + cell / 2}" y="${oy + r * cell + cell / 2 + fontSize / 3}" text-anchor="middle" font-size="${fontSize}" font-family="serif" fill="#0f172a">${v}</text>`).join("")).join("");

    const SVG_TABELLE_1 = (() => {
        const ex1 = [[1, 3, 6], [2, 5, 4]];
        const ex2 = [[2, 3, 4], [1, 5, 6]];
        const main = [[1, 3, 5, 8, 11, 12], [2, 4, 7, 6, 9, 10]];
        return wrapSVG("Esempio (tabella a sinistra e una sua simile crescente a destra) e tabella del quesito 15.1", `
        <svg viewBox="0 0 520 330" class="w-full max-w-xl mx-auto h-auto select-none">
            ${tableSvg(ex1, 40, 14, 40, 18)}
            ${tableSvg(ex2, 220, 14, 40, 18)}
            <text x="100" y="116" text-anchor="middle" font-size="12" fill="#475569">tabella A</text>
            <text x="280" y="116" text-anchor="middle" font-size="12" fill="#475569">simile crescente</text>
            <line x1="20" y1="140" x2="500" y2="140" stroke="#e2e8f0" stroke-width="1.5"/>
            ${tableSvg(main, 60, 168, 66, 22)}
            <text x="258" y="322" text-anchor="middle" font-size="12" fill="#475569">tabella del quesito (2 righe, 6 colonne)</text>
        </svg>`);
    })();

    const SVG_TABELLE_2 = (() => {
        const main = [[1, 4, 5, 9, 15], [2, 6, 8, 10, 14], [3, 7, 11, 12, 13]];
        return wrapSVG("Tabella del quesito 15.2 (3 righe, 5 colonne)", `
        <svg viewBox="0 0 420 240" class="w-full max-w-md mx-auto h-auto select-none">
            ${tableSvg(main, 20, 14, 76, 24)}
            <text x="210" y="232" text-anchor="middle" font-size="12" fill="#475569">colonne da riordinare: {1,2,3} {4,6,7} {5,8,11} {9,10,12} {13,14,15}</text>
        </svg>`);
    })();

    // ------------------------------------------------------------------
    // Mappa quesito -> figura
    // ------------------------------------------------------------------
    window.SVG_2023 = {
        "1": SVG_BACHECA,
        "4": SVG_PALLINE,
        "5": SVG_PAROLE,
        "14.1": SVG_RETE_1,
        "14.2": SVG_RETE_2,
        "15.1": SVG_TABELLE_1,
        "15.2": SVG_TABELLE_2
    };

    function applySvgBlock(q) {
        const svgHtml = window.SVG_2023[q.id];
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

    function inject2023SVGs() {
        const ed = window.ALGOSOLVER_EDITIONS?.["2023"];
        if (!ed || !Array.isArray(ed.questions)) return;

        ed.questions.forEach(applySvgBlock);

        const key = ed.storageKey || "algosolver_questions_2023_v1";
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
            console.warn("Sincronizzazione SVG 2023 su localStorage saltata:", e);
        }
    }

    inject2023SVGs();
})();
