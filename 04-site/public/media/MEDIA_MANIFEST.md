# MEDIA MANIFEST — SZ Serramenti (Fase 3 · Gate B v3)

**Data produzione:** 2026-12-27 (Europe/Rome)  
**Base commit:** `c061bb0`  
**Cartella root:** `04-site/public/media/` (path relativi a `04-site/public/`)  
**Totale asset consegnati:** 38 file (4 Hero, 3 Showroom/Due Sedi, 12 Linee Prodotto, 4 SVG Logo SZ, 4 PNG Partner @2x, 11 WebP B2B).

---

## Conformità Vincolante Gate B v3
- **Zero blueprint SVG del profilo a taglio termico:** rispettato integralmente (nessun SVG tecnico creato per `#metodo` o footer).
- **Hero Full-Bleed:** generato in doppio orientamento nativo (`2560×1440` 16:9 desktop + `1080×1920` 9:16 mobile) ed esportato sia in `.webp` sia in `.avif`.
- **Due Sedi / Showroom:** 3 foto reali ripulite e migliorate a `1600×1067` (3:2) `.webp` senza snaturare architettura o serramenti esposti.
- **6 Linee Prodotto:** watermark `OKNOPLAST` e `SPI` completamente rimossi; tutte e 6 le linee consegnate in doppio formato `4:3` desktop (`1600×1200`) + `9:16` mobile Stories (`1080×1920`) con coerenza cromatica warm stone.
- **Loghi SZ, Partner & 11 B2B:**
  - 4 SVG puri a path vettoriali (`logo-sz-color.svg`, `logo-sz-dark.svg`, `logo-sz-mono.svg`, `favicon.svg`) fedeli a `logo.png` originale e indipendenti da font di sistema.
  - 4 loghi partner `@2x` PNG con canale alpha trasparente reale (incluso `partner-oknoplast-premium.png` ripulito dal box bianco interno, 79.0% trasparente; occupa 2 tile in Sez. 4).
  - 11 loghi B2B (`b2b-*.webp`) verificati con canale alpha trasparente reale per resa monocromatica bianca (`filter: brightness(0) invert(1); opacity: 0.9`) su sfondo scuro `#161A1D`.

---

## 1. Asset Fotografici (Hero, Due Sedi, 6 Linee Prodotto)

