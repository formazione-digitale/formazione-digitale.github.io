/* =====================================================================
   AlgoSolver Hub — elenco delle edizioni e colore di ogni anno
   Per aggiungere una nuova edizione:
     1) aggiungi l'anno in ALGOSOLVER_ANNI;
     2) aggiungi una riga di colore in ALGOSOLVER_YEAR_COLORS (prossime tinte previste: orange e cyan);
        senza riga si usa il grigio;
     3) crea la cartella edizioni/ANNO/, la pagina olinfo-ANNO.html e il <script> nel portale.
   Le classi sono scritte per intero: il CDN di Tailwind non riconosce i nomi costruiti a pezzi.
   ===================================================================== */
window.ALGOSOLVER_ANNI = ['2021', '2022', '2023', '2024', '2025'];

window.ALGOSOLVER_YEAR_COLORS = {
        '2021': { link: 'bg-orange-50 hover:bg-orange-100 text-orange-700 dark:bg-orange-950/70 dark:hover:bg-orange-900/70 dark:text-orange-300 border-orange-200 dark:border-orange-800', badge: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border-orange-200 dark:border-orange-800', btn: 'bg-orange-600 hover:bg-orange-500 shadow-orange-600/20', borderHover: 'hover:border-orange-500/50', table: 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30' },
        '2022': { link: 'bg-sky-50 hover:bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:hover:bg-sky-900/70 dark:text-sky-300 border-sky-200 dark:border-sky-800', badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-200 dark:border-sky-800', btn: 'bg-sky-600 hover:bg-sky-500 shadow-sky-600/20', borderHover: 'hover:border-sky-500/50', table: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30' },
        '2023': { link: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:hover:bg-indigo-900/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800', badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800', btn: 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20', borderHover: 'hover:border-indigo-500/50', table: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30' },
        '2024': { link: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:hover:bg-emerald-900/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800', badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800', btn: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20', borderHover: 'hover:border-emerald-500/50', table: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' },
        '2025': { link: 'bg-purple-50 hover:bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:hover:bg-purple-900/70 dark:text-purple-300 border-purple-200 dark:border-purple-800', badge: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-200 dark:border-purple-800', btn: 'bg-purple-600 hover:bg-purple-500 shadow-purple-600/20', borderHover: 'hover:border-purple-500/50', table: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30' },
        default: { link: 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700', badge: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700', btn: 'bg-slate-600 hover:bg-slate-500 shadow-slate-600/20', borderHover: 'hover:border-slate-500/50', table: 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30' }
        };

// Seconda riga dell'intestazione nelle pagine delle edizioni: griglia con tutti gli anni.
// Il contenitore è <div id="nav-edizioni" data-anno="2024">; l'anno corrente è evidenziato, gli altri sono link.
(function () {
    function disegna() {
        const el = document.getElementById('nav-edizioni');
        if (!el) return;
        const corrente = el.getAttribute('data-anno');
        const C = window.ALGOSOLVER_YEAR_COLORS;
        const base = 'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors';
        el.innerHTML = window.ALGOSOLVER_ANNI.map(y => {
            const col = C[y] || C.default;
            return y === corrente
                ? `<span aria-current="page" class="${base} ring-2 ring-slate-400/40 font-bold ${col.badge}">Olinfo ${y}</span>`
                : `<a href="olinfo-${y}.html" title="Vai all'edizione ${y}" class="${base} ${col.link}">Olinfo ${y}</a>`;
        }).join('');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', disegna); else disegna();
})();
