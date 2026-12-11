/* ==========================================================================
   AlgoSolver Hub — Modulo Grafico Vettoriale Edizione 2025 (svg-2025.js)
   Versione definitiva 1:1 — Auto-iniezione su window.ALGOSOLVER_EDITIONS["2025"]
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

    // Helper icone vettoriali pulite per bilance (1.1 e 1.2)
    const iconAnguria = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <path d="M-16,-4 A16,16 0 0,0 16,-4 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
            <path d="M-12,-4 A12,12 0 0,0 12,-4 Z" fill="#f43f5e"/>
            <circle cx="-4" cy="1" r="1.1" fill="#0f172a"/>
            <circle cx="0" cy="3" r="1.1" fill="#0f172a"/>
            <circle cx="4" cy="1" r="1.1" fill="#0f172a"/>
        </g>`;

    const iconBanana = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <path d="M-12,4 Q-2,-14 14,-8 Q4,8 -12,4 Z" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>
            <path d="M13,-9 L16,-11" stroke="#713f12" stroke-width="2" stroke-linecap="round"/>
        </g>`;

    const iconFragola = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <path d="M0,-10 C9,-10 11,1 0,10 C-11,1 -9,-10 0,-10 Z" fill="#e11d48" stroke="#881337" stroke-width="1.3"/>
            <path d="M-6,-10 L0,-6 L6,-10 L0,-13 Z" fill="#16a34a"/>
            <circle cx="-3" cy="-2" r="0.9" fill="#fef08a"/>
            <circle cx="3" cy="-2" r="0.9" fill="#fef08a"/>
            <circle cx="0" cy="3" r="0.9" fill="#fef08a"/>
        </g>`;

    const iconCarota = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <polygon points="-5,-9 5,-9 0,11" fill="#f97316" stroke="#9a3412" stroke-width="1.3"/>
            <path d="M0,-9 L-4,-15 M0,-9 L0,-16 M0,-9 L4,-15" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round"/>
        </g>`;

    const iconPatata = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <ellipse cx="0" cy="0" rx="10" ry="7" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>
            <circle cx="-4" cy="-2" r="0.9" fill="#78350f"/>
            <circle cx="4" cy="2" r="0.9" fill="#78350f"/>
        </g>`;

    const iconMelanzana = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <ellipse cx="0" cy="1" rx="7" ry="11" fill="#7e22ce" stroke="#4c1d95" stroke-width="1.3"/>
            <path d="M-5,-8 Q0,-5 5,-8 L0,-13 Z" fill="#16a34a"/>
        </g>`;

    // ----------------------------------------------------------------------
    // 1.1 & 1.2 — BILANCE DI FRUTTI E VERDURE
    // ----------------------------------------------------------------------
    const SVG_1_1 = wrapSVG("Schema Visivo — Pesate Bilancia di Frutti (Sinistra < Destra)", `
        <svg viewBox="0 0 680 190" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <g transform="translate(15, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 1</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="6" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconFragola(26, 82)}
                    ${iconBanana(56, 84)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="222" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconAnguria(244, 84)}
                    ${iconBanana(272, 84)}
                </g>
            </g>
            <g transform="translate(355, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 2</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="6" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconAnguria(28, 84)}
                    ${iconAnguria(56, 84)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="222" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconFragola(242, 82)}
                    ${iconBanana(272, 84)}
                </g>
            </g>
        </svg>`);

    const SVG_1_2 = wrapSVG("Schema Visivo — Pesate Bilancia di Verdure", `
        <svg viewBox="0 0 680 190" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <g transform="translate(15, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 1</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="4" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconCarota(18, 81)}
                    ${iconMelanzana(42, 81)}
                    ${iconMelanzana(66, 81)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="220" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconPatata(234, 85)}
                    ${iconPatata(254, 85)}
                    ${iconMelanzana(276, 81)}
                </g>
            </g>
            <g transform="translate(355, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 2</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="4" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconPatata(18, 85)}
                    ${iconPatata(38, 85)}
                    ${iconCarota(62, 81)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="220" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconMelanzana(234, 81)}
                    ${iconMelanzana(258, 81)}
                    ${iconPatata(280, 85)}
                </g>
            </g>
        </svg>`);

    // ----------------------------------------------------------------------
    // 2.1 & 2.2 — OLINFOLANDIA (GRAFO PLANARE SENZA ALCUN INCROCIO!)
    // ----------------------------------------------------------------------
    const disegnaOlinfolandia = (titolo, blackEdges, redEdges) => wrapSVG(titolo, `
        <svg viewBox="0 0 420 430" class="w-full max-w-md mx-auto h-auto select-none font-mono">
            ${(() => {
                // Layout planare fedele 1:1 al diagramma ufficiale (zero incroci!)
                const pos = {
                    10: [72, 42],   9: [206, 42],   11: [345, 42],
                    8:  [280, 114],
                    0:  [62, 198],  5: [215, 204],  7:  [372, 224],
                    6:  [74, 282],  4: [262, 294],
                    3:  [92, 378],  1: [212, 386],  2:  [335, 382]
                };
                let svg = "";
                blackEdges.forEach(([u, v, w, dx, dy]) => {
                    const [x1, y1] = pos[u];
                    const [x2, y2] = pos[v];
                    const mx = (x1 + x2) / 2 + dx;
                    const my = (y1 + y2) / 2 + dy;
                    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e293b" stroke-width="2.6"/>`;
                    svg += `<rect x="${mx - 12}" y="${my - 8.5}" width="24" height="16" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>`;
                    svg += `<text x="${mx}" y="${my + 3.5}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${w}</text>`;
                });
                redEdges.forEach(([u, v]) => {
                    const [x1, y1] = pos[u];
                    const [x2, y2] = pos[v];
                    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e11d48" stroke-width="3.4" stroke-dasharray="4,5" stroke-linecap="round"/>`;
                });
                Object.entries(pos).forEach(([id, [x, y]]) => {
                    svg += `<circle cx="${x}" cy="${y}" r="18.5" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>`;
                    svg += `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${id}</text>`;
                });
                return svg;
            })()}
        </svg>`);

    // Dati del grafo di Olinfolandia: [città1, città2, costo, spostamento etichetta dx, dy]
    // Configurazione della simulazione (domande 2.1 e 2.2): 6 strade rosse, 17 nere
    const OLINFO_NERI = [
        [10, 9,  18,  0, -13], [9,  11, 11,  0, -13], [0,  9,  10, -15, -6], [9,  8,  12, -14, 10],
        [11, 7,  14,  17, 0], [8,  7,  9,   14, -4], [5,  7,  13,  4,  -11], [0,  8,  11,  6,  12],
        [5,  8,  17,  12, 6], [0,  6,  3,   14, -2], [6,  4,  15, -4,  13], [6,  3,  6,   14, 0],
        [3,  4,  6,   5,  10], [3,  1,  25,  0,  -12], [1,  2,  8,   0,  -12], [4,  2,  7,   13, -4],
        [2,  7,  3,  -14, 0]
    ];
    const OLINFO_ROSSI = [[10, 0], [11, 8], [0, 5], [0, 4], [5, 4], [4, 7]];
    const SVG_OLINFOLANDIA = disegnaOlinfolandia("Mappa Stradale di Olinfolandia — Strade Rosse (Alta Velocità) e Nere (con i Costi)", OLINFO_NERI, OLINFO_ROSSI);

    // ----------------------------------------------------------------------
    // 3.1 & 3.2 — ALLEVAMENTO DI CONIGLI (DUE ALBERI DISTINTI E FEDELI 1:1)
    // ----------------------------------------------------------------------
    const drawBunny = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <ellipse cx="-4.5" cy="-16" rx="3" ry="8.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
            <ellipse cx="4.5" cy="-16" rx="3" ry="8.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
            <circle cx="0" cy="-5" r="8" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
            <ellipse cx="0" cy="7" rx="9" ry="7.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
            <circle cx="-2.8" cy="-6" r="1.2" fill="#0f172a"/>
            <circle cx="2.8" cy="-6" r="1.2" fill="#0f172a"/>
            <circle cx="0" cy="-3" r="1.4" fill="#f43f5e"/>
        </g>`;

    const drawCarrot = (x, y) => `
        <g transform="translate(${x}, ${y})">
            <path d="M5,-6 L12,-14 M6,-3 L15,-8 M3,-8 L7,-16" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round"/>
            <polygon points="-10,10 2,-8 8,-2" fill="#f97316" stroke="#9a3412" stroke-width="1.4"/>
            <line x1="-2" y1="2" x2="2" y2="5" stroke="#fed7aa" stroke-width="1.2"/>
            <line x1="-5" y1="6" x2="-2" y2="8" stroke="#fed7aa" stroke-width="1.2"/>
        </g>`;

    // Domanda 3.1 (7 foglie in basso, 2 conigli al livello 2, lucchetto sul nodo centrale)
    const SVG_CONIGLI_3_1 = wrapSVG("Domanda 3.1 — Allevamento di Conigli (Con Lucchetto sul Percorso Centrale)", `
        <svg viewBox="0 0 680 310" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <g stroke="#94a3b8" stroke-width="2.2" fill="none">
                <line x1="340" y1="30" x2="230" y2="95"/>
                <line x1="340" y1="30" x2="340" y2="95"/>
                <line x1="340" y1="30" x2="450" y2="95"/>

                <line x1="230" y1="95" x2="115" y2="175"/>
                <line x1="230" y1="95" x2="205" y2="175"/>
                <line x1="230" y1="95" x2="295" y2="175"/>

                <line x1="340" y1="95" x2="395" y2="175"/>
                <line x1="340" y1="95" x2="495" y2="175"/>

                <line x1="450" y1="95" x2="575" y2="175"/>

                <line x1="205" y1="175" x2="80" y2="255"/>
                <line x1="295" y1="175" x2="170" y2="255"/>
                <line x1="395" y1="175" x2="260" y2="255"/>
                <line x1="395" y1="175" x2="350" y2="255"/>
                <line x1="575" y1="175" x2="440" y2="255"/>
                <line x1="575" y1="175" x2="530" y2="255"/>
                <line x1="575" y1="175" x2="620" y2="255"/>
            </g>
            <g fill="#ffffff" stroke="#94a3b8" stroke-width="2.2">
                <circle cx="340" cy="30" r="16"/>
                <circle cx="230" cy="95" r="16"/>
                <circle cx="340" cy="95" r="16"/>
                <circle cx="450" cy="95" r="16"/>
                <circle cx="205" cy="175" r="16"/>
                <circle cx="295" cy="175" r="16"/>
                <circle cx="395" cy="175" r="16"/>
                <circle cx="575" cy="175" r="16"/>
            </g>
            <g transform="translate(332, 86)">
                <path d="M3,8 V5 A5,5 0 0,1 13,5 V8" fill="none" stroke="#475569" stroke-width="2"/>
                <rect x="0" y="8" width="16" height="12" rx="2.5" fill="#facc15" stroke="#854d0e" stroke-width="1.3"/>
                <circle cx="8" cy="14" r="1.5" fill="#713f12"/>
            </g>
            ${drawBunny(115, 182)}
            ${drawBunny(495, 182)}
            ${drawCarrot(80, 260)}
            ${drawBunny(170, 260)}
            ${drawCarrot(260, 260)}
            ${drawCarrot(350, 260)}
            ${drawCarrot(440, 260)}
            ${drawBunny(530, 260)}
            ${drawCarrot(620, 260)}
        </svg>`);

    // Domanda 3.2 (6 foglie in basso, 2 conigli al livello 2, nessun lucchetto)
    const SVG_CONIGLI_3_2 = wrapSVG("Domanda 3.2 — Allevamento di Conigli (Schema Senza Lucchetto)", `
        <svg viewBox="0 0 680 310" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <g stroke="#94a3b8" stroke-width="2.2" fill="none">
                <line x1="340" y1="30" x2="225" y2="95"/>
                <line x1="340" y1="30" x2="340" y2="95"/>
                <line x1="340" y1="30" x2="455" y2="95"/>

                <line x1="225" y1="95" x2="90" y2="175"/>
                <line x1="225" y1="95" x2="195" y2="175"/>
                <line x1="225" y1="95" x2="300" y2="175"/>

                <line x1="340" y1="95" x2="400" y2="175"/>
                <line x1="340" y1="95" x2="505" y2="175"/>

                <line x1="455" y1="95" x2="595" y2="175"/>

                <!-- 6 foglie esatte in basso come nello screenshot 3.2 -->
                <line x1="195" y1="175" x2="90" y2="255"/>
                <line x1="300" y1="175" x2="195" y2="255"/>
                <line x1="400" y1="175" x2="300" y2="255"/>
                <line x1="400" y1="175" x2="400" y2="255"/>
                <line x1="595" y1="175" x2="505" y2="255"/>
                <line x1="595" y1="175" x2="595" y2="255"/>
            </g>
            <g fill="#ffffff" stroke="#94a3b8" stroke-width="2.2">
                <circle cx="340" cy="30" r="16"/>
                <circle cx="225" cy="95" r="16"/>
                <circle cx="340" cy="95" r="16"/>
                <circle cx="455" cy="95" r="16"/>
                <circle cx="195" cy="175" r="16"/>
                <circle cx="300" cy="175" r="16"/>
                <circle cx="400" cy="175" r="16"/>
                <circle cx="595" cy="175" r="16"/>
            </g>
            ${drawBunny(90, 182)}
            ${drawBunny(505, 182)}
            ${drawCarrot(90, 260)}
            ${drawBunny(195, 260)}
            ${drawBunny(300, 260)}
            ${drawCarrot(400, 260)}
            ${drawBunny(505, 260)}
            ${drawCarrot(595, 260)}
        </svg>`);

    // ----------------------------------------------------------------------
    // 4.1 & 4.2 — WALLMARS (256 PORTE + SENSORE ELETTRICO)
    // ----------------------------------------------------------------------
    const SVG_WALLMARS = wrapSVG("Schema Schematico — WallMars (256 Porte Automatiche, Interruttori e Sensore)", `
        <svg viewBox="0 0 640 120" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            <rect x="10" y="12" width="620" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <g transform="translate(28, 24)">
                <rect x="0" y="0" width="52" height="58" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
                <text x="26" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">P1</text>
                <rect x="60" y="20" width="14" height="22" rx="2" fill="#ffffff" stroke="#475569"/>
                <circle cx="67" cy="27" r="2.5" fill="#10b981"/>
            </g>
            <g transform="translate(125, 24)">
                <rect x="0" y="0" width="52" height="58" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
                <text x="26" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">P2</text>
                <rect x="60" y="20" width="14" height="22" rx="2" fill="#ffffff" stroke="#475569"/>
                <circle cx="67" cy="27" r="2.5" fill="#10b981"/>
            </g>
            <g transform="translate(222, 24)">
                <rect x="0" y="0" width="52" height="58" rx="4" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/>
                <text x="26" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">P?</text>
                <rect x="60" y="20" width="14" height="22" rx="2" fill="#ffffff" stroke="#e11d48"/>
                <line x1="63" y1="24" x2="71" y2="38" stroke="#e11d48" stroke-width="1.5"/>
            </g>
            <text x="328" y="58" text-anchor="middle" font-size="18" font-weight="800" fill="#64748b">• • •</text>
            <g transform="translate(365, 24)">
                <rect x="0" y="0" width="58" height="58" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
                <text x="29" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">P256</text>
                <rect x="66" y="20" width="14" height="22" rx="2" fill="#ffffff" stroke="#475569"/>
                <circle cx="73" cy="27" r="2.5" fill="#10b981"/>
            </g>
            <g transform="translate(475, 22)">
                <rect x="0" y="0" width="138" height="62" rx="8" fill="#0f172a" stroke="#4f46e5" stroke-width="2"/>
                <text x="69" y="20" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a5b4fc">SENSORE CONSUMO</text>
                <rect x="14" y="28" width="110" height="24" rx="4" fill="#1e293b"/>
                <text x="69" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#34d399">ATTIVE: K / 256</text>
            </g>
        </svg>`);

    // ----------------------------------------------------------------------
    // 5.1 — PILE DI LIBRI DI GRECO ANTICO (SOLO LIVELLI, NESSUN NUMERO)
    // ----------------------------------------------------------------------
    const SVG_PILE_LIBRI = wrapSVG("Pile di Libri di Greco Antico", `
        <svg viewBox="0 0 640 165" class="w-full max-w-2xl mx-auto h-auto select-none">
            <rect x="24" y="18" width="592" height="126" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            ${[1, 2, 3, 4, 5].map(lvl => {
                const y = 144 - lvl * 21;
                return `<line x1="24" y1="${y}" x2="616" y2="${y}" stroke="#cbd5e1" stroke-width="1.2"/>`;
            }).join("")}
            <rect x="20" y="144" width="600" height="9" rx="2" fill="#92400e" stroke="#451a03" stroke-width="1.4"/>
            ${[3, 2, 4, 3, 2].map((h, idx) => {
                const x = 36 + idx * 116;
                const palettes = [
                    ["#22c55e", "#818cf8", "#ef4444"],
                    ["#818cf8", "#818cf8"],
                    ["#d97706", "#22c55e", "#818cf8", "#ef4444"],
                    ["#22c55e", "#818cf8", "#ef4444"],
                    ["#818cf8", "#ef4444"]
                ];
                let books = "";
                for (let k = 0; k < h; k++) {
                    const y = 144 - (k + 1) * 21;
                    const col = palettes[idx][k];
                    books += `<rect x="${x}" y="${y + 1}" width="84" height="19" rx="3" fill="${col}" stroke="#1e293b" stroke-width="1.4"/>`;
                    books += `<line x1="${x + 12}" y1="${y + 2}" x2="${x + 12}" y2="${y + 19}" stroke="#1e293b" stroke-width="1.3"/>`;
                    books += `<line x1="${x + 16}" y1="${y + 2}" x2="${x + 16}" y2="${y + 19}" stroke="#1e293b" stroke-width="1.3"/>`;
                    books += `<line x1="${x + 68}" y1="${y + 2}" x2="${x + 68}" y2="${y + 19}" stroke="#1e293b" stroke-width="1.3"/>`;
                    books += `<line x1="${x + 72}" y1="${y + 2}" x2="${x + 72}" y2="${y + 19}" stroke="#1e293b" stroke-width="1.3"/>`;
                    books += `<path d="M${x + 84},${y + 2} H${x + 102} Q${x + 98},${y + 10.5} ${x + 102},${y + 19} H${x + 84} Z" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.3"/>`;
                    books += `<line x1="${x + 86}" y1="${y + 7}" x2="${x + 99}" y2="${y + 7}" stroke="#94a3b8" stroke-width="1"/>`;
                    books += `<line x1="${x + 86}" y1="${y + 13}" x2="${x + 99}" y2="${y + 13}" stroke="#94a3b8" stroke-width="1"/>`;
                }
                return books;
            }).join("")}
        </svg>`);

    // ----------------------------------------------------------------------
    // 6.1 & 6.2 — SCART CITY (PULITE SENZA SPOILER)
    // ----------------------------------------------------------------------
    const SVG_SCART_1D = wrapSVG("Scart City — Quartiere Stretto 1D (18 Isolati, Discariche di Livello 1, 2, 1, 3)", `
        <svg viewBox="0 0 680 95" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            ${Array.from({ length: 18 }, (_, idx) => {
                const i = idx + 1;
                const x = 14 + idx * 36.2;
                const dumps = { 3: 1, 8: 2, 15: 1, 18: 3 };
                const isDump = dumps[i] !== undefined;
                const fill = isDump ? "#e11d48" : "#f8fafc";
                const stroke = isDump ? "#881337" : "#64748b";
                const txtColor = isDump ? "#ffffff" : "#0f172a";
                return `
                    <rect x="${x}" y="22" width="33" height="40" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
                    <text x="${x + 16.5}" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="${txtColor}">${isDump ? dumps[i] : ""}</text>
                    <text x="${x + 16.5}" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">${i}</text>`;
            }).join("")}
        </svg>`);

    const SVG_SCART_2D = (() => {
        const dumps = [
            [1,4,4], [2,4,1], [3,4,2],
            [4,5,1], [4,7,1], [5,5,3],
            [5,6,1], [6,6,3], [6,8,1]
        ];
        const cell = 34;
        let cells = "";
        for (let c = 1; c <= 8; c++) {
            cells += `<text x="${34 + (c - 1) * cell + 16}" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">${c}</text>`;
        }
        for (let r = 1; r <= 6; r++) {
            cells += `<text x="18" y="${28 + (r - 1) * cell + 21}" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">${r}</text>`;
            for (let c = 1; c <= 8; c++) {
                const dObj = dumps.find(d => d[0] === r && d[1] === c);
                const x = 34 + (c - 1) * cell;
                const y = 28 + (r - 1) * cell;
                const fill = dObj ? "#e11d48" : "#f8fafc";
                const stroke = dObj ? "#881337" : "#64748b";
                cells += `<rect x="${x}" y="${y}" width="31" height="31" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
                if (dObj) {
                    cells += `<text x="${x + 15.5}" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">${dObj[2]}</text>`;
                }
            }
        }
        return wrapSVG("Scart City — Quartiere Quadro 6×8 (Posizione e Livello delle 9 Discariche)", `
            <svg viewBox="0 0 330 245" class="w-full max-w-sm mx-auto h-auto select-none font-mono">${cells}</svg>`);
    })();

    // ----------------------------------------------------------------------
    // 8.1 — PASSEGGIATA IN MONTAGNA (SOLO SU 8.1)
    // ----------------------------------------------------------------------
    const SVG_MONTAGNA = wrapSVG("Passeggiata in Montagna — Profilo dei 10 Tratti, 3 Panini Iniziali e 4 Chioschi", `
        <svg viewBox="0 0 680 215" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <defs>
                <marker id="arr-slope-2025" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                    <polygon points="0,0 7,3.5 0,7" fill="#0f172a"/>
                </marker>
            </defs>
            <g transform="translate(18, 56)">
                ${[0,1,2].map(k => `
                    <rect x="0" y="${k * 11}" width="24" height="8" rx="3" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>
                    <line x1="2" y1="${k * 11 + 4}" x2="22" y2="${k * 11 + 4}" stroke="#16a34a" stroke-width="1.5"/>
                `).join("")}
                <circle cx="34" cy="36" r="5.5" fill="#0f172a"/>
                <line x1="34" y1="42" x2="34" y2="62" stroke="#0f172a" stroke-width="3.2"/>
                <line x1="34" y1="47" x2="25" y2="57" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="34" y1="47" x2="43" y2="57" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="34" y1="62" x2="28" y2="78" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="34" y1="62" x2="40" y2="78" stroke="#0f172a" stroke-width="2.5"/>
            </g>
            <polygon points="68,132 126,143 184,112 242,127 300,100 358,119 416,78 474,108 532,120 590,93 648,116 648,175 68,175"
                     fill="#a87c6d" stroke="#7f1d1d" stroke-width="2"/>
            ${[[184, 112], [300, 100], [416, 78], [590, 93]].map(([x, y]) => `<path d="M ${x - 16},${y + 8} Q ${x},${y + 16} ${x + 16},${y + 8} L ${x},${y} Z" fill="#ffffff"/>`).join("")}
            ${(() => {
                const ys = [132, 143, 112, 127, 100, 119, 78, 108, 120, 93, 116];
                let out = "";
                for (let i = 0; i < 10; i++) {
                    const x1 = 68 + i * 58;
                    const x2 = x1 + 58;
                    const xm = (x1 + x2) / 2;
                    const up = ys[i + 1] < ys[i];
                    out += `<line x1="${x1}" y1="${ys[i]}" x2="${x1}" y2="175" stroke="#7f1d1d" stroke-width="1.4"/>`;
                    out += `<text x="${xm}" y="194" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${i + 1}</text>`;
                    if (up) {
                        out += `<line x1="${xm - 12}" y1="163" x2="${xm + 12}" y2="149" stroke="#0f172a" stroke-width="2.4" marker-end="url(#arr-slope-2025)"/>`;
                    } else {
                        out += `<line x1="${xm - 12}" y1="149" x2="${xm + 12}" y2="163" stroke="#0f172a" stroke-width="2.4" marker-end="url(#arr-slope-2025)"/>`;
                    }
                }
                return out;
            })()}
            ${[
                { x: 184, y: 112 },
                { x: 416, y: 78 },
                { x: 532, y: 120 },
                { x: 590, y: 93 }
            ].map(k => `
                <g transform="translate(${k.x - 16}, ${k.y - 38})">
                    <line x1="-2" y1="38" x2="34" y2="38" stroke="#1e293b" stroke-width="1.8"/>
                    <rect x="4" y="21" width="24" height="17" fill="#f87171" stroke="#1e293b" stroke-width="1.5"/>
                    <text x="16" y="32" text-anchor="middle" font-size="6.5" font-weight="800" fill="#1e293b">PANE</text>
                    <line x1="6" y1="9" x2="6" y2="21" stroke="#1e293b" stroke-width="2"/>
                    <line x1="26" y1="9" x2="26" y2="21" stroke="#1e293b" stroke-width="2"/>
                    <polygon points="2,9 30,9 26,2 6,2" fill="#f87171" stroke="#1e293b" stroke-width="1.4"/>
                    <rect x="2" y="9" width="28" height="3" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
                </g>
            `).join("")}
        </svg>`);

    // ----------------------------------------------------------------------
    // 9.1 & 9.2 — ROBOT TUTTOFARE (CORRIDOIO 10 STANZE + BLOCCHI 9.2)
    // ----------------------------------------------------------------------
    const SVG_ROBOT_STANZE = wrapSVG("Il Robot Tuttofare — Appartamento a 10 Stanze, Luci e Porte (stato iniziale)", `
        <svg viewBox="0 0 680 165" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            <rect x="14" y="128" width="652" height="14" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
            ${(() => {
                const lit = new Set([1, 3, 6, 7, 8]);
                // Porte CHIUSE (lastra verticale sul bordo): quelle dopo le stanze 1, 3, 5, 7, 9, 10. Le altre sono aperte (ante girate).
                const closedDoors = new Set([1, 3, 5, 7, 9, 10]);
                let html = "";
                for (let s = 1; s <= 10; s++) {
                    const x = 20 + (s - 1) * 63;
                    const isLit = lit.has(s);
                    html += `<rect x="${x}" y="14" width="63" height="114" fill="${isLit ? "#f8fafc" : "#27272a"}" stroke="#334155" stroke-width="1.4"/>`;
                    html += `<text x="${x + 31.5}" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="${isLit ? "#0f172a" : "#f8fafc"}">${s}</text>`;
                    html += `<circle cx="${x + 31.5}" cy="56" r="9" fill="${isLit ? "#facc15" : "#71717a"}" stroke="${isLit ? "#ca8a04" : "#3f3f46"}" stroke-width="1.4"/>`;
                    html += `<rect x="${x + 28.5}" y="64" width="6" height="4" rx="1" fill="#475569"/>`;
                    html += `<rect x="${x + 44}" y="82" width="11" height="15" rx="2" fill="${isLit ? "#e2e8f0" : "#52525b"}" stroke="#334155" stroke-width="1"/>`;
                    html += `<rect x="${x + 48}" y="86" width="3" height="7" fill="${isLit ? "#0f172a" : "#d4d4d8"}"/>`;
                }
                html += `
                    <g transform="translate(36, 94)">
                        <circle cx="0" cy="18" r="14" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
                        <circle cx="0" cy="18" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/>
                        <path d="M-9,4 A9,9 0 0,1 9,4 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
                        <circle cx="2" cy="0" r="2.2" fill="#0f172a"/>
                    </g>`;
                for (let s = 1; s <= 10; s++) {
                    const bx = 20 + s * 63;
                    if (closedDoors.has(s)) {
                        html += `<polygon points="${bx},88 ${bx + 10},82 ${bx + 10},138 ${bx},144" fill="#b91c1c" stroke="#450a0a" stroke-width="1.2"/>`;
                        html += `<circle cx="${bx + 2}" cy="116" r="1.8" fill="#facc15"/>`;
                    } else {
                        html += `<rect x="${bx - 24}" y="82" width="23" height="45" fill="#b91c1c" stroke="#450a0a" stroke-width="1.2"/>`;
                        html += `<circle cx="${bx - 4}" cy="105" r="1.8" fill="#facc15"/>`;
                    }
                }
                return html;
            })()}
        </svg>`);

    // ----------------------------------------------------------------------
    // 10.1 & 10.2 — DOPPIO ARRAY NERO/ROSSO (ARCHI AMPI E BEN SEPARATI)
    // ----------------------------------------------------------------------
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

    // ----------------------------------------------------------------------
    // 7.1 / 7.2 — DOPPIO ARRAY nero[i] / rosso[i] (dati della simulazione)
    // ----------------------------------------------------------------------
    const ARR_NERO = [1, 2, 3, 4, 5, 0, 7, 8, 9, 6];
    const ARR_ROSSO = [9, 9, 5, 6, 5, 7, 9, 9, 6, 7];

    const disegnaArrayNeroRosso = (nero, rosso) => wrapSVG("Doppio Array nero[i] / rosso[i] (frecce nere piene e frecce rosse tratteggiate)", `
        <svg viewBox="0 0 680 325" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            <defs>
                <marker id="arr-blk-25" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0,0 6,3 0,6" fill="#0f172a"/>
                </marker>
                <marker id="arr-red-25" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0,0 6,3 0,6" fill="#be123c"/>
                </marker>
            </defs>
            <text x="95" y="34" text-anchor="end" font-size="15" font-weight="800" fill="#0f172a">nero[i]</text>
            <text x="95" y="72" text-anchor="end" font-size="15" font-weight="800" fill="#be123c">rosso[i]</text>
            <text x="95" y="108" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#334155">i</text>
            ${(() => {
                const n = nero.length;
                const cx = i => 108 + i * 54 + 27;
                let out = "";
                for (let i = 0; i < n; i++) {
                    const x = 108 + i * 54;
                    out += `<line x1="${cx(i)}" y1="120" x2="${cx(i)}" y2="316" stroke="#e2e8f0" stroke-dasharray="2,3" stroke-width="1"/>`;
                    out += `<rect x="${x}" y="10" width="54" height="38" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>`;
                    out += `<text x="${cx(i)}" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">${nero[i]}</text>`;
                    out += `<rect x="${x}" y="48" width="54" height="38" fill="#fecaca" stroke="#991b1b" stroke-width="1.4"/>`;
                    out += `<text x="${cx(i)}" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#7f1d1d">${rosso[i]}</text>`;
                    out += `<ellipse cx="${cx(i)}" cy="105" rx="22" ry="14" fill="#cffafe" stroke="#0e7490" stroke-width="1.5"/>`;
                    out += `<text x="${cx(i)}" y="110" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${i}</text>`;
                }
                // frecce nere: avanti di 1 = freccia dritta tra i cerchi; altrimenti arco sotto
                nero.forEach((v, i) => {
                    if (v === i + 1) {
                        out += `<line x1="${cx(i) + 22}" y1="105" x2="${cx(v) - 22}" y2="105" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr-blk-25)"/>`;
                    } else {
                        const d = Math.abs(v - i), dir = v > i ? 1 : -1;
                        const x1 = cx(i) + dir * 4, x2 = cx(v) - dir * 4, prof = 124 + d * 10;
                        out += `<path d="M ${x1},119 Q ${(x1 + x2) / 2},${prof} ${x2},121" fill="none" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr-blk-25)"/>`;
                    }
                });
                // frecce rosse tratteggiate: archi sotto, profondità crescente con la distanza
                rosso.forEach((v, i) => {
                    if (v === i) {
                        out += `<path d="M ${cx(i) - 9},119 C ${cx(i) - 20},152 ${cx(i) + 20},152 ${cx(i) + 9},121" fill="none" stroke="#be123c" stroke-width="1.55" stroke-dasharray="5,4" marker-end="url(#arr-red-25)"/>`;
                        return;
                    }
                    const d = Math.abs(v - i), dir = v > i ? 1 : -1;
                    const x1 = cx(i) + dir * 5, x2 = cx(v) - dir * 5;
                    const prof = 150 + d * 24 + (i % 3) * 7;
                    out += `<path d="M ${x1},119 Q ${(x1 + x2) / 2},${prof} ${x2},121" fill="none" stroke="#be123c" stroke-width="1.55" stroke-dasharray="5,4" marker-end="url(#arr-red-25)"/>`;
                });
                return out;
            })()}
        </svg>`);

    // Procedimento di ogni tratto della passeggiata (domanda 10.1), a blocchi
    const BLOCCHI_MONTAGNA = disegnaProgramma("Il procedimento di ogni tratto, a blocchi", [
        { t: "if", c: C(T("chiosco")),
          then: [
            { t: "cmd", p: [T("compra panini"), N("2")] },
            { t: "if", c: C(T("salita")), then: [{ t: "cmd", p: [T("mangia panini"), N("2")] }] }
          ],
          else: [
            { t: "if", c: C(T("salita")), then: [{ t: "cmd", p: [T("mangia panini"), N("1")] }] }
          ] },
        { t: "cmd", p: [T("cammina")] }
    ]);

    // Codice Segreto (domande 7.1 e 7.2): funzione ribalta + procedimento, a blocchi
    const BLOCCHI_RIBALTA = disegnaProgramma("La funzione ribalta, a blocchi", [
        { t: "def", h: [T("per fare"), E(T("ribalta")), T("con"), V("array"), T("e"), V("inizio"), T("e"), V("lunghezza"), T(":")], body: [
            { t: "cmd", p: [T("imposta"), V("fine"), T("a"), E(E(E(T("inizio")), T("+"), E(T("lunghezza"))), T("−"), E(T("1")))] },
            { t: "for", h: [T("conta con"), V("i"), T("da"), E(T("0")), T("a"), E(E(E(T("lunghezza")), T("÷"), E(T("2"))), T("−"), E(T("1"))), T("per"), E(T("1")), T(":")], body: [
                { t: "cmd", p: [T("scambia valore di"), { k: "b", p: [T("array"), E(E(T("inizio")), T("+"), E(T("i")))] }, T("e"), { k: "b", p: [T("array"), E(E(T("fine")), T("−"), E(T("i")))] }] }
            ] }
        ] }
    ]);
    const BLOCCHI_CODICE_SEGRETO = disegnaProgramma("Il procedimento del codice segreto, a blocchi", [
        { t: "for", h: [T("conta con"), V("i"), T("da"), E(T("0")), T("a"), E(E(T("t")), T("−"), E(T("1"))), T("per"), E(T("1")), T(":")], body: [
            { t: "cmd", p: [T("imposta"), { k: "b", p: [T("array"), E(T("i"))] }, T("a"), E(T("i"))] }
        ] },
        { t: "cmd", p: [T("imposta"), V("len"), T("a"), E(T("t"))] },
        { t: "while", c: C(E(T("len")), T("≥"), E(T("2"))), body: [
            { t: "for", h: [T("conta con"), V("i"), T("da"), E(T("0")), T("a"), E(E(E(T("t")), T("÷"), E(T("len"))), T("−"), E(T("1"))), T("per"), E(T("1")), T(":")], body: [
                { t: "cmd", p: [T("ribalta"), E(T("array")), T("e"), E(E(T("i")), T("×"), E(T("len"))), T("e"), E(T("len"))] }
            ] },
            { t: "cmd", p: [T("imposta"), V("len"), T("a"), E(E(T("len")), T("÷"), E(T("2")))] }
        ] }
    ]);

    // Procedimento del robot (domanda 9.1), a blocchi
    const BLOCCHI_ROBOT = disegnaProgramma("Il procedimento del robot, a blocchi", [
        { t: "while", c: C(T("luce accesa")), body: [
            { t: "if", c: C(T("porta chiusa")), then: [
                { t: "cmd", p: [T("premi interruttore")] },
                { t: "cmd", p: [T("apri porta")] }
            ] },
            { t: "cmd", p: [T("avanza")] }
        ] }
    ]);

    // Tavolozza dei 5 blocchi del robot (domanda 9.2): blocco a blocchi + pseudocodice sotto
    const SVG_ROBOT_BLOCCHI = (() => {
        const L = [T("luce accesa")];
        const voci = [
            { nome: "", blocchi: [{ t: "while", c: C(T("luce accesa")), body: [{ t: "cmd", p: [T("???")], col: ["#ffffff", "#94a3b8"] }] }],
              codice: ["while luce_accesa() do", "  ???", "end while"] },
            { nome: "Blocco 1", blocchi: [{ t: "if", c: C(T("non"), C(T("luce accesa"))), then: [{ t: "cmd", p: [T("premi interruttore")] }] }],
              codice: ["if not luce_accesa() then", "  premi_interruttore()", "end if"] },
            { nome: "Blocco 2", blocchi: [{ t: "cmd", p: [T("avanza")] }], codice: ["avanza()"] },
            { nome: "Blocco 3", blocchi: [{ t: "if", c: C(T("porta chiusa")), then: [{ t: "cmd", p: [T("apri porta")] }] }],
              codice: ["if porta_chiusa() then", "  apri_porta()", "end if"] },
            { nome: "Blocco 4", blocchi: [{ t: "if", c: C(T("porta chiusa")), then: [{ t: "cmd", p: [T("premi interruttore")] }, { t: "cmd", p: [T("apri porta")] }] }],
              codice: ["if porta_chiusa() then", "  premi_interruttore()", "  apri_porta()", "end if"] },
            { nome: "Blocco 5", blocchi: [{ t: "if", c: C(T("non"), C(T("luce accesa"))), then: [{ t: "cmd", p: [T("arretra")] }, { t: "cmd", p: [T("premi interruttore")] }, { t: "cmd", p: [T("avanza")] }] }],
              codice: ["if not luce_accesa() then", "  arretra()", "  premi_interruttore()", "  avanza()", "end if"] }
        ];
        const MAXW = 820, GAP = 22;
        // misura ogni voce
        voci.forEach(v => {
            v.w = Math.max(Math.max(...v.blocchi.map(misuraBlocco)) + 8, Math.max(...v.codice.map(r => r.length)) * 6.8 + 8);
            v.hb = v.blocchi.reduce((t, b) => t + altezzaBlocco(b) + 4, 0);
            v.h = 22 + v.hb + 14 + v.codice.length * 14 + 8;
        });
        // disposizione a righe
        let righe = [[]], rw = 0;
        voci.forEach(v => { if (rw + v.w > MAXW && righe[righe.length - 1].length) { righe.push([]); rw = 0; } righe[righe.length - 1].push(v); rw += v.w + GAP; });
        let out = "", y = 4, W = 0;
        righe.forEach(riga => {
            let x = 6; const hr = Math.max(...riga.map(v => v.h));
            riga.forEach(v => {
                if (v.nome) out += `<text x="${x + 2}" y="${y + 14}" font-size="13" font-weight="700" fill="#0e7490">${v.nome}</text>`;
                let yy = y + 22;
                v.blocchi.forEach(b => { out += disegnaBlocco(b, x, yy, v.w - 8); yy += altezzaBlocco(b) + 4; });
                v.codice.forEach((r, i) => { out += `<text x="${x + 2}" y="${yy + 14 + i * 14}" font-size="11" font-family="monospace" fill="#334155" xml:space="preserve">${r.replace(/ /g, "&#160;")}</text>`; });
                x += v.w + GAP;
            });
            W = Math.max(W, x); y += hr + 10;
        });
        return wrapSVG("I 5 blocchi a disposizione (a blocchi e in pseudocodice)", `<svg viewBox="0 0 ${W} ${y}" class="w-full mx-auto h-auto select-none font-sans" style="max-width:${Math.round(W + 20)}px">${out}</svg>`);
    })();

    // Programma della passeggiata sui due array (identico a pseudocodice): domande 7.1 e 7.2
    const BLOCCHI_PASSEGGIATA = disegnaProgramma("Il procedimento, a blocchi", [
        { t: "cmd", p: [T("imposta"), V("x"), T("a"), N("0")] },
        { t: "while", c: C(E(T("x")), T("≠"), E(T("n − 1"))), body: [
            { t: "if", c: C(E(T("x")), T("="), E(T("y"))),
              then: [{ t: "cmd", p: [T("imposta"), V("x"), T("a"), E(T("rosso"), E(T("x")))] }],
              else: [{ t: "cmd", p: [T("imposta"), V("x"), T("a"), E(T("nero"), E(T("x")))] }] }
        ] }
    ]);
    const SVG_ARRAY_NERO_ROSSO = disegnaArrayNeroRosso(ARR_NERO, ARR_ROSSO) + BLOCCHI_PASSEGGIATA;

    // ----------------------------------------------------------------------
    // MAPPA COMPLETA ESPORTATA + AUTO-AGGIORNAMENTO (ANCHE SU LOCALSTORAGE)
    // ----------------------------------------------------------------------
    window.SVG_2025 = {
        "1.1": SVG_1_1,
        "1.2": SVG_1_2,
        "2.1": SVG_OLINFOLANDIA,
        "2.2": SVG_OLINFOLANDIA,
        "3.1": SVG_CONIGLI_3_1,
        "3.2": SVG_CONIGLI_3_2,
        "4.1": SVG_WALLMARS,
        "4.2": SVG_WALLMARS,
        "5.1": SVG_PILE_LIBRI,
        "5.2": SVG_PILE_LIBRI,
        "6.1": SVG_SCART_1D,
        "6.2": SVG_SCART_2D,
        "8.1": SVG_MONTAGNA + BLOCCHI_MONTAGNA,
        "8.2": SVG_MONTAGNA,
        "7.1": BLOCCHI_RIBALTA + BLOCCHI_CODICE_SEGRETO,
        "7.2": BLOCCHI_RIBALTA + BLOCCHI_CODICE_SEGRETO,
        "9.1": SVG_ROBOT_STANZE + BLOCCHI_ROBOT,
        "9.2": SVG_ROBOT_BLOCCHI,
        "10.1": SVG_ARRAY_NERO_ROSSO,
        "10.2": SVG_ARRAY_NERO_ROSSO
    };

    function applySvgBlock(q) {
        const svgHtml = window.SVG_2025[q.id];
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

    function inject2025SVGs() {
        const ed = window.ALGOSOLVER_EDITIONS?.["2025"];
        if (!ed || !Array.isArray(ed.questions)) return;

        ed.questions.forEach(applySvgBlock);

        const key = ed.storageKey || "algosolver_questions_2025_v9";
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
            console.warn("Sincronizzazione SVG 2025 su localStorage saltata:", e);
        }
    }

    inject2025SVGs();
})();