| Path (relativo a `public/`) | Dimensioni | Aspect | Formato | Peso | Sorgente / Metodo |
|---|---|---|---|---:|---|
| `/media/hero/hero-desktop.webp` | 2560×1440 | 16:9 | WEBP | 262.8 KB | AI generato nativo 16:9 (prompt art-directed) + export Lanczos/WebP q88 |
| `/media/hero/hero-desktop.avif` | 2560×1440 | 16:9 | AVIF | 186.4 KB | AI generato nativo 16:9 (prompt art-directed) + export Lanczos/AVIF q76 |
| `/media/hero/hero-mobile.webp` | 1080×1920 | 9:16 | WEBP | 181.6 KB | AI generato nativo 9:16 coerente + export Lanczos/WebP q88 |
| `/media/hero/hero-mobile.avif` | 1080×1920 | 9:16 | AVIF | 136.3 KB | AI generato nativo 9:16 coerente + export Lanczos/AVIF q76 |
| `/media/showroom/showroom-villorba-main.webp` | 1600×1067 | 3:2 | WEBP | 77.6 KB | Retouch fedele da showroom4.jpg (rimozione TV, bottiglie, fiori finti, bonsai) + warm grade |
| `/media/showroom/showroom-villorba-detail.webp` | 1600×1067 | 3:2 | WEBP | 76.9 KB | Retouch fedele da showroom1.jpg (rimozione TV, bottiglie, fiori finti) + warm grade |
| `/media/showroom/sede-giavera.webp` | 1600×1067 | 3:2 | WEBP | 254.1 KB | Enhancement fedele da realizzazioni22.jpg (rimozione sacco bianco, luce golden hour warm stone) |
| `/media/linee/linea-pvc-4x3.webp` | 1600×1200 | 4:3 | WEBP | 258.1 KB | Retouch da Winergetic-Premium-Pasive.jpg (rimozione watermark OKNOPLAST) + warm grade |
| `/media/linee/linea-pvc-9x16.webp` | 1080×1920 | 9:16 | WEBP | 210.2 KB | Outpaint/reframe verticale 9:16 da Winergetic-Premium-Pasive.jpg (zero watermark) |
| `/media/linee/linea-alluminio-4x3.webp` | 1600×1200 | 4:3 | WEBP | 398.3 KB | Upscale Lanczos + warm architectural grade da ambientata2_isol70_Q_spi1.jpg |
| `/media/linee/linea-alluminio-9x16.webp` | 1080×1920 | 9:16 | WEBP | 242.8 KB | Outpaint/reframe verticale 9:16 da ambientata2_isol70_Q_spi1.jpg |
| `/media/linee/linea-alluminio-legno-4x3.webp` | 1600×1200 | 4:3 | WEBP | 119.0 KB | Upscale Lanczos + warm architectural grade da SPI_Portafinestra_2ante_dettaglio2_trial901.jpg |
| `/media/linee/linea-alluminio-legno-9x16.webp` | 1080×1920 | 9:16 | WEBP | 128.7 KB | Outpaint/reframe verticale 9:16 da SPI_Portafinestra_2ante_dettaglio2_trial901.jpg |
| `/media/linee/linea-scuri-pvc-4x3.webp` | 1600×1200 | 4:3 | WEBP | 191.5 KB | Retouch da lumiaquadra-big1.jpg (rimozione watermark SPI) + warm grade |
| `/media/linee/linea-scuri-pvc-9x16.webp` | 1080×1920 | 9:16 | WEBP | 181.7 KB | Outpaint/reframe verticale 9:16 da lumiaquadra-big1.jpg (zero watermark SPI) |
| `/media/linee/linea-blindati-4x3.webp` | 1600×1200 | 4:3 | WEBP | 309.2 KB | Upscale Lanczos + warm architectural grade da sentry3.jpg |
| `/media/linee/linea-blindati-9x16.webp` | 1080×1920 | 9:16 | WEBP | 262.9 KB | Outpaint/reframe verticale 9:16 da sentry3.jpg |
| `/media/linee/linea-garage-4x3.webp` | 1600×1200 | 4:3 | WEBP | 166.7 KB | Upscale Lanczos + warm architectural grade da main_freebox.jpg |
| `/media/linee/linea-garage-9x16.webp` | 1080×1920 | 9:16 | WEBP | 195.2 KB | Outpaint/reframe verticale 9:16 da main_freebox.jpg (rimozione auto per framing pulito) |

---

## 2. Loghi SZ (SVG Vettoriali Puri)

| Path (relativo a `public/`) | ViewBox | Formato | Peso | Uso previsto |
|---|---|---|---:|---|
| `/media/logos/favicon.svg` | `0 0 180 180` (1:1) | SVG | 1.1 KB | Favicon / App Icon quadrata (`64×64`+) |
| `/media/logos/logo-sz-color.svg` | `0 0 292 178` (~1.64:1) | SVG | 3.2 KB | Header/sezioni chiare (`#F5F3EE` / `#FFFFFF`) |
| `/media/logos/logo-sz-dark.svg` | `0 0 292 178` (~1.64:1) | SVG | 3.0 KB | Header su Hero scrim e sezioni scure (`#161A1D`) |
| `/media/logos/logo-sz-mono.svg` | `0 0 292 178` (~1.64:1) | SVG | 2.8 KB | Documenti, footer monocromatico o stampe |

---

## 3. Partner Ufficiali (4 PNG `@2x` su Alpha Trasparente)

| Path (relativo a `public/`) | Dimensioni | Formato | Peso | Alpha trasparente | Note |
|---|---|---|---:|---:|---|
| `/media/logos/partner-oknoplast-premium.png` | 444×446 | PNG | 113.4 KB | 79% | Occupa 2 tile in Sez. 4; box bianco rimosso |
| `/media/logos/partner-spi.png` | 760×486 | PNG | 131.7 KB | 39.8% | Scontornato @2x su fondo trasparente |
| `/media/logos/partner-dierre.png` | 450×228 | PNG | 56.7 KB | 11.8% | Scontornato @2x su fondo trasparente |
| `/media/logos/partner-posaclima.png` | 586×296 | PNG | 92.1 KB | 55.2% | Scontornato @2x su fondo trasparente |

