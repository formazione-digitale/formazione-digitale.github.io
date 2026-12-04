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
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 1: Anguria + Banana &lt; Fragola + Banana</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="6" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconAnguria(26, 84)}
                    ${iconBanana(56, 84)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="222" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconFragola(244, 82)}
                    ${iconBanana(272, 84)}
                </g>
            </g>
            <g transform="translate(355, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 2: 2 Fragole &lt; Anguria + Banana</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="6" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconFragola(28, 82)}
                    ${iconFragola(56, 82)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="222" y="93" width="72" height="6" rx="3" fill="#334155"/>
                    ${iconAnguria(242, 84)}
                    ${iconBanana(272, 84)}
                </g>
            </g>
        </svg>`);

    const SVG_1_2 = wrapSVG("Schema Visivo — Pesate Bilancia di Verdure (Sinistra < Destra)", `
        <svg viewBox="0 0 680 190" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <g transform="translate(15, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 1: 1 Carota + 2 Patate &lt; 2 Melanzane + 1 Patata</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="4" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconCarota(18, 81)}
                    ${iconPatata(42, 85)}
                    ${iconPatata(66, 85)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="220" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconMelanzana(234, 81)}
                    ${iconMelanzana(254, 81)}
                    ${iconPatata(276, 85)}
                </g>
            </g>
            <g transform="translate(355, 10)">
                <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pesata 2: 2 Melanzane + 1 Carota &lt; 2 Patate + 1 Melanzana</text>
                <polygon points="150,120 136,160 164,160" fill="#475569"/>
                <rect x="112" y="160" width="76" height="8" rx="3" fill="#334155"/>
                <g transform="rotate(8 150 120)">
                    <line x1="42" y1="120" x2="258" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
                    <line x1="42" y1="120" x2="42" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="4" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconMelanzana(18, 81)}
                    ${iconMelanzana(38, 81)}
                    ${iconCarota(62, 81)}
                    <line x1="258" y1="120" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>
                    <rect x="220" y="93" width="76" height="6" rx="3" fill="#334155"/>
                    ${iconPatata(234, 85)}
                    ${iconPatata(258, 85)}
                    ${iconMelanzana(280, 81)}
                </g>
            </g>
        </svg>`);

    // ----------------------------------------------------------------------
    // 2.1 & 2.2 — OLINFOLANDIA (GRAFO PLANARE SENZA ALCUN INCROCIO!)
    // ----------------------------------------------------------------------
    const SVG_OLINFOLANDIA = wrapSVG("Mappa Stradale di Olinfolandia — Strade Rosse (Alta Velocità) e Nere (Tutti i 18 Costi)", `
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
                const blackEdges = [
                    [10, 9,  18,  0, -13],
                    [9,  11, 11,  0, -13],
                    [10, 0,  12, -18, 0],
                    [0,  9,  10, -15, -6],
                    [9,  8,  12, -14, 10],
                    [8,  11, 4,  -12, -10],
                    [11, 7,  14,  17, 0],
                    [8,  7,  9,   14, -4],
                    [5,  7,  13,  4,  -11],
                    [5,  4,  5,  -13, 3],
                    [0,  4,  7,   6,  -10],
                    [0,  6,  3,   14, -2],
                    [6,  4,  15, -4,  13],
                    [4,  7,  11, -6,  -11],
                    [6,  3,  6,   14, 0],
                    [3,  1,  25,  0,  -12],
                    [1,  2,  8,   0,  -12],
                    [4,  2,  7,   13, -4]
                ];
                const redEdges = [
                    [0, 8], [0, 5], [5, 8], [3, 4], [2, 7]
                ];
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
    // 4.1 & 4.2 — WALLMARS (512 PORTE + SENSORE ELETTRICO)
    // ----------------------------------------------------------------------
    const SVG_WALLMARS = wrapSVG("Schema Schematico — WallMars (512 Porte Automatiche, Interruttori e Sensore)", `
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
                <text x="29" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">P512</text>
                <rect x="66" y="20" width="14" height="22" rx="2" fill="#ffffff" stroke="#475569"/>
                <circle cx="73" cy="27" r="2.5" fill="#10b981"/>
            </g>
            <g transform="translate(475, 22)">
                <rect x="0" y="0" width="138" height="62" rx="8" fill="#0f172a" stroke="#4f46e5" stroke-width="2"/>
                <text x="69" y="20" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a5b4fc">SENSORE CONSUMO</text>
                <rect x="14" y="28" width="110" height="24" rx="4" fill="#1e293b"/>
                <text x="69" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#34d399">ATTIVE: K / 512</text>
            </g>
        </svg>`);

    // ----------------------------------------------------------------------
    // 5.1 — PILE DI LIBRI DI GRECO ANTICO (SOLO LIVELLI, NESSUN NUMERO)
    // ----------------------------------------------------------------------
    const SVG_PILE_LIBRI = wrapSVG("Pile di Libri di Greco Antico — Altezze sulle 6 Mensole", `
        <svg viewBox="0 0 640 165" class="w-full max-w-2xl mx-auto h-auto select-none">
            <rect x="24" y="18" width="592" height="126" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            ${[1, 2, 3, 4, 5].map(lvl => {
                const y = 144 - lvl * 21;
                return `<line x1="24" y1="${y}" x2="616" y2="${y}" stroke="#cbd5e1" stroke-width="1.2"/>`;
            }).join("")}
            <rect x="20" y="144" width="600" height="9" rx="2" fill="#92400e" stroke="#451a03" stroke-width="1.4"/>
            ${[3, 6, 4, 6, 3].map((h, idx) => {
                const x = 36 + idx * 116;
                const palettes = [
                    ["#22c55e", "#818cf8", "#ef4444"],
                    ["#eab308", "#a855f7", "#d97706", "#22c55e", "#93c5fd", "#ef4444"],
                    ["#d97706", "#22c55e", "#a855f7", "#ef4444"],
                    ["#eab308", "#a855f7", "#d97706", "#22c55e", "#93c5fd", "#ef4444"],
                    ["#22c55e", "#818cf8", "#ef4444"]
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
    const SVG_MONTAGNA = wrapSVG("Passeggiata in Montagna — Profilo dei 10 Tratti, 7 Panini Iniziali e 4 Chioschi", `
        <svg viewBox="0 0 680 215" class="w-full max-w-2xl mx-auto h-auto select-none font-sans">
            <defs>
                <marker id="arr-slope-2025" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                    <polygon points="0,0 7,3.5 0,7" fill="#0f172a"/>
                </marker>
            </defs>
            <g transform="translate(18, 62)">
                ${[0,1,2,3,4,5,6].map(k => `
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
            <polygon points="68,138 126,148 184,125 242,102 300,118 358,95 416,76 474,58 532,72 590,92 648,112 648,175 68,175"
                     fill="#a87c6d" stroke="#7f1d1d" stroke-width="2"/>
            <path d="M 216,112 Q 242,126 268,109 L 242,102 Z" fill="#ffffff"/>
            <path d="M 446,67 Q 474,82 502,65 L 474,58 Z" fill="#ffffff"/>
            ${(() => {
                const ys = [138, 148, 125, 102, 118, 95, 76, 58, 72, 92, 112];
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
                { x: 358, y: 95 },
                { x: 474, y: 58 },
                { x: 532, y: 72 },
                { x: 590, y: 92 }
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
    const SVG_ROBOT_STANZE = wrapSVG("Il Robot Tuttofare — Appartamento a 10 Stanze, Luci e Porte", `
        <svg viewBox="0 0 680 165" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            <rect x="14" y="128" width="652" height="14" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
            ${(() => {
                const lit = new Set([1, 2, 4, 8, 9, 10]);
                // Porte CHIUSE (lastra verticale sul bordo): quelle dopo le stanze 2, 4, 7, 8, 10. Le altre sono aperte (ante girate).
                const closedDoors = new Set([2, 4, 7, 8, 10]);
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

    const SVG_ROBOT_BLOCCHI = wrapSVG("Domanda 9.2 — Blocchi di Programmazione Disponibili (1 .. 5)", `
        <svg viewBox="0 0 680 165" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
            <g transform="translate(10, 26)">
                <rect x="0" y="0" width="128" height="72" rx="6" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>
                <text x="8" y="17" font-size="9.5" font-weight="800" fill="#ffffff">ripeti mentre</text>
                <polygon points="72,14 78,6 118,6 124,14 118,22 78,22" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
                <text x="98" y="17" text-anchor="middle" font-size="7.5" font-weight="800" fill="#14532d">luce accesa</text>
                <rect x="12" y="28" width="116" height="28" fill="#ffffff"/>
                <text x="22" y="45" font-size="11" font-weight="800" fill="#64748b">???</text>
            </g>
            <g transform="translate(148, 16)">
                <path d="M0,12 Q48,0 96,12 V24 H0 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/>
                <text x="48" y="18" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0e7490">Blocco 1</text>
                <rect x="0" y="24" width="96" height="62" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3"/>
                <text x="6" y="39" font-size="8.5" font-weight="700" fill="#713f12">se non luce accesa:</text>
                <rect x="10" y="48" width="84" height="22" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="52" y="62" text-anchor="middle" font-size="8" font-weight="800" fill="#7c2d12">premi interruttore</text>
            </g>
            <g transform="translate(254, 16)">
                <path d="M0,12 Q44,0 88,12 V24 H0 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/>
                <text x="44" y="18" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0e7490">Blocco 2</text>
                <rect x="0" y="24" width="88" height="62" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3"/>
                <text x="6" y="39" font-size="8.5" font-weight="700" fill="#713f12">se porta chiusa:</text>
                <rect x="10" y="48" width="74" height="22" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="47" y="62" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c2d12">apri porta</text>
            </g>
            <g transform="translate(352, 6)">
                <path d="M0,12 Q52,0 104,12 V24 H0 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/>
                <text x="52" y="18" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0e7490">Blocco 3</text>
                <rect x="0" y="24" width="104" height="106" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3"/>
                <text x="6" y="39" font-size="8.5" font-weight="700" fill="#713f12">se non luce accesa:</text>
                <rect x="10" y="46" width="88" height="20" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="54" y="59" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c2d12">arretra</text>
                <rect x="10" y="69" width="88" height="20" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="54" y="82" text-anchor="middle" font-size="8" font-weight="800" fill="#7c2d12">premi interruttore</text>
                <rect x="10" y="92" width="88" height="20" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="54" y="105" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c2d12">avanza</text>
            </g>
            <g transform="translate(466, 36)">
                <path d="M0,10 Q28,0 56,10 V22 H0 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/>
                <text x="28" y="17" text-anchor="middle" font-size="9" font-weight="800" fill="#0e7490">Blocco 4</text>
                <rect x="0" y="22" width="56" height="24" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.3"/>
                <text x="28" y="37" text-anchor="middle" font-size="9" font-weight="800" fill="#7c2d12">avanza</text>
            </g>
            <g transform="translate(532, 12)">
                <path d="M0,12 Q68,0 136,12 V24 H0 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/>
                <text x="68" y="18" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0e7490">Blocco 5</text>
                <rect x="0" y="24" width="136" height="84" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3"/>
                <text x="8" y="39" font-size="8.5" font-weight="700" fill="#713f12">se porta chiusa:</text>
                <rect x="10" y="47" width="118" height="20" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="69" y="60" text-anchor="middle" font-size="8" font-weight="800" fill="#7c2d12">premi interruttore</text>
                <rect x="10" y="70" width="118" height="20" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/>
                <text x="69" y="83" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c2d12">apri porta</text>
            </g>
        </svg>`);

    // ----------------------------------------------------------------------
    // 10.1 & 10.2 — DOPPIO ARRAY NERO/ROSSO (ARCHI AMPI E BEN SEPARATI)
    // ----------------------------------------------------------------------
    const SVG_ARRAY_NERO_ROSSO = wrapSVG("Doppio Array nero[i] / rosso[i] e Grafo delle Transizioni (Frecce Nere e Rosse Tratteggiate)", `
        <svg viewBox="0 0 680 345" class="w-full max-w-2xl mx-auto h-auto select-none font-mono">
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
                const nero = [1, 2, 3, 0, 5, 6, 7, 8, 9, 4];
                const rosso = [7, 0, 6, 2, 6, 3, 5, 3, 6, 7];
                let out = "";
                for (let i = 0; i < 10; i++) {
                    const x = 108 + i * 54;
                    const cx = x + 27;
                    out += `<line x1="${cx}" y1="120" x2="${cx}" y2="332" stroke="#e2e8f0" stroke-dasharray="2,3" stroke-width="1"/>`;
                    out += `<rect x="${x}" y="10" width="54" height="38" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>`;
                    out += `<text x="${cx}" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">${nero[i]}</text>`;
                    out += `<rect x="${x}" y="48" width="54" height="38" fill="#fecaca" stroke="#991b1b" stroke-width="1.4"/>`;
                    out += `<text x="${cx}" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#7f1d1d">${rosso[i]}</text>`;
                    out += `<ellipse cx="${cx}" cy="105" rx="22" ry="14" fill="#cffafe" stroke="#0e7490" stroke-width="1.5"/>`;
                    out += `<text x="${cx}" y="110" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${i}</text>`;
                }
                const cx = i => 108 + i * 54 + 27;
                [0, 1, 2, 4, 5, 6, 7, 8].forEach(i => {
                    out += `<line x1="${cx(i) + 18}" y1="115" x2="${cx(i + 1) - 18}" y2="115" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr-blk-25)"/>`;
                });
                out += `<path d="M ${cx(3) - 6},119 Q ${(cx(0) + cx(3)) / 2},168 ${cx(0) + 6},119" fill="none" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr-blk-25)"/>`;
                out += `<path d="M ${cx(9) - 6},119 Q ${(cx(4) + cx(9)) / 2},175 ${cx(4) + 6},119" fill="none" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr-blk-25)"/>`;

                const redEdges = [
                    [1, 0, 148, -4, 4],
                    [3, 2, 148, -4, 4],
                    [6, 5, 148, -4, 4],
                    [8, 6, 185, -4, 5],
                    [4, 6, 195, 4, -5],
                    [9, 7, 205, -4, 5],
                    [5, 3, 238, -5, 6],
                    [7, 3, 268, -5, 4],
                    [2, 6, 298, 5, -4],
                    [0, 7, 332, 0, -4]
                ];
                redEdges.forEach(([u, v, ctrlY, offStart, offEnd]) => {
                    const x1 = cx(u) + offStart;
                    const x2 = cx(v) + offEnd;
                    out += `<path d="M ${x1},119 Q ${(x1 + x2) / 2},${ctrlY} ${x2},121" fill="none" stroke="#be123c" stroke-width="1.55" stroke-dasharray="5,4" marker-end="url(#arr-red-25)"/>`;
                });
                return out;
            })()}
        </svg>`);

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
        "6.1": SVG_SCART_1D,
        "6.2": SVG_SCART_2D,
        "8.1": SVG_MONTAGNA,
        "9.1": SVG_ROBOT_STANZE,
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

        const key = ed.storageKey || "algosolver_questions_2025_v8";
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
