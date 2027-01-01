---
title: "Formazione Digitale — Architettura del Progetto"
author: "Cristiano De Pasquale"
date: "Gennaio 2027"
geometry: "margin=2.5cm"
fontsize: 11pt
toc: true
toc-depth: 3
numbersections: true
colorlinks: true
linkcolor: "blue"
---

\newpage

# Panoramica del progetto

**Formazione Digitale** è un portale statico di alfabetizzazione digitale che eroga guide pratiche, strumenti interattivi e pillole di contenuto. Le risorse sono libere, gratuite e senza prerequisiti. Il portale è usato come riferimento didattico per studenti e docenti — portale di riferimento scolastico istituzionale (IIS Einaudi Chiari, BS).

Il portale opera su due livelli simultanei: come repository OER pubblico accessibile a chiunque tramite ricerca organica, e come ambiente didattico istituzionale con materiale attivamente utilizzato con studenti e docenti dell'istituto.

| Campo | Valore |
|---|---|
| URL live | https://formazione-digitale.it |
| Repository | github.com/formazione-digitale/formazione-digitale.github.io |
| Visibilità repo | Pubblica |
| Deploy | Vercel Edge Network — pubblicazione automatica da branch main |
| Dominio | formazione-digitale.it — registrato su Aruba, maggio 2026 |
| Stack | HTML puro + CSS + JS vanilla — zero framework, zero build step |
| Autore | Cristiano De Pasquale — Docente di Informatica, Formatore ICDL AICA, Referente TC ALZD0001, IIS Einaudi Chiari (BS) |
| Licenza | Uso libero e non commerciale |
| Risorse attive | 72 su 74 voci di manifest.json (gennaio 2027) |
| Hub attive | 7 (Database, Sicurezza, Sistemi, Programmazione, Programmazione a oggetti, Programmazione Java, Informatica di base) |

---

# Struttura del repository

La root contiene i file di configurazione e i JS condivisi. Ogni risorsa vive nella propria cartella autonoma.

```
formazione-digitale/
|--- index.html
|--- mappa-risorse.html
|--- mappa-aree.html
|--- mappa-framework.html
|--- 404.html
|--- privacy-policy.html
|--- cookie-policy.html
|--- manifest.json                   <- Catalogo risorse — unica fonte di verità
|--- aree.json
|--- framework.json
|--- site.webmanifest
|--- robots.txt
|--- sitemap.xml
|--- sw.js
|--- stats.js
|--- supabase.js
|--- auth.js
|--- .gitignore
|--- css/
|   |--- shared.css                  <- Layout standard (v5)
|   |--- shared-extended.css         <- CSS proprietario per guide con layout custom (v1 · v3 nelle guide DB)
|   \--- programmazione.css          <- Stili comuni delle 21 pagine C++ (v1, dicembre 2026)
|--- img/
|--- docs/
|   |--- catalogo_scripts.md
|--- scripts/
|   |--- aggiorna_dominio.py
|   |--- cerca_vecchio_dominio.ps1
|   |--- cerca_vecchio_dominio.py
|   |--- check_site_links.bat
|   |--- controlla_pagine.py         <- Controllo qualità pre-commit (29/09/2026)
|   |--- correggi_massivo.py         <- Correzioni in blocco (29/09/2026)
|   |--- delete_converted_png.py
|   |--- estrai_footer.bat
|   |--- estrai_footer.ps1
|   |--- find_orphan_png.py
|   |--- genera_sitemap.bat
|   |--- genera_sitemap.py
|   |--- httpserver.bat
|   |--- icdl_to_json.py
|   |--- inject_after.py
|   |--- normalizza_footer.bat
|   |--- normalizza_footer.ps1
|   |--- png_to_webp.py
|   |--- replace_in_files.py
|   |--- rinomina_mappa.py / .bat
|   |--- struttura.bat
|   |--- trova_anomali.bat
|   |--- trova_anomali.ps1
|   |--- trova_maxwidth.bat
|   |--- trova_maxwidth.ps1
|   |--- trova_override_layout.bat
|   |--- trova_override_layout.ps1
|   |--- ui.js
|   |--- zip_html.py                 <- ZIP delle sole pagine HTML per l'analisi (29/09/2026)
|   \--- zip_risorse.py
|--- .github/
|   \--- workflows/
|       \--- supabase-keep-alive.yml
|--- sicurezza/                       <- HUB (index.html proprio, escluso da manifest)
|   |--- index.html                  <- Header due colonne, mappa D3, percorso consigliato
|   |--- guida-cybersicurezza/
|   \--- pillola-cybersicurezza/
|--- competenze-digitali/
|   |--- pillola-wikipedia-speedrun/
|   |--- pillola-valutazione-fonti/
|   |--- pillola-aggiornamento-digitale/
|   |--- pillola-netiquette/
|   |--- pillola-deepfake/
|   |--- strumento-verifica-fonti/
|   \--- strumento-autovalutazione-digcompedu/
|--- intelligenza-artificiale/
|   |--- guida-prompting/
|   |--- guida-peer-review-ia/
|   \--- prompt-builder/
|--- elaborazione-testi/
|   \--- guida-word/
|--- foglio-di-calcolo/
|   \--- guida-funzioni-excel/
|--- database/                       <- HUB (index.html proprio, escluso da manifest)
|   |--- index.html                  <- Header due colonne, mappa D3, percorso consigliato
|   |--- guida-database/             <- 1 · Basi di Dati (shared-extended.css v3)
|   |--- guida-modello-er/           <- 2 · Modello E-R (nuova, 02/12/2026 · shared-extended.css v3)
|   |--- guida-modello-logico/       <- 3 · Modello Logico (shared-extended.css v3)
|   \--- guida-libreoffice-base-query/  <- 4 · Query LibreOffice Base (shared-extended.css v1)
|--- programmazione/                 <- HUB (index.html proprio, escluso da manifest)
|   |--- index.html                  <- Header due colonne, mappa D3, percorso consigliato
|   |--- setup-vscode-cpp/           <- order -1 (preparazione ambiente)
|   |--- fondamenti-algoritmi/       <- order 0
|   |--- introduzione-cpp/           <- 1
|   |--- variabili-io/               <- 2
|   |--- costrutti/                  <- 3
|   |--- funzioni/                   <- 4
|   |--- array-matrici/              <- 5 (split di strutture-dati-statiche, dic 2026)
|   |--- struct-record/              <- 6 (split di strutture-dati-statiche, dic 2026)
|   |--- stack-coda/                 <- 7 (split di strutture-dati-statiche, dic 2026)
|   |--- strutture-dati-dinamiche/   <- 8
|   |--- gestione-file/              <- 9
|   |--- algoritmi-ordinamento/      <- 10
|   |--- algoritmi-ricerca/          <- 10
|   \--- strutture-dati-statiche/    <- Pagina ponte di redirect verso le 3 pagine nuove (non in manifest)
|--- programmazione-oggetti/         <- HUB (index.html proprio, escluso da manifest) — OOP in C++
|   |--- index.html                  <- Header due colonne, mappa D3, percorso consigliato
|   |--- paradigma-oggetti/          <- order 0 · passo 1
|   |--- classi-oggetti/             <- 1 · passo 2
|   |--- costruttori-distruttori/    <- 2 · passo 3 (titolo: Costruttori)
|   |--- overload/                   <- 3 · passo 4
|   |--- relazioni-classi/           <- 4 · passo 5
|   |--- ereditarieta/               <- 5 · passo 6
|   |--- polimorfismo/               <- 6 · passo 7
|   \--- membri-statici/             <- 7 · approfondimento
|--- java/                           <- HUB (index.html proprio, escluso da manifest) — Java, stile proprio
|   |--- basi/                       <- order 0 · passo 1
|   |--- funzioni/                   <- 1 · passo 2
|   |--- classi-teoria/              <- 2 · passo 3
|   |--- classi-esercizi/            <- 3 · passo 4 (player proprio, senza PDF)
|   \--- comune/                     <- confronto.js, schede.js
|--- creatore-pdf/                   <- Motore PDF a blocchi (usato da /java/, vedi LEGGIMI.md)
|--- informatica-base/               <- HUB (index.html proprio, escluso da manifest) — classi prime
|   |--- index.html                  <- Percorso consigliato con card numerate 1–4
|   |--- architettura-pc/            <- 1
|   |--- tastiera-windows/           <- 2
|   \--- file-system-windows/        <- 3 (nuova, 28/09/2026)
|--- marketing/
|   |--- guida-marketing/
|   |--- pillola-seo/
|   |--- analizzatore-seo/
|   \--- break-even-point-tool/
|--- project-management/
|   |--- guida-gestione-progetti/
|   |--- kanban-tool/
|   \--- gantt-planner/              <- Pagina download Excel/Google Fogli
|--- networking/
|   |--- guida-ipv4/
|   |--- guida-router-cisco/         <- in progress
|   |--- subnet-calculator/
|   \--- hfs-server/
|--- sistemi/                        <- HUB (index.html proprio, escluso da manifest)
|   |--- index.html                  <- Header due colonne, mappa D3, percorso consigliato
|   |--- logica-booleana/
|   |--- algoritmi-scheduling/
|   |--- dimensionamento-files/
|   |--- teoria-del-campionamento/
|   |--- bash-programming/
|   |--- architettura-pc/           <- In manifest insieme a /informatica-base/architettura-pc/ (due pagine distinte, canonical propri)
|   |--- codifica-binaria/
|   |--- aritmetica-binaria/
|   |--- conversioni-di-base/
|   \--- alberi-di-parsing/
|--- olinfo/                         <- Olimpiadi di Informatica — sottoprogetto con regole proprie, non indicizzato dal portale (27/11/2026)
|   |--- index.html
|   |--- olinfo-2021.html … olinfo-2025.html   <- Una pagina per edizione
|   |--- comune/                     <- engine.js, blocchi.js, edizioni.js, livelli.js, styles.css
|   |--- edizioni/AAAA/              <- questions-AAAA.js, svg-AAAA.js
|   |--- img-2022/ … img-2025/
|   \--- palestra/                   <- Esercizi guidati (hanoi, kruskal, ricerca-binaria, …) con palestra.css/js
\--- icdl/                           <- Pagine istituzionali — noindex, active:false
    |--- index.html
    \--- statistiche/
            index.html
```

