/* ==========================================================================
   AlgoSolver Hub — Modulo Grafico Edizione 2021 (svg-2021.js)
   Rappresentazione a blocchi (stile Scratch) dei programmi dei quesiti.
   Usa il generatore comune/blocchi.js. Auto-iniezione su window.ALGOSOLVER_EDITIONS["2021"]
   ========================================================================== */
(function () {
    const { disegnaProgramma, T, V, N, E, C } = window.Blocchi;

    // Scorciatoie per scrivere le espressioni
    const v = (nome) => E(T(nome));                    // variabile letta
    const n = (num) => E(T(String(num)));              // numero
    const op = (a, o, b) => E(a, T(o), b);             // a o b
    const el = (arr, idx) => E(T(arr), idx);           // arr[idx]
    const imposta = (nome, valore) => ({ t: "cmd", p: [T("imposta"), V(nome), T("a"), valore] });
    const impostaEl = (arr, idx, valore) => ({ t: "cmd", p: [T("imposta"), { k: "b", p: [T(arr), idx] }, T("a"), valore] });
    const restituisci = (valore) => ({ t: "cmd", p: [T("restituisci"), valore] });

    // ---- Domanda 6: scambi simmetrici e stampa ----
    const simm = op(op(v("j"), "−", v("i")), "−", n(1));  // j − i − 1
    const SVG_6 = disegnaProgramma("Il programma, a blocchi", [
        { t: "cmd", p: [T("crea variabili"), V("i"), V("j"), V("a"), V("v")] },
        imposta("v", E(T("[3, 2, 5, 4, 4, 3, 5, 4, 1]"))),
        imposta("i", n(0)),
        imposta("j", n(9)),
        { t: "while", c: C(v("i"), T("<"), n(3)), body: [
            { t: "if", c: C(el("v", v("i")), T("≠"), el("v", simm)), then: [
                imposta("a", el("v", v("i"))),
                impostaEl("v", v("i"), el("v", simm)),
                impostaEl("v", simm, v("a"))
            ] },
            imposta("i", op(v("i"), "+", n(1)))
        ] },
        imposta("i", n(0)),
        { t: "while", c: C(v("i"), T("<"), v("j")), body: [
            { t: "cmd", p: [T("scrivi"), el("v", v("i"))] },
            imposta("i", op(v("i"), "+", n(1)))
        ] }
    ]);

    // ---- Domanda 7: funzione a rami ----
    const SVG_7 = disegnaProgramma("La funzione, a blocchi", [
        { t: "def", h: [T("per fare"), E(T("f")), T("con"), V("x"), T(":")], body: [
            { t: "if", c: C(v("x"), T("≤"), n(19)), then: [imposta("x", op(n(25), "−", v("x")))] },
            { t: "if", c: C(op(v("x"), "mod", n(2)), T("="), n(0)),
              then: [imposta("x", op(op(v("x"), "×", v("x")), "−", n(32)))],
              else: [
                { t: "if", c: C(v("x"), T(">"), n(13)),
                  then: [imposta("x", op(op(n(2), "×", v("x")), "−", n(25)))],
                  else: [imposta("x", op(v("x"), "−", n(2)))] }
              ] },
            restituisci(v("x"))
        ] }
    ]);

    // ---- Domanda 9: MCD con sottrazioni e scambi ----
    const SVG_9 = disegnaProgramma("La funzione, a blocchi", [
        { t: "def", h: [T("per fare"), E(T("f")), T("con"), V("a"), T(":")], body: [
            { t: "cmd", p: [T("crea variabili"), V("b"), V("c")] },
            imposta("b", n(45)),
            imposta("c", n(45)),
            { t: "while", c: C(v("a"), T(">"), n(0)), body: [
                { t: "if", c: C(v("a"), T("≥"), v("b")),
                  then: [imposta("a", op(v("a"), "−", v("b")))],
                  else: [imposta("c", v("a")), imposta("a", v("b")), imposta("b", v("c"))] }
            ] },
            restituisci(op(op(v("a"), "+", v("b")), "+", v("c")))
        ] }
    ]);

    // ---- Domanda 10: ricorsione ----
    const chiama = (arg) => E(T("f"), arg);
    const SVG_10 = disegnaProgramma("La funzione, a blocchi", [
        { t: "def", h: [T("per fare"), E(T("f")), T("con"), V("n"), T(":")], body: [
            { t: "if", c: C(v("n"), T("<"), n(10)),
              then: [restituisci(op(chiama(op(v("n"), "+", n(1))), "+", n(3)))],
              else: [
                { t: "if", c: C(v("n"), T("="), n(10)),
                  then: [restituisci(n(7))],
                  else: [restituisci(op(chiama(op(v("n"), "−", n(2))), "−", n(1)))] }
              ] }
        ] }
    ]);

    // ---- Domanda 8: quadrato positivo (la riga 19 e' quella sbagliata) ----
    const cella = E(T("m"), v("i"), v("j"));
    const SVG_8 = disegnaProgramma("Il programma, a blocchi", [
        { t: "cmd", p: [T("crea variabili"), V("m"), V("n"), V("i"), V("j"), V("l"), V("ok"), V("maxl")] },
        imposta("l", n(1)),
        imposta("maxl", n(0)),
        { t: "while", c: C(v("l"), T("≤"), v("n")), body: [
            imposta("ok", n(1)),
            imposta("i", n(0)),
            { t: "while", c: C(v("i"), T("<"), v("l")), body: [
                imposta("j", n(0)),
                { t: "while", c: C(v("j"), T("<"), v("l")), body: [
                    { t: "if", c: C(cella, T("≤"), n(0)), then: [imposta("ok", n(0))] },
                    imposta("j", op(v("j"), "−", n(1)))
                ] },
                imposta("i", op(v("i"), "+", n(1)))
            ] },
            { t: "if", c: C(v("ok"), T("="), n(1)), then: [imposta("maxl", v("l"))] },
            imposta("l", op(v("l"), "+", n(1)))
        ] },
        { t: "cmd", p: [T("scrivi"), v("maxl")] }
    ]);

    // ---- Domanda 11: f e g che si chiamano a vicenda ----
    const SVG_11 = disegnaProgramma("Le funzioni, a blocchi", [
        { t: "def", h: [T("per fare"), E(T("f")), T("con"), V("n"), T(":")], body: [
            { t: "if", c: C(v("n"), T("≥"), n(10)),
              then: [restituisci(n(1))],
              else: [restituisci(op(op(n(2), "×", E(T("g"), op(v("n"), "−", n(2)))), "+", n(3)))] }
        ] },
        { t: "def", h: [T("per fare"), E(T("g")), T("con"), V("n"), T(":")], body: [
            { t: "if", c: C(v("n"), T("≤"), n(0)),
              then: [restituisci(n(4))],
              else: [restituisci(op(E(T("f"), op(v("n"), "×", n(2))), "+", n(2)))] }
        ] }
    ]);

    // ---- Domanda 12: il programma corretto, a blocchi ----
    const SVG_12 = disegnaProgramma("Il programma corretto, a blocchi", [
        imposta("i", n(0)),
        imposta("neg", n(0)),
        imposta("pos", n(0)),
        { t: "while", c: C(v("i"), T("<"), n(10)), body: [
            { t: "if", c: C(el("v", v("i")), T("<"), n(0)),
              then: [imposta("neg", op(v("neg"), "+", n(1)))],
              else: [
                { t: "if", c: C(el("v", v("i")), T(">"), n(0)), then: [imposta("pos", op(v("pos"), "+", n(1)))] }
              ] },
            imposta("i", op(v("i"), "+", n(1)))
        ] },
        { t: "if", c: C(v("neg"), T(">"), v("pos")), then: [{ t: "cmd", p: [T("scrivi"), E(T("\"molti negativi\""))] }] }
    ]);

    // ---- Figure per le domande 13, 16 e 17 (disegnate a mano in SVG) ----
    const testo = (x, y, s, o = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" fill="#1e293b" ${o}>${s}</text>`;
    const nodo = (x, y, s, fill = "#e0e7ff", r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#4338ca" stroke-width="2"/>` + testo(x, y + 4.5, s, 'font-weight="700"');
    const svgBox = (w, h, corpo) => `<svg viewBox="0 0 ${w} ${h}" class="w-full mx-auto h-auto select-none font-sans" style="max-width:${w}px">${corpo}</svg>`;

    // Domanda 13: otto piazze (1..8 in senso orario dall'alto a sinistra), energia nel riquadro, consumo sul tratto
    const P13 = [[60, 50], [200, 50], [340, 50], [340, 150], [340, 250], [200, 250], [60, 250], [60, 150]];
    const EN13 = [20, 11, 23, 12, 17, 30, 4, 8], CO13 = [17, 23, 4, 20, 10, 8, 32, 11];
    let c13 = "";
    P13.forEach((p, k) => {
        const q = P13[(k + 1) % 8];
        c13 += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round"/>`;
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        const off = (p[1] === q[1]) ? [0, p[1] < 150 ? -12 : 20] : [p[0] < 200 ? -18 : 18, 4];
        c13 += testo(mx + off[0], my + off[1], CO13[k], 'font-style="italic" fill="#b91c1c"');
    });
    P13.forEach((p, k) => {
        c13 += `<rect x="${p[0] - 21}" y="${p[1] - 17}" width="42" height="34" rx="8" fill="#f1f5f9" stroke="#0f172a" stroke-width="2.5"/>` + testo(p[0], p[1] + 5, EN13[k], 'font-weight="700" font-size="15"');
        const lx = p[0] + (p[0] < 200 ? -30 : 30), ly = p[1] + (p[1] < 150 ? -20 : p[1] > 150 ? 28 : 4);
        c13 += testo(k === 1 || k === 5 ? p[0] : lx, k === 1 ? p[1] - 24 : k === 5 ? p[1] + 36 : ly, k + 1, 'fill="#64748b" font-size="12"');
    });
    const SVG_13 = window.Blocchi.wrapSVG("La mappa delle otto piazze (numero in cima = piazza; riquadro = energia; in rosso = consumo del tratto)", svgBox(400, 310, c13));

    // Domanda 16: le otto stanze del castello (X = stanza 2 gia' visitata, HP = Harry Porter nella 7)
    let c16 = "";
    for (let k = 0; k < 8; k++) {
        const x = 20 + k * 56, fill = k === 1 ? "#e2e8f0" : k === 6 ? "#fef3c7" : "#ffffff";
        c16 += `<rect x="${x}" y="30" width="50" height="50" rx="6" fill="${fill}" stroke="#334155" stroke-width="2"/>` + testo(x + 25, 24, k + 1, 'fill="#64748b" font-size="12"');
        if (k === 1) c16 += testo(x + 25, 62, "X", 'font-size="22" font-weight="700" fill="#64748b"');
        if (k === 6) c16 += testo(x + 25, 62, "HP", 'font-size="18" font-weight="700" fill="#b45309"');
    }
    const SVG_16 = window.Blocchi.wrapSVG("Il castello di 8 stanze (X = stanza 2 già visitata, HP = Harry Porter nella stanza 7)", svgBox(480, 100, c16));

    // Domanda 17: i due grafi (disposti come nel testo ufficiale; archi disegnati come segmenti)
    const G_SX = { A: [150, 60], B: [150, 130], C: [95, 165], D: [50, 130], E: [95, 235], F: [230, 150], G: [310, 60], H: [275, 115], I: [335, 115], J: [260, 205], K: [215, 255], L: [310, 235] };
    const A_SX = "AB AD AG BC BF CD CE DE EK FH FJ GH GI HI IL JK JL KL".split(" ");
    const G_DX = {};
    // posizioni ruotate in modo che il nodo 1 sia in alto a sinistra e la numerazione proceda in senso orario
    for (let k = 1; k <= 12; k++) { const a = -Math.PI / 2 - Math.PI / 12 + (k - 1) * Math.PI / 6; G_DX[k] = [560 + 105 * Math.cos(a), 150 + 105 * Math.sin(a)]; }
    const A_DX = [[1, 2], [1, 12], [1, 8], [2, 3], [2, 12], [3, 4], [3, 5], [4, 5], [4, 7], [5, 6], [6, 7], [6, 10], [7, 8], [8, 9], [9, 10], [9, 11], [10, 11], [11, 12]];
    let c17 = "";
    A_SX.forEach(e => { const p = G_SX[e[0]], q = G_SX[e[1]]; c17 += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#334155" stroke-width="2"/>`; });
    A_DX.forEach(e => { const p = G_DX[e[0]], q = G_DX[e[1]]; c17 += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#334155" stroke-width="2"/>`; });
    Object.keys(G_SX).forEach(k => { c17 += nodo(G_SX[k][0], G_SX[k][1], k, ["A", "B", "F"].includes(k) ? "#fde68a" : "#e0e7ff", 14); });
    Object.keys(G_DX).forEach(k => { c17 += nodo(G_DX[k][0], G_DX[k][1], k, "#e0e7ff", 14); });
    const SVG_17 = window.Blocchi.wrapSVG("I due grafi (a sinistra A, B, F evidenziati; a destra i nodi da 1 a 12)", svgBox(700, 310, c17));

    window.SVG_2021 = { "6": SVG_6, "7": SVG_7, "8": SVG_8, "9": SVG_9, "10": SVG_10, "11": SVG_11, "12": SVG_12, "13": SVG_13, "16": SVG_16, "17": SVG_17 };

    // Aggiunge la figura in coda al testo della scheda (una sola volta)
    function applySvgBlock(q) {
        // Domanda 12: i blocchi mostrano la soluzione, quindi vanno nella spiegazione e non nel testo del quesito
        if (q.id === "12") {
            if (!Array.isArray(q.steps) || !q.steps[3] || q.steps[3].includes("<svg")) return false;
            q.steps[3] += window.SVG_2021["12"];
            return true;
        }
        const svgHtml = window.SVG_2021[q.id];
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

    function inject2021SVGs() {
        const ed = window.ALGOSOLVER_EDITIONS && window.ALGOSOLVER_EDITIONS["2021"];
        if (!ed || !Array.isArray(ed.questions)) return;
        ed.questions.forEach(applySvgBlock);
        const key = ed.storageKey || "algosolver_questions_2021_v1";
        try {
            const raw = localStorage.getItem(key);
            if (raw) {
                const stored = JSON.parse(raw);
                if (Array.isArray(stored)) {
                    let changed = false;
                    stored.forEach(q => { if (applySvgBlock(q)) changed = true; });
                    if (changed) localStorage.setItem(key, JSON.stringify(stored));
                }
            }
        } catch (e) {
            console.warn("Sincronizzazione SVG 2021 su localStorage saltata:", e);
        }
    }

    inject2021SVGs();
})();
