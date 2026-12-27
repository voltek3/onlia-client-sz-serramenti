# 04-site — Codice sorgente del sito

Qui il Developer costruisce il sito, **solo dopo il Gate B** (Design System + Landing + Motion approvati).
Input: `../CLIENT.md`, `../02-brand-brief/`, `../03-design-spec/`. Output: sito in preview + note di deploy per il QA.

## Asset e media
- `public/media/` è la cartella di output di **ONLIA Asset Studio**: foto reali ottimizzate/upscalate, visual e video coerenti col brand, sequenze WebP per lo scroll-scrub.
- Il Developer usa solo i file presenti in `public/media/` (o le foto curate di `../02-brand-brief/`); non scarica asset da fonti esterne non approvate.
- Ogni file in `public/media/` deve avere un nome descrittivo e, se immagine significativa, un `alt` coerente.

## Stack standard ONLIA
| Ambito | Scelta |
|---|---|
| Framework | **Next.js (App Router)**, TypeScript, rendering statico dove possibile |
| Stili | **Tailwind CSS** configurato sui token di `../03-design-spec/design-tokens.json` (CSS custom properties) |
| Animazioni | **GSAP + ScrollTrigger** per scroll e momenti firma; **Motion** per transizioni di stato UI; **Lenis** solo se previsto dalla motion spec |
| 3D | **three.js / React Three Fiber** solo se la motion spec lo prevede come momento firma, con fallback statico |
| Font | **Self-hosted** con `next/font/local` |
| Immagini | `next/image`, formati AVIF/WebP, `width`/`height` espliciti |
| Deploy | **Vercel** (preview per ogni iterazione, produzione solo dopo Gate C) |
| QA | `axe-core`, Lighthouse CI, Playwright (vedi `../05-qa/`) |

## Font
1. Scarica i file **woff2** dei font scelti in `design-tokens.json` e mettili in `src/fonts/` (o `app/fonts/`).
2. Verifica la **licenza** (OFL o licenza commerciale che consenta il self-hosting) e annotala in `design-tokens.json`.
3. Caricali con `next/font/local`, `display: "swap"`, esponendo le variabili `--font-display`, `--font-body`, `--font-mono`.
4. Solo i pesi necessari (di norma 2–3 per famiglia); subset latino.
5. **Mai** caricare font da Google Fonts via CDN o da altri servizi esterni (prestazioni e privacy).
6. Imposta un fallback con metriche simili per evitare layout shift.

## Convenzioni
- Componenti in `components/`, pagine in `app/`, asset ottimizzati in `public/` (media di Asset Studio in `public/media/`).
- Solo valori dai token: nessun colore, font, spaziatura, raggio o ombra fuori sistema.
- HTML semantico: `header`, `nav`, `main`, `footer`, un solo `h1` per pagina.
- Prima la struttura responsive senza motion; la motion si aggiunge dopo (il sito deve reggere senza animazioni).
- Ricomponi per ogni classe di schermo: verifica 360, 390, 768, 1024, 1280, 1440, 1920.
- `prefers-reduced-motion` rispettato ovunque.
- Cookie/consenso: nessuno script di tracciamento prima del consenso (vedi Gate 1).
- Redirect 301 da `../02-brand-brief/redirects-301.csv` configurati in `next.config`.
- SEO: title, description, canonical, Open Graph, JSON-LD `LocalBusiness`/`Organization` + `FAQPage` (se ci sono FAQ), `sitemap.xml`, `robots.txt`; GEO: `llms.txt`.
- Contenuti: solo fatti presenti in `../02-brand-brief/manifest.json`. Segnaposto `{{...}}` vietati in produzione.
- Nessun segreto nel repo: variabili in Vercel / `.env.local` (ignorato da git).

## Consegna al QA
- URL di preview Vercel: {{}}
- Commit: {{}}
- Note / deviazioni dalla spec (con motivo): {{}}
