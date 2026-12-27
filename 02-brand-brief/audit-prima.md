# Audit Tecnico "PRIMA" — SZ Serramenti (`http://www.szserramenti.it/`)

- **Data misurazione:** 2026-12-26 (Europe/Rome, UTC+1)
- **URL auditato:** `http://www.szserramenti.it/`
- **Strumenti:** Lighthouse CLI reale (Chrome Headless), `curl` / `openssl`, Playwright (1440×900 & 390×844), crawl completo (61 URL unici)
- **Report JSON grezzi:** `02-brand-brief/lighthouse/mobile.json` e `02-brand-brief/lighthouse/desktop.json`

---

## 1. Punteggi Lighthouse reali "PRIMA" & Core Web Vitals

| Metrica | Mobile | Desktop | Soglia Target ONLIA |
|---|---|---|---|
| **Performance** | **32 / 100** 🔴 | **39 / 100** 🔴 | ≥ 90 |
| **Accessibility** | **74 / 100** 🟠 | **68 / 100** 🟠 | ≥ 95 |
| **Best Practices** | **74 / 100** 🟠 | **74 / 100** 🟠 | ≥ 95 |
| **SEO** | **75 / 100** 🟠 | **75 / 100** 🟠 | ≥ 95 |
| **FCP** (First Contentful Paint) | **3,8 s** | **1,4 s** | ≤ 1,8 s |
| **LCP** (Largest Contentful Paint) | **21,1 s** 🔴 | **5,1 s** 🔴 | ≤ 2,5 s |
| **TBT** (Total Blocking Time) | **300 ms** | **40 ms** | ≤ 200 ms |
| **CLS** (Cumulative Layout Shift) | **0,486** 🔴 | **2,397** 🔴 | ≤ 0,10 |
| **Speed Index (SI)** | **9,5 s** 🔴 | **3,7 s** | ≤ 3,4 s |
| **TTFB** (Server Response Time) | **620 ms** | **680 ms** | ≤ 200 ms |
| **Peso totale pagina** | **8.736 KiB (~8,5 MB)** 🔴 | **8.739 KiB (~8,5 MB)** 🔴 | ≤ 1,5 MB |

### Cause principali del degrado Performance
- Immagini non ottimizzate (JPEG/PNG legacy, nessuna compressione WebP/AVIF, nessun `loading="lazy"`, peso pagina 8,5 MB).
- Slider hero + caroselli jQuery/Owl Carousel senza dimensioni riservate -> **CLS disastroso** (0,486 mobile, **2,397 desktop**).
- WordPress **4.3.34** (ramo del 2015, EOL) con 14 fogli di stile render-blocking e decine di script legacy.

---

## 2. Stato HTTP / HTTPS & Sicurezza TLS

| URL testato | Esito reale | Dettaglio |
|---|---|---|
| `http://www.szserramenti.it/` | `200 OK` | Servito interamente in **HTTP non cifrato** (92 richieste insicure rilevate da Lighthouse) |
| `http://szserramenti.it/` | `301 Moved Permanently` | Redirect verso `http://www.szserramenti.it/` (ancora in HTTP) |
| `https://www.szserramenti.it/` | **ERRORE SSL (curl 60)** 🔴 | Il server risponde con il certificato condiviso Aruba `CN=webx.aruba.it` (emesso da Actalis) **scaduto il 28 maggio 2026** — nessun certificato SSL per `szserramenti.it`! |
| `https://szserramenti.it/` | **ERRORE SSL (curl 60)** 🔴 | Stesso certificato scaduto `CN=webx.aruba.it` |

**Impatto commerciale:** tutti i browser moderni (Chrome, Safari, Edge) mostrano l'avviso **"Non sicuro"** (o bloccano l'accesso se l'utente tenta HTTPS), penalizzando fiducia, conversioni form e posizionamento Google.

---

## 3. Stato Mobile & Usabilità (verifica Playwright 390×844)

- **Overflow orizzontale:** assente (`scrollWidth: 375 <= innerWidth: 390`), ma pagina lunghissima (**10.288 px** su mobile, 6.317 px su desktop).
- **Bug visivo critico su mobile:** il titolo rosso `30° ANNO DI ATTIVITA' NELLA PRODUZIONE DI SERRAMENTI` **si sovrappone letteralmente al paragrafo sottostante** (verificato su `01-raw-scrape/screenshots/home-mobile.png`).
- **Violazione accessibilità viewport:** `<meta name="viewport" content="width=device-width, user-scalable=no, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0">` blocca lo zoom pinch-to-zoom (violazione WCAG 1.4.4).
- **Mappa Google rotta:** la sezione *"DOVE SIAMO"* in fondo alla pagina è completamente bianca (plugin WP Google Maps 6.3.01 rotto / errore jQuery / API key mancante).
- **Accessibilità:** nessun landmark `<main>`, contrasto insufficiente su vari testi/link, campi form senza `<label>` associati, link senza nome accessibile.