---

# Architettura CSS

## shared.css

File CSS condiviso caricato da tutte le pagine tramite path assoluto. Versione attuale: **v5** (allineata su tutte le pagine con `correggi_massivo.py`, 29/09/2026).

Contiene 17 sezioni numerate e commentate:

1. Reset universale
2. Variabili `:root` — palette colori, font, token di layout
3. Base (`html`, `body`)
4. Header homepage (`#header`, `#hamburger`, nav links, pill buttons)
5. Header guide (`.guide-header`, `.hamburger`, `.header-downloads`, `.mode-toggle`)
6. Header nav custom (`.nav-menu-btn`, `.nav-dropdown`) — subnet-calculator, hfs-server
7. Sidebar homepage (`#sidebar`, `#overlay`, `.nav-item`, `.nav-num`)
8. Sidebar guide (`.guide-layout`, `.guide-sidebar`, `.sidebar-overlay`, `.sidebar-nav`)
9. Main content (`#main`, `p`, `hr`, liste)
10. Struttura sezioni (`.section-header`, `.cover-block`, `.cover-extras`)
11. Componenti guide (`.part-header`, `.highlight-grid`, `.dodont`, `.two-col`, `.related-link`)
12. Box callout (`.box-tip`, `.box-warn`, `.box-note`, `.box-info`, `.box-red`)
13. Footer (`footer`, `.fw-footer`, `.footer-nav-link`)
14. Auth UI (`#auth-btn`, `.auth-overlay`, `.auth-panel`, `.btn-bookmark`)
15. About modal (`.about-trigger`, `.about-overlay`)
16. Lettura & utilità (`#reading-bar`, `.nav-part-label`)
17. [Placeholder] Dark mode

```html
<link rel="stylesheet" href="/css/shared.css?v=5">
```

> **Nota:** incrementare `?v=N` ad ogni modifica significativa per invalidare la cache. Versione corrente: v5 (56 pagine, dicembre 2026). `correggi_massivo.py --css N --applica` porta tutte le pagine alla stessa versione.

### Layout guide standard (aggiornato 08/06/2026)

La sezione 8 usa ora un layout **block** con sidebar fixed, allineato al pattern `#sidebar`/`#main` della homepage:

- `.guide-layout` → `display: block` (non più grid)
- `.guide-sidebar` → `position: fixed; top: 56px; left: 0; bottom: 0` — arriva sempre al footer
- `.guide-main` → `margin-left: var(--nav-w); max-width: 1060px`
- `#main` → `max-width: 1060px` (allineato a `.guide-main`)

### Palette colori (`:root`)

| Famiglia | Variabili |
|---|---|
| Blu | `--blue-dark` #1F4E79 · `--blue-mid` #2E75B6 · `--blue-light` #D6E8F7 · `--blue-pale` #EBF3FC |
| Verde | `--green-dark` #1E6B3C · `--green-mid` #4CAF50 · `--green-light` #E8F5EE · `--green-accent` #2ecc71 |
| Amber | `--amber-dark` #7D4E00 · `--amber-mid` #f39c12 · `--amber-light` #FFF3CD |
| Rosso | `--red-dark` #8B1A1A · `--red-mid` #C0392B · `--red-accent` #e74c3c · `--red-light` #FDECEA |
| Viola | `--purple-dark` #4A148C · `--purple-light` #F3E5F5 |
| Grigio | `--gray-dark` #2C2C2C · `--gray-mid` #666 · `--gray-light` #F5F5F5 · `--white` #FFFFFF |

> **Regola:** usare sempre le variabili — mai hardcodare i colori nelle pagine.

> **`.related-link` (aggiunto 18/06/2026):** card cliccabile per rimandare a risorse correlate dentro una guida — banda icona + titolo + descrizione + freccia, sfondo `--blue-pale`. Prima dell'aggiunta a `shared.css`, alcune guide (es. `guida-peer-review-ia`) lo ridefinivano localmente con CSS duplicato — ora va sempre usato dalla classe condivisa, mai ridefinito inline.

## shared-extended.css

CSS per guide con layout proprietario, completamente scollegato da `shared.css`. Non è un'estensione di shared — è un sistema autonomo con palette, reset e componenti propri. Va caricato **al posto** di `shared.css`, non dopo.

```html
<link rel="stylesheet" href="/css/shared-extended.css?v=1">
```

Prima risorsa che lo usa: `database/guida-libreoffice-base-query/` (20/05/2026).

Il nome è volutamente generico — non è legato a LibreOffice. Qualsiasi guida con layout molto custom (es. simulatori UI, guide tecniche con palette propria) può usarlo come base.

**Pagine che usano shared-extended.css (Tier 3 dark mode):**
- `database/guida-libreoffice-base-query/` — prima risorsa, mock UI LibreOffice
- `database/guida-modello-logico/` — aggiunta maggio 2026
- `database/guida-database/` — refactored 08/06/2026
- `database/guida-modello-er/` — nuova, 02/12/2026 (split di guida-database)
- tutte le pagine di `programmazione/` e di `programmazione-oggetti/` (che caricano anche `programmazione.css`) e `sistemi/bash-programming/`
- `foglio-di-calcolo/guida-funzioni-excel/`, `database/index.html` (hub)

