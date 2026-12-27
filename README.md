# SZ Serramenti — Repository cliente ONLIA (export per revisione esterna)

> Export pulito e testuale del repository cliente **SZ Serramenti**, estratto dal commit `e14a764` (`e14a764c8b3dd4730c234dbfe9b0d41e18308488`, *"fix(04-site): Gate C Iter 3 — 5 targeted pitch improvements"*), cioè la versione verificata e live dello staging.
> Destinazione: `https://github.com/voltek3/onlia-client-sz-serramenti`. Pensato per un agente AI esterno o una persona che deve capire, verificare o valutare il progetto senza accesso al workspace ONLIA.

## 1. Il progetto

| Voce | Dettaglio |
|---|---|
| Cliente | **SZ Serramenti** — ragione sociale **SZ di Scotton Mariano & C. S.n.c.**, P.IVA **01550170268** |
| Sedi | Showroom di **Giavera del Montello (TV)** e **Villorba (TV)** |
| Sito attuale (PRIMA) | `http://www.szserramenti.it/` |
| Settore | Serramenti, finestre e porte in PVC / alluminio / alluminio-legno, portoncini blindati, portoni garage, scuri; posa certificata PosaClima; Premium Partner Oknoplast |
| Agenzia | **ONLIA** — pipeline end-to-end per siti da 10.000 € |
| Ruolo | **Progetto pilota** completo (Fasi 0–6) della pipeline ONLIA |
| Lingua | Italiano |

## 2. Stato attuale

- **Staging live:** https://sz-serramenti.vercel.app — deployato dal commit `e14a764` (deployment `dpl_DjR4Jt2XZGGEsZFq97TJzMWvcDjj`).
- **Gate C, Iterazione 3: PASS** (validato da ONLIA QA & Evaluator):
  - Lighthouse Home **Mobile**: Performance **96** · Accessibility **100** · Best Practices **100** (LCP 1,0 s, CLS 0)
  - Lighthouse Home **Desktop**: Performance **99** · Accessibility **100** · Best Practices **100** (TBT 0 ms)
  - Nota SEO staging: su `*.vercel.app` Lighthouse SEO risulta 69 solo per l'header intenzionale `X-Robots-Tag: noindex, nofollow` (vedi `04-site/src/proxy.ts` e `04-site/next.config.ts`); sul dominio di produzione questo header non viene applicato.
  - **axe-core WCAG AA: 0 violazioni**
  - **Gate 2 Anti-Slop: 9,12 / 10** (nessun criterio sotto 8,5)
- **Iterazione 4 in corso:** alcune rifiniture UX mobile sono attualmente in lavorazione in locale e verranno sincronizzate su questo repository solo dopo il superamento del QA. Questo export rappresenta quindi lo stato **Iterazione 3**.
- Lo staging `*.vercel.app` è volutamente non indicizzabile; non è il dominio di produzione.

## 3. Mappa delle cartelle

```
.
├── README.md                  ← questo file
├── CLIENT.md                  ← scheda cliente: dati, stato fasi, decisioni dei Gate, regole non negoziabili
├── .gitignore
├── 01-raw-scrape/
│   └── README.md              ← nota: lo scrape grezzo (~56 MB) di http://www.szserramenti.it/ è archiviato in locale nel workspace ONLIA
├── 02-brand-brief/
│   ├── brand-brief.md         ← brief di brand e contenuti verificati
│   ├── audit-prima.md         ← audit del sito PRIMA (7 aree) e confronto con i competitor
│   ├── manifest.json          ← fonte unica dei fatti utilizzabili nel sito (zero fatti inventati)
│   └── redirects-301.csv      ← mappa dei redirect 301 dal vecchio sito
├── 03-design-spec/
│   ├── art-direction-brief.md ← direzione artistica
│   ├── design-system.md       ← Design System completo (geometria, stati, ritmo chiaro/scuro, mobile-first)
│   ├── design-tokens.json, tokens.json
│   ├── sitemap-and-landing.md ← sitemap e struttura della landing / Home
│   ├── motion-spec.md, motion-spec.json
│   ├── asset-brief.md         ← brief asset per ONLIA Asset Studio
│   ├── design-board.html      ← board di design (HTML statico)
│   └── gate-b-preview/index.html ← landing Gate B approvata (HTML statico; immagini/font della preview non inclusi)
├── 04-site/                   ← sito Next.js completo
│   ├── README.md, package.json, package-lock.json, next.config.ts, tsconfig.json, postcss.config.mjs, next-env.d.ts
│   ├── src/                   ← app/ (pagine App Router, api/contatti, sitemap.ts, robots.ts), components/, data/, lib/, fonts/, proxy.ts
│   └── public/
│       ├── llms.txt           ← file GEO per motori generativi
│       └── media/             ← MEDIA_MANIFEST.md + loghi SVG (raster non inclusi, vedi §5)
└── 05-qa/
    ├── delivery-report.md
    ├── gate1-deterministic-checklist.md
    └── gate2-antislop-rubric.md
```