---

## 4. Gap SEO & GEO (AI Search Readiness)

| Controllo | Stato attuale | Gap da colmare |
|---|---|---|
| `robots.txt` | ⚠️ `200 OK` ma `Content-Type: text/html` | Contiene solo `Disallow: /wp-admin/`; manca direttiva `Sitemap:` |
| `sitemap.xml` / `wp-sitemap.xml` | ❌ **404 Not Found** | Generare `sitemap.xml` automatica in Next.js |
| `llms.txt` | ❌ **404 Not Found** | Creare `/llms.txt` strutturato per motori AI (GEO) |
| **JSON-LD / Schema.org** | ❌ **0 su 61 pagine** | Implementare `LocalBusiness` / `HomeAndConstructionBusiness` (entrambe le sedi), `Service`, `FAQPage`, `BreadcrumbList` |
| **`<h1>` in Homepage** | ❌ **ASSENTE (`null`)** | Inserire un unico `<h1>` semantico chiaro con servizio + area geografica (Treviso) |
| **Meta description** | ❌ **0 su 61 pagine** | Scrivere meta description uniche (140–160 caratteri) su ogni pagina |
| **Open Graph / Social cards** | ❌ **0 su 61 pagine** | Aggiungere `og:title`, `og:description`, `og:image` (1200×630) |
| **Attributi `alt` immagini** | ❌ **Mancanti** (22/43 in home, 46/49 in `/realizzazioni/`, 12/15 in `/showroom/`) | Compilare `alt` descrittivi su tutte le immagini informative |
| **Link interni rotti (404)** | ❌ **2 URL 404** (`/pvc/finestre/vetrocamere`, `/alluminio/serramenti-in-alluminio/ks-130at/%22`) | Ripulire e mappare 60 redirect 301 in `redirects-301.csv` |
| **GEO / Citabilità AI** | ❌ **Scarsa** | Nessuna FAQ strutturata, orari/frazione Villorba contraddittori tra pagine, anzianità bloccata al "30° anno" del 2015–2016 |

---

## 5. Gap Legal Italia (GDPR, Cookie, Dati Societari)

| Requisito | Stato attuale | Intervento ONLIA |
|---|---|---|
| **Ragione sociale & P.IVA in footer** | ✅ Presenti (`SZ di Scotton Mariano & C. S.n.c.`, `P. IVA 01550170268`, sede Giavera) | Mantenere e completare con eventuale **n. REA** e **PEC** (da richiedere al cliente; per S.n.c. il capitale sociale non è obbligatorio ex art. 2250 c.c.) |
| **Privacy Policy** | ❌ **NON CONFORME (Pre-GDPR)** — `/privacy/` cita ancora il vecchio **D.Lgs. 196/2003** e la **Direttiva 95/46/CE** abrogata nel 2018! | Riscrivere informativa completa ex art. 13 **Reg. UE 2016/679 (GDPR)** |
| **Cookie Policy** | ❌ **Obsoleta** — cita Google+, Internet Explorer, Opera 12.10 | Riscrivere Cookie Policy aggiornata |
| **Cookie Banner (Garante 10/06/2021)** | ❌ **NON CONFORME** — plugin `cookie-notice` con consenso implicito (*"Se continui accetti"*), solo bottone "Ok", nessun pulsante "Rifiuta" | **Standard ONLIA (NO iubenda):** progettare il sito in modalità **cookieless** (zero cookie di profilazione/terze parti di default; link esterni a Google Maps invece di iframe traccianti) **oppure**, se richiesti embed di terze parti, usare **`vanilla-cookieconsent` self-hosted** con blocco preventivo e pulsante "Rifiuta tutto" equivalente |

---

## 6. Stato Google Business Profile (GBP) & Recensioni (leva commerciale)

- **Sede Giavera del Montello** (`SZ Serramenti di Scotton Mariano & C. S.n.c.`): **4,5 ★ (17 recensioni)**, categoria *Fornitore di finestre*, sito collegato (`szserramenti.it`). Buona reputazione qualitativa (clienti elogiano esperienza, consulenza, rapporto qualità/prezzo e post-vendita), ma volume recensioni basso rispetto ai competitor sponsorizzati su Treviso (*Piemmegi Serramenti*: 4,7 ★ / 128 recensioni; *Pedemontana Serramenti Srl*: 4,9 ★ / 103 recensioni).
- **Showroom Villorba** (`S.Z. Di Scotton Mariano & C. S.N.C.`): **3,2 ★ (5 recensioni)**, categoria errata (*Fornitore di porte per garage*), indirizzo tronco (`V. Roma`), **sito web assente**, nome incoerente con la sede principale. **Azione ad alto ROI:** uniformare NAP, correggere categoria in *Fornitore di finestre / Showroom serramenti*, aggiungere civico 170 e link al nuovo sito HTTPS.
