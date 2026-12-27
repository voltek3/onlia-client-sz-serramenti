# CLIENT.md — Mappa del progetto cliente ONLIA

> Leggi questo file per primo, in ogni fase. È una mappa, non un manuale: dice dove sta ogni cosa,
> chi la produce, chi la legge e quale approvazione serve per andare avanti.

## 1. Scheda cliente

| Campo | Valore |
|---|---|
| Cliente / ragione sociale | **SZ Serramenti** (`SZ di Scotton Mariano & C. S.n.c.`, P.IVA `01550170268`) |
| Settore | Produzione, fornitura e posa qualificata serramenti, infissi, scuri, blindati e portoni garage (Treviso) |
| Sito attuale | `http://www.szserramenti.it/` *(HTTPS non valido — certificato condiviso Aruba scaduto il 28/05/2026)* |
| Riferimento secondario (v4) | `https://sz-serramenti-anteprima.vercel.app` |
| Repo locale | `/workspace/onlia-clients/sz-serramenti/` |
| Fase corrente | **Fase 2 (Art Direction & Design Spec) = DONE** → in attesa Gate B (prossima fase: ONLIA Asset Studio + ONLIA Developer) |
| Ultimo aggiornamento | **2026-12-26** |

## 2. Baseline "PRIMA" (`http://www.szserramenti.it/` — 2026-12-26)

| Metrica | Mobile | Desktop |
|---|---|---|
| Lighthouse Performance | **32 / 100** | **39 / 100** |
| Lighthouse Accessibility | **74 / 100** | **68 / 100** |
| Lighthouse Best Practices | **74 / 100** | **74 / 100** |
| Lighthouse SEO | **75 / 100** | **75 / 100** |
| FCP / LCP / CLS | 3,8 s · **21,1 s** · **0,486** | 1,4 s · **5,1 s** · **2,397** |
| TBT / SI / TTFB | 300 ms · 9,5 s · 620 ms | 40 ms · 3,7 s · 680 ms |
| Peso pagina | 8.736 KiB (~8,5 MB) | 8.739 KiB (~8,5 MB) |
| HTTPS / SSL | ❌ Assente (`webx.aruba.it` scaduto 2026-05-28) | ❌ Assente |
| SEO / GEO | `sitemap.xml` 404 · `llms.txt` 404 · 0 JSON-LD · 0 meta description · `<h1>` home assente | — |
| Legal Italia | Privacy pre-GDPR (D.Lgs. 196/2003) · Cookie banner consenso implicito non conforme (**NO iubenda**: cookieless o `vanilla-cookieconsent` self-hosted) | — |
| GBP / Recensioni | Giavera: **4,5 ★ (17 rec.)** · Villorba: **3,2 ★ (5 rec., categoria errata, sito assente)** | — |

## 3. Le 5 cartelle e inventario file salvati (Fase 1)

| Cartella | Stato | Contenuto salvato | Prodotta da | Letta da |
|---|---|---|---|---|
| [`01-raw-scrape/`](01-raw-scrape/README.md) | ✅ **DONE** | `site-map.json` (61 URL unici), `content-inventory.md`, `brand-identity.md`, `keep-cut-rewrite.md`, `screenshots/` (5 full-page PNG: home desktop/mobile, showroom, realizzazioni, preventivi), `assets/` (334 immagini verificate: 6 loghi, 11 showroom, 49 realizzazioni, 22 hero/referenze, 243 prodotti, 1 agenzia + 69 snapshot HTML + `Catalogo-giugno-2016-light.pdf`) | ONLIA Lead & Intel | Art Director, Asset Studio |
| [`02-brand-brief/`](02-brand-brief/manifest.json) | ✅ **DONE** | `audit-prima.md`, `brand-brief.md`, `manifest.json`, `redirects-301.csv` (60 regole 301), `lighthouse/mobile.json`, `lighthouse/desktop.json` | ONLIA Lead & Intel | Art Director, Asset Studio, Developer, QA |
| [`03-design-spec/`](03-design-spec/design-system.md) | ✅ **DONE** | `design-system.md`, `tokens.json`, `sitemap-and-landing.md`, `motion-spec.md`, `motion-spec.json`, `asset-brief.md`, `design-board.html`, `preview-design-system.png`, `preview-landing-wireframe.png` (font self-hosted: Cabinet Grotesk + Switzer via Fontshare FFL, Fragment Mono via Google OFL) | ONLIA Art Director | Asset Studio, Developer, QA |
| [`04-site/`](04-site/README.md) | ⏳ Da fare | Codice sorgente del sito (Next.js App Router) e media in `04-site/public/media/` | Developer / Asset Studio | QA |
| [`05-qa/`](05-qa/gate1-deterministic-checklist.md) | ⏳ Da fare | Gate 1 deterministico, Gate 2 rubrica anti-slop, report di consegna | QA / Evaluator | Regia |

## 4. I 3 punti di approvazione umana (Regia / Nicolò)

| Gate | Quando | Cosa si approva | Stato | Data | Note |
|---|---|---|---|---|---|
| **A — Lead Go/No-Go** | Dopo Fase 1 (Lead & Intel) | Si lavora su questo lead + lancio Art Director / Asset Studio? | ✅ **approvato** | 2026-12-26 | Approvato da Nicolò con fix obbligatori integrati in Fase 2 (orari Giavera/Villorba, foto reali Due Sedi, Recensioni always-visible, rimozione "30° anno", NO iubenda) |
| **B — Design System + Landing + Motion** | Prima che parta lo sviluppo | `03-design-spec/` completo + preview live `https://sz-serramenti-gate-b.vercel.app` (Gate B v2) | **in attesa** | 2026-12-27 | Revisione Gate B v2 completata e verificata (390×844 e 1440×900): pronta per Pre-Check QA & Nicolò |
| **C — Semaforo verde finale** | Dopo Gate 1 e Gate 2 superati | Pubblicazione / consegna al cliente | in attesa | — | — |

## 5. Regole non negoziabili

1. **Zero fatti inventati.** Ogni dato, numero, indirizzo, P.IVA, testimonianza o caso studio deve risalire a `01-raw-scrape/`, `02-brand-brief/manifest.json` o indicazione esplicita di Nicolò.
2. **Il grezzo non si tocca.** `01-raw-scrape/` è sola lettura dopo lo scraping; le selezioni stanno in `02-brand-brief/`.
3. **Il brand del cliente resta.** Logo reale (`#FFE403` giallo, `#E5011F` rosso, `#111111` nero, geometria inclinata), nessun rebrand non richiesto.
4. **Standard Cookie ONLIA (NO iubenda):** approccio cookieless di default oppure `vanilla-cookieconsent` self-hosted.

### Revisione Gate B v3 (27/12/2026)
- Applicati tutti i 9 punti Gate B v3 + interazioni tattili mobile-first (390x844 e 1440x900): menu hamburger + drawer mobile, nuovo ordine a 9 sezioni, rimozione disegni SVG taglio termico, Stories 100svh con testo completo senza Altro/Scorri, fascia nera #clienti-b2b con loghi 2x bianchi, tab 50/50 Showroom su mobile, FAQ 3->6 Vedi altro, slider scroll-snap su Metodo SZ e Recensioni.
- Preview live aggiornata su https://sz-serramenti-gate-b.vercel.app (deployment dpl_3z7k6mNPEAcaqnjyn97phmsqwF9o).