> **Versioni (dicembre 2026):** le tre guide di teoria DB (`guida-database`, `guida-modello-er`, `guida-modello-logico`) caricano `?v=3`; tutte le altre pagine `?v=1`.

> **Regola:** NON caricare `shared.css` nelle pagine che usano `shared-extended.css` — i due sistemi non sono compatibili (reset `body`, `h2`, `h3` e `.section-num` in conflitto).

## programmazione.css (dicembre 2026)

Stili comuni delle pagine C++ di `programmazione/` e `programmazione-oggetti/`. Si carica **dopo** `shared-extended.css` e **prima** del `<style>` della pagina:

```html
<link rel="stylesheet" href="/css/shared-extended.css?v=1">
<link rel="stylesheet" href="/css/programmazione.css?v=1">
<style>
  /* Stili comuni delle pagine C++: /css/programmazione.css — qui solo le regole di questa pagina */
</style>
```

**Pagine che lo caricano (21):** le 13 di `programmazione/`: `introduzione-cpp`, `setup-vscode-cpp`, `variabili-io`, `costrutti`, `fondamenti-algoritmi`, `funzioni`, `array-matrici`, `struct-record`, `stack-coda`, `strutture-dati-dinamiche`, `gestione-file`, `algoritmi-ordinamento`, `algoritmi-ricerca`; le 8 di `programmazione-oggetti/`: `paradigma-oggetti`, `classi-oggetti`, `costruttori-distruttori`, `overload`, `relazioni-classi`, `ereditarieta`, `polimorfismo`, `membri-statici`. Non lo carica la pagina-ponte `strutture-dati-statiche` (nessun contenuto) né i due hub (`programmazione/index.html`, `programmazione-oggetti/index.html`).

**Cosa contiene:** palette `--prog-*` e `--kw-*`, reset, header (badge, titolo, pill, link indietro, SVG decorativo), TOC, tipografia (`h2`, `h3`, `p`, `.section-label`), box `.box` / `.box-info` / `.box-warn` / `.box-tip` con titolo `.box > strong:first-child`, blocco codice ed evidenziazione sintassi, codice dentro il testo a "pillola" (`code`, annullata in `pre code`), pulsante Copia, footer, page-nav, torna su, componenti base dei tool (`.tool-box`, `.tool-btn`, `.tool-input`…), margine laterale di `main` a 1rem sotto i 600 px, tabelle su telefono (celle con 0.5rem di margine e, se la tabella resta più larga dello schermo, scorrimento orizzontale dentro la tabella: vale per tutte le tabelle in `main`, con `!important` perché le pagine le definiscono con selettori di classe).

**Regola — cosa va dove:**

| Va in `programmazione.css` | Resta nel `<style>` della pagina |
|---|---|
| Regole uguali in tutte (o quasi tutte) le pagine C++ | Componenti usati da una sola pagina (simulatori, visualizzatori, tabelle specifiche) |
| Componenti di base riusati da più pagine (box, codice, tool) | Varianti di un componente comune (es. `.tool-btn.primary`, `.tool-input { width }`) |
| Correzioni che devono valere ovunque | Eccezioni motivate, con un commento (es. niente pillola su sfondi chiari) |

- Prima di aggiungere una regola nella pagina, controllare che non esista già in `programmazione.css`: non ricopiarla.
- Per cambiare un valore comune, cambiarlo **solo** nel file comune e incrementare `?v=N` su tutte le 21 pagine.
- Un override nella pagina deve contenere **solo** le proprietà che cambiano, non l'intera regola.
- `shared-extended.css` **non si tocca** per le esigenze C++: lo usano anche Database, Excel e Bash.
- Ogni modifica si verifica confrontando lo stile calcolato degli elementi prima e dopo, a 1100 e 375 px.
- Una pagina C++ nuova parte con il `<style>` vuoto (solo il commento sopra) e aggiunge solo ciò che è suo.

## Pattern header-downloads

Per pagine con file allegati scaricabili. Su desktop: inline nell'header. Su mobile (<600px): barra fissa sotto l'header, scrollabile orizzontalmente. Usare `body.aula-mode` per nasconderla in modalità presentazione.

## Pattern nav-dropdown

Per pagine con nav custom (subnet-calculator, hfs-server). Hamburger a tendina mobile: `.nav-menu-btn` + `.nav-dropdown`. JS inline nella pagina: `toggleNavMenu()`, `closeNavMenu()`.

## CSS specifico per pagina

Ogni pagina mantiene un `<style>` inline per componenti non condivisi.

---

# JavaScript — file e responsabilità

| File | Responsabilità |
|---|---|
| `sw.js` | Service Worker PWA. Cache First per CSS/img/`manifest.json`/`aree.json` (espliciti, non `.json` generico — per non cachare indiscriminatamente eventuali JSON futuri), Network First per HTML. `CACHE_VERSION` aggiornata **automaticamente** da `genera_sitemap.py` (vedi sotto) — non più a mano. |
| `stats.js` | Carica statistiche da GoatCounter API. Inietta Schema.org ItemList dinamico da `manifest.json`. Non modificare per aggiungere risorse — aggiornare solo `manifest.json`. |
| `supabase.js` | Client Supabase condiviso. Esporta `supabase` per import ES module. **ATTENZIONE:** contiene anon key — pianificata migrazione a variabile d'ambiente Vercel (settembre 2026). |
| `auth.js` | Gestisce login magic link, logout, stato sessione, segnalibri. Importa `supabase.js`. |
| `scripts/ui.js` | Inietta back-to-top button e gestisce theme toggle in tutte le pagine. Includere con `<script src="/scripts/ui.js" defer></script>` prima di `</body>` in ogni pagina HTML. Migrazione in `/js/` pianificata luglio/agosto 2026. |

> **Regola ui.js:** ogni file HTML del portale deve includere `<script src="/scripts/ui.js" defer></script>`. Verifica pagine mancanti (PowerShell dalla root): `ls -r *.html | ?{ !(sls "ui.js" $_.FullName -Quiet) } | % FullName`

## Controllo file mancanti e avvio con doppio clic (01/01/2027)

`genera_sitemap.py` elenca nel report le pagine fisse e le voci attive del manifest il cui file non esiste. È un avviso (può essere voluto): la sitemap viene generata comunque.

`scripts/genera_sitemap.bat` lancia lo script con un doppio clic, mostra il report, chiude con `OK`, `COMPLETATO CON AVVISI` (righe `ATTENZIONE`) o `ERRORE` e attende un tasto.

## Bump automatico CACHE_VERSION (18/06/2026)

`genera_sitemap.py` ora aggiorna anche `sw.js` ad ogni lancio — risolve il problema della `CACHE_VERSION` dimenticata nei commit. La versione diventa `fd-v{data-odierna}` (es. `fd-v2026-06-19`), sostituita via regex sul valore esistente. Lo script stampa un messaggio (`sw.js aggiornato` o `già aggiornata`) e non riscrive il file se il contenuto non cambia. `sw.js` è attualmente in root — `SW_PATH` nello script andrà aggiornato quando verrà spostato in `/scripts/` insieme alla migrazione JS.

---

# Creatore PDF a blocchi — `creatore-pdf/`

Motore indipendente dai contenuti (uso in `creatore-pdf/LEGGIMI.md`): si scelgono e riordinano i blocchi, si vede l'anteprima A4 e si salva con la stampa del browser.

**Stato (01/01/2027):** V1.3, funzionante nelle pagine Java (Basi, Funzioni, Classi: teoria). Gli Esercizi di classi non lo usano.
La V1.3 aggiunge la selezione per tipo di sezione, il trascinamento con sgancio e riaggancio (anche al tocco, dalla maniglia) e l'anteprima che si adatta alla larghezza.
Limite noto: una sezione non si spezza fra due fogli, quindi possono restare pagine mezze vuote. È previsto di risolverlo con l'estensione al C++.

