# Design System & Art Direction — SZ Serramenti (Gate B v2)

**Cliente:** SZ Serramenti (`SZ di Scotton Mariano & C. S.n.c.`, P.IVA `01550170268`)
**Versione:** 2.0 (Revisione Gate B v2 — 2026-12-27) · **Token:** `03-design-spec/tokens.json`

> **Regola permanente ONLIA:** ogni decisione di Design System e micro-interazione (geometria firma e dove è vietata, stato mobile vs hover desktop con curva di easing, colori di transizione, ritmo chiaro/scuro delle sezioni, formato mobile-first delle sezioni showcase e leitmotiv tecnico ricorrente) è definita e blindata qui PRIMA dello sviluppo.

---

## 1. Art Direction Brief & Concept

1. **Prodotto & Pubblico:** Produttore e posatore qualificato di serramenti (PVC, alluminio, alluminio-legno, scuri, blindati Dierre, portoni garage) per privati in ristrutturazione, geometri e aziende in provincia di Treviso.
2. **Carattere:** Architettonico, tecnico-artigianale, netto.
3. **Palette:** Chiaro warm stone (`#F5F3EE`) + bianco puro (`#FFFFFF`) alternati a nero profilo antracite (`#161A1D`); giallo segnale SZ (`#FFE403` con testo `#161A1D`) per CTA primarie; rosso logo (`#E5011F` / `#C2001A` AA) solo per micro-accenti calibrati.
4. **Tipografia Self-Hosted (`.woff2`):** `Cabinet Grotesk` (display) + `Switzer` (body) + `Fragment Mono` (dati tecnici, orari, telefoni, `tabular-nums`).
5. **Leitmotiv Tecnico Ricorrente:** Sezione vettoriale SVG blueprint del **profilo a taglio termico + nodo PosaClima**, presente sia nella Sez. 3 (*Metodo SZ / PosaClima*) sia nel **Footer scenografico** (Sez. 8).

**Concept sentence:** *«Ogni sezione si legge come una scheda tecnica architettonica d’officina: precisione costruttiva, ritmo netto chiaro/scuro e zero decorazione superflua.»*

---

## 2. Regola Blindata — Geometria Firma 18° (SOLO Pulsanti)

- **Forma:** parallelogramma inclinato di **18° verso destra su ENTRAMBI i lati** (sinistro e destro: `transform: skewX(-18deg)` con contro-skew `skewX(18deg)` sul label interno per mantenere la tipografia perfettamente verticale e nitida).
- **DOVE È AMMESSA:** **ESCLUSIVAMENTE sui pulsanti** (`a.btn-sz`, `button.btn-sz`).
- **DOVE È ASSOLUTAMENTE VIETATA:** **MAI** su fotografie, card, box sedi, tab delle 6 linee, tile partner, badge, container o sezioni. Ogni foto e card ha angoli retti netti (`0px`–`2px`).
- **Stato Mobile (`< 768px` / touch):** pulsanti già inclinati a `-18deg` di default, fondo `#FFE403`, testo `#161A1D` (contrasto 13.63:1 AAA).
- **Stato Hover Desktop (`@media (hover: hover) and (pointer: fine)`):** transizione fluida con curva curvilinea di accelerazione e decelerazione (`360ms cubic-bezier(0.22, 1, 0.36, 1)`):
  - Lo sfondo si carica di **nero (`#161A1D`)**
  - Il testo diventa **bianco (`#FFFFFF`)** (contrasto 17.51:1 AAA)
  - **Entrambi i lati diventano retti a 90°** (`transform: skewX(0deg)`, rettangolo pulito).
- **Barra sticky bottom mobile:** **VIETATA / RIMOSSA.** Nessuna barra fissa in basso su mobile deve sottrarre viewport.

---

## 3. Ritmo Chiaro / Scuro delle 8 Sezioni (Ordine Definitivo)

| # | Sezione | Sfondo | Regole Chiave |
|---|---|---|---|
| **1** | **Hero full-bleed** | Foto full-bleed + scrim scuro WCAG AA | Header trasparente integrato; solo H1 + sottotitolo concreto + CTA a parallelogramma 18°. **NO** numero di telefono vicino alla CTA; **NO** micro-copy slop. |
| **2** | **Sei linee tecniche** | Chiaro `#F5F3EE` | **Mobile (`<768px`):** formato **Instagram Stories** full-viewport (`min-h-[88svh]`) con barra progresso 6 segmenti in alto, didascalia in basso con scrim + pulsante `Altro` (espande/pausa timer), swipe + tap sx/dx. **Desktop:** selettore pulito 6 linee; **ZERO linea gialla sul tab nero**. |
| **3** | **Metodo SZ / PosaClima** | **Nero `#161A1D`** | Subito dopo le 6 linee. **Leitmotiv tecnico SVG blueprint del profilo a taglio termico** con callout (taglio termico, tripla guarnizione, controtelaio isolato, posa PosaClima). |
| **4** | **Partner & 11 Clienti B2B** | Chiaro `#F5F3EE` | **Oknoplast Premium Partner occupa 2 tile (`col-span-2`)**, gli altri partner 1 tile, sfondi trasparenti puliti, **zero sovrapposizioni**. Sotto: **11 realtà B2B in carousel/marquee continuo da sinistra a destra** (pausa hover, fallback statico reduced-motion). |
| **5** | **Recensioni Google** | Bianco `#FFFFFF` | **Always-visible** (`opacity: 1` SSR, zero dipendenza dallo scroll). 4,5 / 5 (17 recensioni Giavera) + testimonianze reali verbatim. |
| **6** | **Showroom / Due Sedi** | Chiaro `#F5F3EE` | **2 card affiancate** pulite su desktop, impilate su mobile. Foto reali senza tagli 18°. Orari esatti Giavera (`Lun–Ven 08:00–12:00 / 14:30–18:00`) e Villorba (`Mar–Ven 16:00–19:00 · Sab 10:00–12:00`). |
| **7** | **FAQ GEO** | Bianco `#FFFFFF` | Tutte **chiuse di default** al primo render (`<details>` senza `open`), chiaramente leggibili e apribili al clic. |
| **8** | **Contatti & Footer Scenografico** | **Nero `#161A1D`** | **ZERO form di contatto.** Solo **telefono ed email grandi e protagonisti** (`0422 870488`, `0422 918879`, `info@szserramenti.it`). Footer scenografico con **leitmotiv SVG profilo a taglio termico** + dati legali (`SZ di Scotton Mariano & C. S.n.c. · P.IVA 01550170268`, cookieless / NO iubenda). |