**Nota su `05-qa/`:** nel commit `e14a764` i tre file QA sono ancora i **modelli** con segnaposto `{{...}}`. Il Delivery Report compilato con gli esiti di Gate C è stato aggiornato in locale dopo il commit e non fa parte di questo snapshot; gli esiti verificati sono riportati nella §2 di questo README.

## 4. Stack tecnico

- **Next.js 16** (App Router, TypeScript, React 19), rendering statico dove possibile
- **Tailwind CSS v4** (`@tailwindcss/postcss`) sui token di `03-design-spec/`
- **GSAP + ScrollTrigger** per la motion di scroll, **Motion** per le transizioni UI, **Lenis** per lo smooth scroll
- **Three.js:** previsto dallo stack ONLIA solo come momento firma opzionale; in questo commit **non è una dipendenza** (nessun pacchetto `three`, 0 canvas WebGL secondo il QA)
- Font **self-hosted** con `next/font/local` (Switzer, Cabinet Grotesk, Fragment Mono) in `04-site/src/fonts/`
- SEO/GEO: metadata, canonical, JSON-LD (`Organization`, `HomeAndConstructionBusiness`, `FAQPage`), `sitemap.xml`, `robots.txt` (generato da `src/app/robots.ts`), `llms.txt`, 60 redirect 301
- **100% cookieless**: 0 cookie, 0 tracker, 0 richieste a terze parti, **NO iubenda**; Privacy e Cookie Policy in `/privacy` e `/cookie-policy`
- Deploy su **Vercel**

Per eseguire in locale: `cd 04-site && npm ci && npm run dev` (richiede i media raster, vedi sotto).

## 5. Cosa è stato escluso da questo export (e perché)

Export volutamente leggero e testuale, pensato per revisione e trasferimento:

| Escluso | Dove trovarlo |
|---|---|
| `01-raw-scrape/` completo (~56 MB: HTML, foto, loghi, catalogo PDF, screenshot del PRIMA) | Workspace ONLIA locale; sintesi in `01-raw-scrape/README.md` |
| Report Lighthouse grezzi `02-brand-brief/lighthouse/*.json` (~2 MB, audit del sito PRIMA) | Workspace ONLIA locale; sintesi in `02-brand-brief/audit-prima.md` |
| Screenshot di verifica Gate B in `03-design-spec/` e `05-qa/screenshots/` | Workspace ONLIA locale; il risultato visivo è visibile sullo staging live |
| Immagini raster di produzione (hero, linee prodotto, showroom, loghi partner e clienti B2B in PNG/WebP/AVIF) | **Servite live** da `https://sz-serramenti.vercel.app/media/...` e catalogate in [`04-site/public/media/MEDIA_MANIFEST.md`](04-site/public/media/MEDIA_MANIFEST.md) |
| `node_modules/`, `.next/`, `.vercel/`, `tsconfig.tsbuildinfo`, file di ambiente | Rigenerabili / mai versionati |

I loghi SVG (`logo-sz-*.svg`, `favicon.svg`) sono inclusi.

## 6. Standard aziendali ONLIA

Per organizzazione, ruoli dei bot, pipeline Fase 0–6, standard di design/anti-slop, checklist Gate B/C, SEO/GEO, requisiti legali italiani cookieless, skill, MCP e sistema di miglioramento continuo, fare riferimento al repository di Company Knowledge **[`voltek3/onlia-hq`](https://github.com/voltek3/onlia-hq)** (partire da `README.md` → `HANDOFF.md`; la scheda progetto è in `05-projects/`).

## 7. Privacy

Questo export contiene solo informazioni pubbliche dell'attività SZ Serramenti (sito, indirizzi degli showroom, contatti pubblici, P.IVA) e nessun segreto, token o credenziale.