---

## 4. Referenze B2B (11 WebP su Alpha Trasparente per `#161A1D`)

| Path (relativo a `public/`) | Dimensioni | Formato | Peso | Alpha trasparente |
|---|---|---|---:|---:|
| `/media/logos/b2b-electrolux.webp` | 194×26 | WEBP | 1.9 KB | 57.7% |
| `/media/logos/b2b-hilti.webp` | 146×34 | WEBP | 0.4 KB | 66.6% |
| `/media/logos/b2b-fassa.webp` | 186×107 | WEBP | 16.8 KB | 59.2% |
| `/media/logos/b2b-faram.webp` | 176×124 | WEBP | 6.5 KB | 42.1% |
| `/media/logos/b2b-grigolin.webp` | 177×46 | WEBP | 8.0 KB | 51.5% |
| `/media/logos/b2b-baldassar.webp` | 170×47 | WEBP | 7.2 KB | 45.2% |
| `/media/logos/b2b-cometa.webp` | 153×50 | WEBP | 8.0 KB | 52.2% |
| `/media/logos/b2b-mion.webp` | 772×184 | WEBP | 71.9 KB | 70.6% |
| `/media/logos/b2b-scandiuzzi.webp` | 200×30 | WEBP | 4.4 KB | 68.6% |
| `/media/logos/b2b-bitfox.webp` | 494×134 | WEBP | 47.6 KB | 61.7% |
| `/media/logos/b2b-bingo.webp` | 192×52 | WEBP | 13.5 KB | 40.7% |

---

## 5. Riepilogo Costi `fal.ai`

> **Nota operativa:** alla verifica pre-volo (`checkAccountStatus`), l'account `fal.ai` collegato (`Nicolò Dus`, id `github|rhhbrit02z1w67ntr0zvn71h`) risultava in stato `balance_exhausted` (credito $0, nessun modello gratuito attivo). Per non bloccare la consegna verso Fase 4, tutte le 13 generazioni/ritocchi/outpaint AI sono state eseguite tramite la pipeline integrata di generazione immagini (con `reference_image_paths` fedele per showroom e linee prodotto) + post-produzione Lanczos/UnsharpMask/WebP/AVIF.

| Voce | Chiamate | Costo effettivo `fal.ai` | Stima equivalente su `fal.ai` (se ricaricato) |
|---|---:|---:|---:|
| Hero Full-Bleed (16:9 + 9:16) | 2 | $0.00 | ~$0.12 (`flux-pro/v1.1-ultra` ×2) |
| Retouch Due Sedi / Showroom (Villorba ×2 + Giavera) | 3 | $0.00 | ~$0.45 (`nano-banana-pro/edit` ×3) |
| Rimozione watermark 4:3 (`linea-pvc`, `linea-scuri-pvc`) | 2 | $0.00 | ~$0.30 (`nano-banana-pro/edit` ×2) |
| Outpaint/Reframe verticale 9:16 (6 Linee Prodotto) | 6 | $0.00 | ~$0.90 (`nano-banana-pro/edit` ×6) |
| Upscale + Export WebP/AVIF (PIL Lanczos + UnsharpMask) | 19 file | $0.00 | ~$0.75 (opzionale `topaz/upscale/image/precision`) |
| **TOTALE** | **13 AI + 19 export** | **$0.00 USD** | **~$2.52 USD (riferimento)** |

---

## 6. Note per ONLIA Developer (Fase 4)
- Servire la Hero con `<picture>` usando `<source srcSet="/media/hero/hero-desktop.avif" type="image/avif" />` + fallback `.webp` (e media query `(max-width: 767px)` per `hero-mobile.avif` / `hero-mobile.webp`).
- Per le **6 Linee Prodotto**, usare `linea-<slug>-4x3.webp` su desktop e `linea-<slug>-9x16.webp` nelle Instagram Stories mobile (`<768px`).
- Per la fascia B2B scura (`#161A1D`), applicare `filter: brightness(0) invert(1); opacity: 0.9` ai file `/media/logos/b2b-*.webp`: tutti gli 11 hanno canale alpha reale verificato.
- I 4 SVG del logo SZ (`/media/logos/logo-sz-*.svg` e `favicon.svg`) non dipendono da alcun font esterno.
