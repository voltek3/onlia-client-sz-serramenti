# Sitemap, Golden Slice Landing v2, SEO/GEO & Legal Italia — SZ Serramenti

**Cliente:** SZ Serramenti (`SZ di Scotton Mariano & C. S.n.c.`, P.IVA `01550170268`)
**Versione:** 2.0 (Revisione Gate B v2 — 2026-12-27) · **Redirect 301:** 60 regole coperte 100% da `02-brand-brief/redirects-301.csv`.

## 1. Sitemap Completa (14 URL)
- `/` — Landing Golden Slice (8 sezioni definitive)
- `/prodotti/serramenti-pvc` · `/prodotti/serramenti-alluminio` · `/prodotti/alluminio-legno` · `/prodotti/scuri-pvc` · `/prodotti/portoncini-blindati` · `/prodotti/portoni-garage`
- `/posaclima` · `/realizzazioni` · `/azienda` · `/showroom` · `/contatti` · `/privacy` · `/cookie-policy`
- *(Alias 301 da `redirects-301.csv`: `/preventivo` → `/contatti`, `/prodotti/finestre-pvc-alluminio` → `/#linee`)*

## 2. Ordine Definitivo delle 8 Sezioni della Landing (`/`) — Gate B v2

1. **Hero full-bleed (`#hero`):** header trasparente integrato, foto architettonica a tutto campo con scrim calibrato, H1 *«Serramenti su misura, posati a regola d’arte a Treviso.»*, breve sottotitolo concreto (zero *"30° anno"*), sola CTA primaria a parallelogramma 18° *«Richiedi sopralluogo»*. **Nessun numero di telefono accanto alla CTA, nessun micro-copy slop.**
2. **Sei linee tecniche (`#linee` — sfondo `#F5F3EE`):** subito dopo l’Hero. Su mobile: **Instagram Stories** full-viewport con 6 segmenti auto-avanzanti verso destra, didascalia in basso + tasto **"Altro"**, swipe e tap sx/dx. Su desktop: selettore pulito 6 linee senza alcuna barra gialla sul tab nero.
3. **Metodo SZ / PosaClima (`#metodo` — sfondo nero `#161A1D`):** subito dopo le 6 linee. **Disegno vettoriale tecnico del profilo a taglio termico** come leitmotiv visivo, con spiegazione chiara di taglio termico, tripla guarnizione, controtelaio isolato e posa qualificata PosaClima.
4. **Partner ufficiali & 11 Realtà B2B (`#partner` — sfondo `#F5F3EE`):** **Oknoplast Premium Partner su 2 tile (`col-span-2`)**, SPI / Dierre / PosaClima su 1 tile ciascuno, sfondi puliti trasparenti senza sovrapposizioni. Sotto: **marquee continuo da sinistra a destra** delle 11 aziende clienti reali (Electrolux, Hilti, Fassa Bortolo, Faram, Grigolin, Baldassar, Cometal, Mion, Scandiuzzi, Bit Fox, Bingo).
5. **Recensioni Google (`#recensioni` — sfondo `#FFFFFF`):** sempre visibili (`opacity: 1` SSR), 4,5 / 5 (17 recensioni Giavera) con recensioni reali verbatim (Alberto Dal Col, Greta Mazzochel), posizionate subito prima dello Showroom.
6. **Showroom / Due Sedi (`#sedi` — sfondo `#F5F3EE`):** 2 card affiancate pulite su desktop, foto reali senza tagli 18°, orari esatti verificati: **Giavera del Montello** (`Via Prà della Valle, 26` · `Lun–Ven 08:00–12:00 / 14:30–18:00`, Sabato chiuso · `0422 870488`) e **Showroom Villorba** (`Via Roma, 170` · `Mar–Ven 16:00–19:00 · Sab 10:00–12:00`, Lunedì chiuso · `0422 918879`).
7. **FAQ GEO (`#faq` — sfondo `#FFFFFF`):** 6 domande reali ad alta citabilità AI, **tutte chiuse di default** al primo render, apribili al clic, abbinate a JSON-LD `FAQPage`.
8. **Contatti & Footer Scenografico (`#contatti` — sfondo nero `#161A1D`):** **nessun form di contatto.** Solo **telefono (`0422 870488`, `0422 918879`) ed email (`info@szserramenti.it`) grandi e protagonisti**, minimo testo piccolo, e **footer scenografico** che riprende il **leitmotiv SVG del profilo a taglio termico** + dati legali obbligatori (`SZ di Scotton Mariano & C. S.n.c. · P.IVA 01550170268`, cookieless / NO iubenda).

## 3. SEO, GEO, JSON-LD & Legal Italia
- JSON-LD multi-sede (`HomeAndConstructionBusiness` per Giavera + Villorba con orari reali) + `FAQPage` e `llms.txt` invariati nella struttura dati verificata.
- **Legal Italia — NO iubenda:** architettura cookieless di default (font `.woff2` self-hosted, zero iframe terzi, analytics cookieless) o `vanilla-cookieconsent` v3 self-hosted gratuito solo se il cliente attiverà pixel marketing.

## Aggiornamento Struttura Landing — Gate B v3 (9 Sezioni)
1. **#hero** — Hero full-bleed pulito (H1 + sottotitolo + CTA 18°).
2. **#metodo** — Fascia scura #161A1D con 3 schede Metodo SZ / PosaClima (slider orizzontale scroll-snap su mobile, 3 colonne desktop; nessun disegno SVG).
3. **#linee** — Sei linee tecniche (mobile: IG Stories 100svh con tutto il testo già visibile, zero Altro, zero Scorri; desktop: selettore 6 tab senza barra gialla sul tab nero).
4. **#partner** — Solo griglia partner ufficiali (Oknoplast Premium Partner su 2 tile + SPI, Dierre, PosaClima).
5. **#recensioni** — Recensioni Google 4,5 / 5 sempre visibili (opacity: 1 SSR, stelle SVG inline, swipe orizzontale scroll-snap su mobile).
6. **#clienti-b2b** — Fascia nera #161A1D dedicata al marquee continuo L->R degli 11 clienti industriali/commerciali B2B (loghi 2x bianchi su trasparenza).
7. **#sedi** — Due Showroom Giavera del Montello & Villorba (mobile: selettore tab 50/50 sx/dx con switch animato; desktop: 2 card affiancate; orari white-space: nowrap).
8. **#faq** — FAQ GEO: 6 domande chiuse di default, 3 visibili al primo render + pulsante Vedi altro per mostrare le restanti 3.
9. **#contatti** — Footer scuro #161A1D con soli telefoni ed email protagonisti (zero form, zero disegno tecnico), dati societari e dialog centrati Privacy & Cookie Policy.