---

# manifest.json — catalogo risorse

File JSON unica fonte di verità per tutte le risorse del portale. Include anche i mapping DigComp e DigCompEdu (manifest_digcomp.json eliminato — merge completato maggio 2026).

| Campo | Descrizione |
|---|---|
| `path` | Path assoluto della risorsa |
| `label` | Titolo completo |
| `short` | Titolo breve per statistiche e mappa |
| `cat` | Categoria: `guide` / `strumento` / `pillola` |
| `emoji` | Emoji identificativa |
| `tags` | Array di keyword per la ricerca interna |
| `meta` | Testo secondario nella card |
| `description` | Descrizione breve usata da Schema.org ItemList |
| `featured` | Boolean — card in evidenza (max 1 per sezione) |
| `active` | Boolean — `false` esclude la risorsa da stats, mappa e schema |
| `digcomp` | Array competenze DigComp (es. `["DC 4.1", "DC 4.2"]`) |
| `digcomp_level` | Livello DigComp: `foundation` / `intermediate` / `advanced` |
| `digcompedu` | Array competenze DigCompEdu (es. `["DCEdu 6.4"]`) |
| `digcomp_areas` | Array aree tematiche DigComp |
| `hub` | Path della hub di appartenenza (solo se la risorsa vive dentro una hub, es. `/database/`) |
| `order` | Ordine della risorsa all'interno della hub |

Consumato da: `stats.js` (GoatCounter + Schema.org), `mappa-risorse.html` (grafo), `mappa-aree.html` (grafo D3 per aree), `mappa-framework.html` (navigazione per competenza), `sitemap.xml` tramite `genera_sitemap.py`.

> **Regola:** quando aggiungi una risorsa, aggiorna **manifest.json** + **index.html** (card) + rilancia `genera_sitemap.py`.

> **Sequenza prima del push (dal 29/09/2026):** `controlla_pagine.py --solo-errori` → correzioni → `genera_sitemap.py` → commit → push.

> **Pagine istituzionali invisibili:** `/icdl/` e `/icdl/statistiche/` hanno `"active": false`. Meta robots `noindex, nofollow`. Accessibili solo via path diretto.

---

# Script di manutenzione

Documentazione completa in `docs/catalogo_scripts.md`. Riepilogo principale:

| Script | Tipo | Funzione |
|---|---|---|
| `genera_sitemap.py` | Python | Genera `sitemap.xml` da `manifest.json` (date Git per `<lastmod>`) + bump automatico `CACHE_VERSION` in `sw.js` + avviso per le pagine senza file |
| `genera_sitemap.bat` | Batch | Avvia `genera_sitemap.py` con report ed esito. |
| `controlla_pagine.py` | Python | Report di qualità pre-commit (canonical, og:url, ui.js, GoatCounter, `_blank`, github.io, versione shared.css, tag bilanciati, id duplicati, ancore, link locali, manifest ↔ pagine). Exit 1 se ci sono errori. |
| `correggi_massivo.py` | Python | Corregge in blocco i problemi ricorrenti di `controlla_pagine.py`. Default in prova, `--applica` per scrivere. |
| `zip_html.py` | Python | ZIP con le sole pagine HTML + manifest, CSS condivisi, ui.js, sw.js per l'analisi con le IA. |
| `rinomina_mappa.py/.bat` | Python | Rinomina `mappa-risorse.html` e aggiorna i riferimenti. Usa unica, già eseguito. |
| `cerca_vecchio_dominio.py/.ps1` | Python/PS | Cerca occorrenze del vecchio dominio github.io. |
| `aggiorna_dominio.py` | Python | Sostituisce github.io → formazione-digitale.it in tutti i file. |
| `replace_in_files.py` | Python | Trova e sostituisce una stringa in tutti gli HTML. |
| `inject_after.py` | Python | Inietta una stringa dopo un pattern in tutti gli HTML. Idempotente. |
| `icdl_to_json.py` | Python | Anonimizza export Excel ICDL → `data.json`. |
| `png_to_webp.py` | Python | Converte PNG → WebP con rinomina progressiva e aggiornamento HTML. |
| `delete_converted_png.py` | Python | Cancella PNG originali già convertiti in WebP. |
| `find_orphan_png.py` | Python | Trova/cancella PNG orfani non referenziati. |
| `zip_risorse.py` | Python | Genera ZIP del progetto per passare contesto alle IA. |
| `normalizza_footer.ps1` | PowerShell | Sostituisce i footer con il template canonico. |
| `estrai_footer.ps1` | PowerShell | Estrae il `<footer>` da tutti gli HTML. Utility diagnosi. |
| `trova_anomali.ps1` | PowerShell | Trova file anomali nel repo. |
| `trova_override_layout.ps1` | PowerShell | Trova pagine con override CSS inline su classi di layout. |
| `trova_maxwidth.ps1` | PowerShell | Trova valori `max-width` nei blocchi `<style>` inline. |
| `struttura.bat` | Batch | Genera `struttura.txt` con albero cartelle. |
| `httpserver.bat` | Batch | Avvia server HTTP locale per test (Python http.server). |
| `check_site_links.bat` | Batch | Verifica link del sito in locale. |
| `ui.js` | JavaScript | Logica UI condivisa. Caricato da tutte le pagine. |

---

# Responsive Mobile

## Workflow branch e preview Vercel

1. Creare branch dedicato in GitHub Desktop
2. Pubblicare il branch — Vercel genera automaticamente un preview URL
3. Testare il preview URL da mobile prima del merge
4. Merge su main → deploy automatico su formazione-digitale.it

## Bug mobile risolti

| Bug | Data | Stato |
|---|---|---|
| Guida Marketing — bottoni download non funzionanti su mobile | 11/05/2026 | RISOLTO — pattern `.header-downloads` |
| Guida Marketing — mode-toggle visibile su mobile (inutile) | 11/05/2026 | RISOLTO — nascosto via media query |
| LibreOffice Base Query — navbar sparisce + manca back-to-top | 11/05/2026 | RISOLTO |
| Subnet Calculator — hamburger mancante | 13/05/2026 | RISOLTO — pattern `.nav-menu-btn` + `.nav-dropdown` |
| HFS Server — nessun menu di navigazione mobile | 13/05/2026 | RISOLTO — pattern `.nav-menu-btn` + `.nav-dropdown` |

---

# Dark Mode — Analisi Architetturale

Implementazione pianificata luglio/agosto 2026. Documento completo: `docs/DARK_MODE_architettura.md`.

## Valutazione

Il dark mode è raccomandato. Il costo reale non è tecnico — è di manutenzione CSS: ogni nuovo componente deve prevedere la variante dark. Tutto centralizzato in `shared.css`, nessuna modifica ai singoli file delle guide.

## Prerequisiti — completati (14/05/2026)

- Variabili semantici aggiunte in `shared.css`: `--red-mid`, `--red-accent`, `--green-mid`, `--green-accent`, `--amber-mid`
- 14 colori hardcoded sostituiti con variabili via `replace_in_files.py`

## Classificazione pagine (Tier)

| Tier | Pagine | Strategia |
|---|---|---|
| **Tier 1 — Risposta automatica** | index.html, mappa-risorse.html, guide IA, Subnet, BEP, `database/index.html` (hub), `programmazione/index.html` (hub), `programmazione-oggetti/index.html` (hub), `sicurezza/index.html` (hub), `sistemi/index.html` (hub) | Variabili dark in `shared.css` |
| **Tier 2 — Intervento mirato** | guida-marketing, hfs-server, codifica-binaria, `mappa-aree.html` (standalone, non carica shared.css) | Revisione colori hardcoded inline |
| **Tier 3 — Escludere** | guida-libreoffice-base-query, guida-modello-logico, guida-database (usano `shared-extended.css`) · guida-word (tema Microsoft) | `data-theme-lock="true"` — il bottone toggle non appare |

