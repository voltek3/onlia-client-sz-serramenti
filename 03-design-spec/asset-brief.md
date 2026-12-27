# Asset Brief per ONLIA Asset Studio — SZ Serramenti (Gate B v2)

**Cliente:** SZ Serramenti · **Versione:** 2.0 (2026-12-27) · **Hub:** `fal.ai` (`Nano Banana Pro`, `FLUX Pro 1.1 Ultra`, `Topaz Image Upscale`).

## 1. PRIORITÀ MASSIMA (BLOCCANTE) — Nuova Immagine Hero Full-Bleed via AI su `fal.ai`
- **Motivazione (feedback Nicolò Gate B):** l'immagine hero attuale proveniente dallo scrape (`realizzazioni18.jpg`) è qualitativamente insufficiente per un hero full-bleed da agenzia 10k€.
- **Richiesta:** generare / ricostruire su `fal.ai` (**FLUX Pro 1.1 Ultra** o **Nano Banana Pro**) un visual architettonico full-bleed ad altissima definizione (`2560×1440 px` desktop `16:9` + crop verticale `1080×1920 px` mobile `9:16`, output `.webp` + `.avif` in `04-site/public/media/hero/`).
- **Prompt art-directed:** *Architectural editorial photograph of a contemporary Italian villa in Veneto countryside at golden hour, expansive floor-to-ceiling matte anthracite aluminum thermal-break sliding glass windows opening onto a warm travertine stone terrace and manicured cypress garden, soft warm interior glow, ultra-crisp precision window frames and glass reflections, balanced negative space on the left third for clean typography, Shot on Hasselblad X2D 28mm, natural daylight, photorealistic, zero text, zero watermarks.*

## 2. Priorità 2 — Miglioramento Foto Showroom Villorba & Sede Giavera (`Due Sedi`)
- **Showroom Villorba:** partire da `01-raw-scrape/assets/photos/showroom/showroom4.jpg` e `showroom1.jpg` (1100×820) → **Nano Banana Pro** per rimuovere TV datata, bottiglie e fiori artificiali, modernizzare la luce in chiave architettonica calda + **Topaz Upscale 2x** (`1600×1067 px`, `3:2`, `.webp`).
- **Sede Giavera del Montello:** partire da `01-raw-scrape/assets/photos/realizzazioni/realizzazioni22.jpg` (1200×800) → **Topaz Upscale 2x + Nano Banana Pro color-grade** pulito e coerente con la palette warm stone (`1600×1067 px`, `3:2`, `.webp`), sostituibile se il cliente fornirà foto esterna dell’officina.

## 3. Priorità 3 — Vettorializzazione Logo SZ & Scontorno Partner / 11 B2B
- **Logo SZ (`logo.png`):** 4 SVG puliti (`logo-sz-color.svg`, `logo-sz-dark.svg`, `logo-sz-mono.svg`, `favicon.svg`).
- **Partner (4 + badge Oknoplast Premium):** `partner-oknoplast-premium.png` (occupa **2 tile** in Sez. 4), `partner-spi.png`, `partner-dierre.png`, `partner-posaclima.png` — tutti su **sfondo trasparente pulito** (SVG/PNG @2x, zero box bianchi).
- **11 Referenze B2B (`electrolux`, `hilti`, `fassa`, `faram`, `grigolin`, `baldassar`, `cometa`, `mion`, `scandiuzzi`, `bitfox`, `bingo`):** tutti trasparenti, normalizzati in altezza ottica per il **marquee continuo sinistra→destra**.

## 4. Priorità 4 — 6 Linee Prodotto (anche formato verticale 9:16 per Mobile IG Stories)
- Upscale Topaz 2x + rimozione watermark (`OKNOPLAST` / `SPI`) + color-grade uniforme caldo-architettonico sulle 6 linee (`Winergetic-Premium-Pasive.jpg`, `ambientata2_isol70_Q_spi1.jpg`, `SPI_Portafinestra_2ante_dettaglio2_trial901.jpg`, `lumiaquadra-big1.jpg`, `sentry3.jpg`, `main_freebox.jpg`), esportando sia `4:3` desktop (`1600×1200`) sia `9:16` verticale (`1080×1920`) per le **Instagram Stories mobile**.

## 5. Leitmotiv Tecnico — Sezione Profilo a Taglio Termico (SVG)
- Il disegno vettoriale tecnico del **profilo a taglio termico + nodo PosaClima** è definito in SVG puro ad alto contrasto (`#F5F3EE` + `#FFE403` su `#161A1D`) per **Sez. 3 (Metodo SZ)** e **Sez. 8 (Footer scenografico)** — nitidezza infinita su Retina e peso < 8 KB.

## Nota Gate B v3 — Asset B2B su Sfondo Nero
- Gli 11 loghi B2B (assets/b2b-*.webp) sono stati scontornati con canale alpha trasparente reale (inclusi Hilti senza box rosso, Bit Fox senza barra laterale e Mion senza piastra) per la resa monocromatica bianca (filter: brightness(0) invert(1), opacity 0.9) nella fascia nera #161A1D (#clienti-b2b) a dimensione 2x (68px desktop / 54px mobile).
- Eliminata qualsiasi illustrazione/blueprint SVG del profilo a taglio termico da #metodo e dal footer #contatti.
