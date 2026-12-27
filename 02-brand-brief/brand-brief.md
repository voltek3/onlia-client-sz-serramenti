# Brand Brief per ONLIA Art Director — SZ Serramenti

- **Cliente:** SZ Serramenti (`SZ di Scotton Mariano & C. S.n.c.`)
- **Territorio:** Giavera del Montello (sede operativa e produzione) + Villorba (showroom), Provincia di Treviso (TV)
- **Data:** 2026-12-26 · **Fonte dati:** `01-raw-scrape/` + `02-brand-brief/manifest.json`

---

## 1. Brand DNA (ancorato al logo reale)

- **Marchio da preservare (nessun rebrand richiesto):** parallelogramma giallo inclinato a destra (~18°–20°) con monogramma rosso `SZ`, filetto orizzontale e wordmark `SERRAMENTI` in sans-serif geometrico esteso nero.
- **Palette reale del logo (da calibrare con disciplina su superfici neutre calme):**
  - **Giallo segnale primario:** `#FFE403` — da usare per CTA primarie, badge chiave e micro-accenti (SEMPRE con testo nero/antracite `#111111`, mai testo bianco per WCAG AA/AAA).
  - **Rosso tecnico secondario:** `#E5011F` — da usare con parsimonia come accento strutturale/stato attivo/dettaglio di firma (evitando l'effetto "tutto rosso" del vecchio sito).
  - **Superfici neutre:** off-white caldo/pietra architettonica (es. `#F5F3EE` / `#FFFFFF`) e antracite profondo (`#14171A` / `#111111`) per creare contrasto da officina/showroom di alta precisione.
- **Tipografia:** sans-serif tecnica/architettonica (display geometrico o grottesco solido tipo *Archivo* / *Space Grotesk* + body leggibile tipo *DM Sans* / *Inter*). **Vietati font serif editoriali** che stonerebbero con il wordmark industriale.
- **Geometria firma UI:** richiamare sottilmente l'inclinazione e la nitidezza del parallelogramma `SZ` (es. angoli netti, accenti diagonali controllati o badge tecnici) con rigore architettonico.

---

## 2. Posizionamento, Target & Punti di Forza

- **Posizionamento:** produttore e installatore storico del trevigiano che unisce **produzione/officina propria** (Giavera del Montello), **marchi leader certificati** (Oknoplast Premium Partner, SPI Finestre, Dierre) e **posa qualificata PosaClima**, con uno **showroom dedicato a Villorba** per toccare con mano materiali e finiture.
- **Target primario:**
  1. **Privati in ristrutturazione o nuova costruzione** in provincia di Treviso (cercano comfort termo-acustico, sicurezza antieffrazione, zero pensieri sul cantiere e referente unico post-vendita).
  2. **Geometri, architetti e imprese/aziende B2B** (cercano un partner affidabile per facciate continue, alluminio, blindati e forniture strutturate — dimostrato dalle 11 referenze industriali reali).
- **Proof points verificati (zero invenzioni):**
  - **Premium Partner Oknoplast** + partner ufficiali **SPI Finestre e Persiane** e **Dierre**.
  - **Posa qualificata PosaClima**.
  - **11 referenze B2B reali:** Electrolux, Hilti, Fassa Bortolo, Faram, Grigolin, Baldassar, Cometal, Mion, Scandiuzzi, Bit Fox, Bingo.
  - **4,5 ★ su Google (Giavera, 17 recensioni)** con elogi ricorrenti su consulenza, qualità/prezzo e assistenza post-montaggio.
  - **Due sedi fisiche nel trevigiano:** produzione a Giavera del Montello + showroom a Villorba.

---

## 3. Audit Fotografico & GAP da segnalare a ONLIA Asset Studio

### Asset reali scaricati (`01-raw-scrape/assets/`)
- **Loghi (6 file):** `logo.png` (300×182 px raster opaco), `logo-spi.png`, `oknoplast.png`, `premium-partner-oknoplast.jpg`, `dierre.jpg`, `favicon.ico` + `posaclima.jpg` (300×300) + 11 loghi referenze B2B (240×180 px JPEG).
- **Showroom (11 foto reali):** `showroom1.jpg` … `showroom11.jpg`, tutte **1100×820 px** (buona base documentaria, ma illuminazione datata anni 2015 e compressione JPEG media).
- **Realizzazioni (49 foto reali):** 27 file a **1200×800 px** (es. `realizzazioni3/4/8/10/15/18/20/22/25/26/29.jpg`) + 22 file tra 521 px e 999 px.
- **Prodotti & Hero (265 foto):** 4 hero slider `1129×800` (foto catalogo Oknoplast: `Squareline2.jpg`, `Winergetic-Premium-Pasive.jpg`, `HST_a_scomparsa_.jpg`, `Ekosol.jpg`) + 243 immagini schede prodotto (molte piccole `<800px` o datate 2015–2016).

### ⚠️ GAP CRITICI da assegnare a ONLIA Asset Studio
1. **Vettorializzazione Logo SZ (`ALTA PRIORITÀ`):** `logo.png` è solo 300×182 px su sfondo bianco opaco con artefatti JPEG. Asset Studio deve produrre `logo-sz-color.svg` (sfondo trasparente, `#FFE403` + `#E5011F` + `#111111`), `logo-sz-dark.svg` (per footer/sfondi scuri) e `favicon.svg`.
2. **Pulizia loghi Partner & Referenze B2B:** i 11 loghi B2B (`240×180` JPEG) e i loghi partner (`oknoplast`, `dierre`, `spi`, `posaclima`) hanno fondi bianchi e altezze incoerenti -> servono PNG/SVG puliti monocromatici o normalizzati su box coerenti.
3. **Hero Visual ad altissima risoluzione (≥ 1920px):** le 4 foto hero del vecchio sito sono `1129×800 px` (risoluzione insufficiente per display Retina 1440/1920px). Servono visual architettonici ad alta definizione (o upscaling/art-direction mirata) per Hero e le 6 linee prodotto.
4. **Foto reali MANCANTI del tutto:**
   - Nessuna foto dell'**esterno/officina di Giavera del Montello**.
   - Nessuna foto dell'**esterno/insegna dello Showroom di Villorba**.
   - Nessuna foto del **team / posatori al lavoro** (posa PosaClima).
   - Foto showroom esistenti (`showroom1–11`) necessitano color-grading/upscaling per non sfigurare in un layout contemporaneo.

---

## 4. Analisi Riferimento Secondario v4 (`https://sz-serramenti-anteprima.vercel.app`)

Ispezionata via Playwright (Desktop 1440×900) **dopo** il completamento dello scrape del sito originale.

### ✅ Cosa CONSERVARE ed ELEVARE della v4
- **Struttura e ritmo della pagina (6.451 px, 8 sezioni pulite):** Hero split → Fascia Partner & Referenze B2B → Selettore interattivo *6 linee tecniche* → Recensioni Google → Sezione scura *Metodo SZ / PosaClima* → *Due sedi (Giavera + Villorba)* → *FAQ a fisarmonica* → *Form Sopralluogo in 30 secondi* → Footer scuro.
- **Calibrazione cromatica:** sfondo off-white caldo (`#F5F3EE`), testo antracite (`#161A1D`), fascia scura per il metodo PosaClima, giallo `#FFE403` usato con disciplina su CTA primarie con testo nero.
- **Pairing tipografico:** `Archivo` (display tecnico) + `DM Sans` (body) — pienamente coerente con il DNA del logo SZ.
- **Architettura orientata alla conversione:** telefono cliccabile in header (`0422 870488`), CTA "Sopralluogo" chiara, FAQ orientate a GEO/SEO.

### 🔧 Errori / Gap della v4 da CORREGGERE nella nuova build ufficiale
1. **Orari sbagliati sulla v4 (corretto grazie allo scrape reale!):**
   - Giavera: la v4 mostra `14:00 – 18:00`, ma il sito originale indica **`14:30 – 18:00`**.
   - Villorba: la v4 mostra `15:00 – 19:00` e `Sabato 10:00 – 12:30`, ma il sito originale e GBP indicano **`16:00 – 19:00`** e **`Sabato 10:00 – 12:00`**.
2. **Immagini mancanti / placeholder vuoti nella v4:** nella sezione *Due sedi* i due box immagine sopra le card Giavera e Villorba risultano **vuoti** nello screenshot (`v4-desktop.png`), e la sezione *Recensioni* appare come banda scura vuota prima dello scroll-reveal (violerebbe Gate 2 di `build-10k-site`: il sito deve essere leggibile anche senza animazioni!).
3. **Assenza delle realizzazioni reali:** la v4 non valorizza le **27+ foto reali di cantieri** (`01-raw-scrape/assets/photos/realizzazioni/`) e le foto reali dello showroom di Villorba.
4. **Banner cookie & Privacy:** la v4 mostra un banner cookie; nella build ufficiale ONLIA **NO iubenda**: adottare approccio **cookieless** (preferito, zero cookie di terze parti, nessun banner invasivo) oppure `vanilla-cookieconsent` self-hosted solo se strettamente necessario, con Privacy Policy GDPR completa.
5. **Anzianità aziendale:** la v4 scrive *"Da oltre 30 anni"* riprendendo il vecchio sito del 2015–2016; verificare l'anno di fondazione esatto con il cliente prima di pubblicare.