> **Nota (19/06/2026):** il Tier va verificato per singolo file, non per area/cartella. `database/index.html` (la hub) è Tier 1, mentre le 3 guide nella stessa cartella (`guida-database`, `guida-modello-logico`, `guida-libreoffice-base-query`) restano Tier 3 — usano CSS diversi.

## Pattern scelto

`prefers-color-scheme` (sistema) + attributo manuale `data-theme` su `<html>` + `localStorage`.

## Stima lavoro

| Attività | Tempo stimato |
|---|---|
| Variabili dark in `shared.css` + override componenti | 1–2 ore |
| `ui.js` + bottone header index e mappa | 30 min |
| Anti-flash in tutte le pagine (`replace_in_files.py`) | 15 min |
| Test Tier 1 | 1–2 ore |
| Revisione Tier 2 | 2–4 ore |
| Decisione e lock Tier 3 | 30 min |

---

# Architettura CSS estesa — shared-extended.css

CSS per guide con layout proprietario completamente diverso da `shared.css`. Il file è **autonomo** — non va caricato insieme a `shared.css` perché i due sistemi hanno conflitti su `body`, `h2`, `h3`, `.section-num`.

```html
<!-- Solo questo — NON aggiungere shared.css -->
<link rel="stylesheet" href="/css/shared-extended.css?v=1">
```

`shared-extended.css` definisce una palette propria (toni scuri e caldi: `--ink`, `--bg`, `--accent`, `--lo-blue` ecc.) e componenti specifici per guide tecniche (mock UI, tab, schema DB, callout, step list, field pill).

Il nome è generico per design — può essere usato da qualsiasi guida con identità visiva custom, non solo LibreOffice.

**Pagine che lo usano:** vedi l'elenco nella sezione *shared-extended.css* sopra (26 pagine a dicembre 2026).

---

# Sistema Hub — aree con più risorse

Introdotto il 18/06/2026. Quando un'area tematica raggiunge 3+ risorse correlate, diventa una **hub di sezione** con pagina dedicata `[area]/index.html` — invece di restare card singole sparse in home.

## Componenti del sistema

| Elemento | Comportamento |
|---|---|
| `[area]/index.html` | Header a due colonne (testo + snippet/schema decorativo), introduzione di sezione (paragrafo + punti chiave), tab Mappa/Lista, percorso consigliato |
| `manifest.json` | La hub stessa NON è una risorsa — è navigazione, esclusa dal manifest. Le risorse al suo interno hanno `"hub": "/[area]/"` e `"order": N` |
| `aree.json` | Campo `"hasHub": true/false` per ogni area — distingue hub reali da raggruppamenti puramente categorici. Default `false` |
| Home (`index.html`) | La hub è rappresentata da una **card-area wide** (`.card-area-wrap`), prima riga di "Guide complete". Non ha `data-cat`/`data-tags`, niente classe `.card` — invisibile a `filterAll()` e `updateStats()` |
| `mappa-aree.html` | Click sul nodo area centrale, in vista dettaglio, naviga all'hub **solo se `hasHub: true`** — altrimenti tooltip "Risorse raggruppate per area" senza promettere nulla |

**Hub attualmente esistenti (dicembre 2026):**

| Area | Hub | Risorse principali |
|---|---|---|
| `database/` | Sì | 4 guide: Basi di Dati, Modello E-R, Modello Logico, LibreOffice Base — Guida alle query |
| `programmazione/` | Sì | 13 risorse: percorso C++ completo (setup VS Code → gestione file) + Algoritmi di Ordinamento e di Ricerca |
| `programmazione-oggetti/` | Sì | 8 risorse: paradigma a oggetti → polimorfismo, più i membri static. Collegata al percorso C++ (prerequisiti: Funzioni, Struct e Record; dall'hub C++ passo finale "E adesso?") |
| `java/` | Sì | 4 risorse: basi, funzioni, classi (teoria ed esercizi). Aggiunta il 01/01/2027. Stile proprio: CSS `css/java.css` e tema scuro automatico; per il resto seguono le regole comuni (`ui.js`, GoatCounter, canonical, footer) |
| `informatica-base/` | Sì | 3 risorse per le classi prime: Architettura PC, Tastiera Windows, File e cartelle in Windows |
| `sicurezza/` | Sì | Guida Cybersicurezza, Pillola Cybersicurezza |
| `sistemi/` | Sì | 10 risorse: logica booleana, scheduling, dimensionamento files, campionamento, bash, architettura PC, codifica binaria + strumenti numerici |

**Percorso consigliato nella hub:** sequenza didattica scritta a mano nell'HTML, indipendente dal campo `order` del manifest — permette di anticipare risorse "coming soon" (es. Modello Fisico prima di LibreOffice Query nella hub Database, SQL in fondo) senza che il manifest debba conoscerle in anticipo.

## Card-area — template

```html
<a href="/[area]/" class="card-area card-area-[nome]">
  <div class="card-area-band"></div>
  <div class="card-area-body">
    <div class="card-area-icon">[EMOJI]</div>
    <div class="card-area-text">
      <div class="card-area-title">[TITOLO AREA]</div>
      <div class="card-area-desc">[DESCRIZIONE BREVE]</div>
    </div>
    <div class="card-area-badge">[N] guide →</div>
  </div>
</a>
```

CSS in `index.html` (non in `shared.css` — specifico per la home), palette propria per area: Database `#d64f2a`, Programmazione `#7c5cfc`, Programmazione a oggetti `#00897B`, Programmazione Java `#C2540A`.

---

# Mappa per Aree — navigazione a due livelli

Riscritta integralmente il 18/06/2026 (stile "Prezi": overview poi zoom su singola area). Sostituisce la versione precedente a grafo unico (hub + tutte le aree + tutte le risorse visibili insieme), che diventava illeggibile con la crescita del numero di risorse.

## Architettura

| Vista | Contenuto | Nodi |
|---|---|---|
| **Overview** (default, `#` vuoto) | Hub centrale + un nodo per ogni area | Sempre 15 (hub + 14 aree), indipendente da quante risorse esistono |
| **Dettaglio** (`#[area-id]`) | Area selezionata al centro, sue risorse in cerchio attorno (raggio fisso 130px), altre 13 aree spostate su anello esterno (raggio `min(W,H)*0.42`), sfumate (`bg-faded`) | Variabile, proporzionato alla singola area |

**Aree in coppia** (dal 01/01/2027): `COPPIE` in `mappa-aree.html` tiene accanto Programmazione C++ e C++ a oggetti nella vista d'insieme con un vincolo rigido (`vincolaCoppie()`, a ogni tick); trascinandone una, l'altra la segue. Nessun arco e nessuna area in più.

**Transizioni:** click su un'area in overview → `enterAreaDetail()`. Click sullo sfondo o sul breadcrumb → `goToOverview()`. Click sul nodo area centrale già selezionato → naviga all'hub (solo se `hasHub: true`).

**URL hash:** `mappa-aree.html#database` apre direttamente in dettaglio — condivisibile, supporta back/forward via `popstate`.

**Badge conteggio:** ogni nodo area ha un badge numerico permanente (non solo in hover) con il numero di risorse contenute.

**Tooltip arricchito:** hover su un'area mostra titolo + elenco delle prime 5 risorse (emoji + nome) + "altre N" se ce ne sono di più.

**UX differenziata desktop/touch (`HAS_HOVER = matchMedia('(hover: hover) and (pointer: fine)')`):**

| Azione | Desktop | Touch |
|---|---|---|
| Hover su risorsa | Apre pannello anteprima, senza overlay (non blocca interazione) | — |
| Click su risorsa | Naviga diretto | Apre pannello con overlay, secondo tocco su CTA naviga |
| Drag risorsa | Libera al rilascio | Libera al rilascio |
| Drag area centrale (in dettaglio) | Resta ancorata, non si libera mai | Idem |

**Link curvi:** i collegamenti area→risorse in vista dettaglio sono `<path>` con curva quadratica (non `<line>` rette) — punto di controllo perpendicolare al segmento, offset random per link (12–28px, segno alternato) per un effetto organico. I link hub→aree in overview restano rette.

**Footer:** la pagina non carica `shared.css` (standalone) — il footer fisso (`.fw-footer`) ha stile copiato esplicitamente da `shared.css`, non linkato, per coerenza visiva con `mappa-risorse.html`.

**Legenda:** rimossa il 18/06/2026 — con la navigazione a due livelli la distinzione hub/area/risorsa è già implicita nella gerarchia visiva, la legenda aggiungeva rumore senza informazione.

---

# Ricerca federata — home

Aggiunta il 18/06/2026 a `index.html`. Prima della ricerca federata, la barra di ricerca (`filterAll()`) trovava solo le card fisicamente presenti in home — le risorse dentro le hub (database, programmazione) erano "invisibili" alla ricerca.

## Come funziona

La query viene divisa in parole, cercate in qualsiasi ordine. Con due o più parole, in cima ai risultati compare un selettore (`.search-modo`, dal 01/01/2027) che sceglie tra **Tutte le parole** (predefinito: "java classi" trova solo Java) e **Almeno una**. Vale sia per l'elenco a tendina sia per il filtro delle card (`corrisponde()`).

Per far trovare una risorsa con un termine in più, aggiungerlo a `tags` in `manifest.json` e rilanciare `genera_sitemap.py`.

| Componente | Ruolo |
|---|---|
| `filterAll()` | Invariato — filtra le card DOM per categoria attiva + query testuale |
| `fedSearch()` | Nuovo — legge `manifest.json` (cache `FED_MANIFEST`, un solo fetch per sessione), cerca su `label`/`short`/`description`/`meta`/`tags` di **tutte** le risorse attive, incluse quelle nelle hub |
| `#fed-overlay` | Dropdown posizionato `position: fixed` (fuori da `.hero` che ha `overflow: hidden`), coordinate calcolate via `getBoundingClientRect()` al momento della query |

**Comportamento con query attiva:** `.card-area-wrap` si nasconde (`filterAll()` lo gestisce) — le hub sono sostituite nei risultati dall'overlay, che mostra direttamente le risorse specifiche invece del contenitore.

**Anti-stale:** dopo l'`await getManifest()`, la query viene riletta dal campo input — se è cambiata nel frattempo (l'utente ha continuato a digitare), il risultato della chiamata precedente viene scartato.

