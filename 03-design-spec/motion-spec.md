# Motion Spec — SZ Serramenti (Gate B v2)

**Archetipo ONLIA:** `architectural-crisp` · **Schema macchina:** `03-design-spec/motion-spec.json`

## 1. Pulsante Firma (Mobile vs Hover Desktop)
- **Mobile (default):** parallelogramma inclinato a `-18deg` su entrambi i lati (`skewX(-18deg)`), testo contro-inclinato (`skewX(18deg)`), fondo `#FFE403`, testo `#161A1D`.
- **Desktop Hover (`@media (hover: hover) and (pointer: fine)`):**
  - **Durata & Curva:** `360ms cubic-bezier(0.22, 1, 0.36, 1)` (accelerazione iniziale netta + decelerazione morbida).
  - **Trasformazione:** `transform: skewX(0deg)` (entrambi gli angoli diventano retti a 90°), `background-color: #161A1D`, `color: #FFFFFF`.
  - **Press (`:active`):** `scale(0.97)` in `120ms`.

## 2. Sez. 2 Mobile — Instagram Stories (6 Linee Tecniche)
- Attivo sotto `768px`: contenitore full-viewport (`min-h-[88svh]`) con immagine full-bleed.
- **Progress bar superiore:** 6 segmenti paralleli; il segmento attivo avanza linearmente (`5.5s`) da sinistra verso destra, passando automaticamente alla linea successiva verso destra.
- **Interazione:** tap sul terzo sinistro → slide precedente; tap sui due terzi destri → slide successiva; swipe orizzontale touch (`threshold 40px`); pulsante **"Altro"** sulla didascalia in basso espande i dettagli tecnici e mette in **pausa** il timer finché rimane aperto.
- **Reduced motion:** disattiva l'avanzamento automatico lasciando navigazione manuale a tap/swipe/pulsanti.

## 3. Sez. 4 — Marquee 11 Realtà Industriali B2B
- Scorrimento continuo lineare **da sinistra a destra** (`translateX(-50%)` → `translateX(0%)`, durata `32s linear infinite`).
- Pausa immediata su `:hover` / `:focus-within`.
- Con `prefers-reduced-motion: reduce`: animazione fermata e griglia statica leggibile.

## 4. Sezioni Always-Visible & Anti-Regressione
- **Hero, Recensioni Google (Sez. 5), Contatti/Footer (Sez. 8):** sempre `opacity: 1` dal primo render SSR, nessuna dipendenza da ScrollTrigger.
- **FAQ GEO (Sez. 7):** tutte **chiuse di default**, apertura pulita al clic.
- **Solo proprietà GPU:** `transform`, `opacity`, `clip-path`. Mai `transition: all`. **Lenis e WebGL disattivati** per Mobile Perf ≥ 90 e CLS < 0,05.

## Aggiornamento Motion Mobile-First — Gate B v3
- **Drawer Mobile (#mobileDrawer):** slide-in da destra + fade su GPU (transform, opacity, 260ms cubic-bezier(0.22, 1, 0.36, 1)), chiusura su x, backdrop, Escape e clic sui link di sezione.
- **Metodo SZ (#metodoSlider) & Recensioni (#reviewsSlider) su mobile (< 768px):** caroselli orizzontali tattili con scroll-snap-type: x mandatory, card 84vw con anteprima della card successiva a destra e pillole indicatrici sincronizzate allo scroll (opacity: 1 SSR garantito).
- **Stories Mobile (#storiesMobile):** transizione cross-fade + micro-slide (transform, opacity, 260ms cubic-bezier(0.22, 1, 0.36, 1)) su tap sinistra/destra e swipe touch, barra di avanzamento a 6 segmenti in alto (5500ms).
- **Showroom Mobile (.sedi-tabs):** switch animato (240ms cubic-bezier(0.22, 1, 0.36, 1), translateX(10px -> 0) + opacity) tra Giavera del Montello e Showroom Villorba.
- **Marquee B2B (#clienti-b2b):** scorrimento continuo L->R (34s linear infinite), pausa su hover, fallback statico centrato con prefers-reduced-motion: reduce.
- **Accessibilità:** tutte le animazioni e transizioni si azzerano con prefers-reduced-motion: reduce.
