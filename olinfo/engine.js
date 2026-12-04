/* ==========================================================================
   AlgoSolver Hub — Motore Completo Condiviso (engine.js)
   Supporta index.html (Portale), olinfo-2024.html, olinfo-2025.html e future edizioni
   ========================================================================== */

window.AlgoEngine = (function () {
    let config = {
        year: "2024",
        storageKey: "algosolver_questions_2024_v5",
        accent: "emerald",
        initialQuestions: [],
        onLabOpen: null
    };

    let questions = [];
    let filteredQuestions = [];
    let activePillCategory = "ALL";
    let activeLevel = 0; // 0 = tutti i livelli
    let isQuizMode = false;
    let expandedSet = new Set();

    // ----------------------------------------------------------------------
    // UTILITÀ PUBBLICHE & TOAST
    // ----------------------------------------------------------------------
    function showToast(msg, type = "info") {
        const container = document.getElementById("toast-container");
        if (!container) return;
        const colors = {
            success: "bg-emerald-600 text-white",
            error: "bg-rose-600 text-white",
            warning: "bg-amber-500 text-slate-950",
            info: "bg-slate-800 text-white dark:bg-slate-700"
        };
        const el = document.createElement("div");
        el.className = `pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all transform translate-y-2 opacity-0 ${colors[type] || colors.info}`;
        el.innerHTML = `<i class="fa-solid fa-circle-info"></i><span>${msg}</span>`;
        container.appendChild(el);
        requestAnimationFrame(() => {
            el.classList.remove("translate-y-2", "opacity-0");
        });
        setTimeout(() => {
            el.classList.add("opacity-0", "translate-y-2");
            setTimeout(() => el.remove(), 250);
        }, 2800);
    }

    function typesetMath(el) {
        if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
            window.MathJax.typesetPromise(el ? [el] : undefined).catch(() => {});
        }
    }

    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // ----------------------------------------------------------------------
    // LIVELLI DI PREREQUISITI (tabella in livelli.js, indipendente dai dati dei quesiti)
    // ----------------------------------------------------------------------
    function getLevelsInfo() {
        const L = window.ALGOSOLVER_LEVELS;
        return L && L.nomi ? L.nomi : null;
    }

    // Livello (1-5) di un quesito; 0 se non assegnato (es. quesiti aggiunti a mano)
    function getLevel(year, id) {
        const L = window.ALGOSOLVER_LEVELS;
        const n = L && L.quesiti && L.quesiti[String(year)] ? L.quesiti[String(year)][String(id)] : 0;
        return Number.isInteger(n) ? n : 0;
    }

    // Cinque pallini: pieni fino al livello, grigio chiaro il resto
    // onActive = true quando i pallini stanno sul pulsante evidenziato (colori invertiti)
    function levelPipsHtml(level, onActive) {
        const full = onActive ? "text-white dark:text-slate-900" : "text-slate-700 dark:text-slate-200";
        const empty = onActive ? "text-slate-500 dark:text-slate-400" : "text-slate-300 dark:text-slate-600";
        let html = "";
        for (let i = 1; i <= 5; i++) {
            html += `<span class="${i <= level ? full : empty}">●</span>`;
        }
        return `<span class="tracking-tighter" aria-hidden="true">${html}</span>`;
    }

    function levelBadgeHtml(year, id) {
        const lv = getLevel(year, id);
        const info = getLevelsInfo();
        if (!lv || !info || !info[lv]) return "";
        const tip = `Livello ${lv} – ${info[lv].nome}: ${info[lv].descrizione}`;
        return `<span title="${escapeHtml(tip)}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 whitespace-nowrap">${levelPipsHtml(lv)}<span>Livello ${lv} · ${escapeHtml(info[lv].nome)}</span></span>`;
    }

    // Legenda ripiegabile con la definizione dei cinque livelli
    function levelLegendHtml() {
        const info = getLevelsInfo();
        if (!info) return "";
        const rows = [1, 2, 3, 4, 5].filter((n) => info[n]).map((n) =>
            `<li class="flex items-start gap-2"><span class="shrink-0 mt-0.5">${levelPipsHtml(n)}</span><span><strong>${escapeHtml(info[n].nome)}</strong>: ${escapeHtml(info[n].descrizione)}</span></li>`
        ).join("");
        return `<details class="text-xs text-slate-500 dark:text-slate-400"><summary class="cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200">Cosa significano i livelli</summary><ul class="mt-2 space-y-1.5">${rows}<li class="text-slate-400">Il livello indica cosa bisogna saper fare, non quanto è lungo il quesito: vale la via più semplice sui numeri reali.</li></ul></details>`;
    }

    function renderLevelPills() {
        const info = getLevelsInfo();
        const anchorEl = document.getElementById("category-pills");
        if (!info || !anchorEl) return;
        const levels = questions.map((q) => getLevel(config.year, q.id));
        if (!levels.some((n) => n > 0)) return; // edizione senza livelli: niente filtro
        let box = document.getElementById("level-pills");
        if (!box) {
            box = document.createElement("div");
            box.id = "level-pills";
            box.className = "space-y-2 mb-3";
            anchorEl.parentNode.insertBefore(box, anchorEl);
        }
        const mk = (n, label, count) => {
            const active = activeLevel === n;
            return `<button type="button" data-level="${n}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                active
                    ? "bg-slate-800 text-white border-slate-800 dark:bg-slate-200 dark:text-slate-900 dark:border-slate-200"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
            }">${n ? levelPipsHtml(n, active) : ""}<span>${escapeHtml(label)}</span><span class="opacity-60">${count}</span></button>`;
        };
        let html = `<div class="flex flex-wrap items-center gap-1.5"><span class="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">Livello</span>` + mk(0, "Tutti", questions.length);
        [1, 2, 3, 4, 5].forEach((n) => {
            if (!info[n]) return;
            html += mk(n, info[n].nome, levels.filter((x) => x === n).length);
        });
        html += `</div>` + levelLegendHtml();
        // non ridisegnare mentre la legenda è aperta: si conserva lo stato del <details>
        const wasOpen = box.querySelector("details")?.open;
        box.innerHTML = html;
        if (wasOpen) { const d = box.querySelector("details"); if (d) d.open = true; }
        box.querySelectorAll("button[data-level]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const n = Number(btn.getAttribute("data-level"));
                activeLevel = activeLevel === n ? 0 : n;
                applyFilters();
            });
        });
    }

    // Presenta la riga "• Opzioni: a | b | c" come elenco puntato (una opzione per riga).
    // Lavora solo sul rendering: i dati dei quesiti (e il localStorage) non vengono toccati.
    function formatOptionsAsList(html) {
        const marker = "• <strong>Opzioni:</strong> ";
        const start = html.indexOf(marker);
        if (start === -1) return html;
        const bodyStart = start + marker.length;
        // La riga delle opzioni finisce al primo blocco successivo (figura, codice) o a fine testo
        const next = /<(div|svg|pre)[\s>]/.exec(html.slice(bodyStart));
        const end = next ? bodyStart + next.index : html.length;
        const items = html.slice(bodyStart, end).split(" | ").map((t) => t.trim()).filter(Boolean);
        if (items.length < 2) return html;
        const head = html.slice(0, start).replace(/<br>\s*$/, "");
        const lis = items.map((t) => `<li>${t}</li>`).join("");
        return head
            + `<div class="mt-2 font-bold text-slate-900 dark:text-white">Opzioni:</div>`
            + `<ul class="list-disc pl-6 space-y-1 marker:text-slate-400">${lis}</ul>`
            + html.slice(end);
    }

    function stripHtml(html) {
        const tmp = document.createElement("div");
        tmp.innerHTML = String(html ?? "");
        return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
    }

    function getCategoryBadgeStyle(category) {
        const cat = String(category || "").toLowerCase();
        if (cat.includes("grafo") || cat.includes("grafi") || cat.includes("alber")) {
            return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25";
        }
        if (cat.includes("dinamica") || cat.includes("dp") || cat.includes("ricors")) {
            return "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25";
        }
        if (cat.includes("greedy") || cat.includes("ottimizz")) {
            return "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25";
        }
        if (cat.includes("bit") || cat.includes("codice") || cat.includes("programm") || cat.includes("array")) {
            return "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25";
        }
        if (cat.includes("combinat") || cat.includes("probabil") || cat.includes("matem") || cat.includes("numeri")) {
            return "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25";
        }
        return "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25";
    }

    function downloadFile(content, filename, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }

    // ----------------------------------------------------------------------
    // TEMA CHIARO / SCURO
    // ----------------------------------------------------------------------
    function updateThemeIcon() {
        const isLight = document.documentElement.classList.contains("light");
        const icon = document.getElementById("theme-icon");
        if (icon) {
            icon.className = isLight ? "fa-solid fa-moon text-slate-700" : "fa-solid fa-sun text-amber-400";
        }
    }

    function initTheme() {
        const saved = localStorage.getItem("algosolver_theme") || localStorage.getItem("algosolver_theme_2024");
        document.documentElement.classList.toggle("light", saved === "light");
        document.documentElement.classList.toggle("dark", saved !== "light");
        updateThemeIcon();
    }

    function toggleTheme() {
        const html = document.documentElement;
        const willBeLight = !html.classList.contains("light");
        html.classList.toggle("light", willBeLight);
        html.classList.toggle("dark", !willBeLight);
        localStorage.setItem("algosolver_theme", willBeLight ? "light" : "dark");
        updateThemeIcon();
    }

    // ----------------------------------------------------------------------
    // PERSISTENZA LOCALSTORAGE
    // ----------------------------------------------------------------------
    function loadQuestions() {
        try {
            const raw = localStorage.getItem(config.storageKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            }
        } catch (e) {
            console.warn("Errore lettura localStorage:", e);
        }
        return JSON.parse(JSON.stringify(config.initialQuestions || []));
    }

    function saveQuestions() {
        try {
            localStorage.setItem(config.storageKey, JSON.stringify(questions));
        } catch (e) {
            console.warn("Errore salvataggio localStorage:", e);
        }
    }

    // ----------------------------------------------------------------------
    // MODALITÀ ALLENAMENTO / QUIZ (OSCURA RISPOSTE)
    // ----------------------------------------------------------------------
    function renderQuizButton() {
        const btn = document.getElementById("quiz-mode-btn") || document.getElementById("training-mode-btn");
        if (!btn) return;
        if (isQuizMode) {
            btn.className = "inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 transition-all cursor-pointer";
            btn.innerHTML = `<i class="fa-solid fa-eye-slash"></i><span class="hidden sm:inline">Allenamento ON</span>`;
        } else {
            btn.className = "inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer";
            btn.innerHTML = `<i class="fa-solid fa-graduation-cap text-amber-500"></i><span class="hidden sm:inline">Allenamento</span>`;
        }
    }

    function toggleQuizMode() {
        isQuizMode = !isQuizMode;
        if (isQuizMode) {
            expandedSet.clear();
        }
        renderQuizButton();
        renderCards();
        renderSummaryTable();
        showToast(isQuizMode ? "Modalità Allenamento attiva: soluzioni nascoste" : "Modalità Allenamento disattivata", "info");
    }

    function toggleTrainingMode() {
        toggleQuizMode();
    }

    // ----------------------------------------------------------------------
    // MENU DROPDOWN DATI / BACKUP
    // ----------------------------------------------------------------------
    function toggleExportMenu() {
        const dd = document.getElementById("export-dropdown");
        if (dd) dd.classList.toggle("hidden");
    }

    document.addEventListener("click", (e) => {
        const wrapper = document.getElementById("export-menu-wrapper");
        const dd = document.getElementById("export-dropdown");
        if (wrapper && dd && !wrapper.contains(e.target)) {
            dd.classList.add("hidden");
        }
    });

    // ----------------------------------------------------------------------
    // TABS PRINCIPALI (SCHEDE / TABELLA / SIMULATORE)
    // ----------------------------------------------------------------------
    function switchMainTab(tabName, callback) {
        const views = ["cards", "summary", "lab"];
        const accentBg = config.accent === "indigo" ? "bg-indigo-600" : "bg-emerald-600";

        views.forEach((v) => {
            const viewEl = document.getElementById(`view-${v}`);
            const btnEl = document.getElementById(`tab-btn-${v}`);
            if (viewEl) viewEl.classList.toggle("hidden", v !== tabName);
            if (btnEl) {
                if (v === tabName) {
                    btnEl.className = `px-4 py-2 rounded-xl text-sm font-semibold ${accentBg} text-white shadow-sm transition-all flex items-center gap-2`;
                } else {
                    btnEl.className = "px-4 py-2 rounded-xl text-sm font-semibold bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all flex items-center gap-2";
                }
            }
        });

        const bulk = document.getElementById("bulk-actions");
        if (bulk) bulk.classList.toggle("hidden", tabName !== "cards");

        if (tabName === "summary") {
            renderSummaryTable();
        } else if (tabName === "lab") {
            if (typeof callback === "function") callback();
            if (typeof config.onLabOpen === "function") config.onLabOpen();
        }
        typesetMath();
    }

    // ----------------------------------------------------------------------
    // KPI & FILTRI
    // ----------------------------------------------------------------------
    function updateStats() {
        const total = questions.length;
        const sec1 = questions.filter((q) => (q.section || "").includes("1")).length;
        const sec2 = questions.filter((q) => (q.section || "").includes("2")).length;
        const sec3 = questions.filter((q) => (q.section || "").includes("3")).length; // solo edizioni con la Sezione 3 (2022 e 2023)
        const topics = new Set(questions.map((q) => q.category).filter(Boolean)).size;

        const elTotal = document.getElementById("stat-total");
        const elSec1 = document.getElementById("stat-sec1");
        const elSec2 = document.getElementById("stat-sec2");
        const elSec3 = document.getElementById("stat-sec3");
        const elTopics = document.getElementById("stat-topics");

        if (elTotal) elTotal.textContent = total;
        if (elSec1) elSec1.textContent = sec1;
        if (elSec2) elSec2.textContent = sec2;
        if (elSec3) elSec3.textContent = sec3;
        if (elTopics) elTopics.textContent = topics;
    }

    function populateCategoryControls() {
        const cats = [...new Set(questions.map((q) => q.category).filter(Boolean))];
        const select = document.getElementById("category-filter");
        if (select) {
            const prev = select.value;
            select.innerHTML = `<option value="ALL">Tutte le Categorie</option>` +
                cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
            if (cats.includes(prev)) select.value = prev;
        }

        const pills = document.getElementById("category-pills");
        if (pills) {
            const accentClass = config.accent === "indigo"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-emerald-600 text-white border-emerald-600";
            const allPills = ["ALL", ...cats];
            pills.innerHTML = allPills.map((c) => {
                const active = activePillCategory === c;
                const label = c === "ALL" ? "Tutte" : c;
                return `<button type="button" data-pill="${escapeHtml(c)}" class="px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                    active
                        ? accentClass
                        : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                }">${escapeHtml(label)}</button>`;
            }).join("");

            pills.querySelectorAll("button[data-pill]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    activePillCategory = btn.getAttribute("data-pill");
                    if (select) select.value = activePillCategory;
                    applyFilters();
                });
            });
        }
    }

    function applyFilters() {
        const query = (document.getElementById("search-input")?.value || "").trim().toLowerCase();
        const secVal = document.getElementById("section-filter")?.value || "ALL";
        const catSelect = document.getElementById("category-filter");
        const catVal = catSelect ? catSelect.value : activePillCategory;
        activePillCategory = catVal;

        filteredQuestions = questions.filter((q) => {
            if (secVal !== "ALL" && !(q.section || "").includes(secVal)) return false;
            if (catVal !== "ALL" && q.category !== catVal) return false;
            if (activeLevel && getLevel(config.year, q.id) !== activeLevel) return false;
            if (!query) return true;
            const hay = [
                q.id, q.title, q.category, q.section,
                q.techName, q.descName, q.problem,
                q.classification, q.logic, q.answer
            ].join(" ").toLowerCase();
            return hay.includes(query);
        });

        populateCategoryControls();
        renderLevelPills();
        renderCards();
    }

    // ----------------------------------------------------------------------
    // RENDER SCHEDE ANALITICHE & TABELLA RIASSUNTIVA
    // ----------------------------------------------------------------------
    function toggleCard(id) {
        // In Modalità Allenamento le soluzioni restano chiuse
        if (isQuizMode) return;
        if (expandedSet.has(id)) {
            expandedSet.delete(id);
        } else {
            expandedSet.add(id);
        }
        renderCards();
    }

    function toggleAllCards(expand) {
        if (expand) {
            filteredQuestions.forEach((q) => expandedSet.add(q.id));
        } else {
            expandedSet.clear();
        }
        renderCards();
    }

    function renderCards() {
        const container = document.getElementById("questions-container");
        const countEl = document.getElementById("results-count");
        if (countEl) {
            countEl.textContent = `Visualizzati ${filteredQuestions.length} su ${questions.length} quesiti`;
        }
        if (!container) return;

        if (filteredQuestions.length === 0) {
            container.innerHTML = `<div class="p-8 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-slate-500">Nessun quesito corrisponde ai criteri di ricerca.</div>`;
            return;
        }

        const isIndigo = config.accent === "indigo";
        const badgeAccent = isIndigo
            ? "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30"
            : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
        const btnAccent = isIndigo
            ? "bg-indigo-600 hover:bg-indigo-500"
            : "bg-emerald-600 hover:bg-emerald-500";

        container.innerHTML = filteredQuestions.map((q) => {
            const realIndex = questions.findIndex((item) => item.id === q.id);
            // In Modalità Allenamento la soluzione non può essere aperta
            const isOpen = !isQuizMode && expandedSet.has(q.id);
            const stepsHtml = (q.steps || []).map((st) => `<li>${st}</li>`).join("");

            return `
            <article id="q-${escapeHtml(q.id)}" class="scroll-mt-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden transition-all">
                <div class="p-5 sm:p-6">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold border ${badgeAccent}">Quesito ${escapeHtml(q.id)}</span>
                            <span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(q.category)}</span>
                            ${levelBadgeHtml(config.year, q.id)}
                            <span class="text-xs text-slate-400 hidden sm:inline">${escapeHtml(q.section || "")}</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="AlgoEngine.openEditModal(${realIndex})" title="Modifica quesito" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <i class="fa-solid fa-pen-to-square text-xs"></i>
                            </button>
                            <button type="button" onclick="AlgoEngine.deleteQuestion(${realIndex})" title="Elimina quesito" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <i class="fa-solid fa-trash text-xs"></i>
                            </button>
                        </div>
                    </div>

                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1.5">${escapeHtml(q.title)}</h3>
                    ${q.techName ? `<div class="text-xs font-semibold ${isIndigo ? "text-indigo-600 dark:text-indigo-400" : "text-emerald-600 dark:text-emerald-400"} mb-3"><i class="fa-solid fa-microchip mr-1"></i>${escapeHtml(q.techName)}</div>` : ""}

                    <div class="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed space-y-2">${q.fullText ? formatOptionsAsList(q.fullText) : escapeHtml(q.problem)}</div>

                    <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                        ${isQuizMode
                            ? `<span title="Disattiva la Modalità Allenamento per vedere le soluzioni" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40 cursor-not-allowed select-none">
                                <i class="fa-solid fa-lock"></i><span>Soluzione nascosta (Allenamento attivo)</span>
                            </span>`
                            : `<button type="button" onclick="AlgoEngine.toggleCard('${escapeHtml(q.id)}')" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold ${btnAccent} text-white shadow-sm transition-all">
                            <i class="fa-solid ${isOpen ? "fa-eye-slash" : "fa-lightbulb"}"></i>
                            <span>${isOpen ? "Nascondi Analisi & Soluzione" : "Mostra Analisi & Soluzione"}</span>
                        </button>`}
                        ${q.descName ? `<span class="text-xs text-slate-400 italic">${escapeHtml(q.descName)}</span>` : ""}
                    </div>

                    ${isOpen ? `
                    <div class="mt-4 p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-3 text-sm">
                        <div>
                            <span class="font-bold text-slate-900 dark:text-white">1. Classificazione:</span>
                            <span class="text-slate-700 dark:text-slate-300">${q.classification || ""}</span>
                        </div>
                        <div>
                            <span class="font-bold text-slate-900 dark:text-white">2. Logica Risolutiva:</span>
                            <span class="text-slate-700 dark:text-slate-300">${q.logic || ""}</span>
                        </div>
                        <div>
                            <div class="font-bold text-slate-900 dark:text-white mb-1">3. Passaggi Risolutivi:</div>
                            <ol class="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">${stepsHtml}</ol>
                        </div>
                        <div class="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                            <span class="font-bold text-slate-900 dark:text-white">Risposta Esatta:</span>
                            <span class="px-3 py-1 rounded-lg font-mono font-extrabold text-sm bg-emerald-600 text-white shadow-sm">${escapeHtml(q.answer)}</span>
                        </div>
                    </div>` : ""}
                </div>
            </article>`;
        }).join("");

        typesetMath(container);
    }

    function renderSummaryTable() {
        const tbody = document.getElementById("summary-table-body");
        if (!tbody) return;
        tbody.innerHTML = questions.map((q) => `
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td class="py-3 px-4 font-mono font-bold text-xs">${escapeHtml(q.id)}</td>
                <td class="py-3 px-4 font-semibold text-slate-900 dark:text-white">${escapeHtml(q.title)}<div class="mt-1 font-normal">${levelBadgeHtml(config.year, q.id)}</div></td>
                <td class="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">${escapeHtml(q.category)}</td>
                <td class="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">${escapeHtml(q.techName || q.classification || "")}</td>
                <td class="py-3 px-4 text-right font-mono font-bold">
                    ${isQuizMode
                        ? `<span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-400 text-xs">Nascosta</span>`
                        : `<span class="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">${escapeHtml(q.answer)}</span>`}
                </td>
            </tr>`).join("");
        typesetMath(tbody);
    }

    // ----------------------------------------------------------------------
    // MODALE AGGIUNGI / MODIFICA / ELIMINA QUESITO
    // ----------------------------------------------------------------------
    function openAddModal() {
        const modal = document.getElementById("question-modal");
        const form = document.getElementById("question-form");
        const titleEl = document.getElementById("modal-title");
        const idxEl = document.getElementById("form-edit-index");
        if (form) form.reset();
        if (idxEl) idxEl.value = "-1";
        if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-circle-plus text-emerald-500"></i> Aggiungi Nuovo Quesito (${config.year})`;
        if (modal) modal.classList.remove("hidden");
    }

    function openEditModal(index) {
        const q = questions[index];
        if (!q) return;
        const modal = document.getElementById("question-modal");
        document.getElementById("form-edit-index").value = String(index);
        document.getElementById("modal-title").innerHTML = `<i class="fa-solid fa-pen-to-square text-amber-500"></i> Modifica Quesito ${escapeHtml(q.id)}`;
        document.getElementById("form-id").value = q.id || "";
        document.getElementById("form-title").value = q.title || "";
        document.getElementById("form-section").value = q.section || "Sezione 1: Logico-Algoritmico";
        document.getElementById("form-category").value = q.category || "";
        document.getElementById("form-problem").value = q.problem || "";
        document.getElementById("form-classification").value = q.classification || "";
        document.getElementById("form-logic").value = q.logic || "";
        document.getElementById("form-solution-steps").value = (q.steps || []).join("\n");
        document.getElementById("form-answer").value = q.answer || "";
        if (modal) modal.classList.remove("hidden");
    }

    function closeAddModal() {
        const modal = document.getElementById("question-modal");
        if (modal) modal.classList.add("hidden");
    }

    function saveQuestionForm(e) {
        e.preventDefault();
        const idx = parseInt(document.getElementById("form-edit-index").value, 10);
        const stepsRaw = document.getElementById("form-solution-steps").value
            .split("\n").map((s) => s.trim()).filter(Boolean);
        const problemText = document.getElementById("form-problem").value.trim();

        const obj = {
            id: document.getElementById("form-id").value.trim(),
            title: document.getElementById("form-title").value.trim(),
            section: document.getElementById("form-section").value,
            category: document.getElementById("form-category").value.trim(),
            techName: idx >= 0 && questions[idx] ? (questions[idx].techName || "") : "",
            descName: idx >= 0 && questions[idx] ? (questions[idx].descName || "") : "",
            problem: problemText,
            fullText: (idx >= 0 && questions[idx] && questions[idx].fullText) ? questions[idx].fullText : escapeHtml(problemText),
            classification: document.getElementById("form-classification").value.trim(),
            logic: document.getElementById("form-logic").value.trim(),
            steps: stepsRaw,
            answer: document.getElementById("form-answer").value.trim()
        };

        if (idx >= 0 && questions[idx]) {
            questions[idx] = obj;
            showToast(`Quesito ${obj.id} aggiornato`, "success");
        } else {
            questions.push(obj);
            showToast(`Quesito ${obj.id} aggiunto`, "success");
        }

        saveQuestions();
        updateStats();
        applyFilters();
        closeAddModal();
    }

    function deleteQuestion(index) {
        const q = questions[index];
        if (!q) return;
        if (!confirm(`Vuoi eliminare il quesito ${q.id} (${q.title})?`)) return;
        questions.splice(index, 1);
        saveQuestions();
        updateStats();
        applyFilters();
        showToast(`Quesito ${q.id} eliminato`, "warning");
    }

    // ----------------------------------------------------------------------
    // EXPORT / IMPORT / RESET
    // ----------------------------------------------------------------------
    function exportCSV() {
        const headers = ["ID", "Sezione", "Categoria", "Livello", "Titolo", "Tecnica", "Risposta"];
        const rows = questions.map((q) => [
            q.id, q.section, q.category, getLevel(config.year, q.id) || "", q.title, q.techName || "", q.answer
        ].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
        downloadFile("\uFEFF" + [headers.join(","), ...rows].join("\n"), `olinfo-${config.year}.csv`, "text/csv;charset=utf-8;");
        toggleExportMenu();
        showToast("File CSV esportato!", "success");
    }

    function exportJSON() {
        downloadFile(JSON.stringify(questions, null, 2), `olinfo-${config.year}.json`, "application/json");
        toggleExportMenu();
        showToast("Backup JSON scaricato!", "success");
    }

    function triggerImportJSON() {
        const inp = document.getElementById("import-json-input") || document.getElementById("json-import-input");
        if (inp) inp.click();
        toggleExportMenu();
    }

    function handleImportJSON(event) {
        const file = event.target?.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const imported = JSON.parse(ev.target.result);
                if (!Array.isArray(imported)) throw new Error("Formato non valido");
                questions = imported;
                saveQuestions();
                updateStats();
                applyFilters();
                showToast(`Importati ${questions.length} quesiti!`, "success");
            } catch (err) {
                showToast("Errore durante l'importazione JSON", "error");
            }
        };
        reader.readAsText(file);
        event.target.value = "";
    }

    function copySummaryToClipboard() {
        const text = questions.map((q) => `${q.id} — ${q.title}: ${q.answer}`).join("\n");
        navigator.clipboard?.writeText(text).then(() => {
            showToast("Tabella risposte copiata negli appunti!", "success");
        }).catch(() => {
            showToast("Impossibile accedere agli appunti", "error");
        });
        toggleExportMenu();
    }

    function resetDatabase() {
        if (!confirm("Ripristinare tutti i quesiti originali di questa edizione?")) return;
        localStorage.removeItem(config.storageKey);
        questions = JSON.parse(JSON.stringify(config.initialQuestions || []));
        saveQuestions();
        updateStats();
        applyFilters();
        toggleExportMenu();
        showToast("Database originale ripristinato!", "success");
    }

    // ----------------------------------------------------------------------
    // INIZIALIZZAZIONE & GESTIONE DEEP-LINK (#q-...)
    // ----------------------------------------------------------------------
    function handleDeepLinkHash() {
        const hash = decodeURIComponent(window.location.hash || "");
        if (hash.startsWith("#q-")) {
            const qId = hash.slice(3);
            if (qId) {
                expandedSet.add(qId);
                renderCards();
                setTimeout(() => {
                    const target = document.getElementById("q-" + qId);
                    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 120);
            }
        }
    }

    function init(opts = {}) {
        if (typeof opts === "string") {
            return initEdition(opts);
        }
        const ed = window.ALGOSOLVER_EDITIONS?.[opts.year] || {};
        config = {
            year: opts.year || "2024",
            storageKey: opts.storageKey || ed.storageKey || `algosolver_questions_${opts.year || "2024"}`,
            accent: opts.accent || ed.accent || "emerald",
            initialQuestions: (opts.initialQuestions && opts.initialQuestions.length) ? opts.initialQuestions : (ed.questions || []),
            onLabOpen: opts.onLabOpen || null
        };

        questions = loadQuestions();
        initTheme();
        renderQuizButton();
        updateStats();
        applyFilters();
        handleDeepLinkHash();
    }

    function initEdition(year) {
        const ed = window.ALGOSOLVER_EDITIONS?.[year];
        if (!ed) {
            console.error("Edizione non trovata:", year);
            return;
        }
        init({
            year: year,
            storageKey: ed.storageKey,
            accent: ed.accent,
            initialQuestions: ed.questions
        });
    }

    return {
        init,
        initEdition,
        initTheme,
        toggleTheme,
        toggleQuizMode,
        toggleTrainingMode,
        toggleExportMenu,
        switchMainTab,
        applyFilters,
        toggleCard,
        toggleAllCards,
        openAddModal,
        openEditModal,
        closeAddModal,
        saveQuestionForm,
        deleteQuestion,
        exportCSV,
        exportJSON,
        triggerImportJSON,
        handleImportJSON,
        copySummaryToClipboard,
        resetDatabase,
        escapeHtml,
        stripHtml,
        getCategoryBadgeStyle,
        getLevel,
        getLevelsInfo,
        levelPipsHtml,
        levelBadgeHtml,
        levelLegendHtml,
        downloadFile,
        showToast
    };
})();