**Cache offline:** `manifest.json` e `aree.json` sono in `cacheFirst()` nel service worker (vedi sezione Service Worker) — la ricerca federata funziona anche offline dopo il primo caricamento.

---

# App Desktop — Neutralino

## BEP Tool (Calcolatore Break-Even Point)

Versione desktop standalone del tool web `marketing/break-even-point-tool/`. Distribuita come installer Windows tramite Inno Setup.

Ogni modifica funzionale va replicata manualmente su entrambe le versioni.

**Differenze versione desktop vs web:**

| Elemento | Web | Desktop |
|---|---|---|
| Chart.js | CDN | Locale (`chart.umd.js`) |
| Google Fonts | Sì | No — font di sistema |
| GoatCounter | Sì | No |
| Meta SEO/OG/Schema.org | Sì | No |
| Bottone Excel | Sì | No |
| Footer web | Sì | No |
| Barra scenari | No | Sì |
| Salvataggio JSON | No | Sì (autosave + esplicito) |
| Titolo finestra dinamico | No | Sì |
| `ui.js` | Sì | No |

### Percorso progetto desktop

```
MATERIALE_DIDATTICO\NEUTRALINO\bep-tool\
|-- neutralino.config.json
|-- bep_tool_setup.iss
|-- resources\
|   |-- index.html
|   |-- bep.css
|   |-- bep.js
|   |-- chart.umd.js
|   |-- neutralino.js
|   |-- neutralino.d.ts
|   |-- icons\
|   |   |-- icona.png
|   |   \-- icona.ico
|   \-- default-data\
|       \-- scenari_default.json
|-- bin\          <- binari Neutralino v6.7.0
\-- dist\         <- output neu build + installer
```

---

# Roadmap

## Completato

