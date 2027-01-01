# Catalogo script — `scripts/`
**Formazione Digitale · aggiornato 01/01/2027**

---

## Python

### `aggiorna_dominio.py`
Sostituisce `formazione-digitale.github.io` → `formazione-digitale.it` in tutti gli HTML/XML.
> 🟡 Usa unica — già eseguito, conservare per emergenze

### `cerca_vecchio_dominio.py`
Cerca occorrenze di `formazione-digitale.github.io` in tutti i file del repo (HTML, XML, JS, CSS, JSON, MD, TXT, PY). Mostra file e numero di riga.
> 🟡 Utility diagnosi — usare prima di `aggiorna_dominio.py` per verificare

### `controlla_pagine.py` (v1.1, 29/09/2026)
Report di qualità pre-commit, non modifica nulla: canonical, og:url, ui.js, GoatCounter, `target="_blank"`, link a github.io, testo "in arrivo", versione di `shared.css`, tag bilanciati, id duplicati, ancore, link locali, coerenza manifest ↔ pagine. Opzioni `--solo-errori`, `--percorso <cartella>`, `--md report.md`. Exit 1 se ci sono errori.
> ✅ Attivo — lanciare prima di ogni commit, prima di `genera_sitemap.py`

### `correggi_massivo.py` (29/09/2026)
Corregge in blocco i problemi ricorrenti: `shared.css?v=N` a versione unica (`--css N`), rimozione di `target="_blank"` e `rel="noopener"`, `\` → `/` nei percorsi (anche `img\` dentro gli onclick), `ui.js` incluso due volte. Default in PROVA, `--applica` per scrivere, `--percorso` per una sola cartella. Idempotente, conserva i CRLF.
> ✅ Attivo — usare dopo `controlla_pagine.py` quando gli errori sono ripetuti

### `delete_converted_png.py`
Cancella i PNG originali già convertiti in WebP, leggendo i CSV di mapping generati da `png_to_webp.py`.
> ✅ Attivo — usare dopo aver verificato `png_to_webp.py`

### `find_orphan_png.py`
Trova e opzionalmente cancella PNG orfani non referenziati nell'HTML.
> ✅ Attivo — task in coda (eseguire dopo backup ZIP)

### `genera_sitemap.py`
Genera `sitemap.xml` leggendo le risorse attive da `manifest.json`. Usa date Git per `<lastmod>`. Aggiorna anche `CACHE_VERSION` in `sw.js`. Segnala come `ATTENZIONE` le pagine fisse o del manifest senza file (può essere voluto: la sitemap viene generata comunque).
> ✅ Attivo — lanciare dopo ogni nuova risorsa

### `icdl_to_json.py`
Anonimizza gli export Excel ICDL → `data.json` per la dashboard statistiche. Calcola certificazioni per candidato (Essentials, Base, Cyber Security, Full Standard).
> ✅ Attivo — usare ad ogni export ICDL

### `inject_after.py`
Inietta una stringa subito dopo ogni occorrenza di un pattern in tutti gli HTML. Idempotente.
> ✅ Utility generica — tenere

### `png_to_webp.py`
Converte PNG → WebP con rinomina progressiva e aggiornamento automatico dei path nell'HTML.
> ✅ Attivo — usare per nuove guide con immagini PNG

### `replace_in_files.py`
Trova e sostituisce una stringa in tutti gli HTML.
> ✅ Utility generica — tenere

### `rinomina_mappa.py` + `rinomina_mappa.bat`
Rinomina `mappa-risorse.html` e aggiorna tutti i riferimenti nel repo.
> 🟡 Usa unica — già eseguito, conservare per emergenze

### `zip_html.py` (29/09/2026)
ZIP "leggero" con le sole pagine HTML (alberatura compresa) + manifest, CSS condivisi, `ui.js`, `sw.js` → `formazione-digitale_html_AAAAMMGG_HHMM.zip` in root (escluso da `.gitignore`). `--prova` mostra l'elenco senza creare lo ZIP. Stessa selezione di pagine di `controlla_pagine.py`.
> ✅ Attivo — per passare alle IA una fotografia aggiornata del sito

### `zip_risorse.py`
Genera ZIP del progetto escludendo binari, immagini e `.git`. Utile per passare contesto alle IA.
> 🟡 Utility occasionale — tenere

---

## Sequenza prima del push
`controlla_pagine.py --solo-errori` → correzioni (eventualmente `correggi_massivo.py`) → `genera_sitemap.py` → commit → push.

---

## PowerShell

### `cerca_vecchio_dominio.ps1`
Versione PowerShell di `cerca_vecchio_dominio.py`. Cerca occorrenze del vecchio dominio in tutti i file del repo.
> 🟡 Utility diagnosi — alternativa PowerShell per utenti Windows

### `estrai_footer.ps1` + `estrai_footer.bat`
Estrae il blocco `<footer>` da tutti gli HTML. Output: `footer_report.txt` in `scripts/`.
> ✅ Attivo — utility diagnosi

### `normalizza_footer.ps1` + `normalizza_footer.bat`
Sostituisce i footer con il template canonico. Crea `.bak` prima di ogni modifica.
> ✅ Attivo — usare quando si aggiungono nuove pagine

### `trova_anomali.ps1` + `trova_anomali.bat`
Trova file anomali nel repo: backup, trattino spurio, duplicati numerici, archivi, spazi nel nome.
> ✅ Attivo — lanciare periodicamente

### `trova_maxwidth.ps1` + `trova_maxwidth.bat`
Trova tutti i valori `max-width` nei blocchi `<style>` inline delle pagine.
> ✅ Attivo — utility diagnosi layout

### `trova_override_layout.ps1` + `trova_override_layout.bat`
Trova pagine con override CSS inline su classi di layout (`.guide-main`, `.guide-layout`, `#main`, ecc.).
> ✅ Attivo — utility diagnosi layout

---

## Batch

### `genera_sitemap.bat` (01/01/2027)
Avvia `genera_sitemap.py` con un doppio clic: report, esito (`OK`, `COMPLETATO CON AVVISI`, `ERRORE`) e attesa di un tasto.
> ✅ Attivo — modo consigliato per lanciare la sitemap su Windows

### `check_site_links.bat`
Avvia una verifica dei link del sito in locale. Controlla che tutti i link interni non siano broken.
> ✅ Attivo — utility diagnosi, lanciare periodicamente

### `httpserver.bat`
Avvia un server HTTP locale per testare il portale senza dover installare nulla. Usa Python http.server.
> ✅ Attivo — uso quotidiano in sviluppo

### `struttura.bat`
Genera `struttura.txt` con l'albero delle cartelle del repo.
> 🟡 Utility occasionale — tenere

---

## JavaScript

### `ui.js`
Logica UI condivisa: hamburger, scroll-spy, back-to-top, overlay sidebar. Dal 29/09/2026 `init()` non inietta il back-to-top se la pagina ha già un `#back-to-top`. Caricato da tutte le pagine via `<script src="/scripts/ui.js" defer>`.
> ✅ Attivo — non è uno script di manutenzione

---

## GitHub Actions

### `supabase-keep-alive.yml`
Workflow GitHub Actions che esegue un ping a Supabase ogni giorno alle 08:00 UTC per evitare la pausa automatica del piano free (dopo 7 giorni di inattività). Configurabile anche manualmente dal tab Actions su GitHub.
> ✅ Attivo — non toccare (gestito da GitHub, non da scripts/)