---

## 4. Palette & Matrice Contrasti WCAG 2.1 (Verificata)

| Coppia | Ratio | Livello | Uso |
|---|---|---|---|
| `#161A1D` su `#F5F3EE` | **15.79:1** | AAA | Body e titoli su canvas |
| `#161A1D` su `#FFFFFF` | **17.51:1** | AAA | Recensioni, FAQ, card |
| `#161A1D` su `#FFE403` | **13.63:1** | AAA | CTA default (parallelogramma 18°) |
| `#FFFFFF` su `#161A1D` | **17.51:1** | AAA | CTA hover desktop (rettangolo 90°) + sezioni scure |
| `#F5F3EE` su `#161A1D` | **15.79:1** | AAA | Metodo SZ / PosaClima e Footer |
| `#FFE403` su `#161A1D` | **13.63:1** | AAA | Highlight tecnici su sfondo nero |
| `#C2001A` su `#F5F3EE` | **5.72:1** | AA | Etichette rosse piccole su chiaro |

---

## Appendice — Rifiniture Pre-Check QA (Gate B v2)

- **Mobile Stories:** `.stories-mobile` è `height: 100svh; min-height: 100svh; max-height: none;` sotto 768px, così la sezione occupa l’intero viewport 390×844 senza far sbucare la sezione successiva.
- **Stelle recensioni:** le valutazioni usano 5 stelle **SVG inline** (`aria-hidden="true"` sulle SVG, `aria-label="5 stelle su 5"` sul contenitore). Non usare il carattere `★` in `Fragment Mono`, che non contiene quel glifo.
- **Orari sedi:** ogni fascia (`08:00–12:00`, `14:30–18:00`, `16:00–19:00`, `10:00–12:00`) è in `white-space: nowrap`.
- **Header CTA:** `Contattaci` ha `min-height: 44px`.
- **Link legali:** Privacy Policy e Cookie Policy aprono `<dialog>` dedicati con titolare `SZ di Scotton Mariano & C. S.n.c.`, P.IVA `01550170268` e architettura cookieless (NO iubenda). Non puntano a `#faq`.
- **Loghi B2B Mion e Bit Fox:** scontornati su alpha trasparente reale, senza piastra gialla/grigia e senza riquadro.

## Revisione Gate B v3 (27/12/2026 — Blindatura Definitiva)
- **Header mobile (< 1024px):** rimosso il bottone Contattaci; inserito pulsante menu hamburger 44x44px (aria-expanded, aria-controls=mobileDrawer, senza skew 18°) con drawer scuro #161A1D apribile (260ms cubic-bezier(0.22, 1, 0.36, 1)) verso tutte le 8 sezioni. Desktop (>= 1024px) mantiene navbar completa + CTA Contattaci (min-height: 44px).
- **Rimozione definitiva del disegno tecnico SVG / blueprint:** eliminato sia da #metodo sia dal footer #contatti.
- **Nuovo ordine delle 9 sezioni:** 1. Hero (#hero) -> 2. Metodo SZ (#metodo, #161A1D, 3 schede) -> 3. Sei linee (#linee, IG Stories 100svh su mobile) -> 4. Partner ufficiali (#partner, solo griglia partner) -> 5. Recensioni Google (#recensioni, opacity: 1 SSR) -> 6. Fascia NERA Marquee 11 realtà B2B (#clienti-b2b, #161A1D, loghi 2x bianchi) -> 7. Due Showroom (#sedi, tab 50/50 sx/dx su mobile) -> 8. FAQ GEO (#faq, 3 visibili chiuse + Vedi altro -> 6) -> 9. Contatti & Footer (#contatti, zero form, zero SVG blueprint).
- **Stories mobile (#linee):** height: 100svh, tutto il testo e i 3 punti tecnici visibili di default sopra scrim calibrato; eliminati Altro e Scorri.
- **Fascia B2B (#clienti-b2b):** loghi scontornati reali con filter: brightness(0) invert(1) (opacità 0.9, altezza 68px desktop / 54px mobile), zero riquadri o sfondi residui.
- **Policy legali:** dialog centrati (margin: auto; inset: 0; width: min(560px, calc(100vw - 32px))), copy naturale per il visitatore finale senza riferimenti interni.