- [OK] Migrazione Vercel (maggio 2026)
- [OK] Dominio formazione-digitale.it registrato su Aruba
- [OK] GSC cambio indirizzo completato (09/05/2026): github.io → formazione-digitale.it
- [OK] Sessione responsive mobile (08/05/2026)
- [OK] Pillola Valutazione Fonti + Strumento Verifica Fonti (maggio 2026)
- [OK] Unificazione manifest.json — eliminato manifest_digcomp.json (maggio 2026)
- [OK] Pattern `.header-downloads` per file allegati (11/05/2026)
- [OK] `.gitignore` creato (11/05/2026)
- [OK] `zip_risorse.py` — tool contesto per IA (11/05/2026)
- [OK] Redirect www→non-www configurato su Vercel dashboard (11/05/2026)
- [OK] Guida ICDL + Dashboard statistiche ICDL — aggiunte al portale (maggio 2026)
- [OK] GitHub Pages disabilitato (25/05/2026) — formazione-digitale.github.io → 404
- [OK] GSC indicizzazione migliorata significativamente dopo disabilitazione GitHub Pages
- [OK] Tutti i broken links risolti (14/05/2026)
- [OK] Footer canonico normalizzato su tutte le pagine (08/06/2026)
- [OK] Layout guide standard allineato al pattern marketing: sidebar fixed, max-width 1060px (08/06/2026)
- [OK] guida-database refactored al layout scuro shared-extended.css (08/06/2026)
- [OK] BEP tool desktop — dati salvati in `Documenti\BEP Tool\` via `Neutralino.os.getPath('documents')` (22/05/2026)
- [OK] BEP tool desktop — installer `BEP_Tool_Setup.exe` generato con Inno Setup (22/05/2026)
- [OK] Supabase Auth + magic link + Resend SMTP configurati (22/05/2026)
- [OK] Sistema Hub introdotto — `database/` e `programmazione/` con index.html proprio, campo `hub`/`order` in manifest, `hasHub` in aree.json, card-area in home (18/06/2026)
- [OK] Area Programmazione creata — 2 guide (Algoritmi di Ordinamento, Algoritmi di Ricerca) con visualizzatore animato (17/06/2026)
- [OK] Mappa Aree riscritta a due livelli stile Prezi — overview/dettaglio, hash URL, badge conteggio, tooltip arricchito, link curvi, UX desktop/touch differenziata, legenda rimossa (18/06/2026)
- [OK] Ricerca federata in home — overlay su tutte le risorse del portale incluse quelle nelle hub, cache manifest, anti-stale (18/06/2026)
- [OK] `.related-link` centralizzato in `shared.css` sezione 11 — rimosso CSS duplicato da `guida-peer-review-ia` (19/06/2026)
- [OK] Gantt Planner — strumento nuovo, pagina download Excel/Google Fogli, mapping DigComp/DigCompEdu (DC 3.1/5.2, DCEdu 3.1/4.1/6.1) (18/06/2026)
- [OK] `guida-gestione-progetti` — checklist corretta (bug double-toggle label+onclick), documenti A/B leggibili (CSS `part-header` mancante), riga sigle rimossa dall'hero, Gantt Planner collegato (18/06/2026)
- [OK] `genera_sitemap.py` — bump automatico `CACHE_VERSION` in `sw.js` ad ogni lancio (18/06/2026)
- [OK] `sw.js` — Cache First esplicito per `manifest.json`/`aree.json` (ricerca federata funziona offline) (19/06/2026)
- [OK] `genera_sitemap.py` — aggiunta `mappa-aree.html` alle pagine fisse (19/06/2026)
- [OK] Hub `sicurezza/` creata — index.html con D3 force-graph, percorso consigliato (luglio 2026)
- [OK] Hub `sistemi/` creata — index.html con D3 force-graph, 10 risorse attive (luglio 2026)
- [OK] Pillola Deepfake — aggiunta in `competenze-digitali/` (luglio 2026)
- [OK] Guide networking — `guida-ipv4` aggiunta; `guida-router-cisco` in progress (luglio 2026)
- [OK] Gap DigComp/DigCompEdu analizzato — DC mancanti: 2.5, 3.3, 4.3, 4.4; DCEdu mancanti: 1.1, 1.2, 4.2, 4.3, 5.1, 5.2 (luglio 2026)
- [OK] 45 risorse attive raggiunte (luglio 2026)
- [OK] Paper DIDAMATICA 2026 — stesura full paper completata (luglio 2026)
- [OK] Percorso C++ completo nella hub Programmazione (agosto 2026); `strutture-dati-statiche` divisa in `array-matrici`, `struct-record`, `stack-coda` con pagina ponte di redirect (dicembre 2026)
- [OK] Hub `informatica-base/` — nuova pagina `file-system-windows/` con laboratorio e verificatore ZIP client-side (28/09/2026)
- [OK] Controlli di qualità pre-commit: `controlla_pagine.py`, `correggi_massivo.py`, `zip_html.py`; `shared.css` portato a v5 su tutte le pagine; guardia anti-duplicato del back-to-top in `ui.js` (29/09/2026)
- [OK] Hub Database ristrutturata: `guida-database` divisa in Basi di Dati + nuovo Modello E-R, notazione (min,max), regole di traduzione spostate nel Logico (02/12/2026)
- [OK] Area `olinfo/` (Olimpiadi di Informatica) — edizioni 2021–2025, livelli di difficoltà, palestra con esercizi guidati (27/11–14/12/2026, sottoprogetto)
- [OK] Hub `programmazione-oggetti/` — 8 pagine sulla programmazione a oggetti in C++, collegata al percorso C++; nuova area in `aree.json` (dicembre 2026)
- [OK] Area Java nel portale (`java/`, 4 risorse): hub collegata alla home, pagine indicizzabili; cartelle `classi-teoria` e `classi-esercizi` (01/01/2027)
- [OK] Creatore PDF a blocchi, prima release per le pagine Java (01/01/2027)
- [OK] Ricerca in home per parole; Programmazione C++ e C++ a oggetti accanto nella mappa per aree (01/01/2027)
- [OK] `genera_sitemap.bat` e controllo delle pagine senza file (01/01/2027)

---

## In sospeso immediato

- Java, Classi: riscrivere la tab Esercizi e il progetto IntelliJ
- Creatore PDF: rifarlo anche per il C++ (più avanti)
- Cancellare PNG orfani in `guida-libreoffice-base-query/img/` dopo verifica manuale (`find_orphan_png.py --delete`)
- `index.html` — verificare se `formazione-digitale-logo.png` è ancora presente o già convertito in WebP
- BEP tool web — aggiungere bottone Manuale (modale) e bottone download app desktop nell'hero
- Gap DigComp/DigCompEdu — analisi completata (luglio 2026). DC non presidiate: **2.5** (Netiquette), **3.3** (Copyright), **4.3** (Salute digitale), **4.4** (Ambiente). DCEdu non presidiate: **1.1**, **1.2** (comunicazione organizzativa), **4.2**, **4.3** (analisi evidenze), **5.1**, **5.2** (accessibilità/personalizzazione)
- Guida Modello Fisico database — "coming soon" nel percorso consigliato della hub Database
- Guida LibreOffice Base — Creazione e gestione di un Database (seconda guida LibreOffice, per distinguerla da "Guida alle query")
- Guida SQL — "coming soon" in fondo al percorso consigliato della hub Database
- Guida Router Cisco — scope TBD (basic config only vs. static routing)
- `olinfo/` — **scelta voluta (16/12/2026):** sottoprogetto non indicizzato esplicitamente dal portale, con regole proprie (Tailwind da CDN, niente `ui.js`, canonical, GoatCounter, voce in manifest né sitemap). Le convenzioni del portale non si applicano finché resta separato. L'eventuale integrazione come sottoportale è **sospesa**: decisione rimandata
- **Sottomissione paper DIDAMATICA 2026 — entro 10 agosto 2026** (EasyChair: didamatica2026)

---

## Miglioramenti strutturali — luglio/agosto 2026

- **Dark mode** — prerequisiti completati; implementazione rimandata a luglio/agosto (vedere `docs/DARK_MODE_architettura.md`)
- **`font-display: swap`** — da aggiungere al tag Google Fonts per migliorare LCP mobile; fare con `replace_in_files.py`
- **Migrazione JS in `/js/`** — spostare `scripts/ui.js`, `stats.js`, `auth.js`, `supabase.js` in `/js/`; aggiornare riferimenti HTML con `replace_in_files.py`
- **TOC normalizzazione** — portare TOC in `shared-extended.css` e migrare JS

---

## Settembre 2026 — badge DigComp e Supabase

> **ATTENZIONE:** eseguire tassativamente in questo ordine. La protezione del token Supabase è prerequisito per tutto il resto.

1. Migrazione Vercel come unico hosting
2. Configurazione variabili d'ambiente Vercel (`SUPABASE_URL`, `SUPABASE_KEY`)
3. Creazione Serverless Function `/api/competenze.js` (proxy sicuro Supabase)
4. Creazione tabella Supabase `risorse_competenze` (`slug`, `digcomp[]`, `digcompedu[]`, `indire[]`) — applicare pattern GRANT da `NOTA_Supabase_default_grants.md`
5. Sviluppo `competenze.js` client — chiama `/api/` non Supabase direttamente
6. Badge competenze nelle card-footer
7. Login Google OAuth
8. Aggiornare Privacy Policy con sezione autenticazione
9. Aggiungere banner cookie (Cookiebot — valutare se necessario con auth)
10. Vercel Cron Job keep-alive (sostituisce GitHub Actions)

---

## Nuovi contenuti — priorità DigComp/INDIRE

> **Chiarimento framework INDIRE (19/06/2026):** non esiste un framework INDIRE autonomo distinto da DigComp/DigCompEdu. INDIRE gestisce la piattaforma di certificazione delle competenze digitali per docenti e ATA, ma adotta DigCompEdu come riferimento — non ne ha uno proprio. I livelli "B1/B2" talvolta citati in contesto INDIRE sono i livelli di padronanza DigCompEdu stessi (Sperimentatore B1, Esperto B2), non aree di un framework separato. Essere compliant DigCompEdu 2.2 copre quanto richiesto anche dalla certificazione INDIRE — le sigle "INDIRE A3/A4/B1/B2" usate nella tabella sotto restano comunque utili come riferimento interno per il portfolio professionale, ma non vanno trattate come un framework a sé da mappare separatamente.

| Priorità | Risorsa | Standard attivati |
|---|---|---|
| [OK] | Pillola netiquette / cittadinanza digitale | DC 2.2–2.4 · DCEdu 6.4 · INDIRE A4 |
| 1 | Strumento/guida collaborazione scolastica | INDIRE B1·B2 · DCEdu 1.2·2.3 |
| 2 | Rubric builder (valutazione digitale) | DCEdu 4.1·4.2·4.3 · INDIRE A3 |

> **Nota Gantt Planner (18/06/2026):** mappato su `DC 3.1`/`DC 5.2` e `DCEdu 3.1`/`4.1`/`6.1` — tutte competenze già coperte da altre risorse del portale, nessuna nuova area aperta. Da qui la priorità di "analizzare i gap reali" in sospeso immediato, prima di aggiungere altre risorse che rischiano di sovrapporsi a quanto già presidiato.

---

## Desktop suite (estate 2026)

- Monolithic Neutralinojs app: BEP calculator + Kanban + Gantt planner
- iframe-based routing; CSS separato per tool; dati in `Documenti\Formazione Digitale\[tool]\`
- Packaged con Inno Setup; caveat antivirus (unsigned) documentato

---

## Bassa urgenza — quando disponibile

- `role="heading" aria-level="1"` sui `cover-title` con `replace_in_files.py`
- Nuovi contenuti: Pillola PageSpeed · Pillola Triade CIA

---

# Disseminazione scientifica

## DIDAMATICA 2026

| Campo | Valore |
|---|---|
| Convegno | DIDAMATICA 2026 — AI Literacy ed Etica: la sfida del mondo dell'Istruzione per un nuovo Umanesimo |
| Organizzatore | AICA in collaborazione con MIM, patrocinio Università di Padova |
| Sede | Palazzo della Salute, Padova, 7–8 ottobre 2026 |
| Tipologia contributo | Full Paper (10 pagine) — formato EasyChair EPiC |
| Temi principali | G (Formazione docenti / DigCompEdu) + B (AI Literacy / DigComp 2.2) |
| Titolo paper | *Un portale open-access per la AI Literacy nell'istruzione secondaria: dal bisogno formativo alla mappatura su DigComp 2.2 e DigCompEdu* |
| Autore | Cristiano De Pasquale — info@formazione-digitale.it |
| Piattaforma sottomissione | EasyChair — https://easychair.org/conferences/?conf=didamatica2026 |
| Scadenza | 10 agosto 2026 |
| Stato | In revisione finale — da sottomettere |

**Dati del portale citati nel paper (al 30/07/2026):**

| Metrica | Valore |
|---|---|
| Risorse attive | 45 |
| Pageview totali (65 giorni) | 1.340 |
| Copertura DigComp 2.2 | 17/21 competenze (81%) |
| Copertura DigCompEdu | 16/22 competenze (73%) |
| Esami ICDL erogati (mar–giu 2026) | 80 |
| Tasso superamento ICDL | 83% |

**File di lavoro:** `DIDAMATICA2026_paper.md` (documento di lavoro con tracking approvazioni) · `DIDAMATICA2026_paper.docx` (versione formattata EasyChair)

---

# Integrazioni esterne

## Vercel (hosting principale)

| Campo | Valore |
|---|---|
| Scopo | Hosting statico + Serverless Functions + Preview Deployments |
| Piano | Hobby (gratuito) |
| URL produzione | https://formazione-digitale.it |
| Deploy | Automatico da push su branch main GitHub |
| Preview | Ogni branch genera URL preview univoco |
| Configurazione domini | formazione-digitale.it → Production · www → 301 redirect a non-www |

## Aruba (registrar dominio)

| Campo | Valore |
|---|---|
| Dominio | formazione-digitale.it |
| Registrato | Maggio 2026 |
| Scadenza | Maggio 2027 |
| Rinnovo automatico | Attivo |
| Email attiva | info@formazione-digitale.it |
| DNS | Nameserver Aruba · Record A: `@` → 64.29.17.1 · CNAME: `www` → host `*.vercel-dns-017.com` |

> **DNS (15/12/2026):** il vecchio IP Vercel 216.198.79.1 non era raggiungibile dalla rete della scuola e da TIM mobile (TCP 443 in timeout); 64.29.17.1 risponde 200. Record A cambiato su Aruba; verifica dopo la propagazione da confermare. Se il problema torna: provare un altro IP Vercel e aprire un ticket a Vercel. Il dominio è anche su Cloudflare (piano free) ma i nameserver NON sono stati spostati: nessuna migrazione senza causa accertata.

## Supabase

| Campo | Valore |
|---|---|
| Scopo | Database PostgreSQL + Auth + API REST |
| Piano | Free (pausa dopo 7gg inattività) |
| Auth attiva | Magic link (OTP via email) |
| Auth in arrivo | OAuth Google |
| Tabelle | `profiles` · `bookmarks` |
| RLS | Attiva — ogni utente vede solo i propri dati |
| Keep-alive | GitHub Actions (`supabase-keep-alive.yml`) — ogni giorno alle 08:00 UTC |
| **Sicurezza** | **ATTENZIONE:** anon key in `supabase.js` (file pubblico). Migrazione a Vercel env variables — settembre 2026. |

**URL Configuration:**

| Campo | Valore |
|---|---|
| Site URL | `https://formazione-digitale.it` |
| Redirect URLs | `https://formazione-digitale.it/**` · `https://formazione-digitale.github.io/*` (compatibilità fino a settembre 2026) |

## Resend (email transazionale)

| Campo | Valore |
|---|---|
| Scopo | SMTP per magic link Supabase |
| Piano | Free (3.000 email/mese) |
| Mittente | `info@formazione-digitale.it` |
| Dominio verificato | `formazione-digitale.it` — verificato il 22/05/2026 |
| Regione | Ireland (eu-west-1) |

## GoatCounter (analytics)

| Campo | Valore |
|---|---|
| Scopo | Analytics privacy-friendly, senza cookie, GDPR compliant |
| Account | formazionedigitale.goatcounter.com |
| Integrazione | Script asincrono in `<head>` di ogni pagina |
| API | Usata da `stats.js` per pageview e top 3 pagine |

## Google Search Console

| Campo | Valore |
|---|---|
| Proprietà attiva | formazione-digitale.it |
| Cambio indirizzo | Completato il 09/05/2026: github.io → formazione-digitale.it |
| GitHub Pages disabilitato | 25/05/2026 — risolto problema canonical duplicato |
| Sitemap inviata | https://formazione-digitale.it/sitemap.xml |
| Stato indicizzazione | Migliorato significativamente dopo disabilitazione GitHub Pages |

## Google Fonts

| Campo | Valore |
|---|---|
| Font usati in shared.css | DM Serif Display (titoli) · DM Sans (corpo testo) |
| Font usati in shared-extended.css | Sora (testo) · Space Mono (codice/monospace) |
| Caricamento | Da `<link>` in `<head>` di ogni pagina |
| Preconnect | `fonts.googleapis.com` + `fonts.gstatic.com crossorigin` |
| Note | `font-display: swap` non ancora implementato — migrazione luglio/agosto 2026 |

---

## Pannelli di controllo infrastruttura

| Servizio | Ruolo | URL admin |
|---|---|---|
| **Aruba** | Registrar dominio — DNS, record MX/TXT/CNAME | https://admin.aruba.it/PannelloAdmin/UI/Pages/Index.aspx |
| **Vercel** | Hosting statico, deploy automatico, preview branch | https://vercel.com/cristianodepas-projects/formazione-digitale |
| **GitHub** | Versioning, repository sorgente, GitHub Actions | https://github.com/formazione-digitale/formazione-digitale.github.io |
| **Supabase** | Database PostgreSQL, Auth, API REST, keep-alive | https://supabase.com/dashboard/org/tyzvvkqjjnijuvxltdfm |
| **Resend** | Email transazionale SMTP per magic link | https://resend.com/domains/1b4141d0-0578-4427-8b1b-86786e78c0ea |
| **GoatCounter** | Analytics privacy-first, statistiche pageview | https://formazionedigitale.goatcounter.com/ |

---

*Documento aggiornato 15/12/2026 · Formazione Digitale*
