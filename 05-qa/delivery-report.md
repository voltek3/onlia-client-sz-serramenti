# Delivery Report — SZ Serramenti

- **Data:** 27 dicembre 2026, 15:55 (ora di Roma)
- **Preview:** https://sz-serramenti.vercel.app
- **Commit:** `c55b064` (`c55b0643f0583d6fbf7c2a7a18b6eb723cd285f1`, "fix(04-site): Gate C Iter 1 fixes (6 P0 + 3 P1)")
- **Deployment:** `dpl_F5CPmSMF8kXXdrkwNxzumV8CLvnh`
- **Stato Gate C (semaforo verde finale):** approvato — Iterazione 3
- **Commit corrente:** `e14a764` (`e14a764c8b3dd4730c234dbfe9b0d41e18308488`, "fix(04-site): Gate C Iter 3 — 5 targeted pitch improvements")
- **Deployment corrente:** `dpl_DjR4Jt2XZGGEsZFq97TJzMWvcDjj`
- **Verdetto:** PASS. Gate 1 = 100% PASS sui controlli di Iterazione 3. Gate 2 media ponderata 9,12/10, nessun criterio sotto 8,5.
- **Nota SEO staging:** su `*.vercel.app` Lighthouse SEO = 69 solo per l'audit intenzionale `is-crawlable` (`X-Robots-Tag: noindex, nofollow`). Tutti gli altri audit SEO sono PASS. Il dominio `szserramenti.it` / `www.szserramenti.it` non riceve questo header (vedi § Iterazione 3).

## 1. Brief
- Direzione: landing approvata Gate B v3, ritmo pieno fotografico / respiro tipografico.
- Ordine Home verificato: hero → metodo → linee (Stories) → partner → recensioni → clienti B2B → sedi/showroom → FAQ → contatti/footer.
- Screenshot Iterazione 2: `05-qa/screenshots/gate-c-iter2/` (53 file).

## 2. Gate 1 — deterministico

| Area | Esito | Note |
|---|---|---|
| Design System / fedeltà Gate B v3 | PASS | 9 sezioni nell'ordine approvato. Stories mobile 844 px = 100svh, senza "Altro" né "Scorri". Showroom desktop 50/50. FAQ: 6 totali, 3 visibili, 0 aperte, pulsante "Vedi altro". `skewX(-18deg)` solo sui pulsanti `.btn-sz` (computed `matrix(1, 0, -0.32492, 1, 0, 0)`). Font self-hosted Switzer / Cabinet Grotesk. 0 canvas. 0 form in Home. Header mobile: hamburger 44×44 in alto a destra. |
| Performance / Core Web Vitals | PASS | Vedi tabella Lighthouse. Soglie: Performance mobile ≥ 90, CLS ≤ 0,05, LCP ≤ 2,5 s. |
| WCAG AA | PASS | axe-core: 0 violazioni su 8 pagine × 2 viewport. Lighthouse Accessibility 100. Contrasto minimo misurato sui selettori P0-1: 9,2:1. Focus visibile `outline: solid 2px rgb(255, 228, 3)`. `prefers-reduced-motion: reduce`: 0 sezioni invisibili, 0 canvas. |
| SEO, GEO e redirect 301 | PASS | Lighthouse SEO 100. 1 H1 e `lang="it"` su tutte le pagine campionate. Title ≤ 59, description ≤ 159 su 15/15. Canonical presenti. JSON-LD Organization, HomeAndConstructionBusiness, FAQPage validi. Fatti NAP in HTML SSR. `robots.txt` 200, `sitemap.xml` 15 URL, `llms.txt` 200 con P.IVA. Redirect 301/308 → 200: **60/60**. URL inesistente: HTTP 404, H1 "Pagina non trovata." |
| Legal Italia | PASS | Footer: SZ di Scotton Mariano & C. S.n.c. · Via Prà della Valle, 26 – 31040 Giavera del Montello (TV) · P.IVA 01550170268. S.n.c.: REA/capitale non richiesti come per le società di capitali. Privacy `/privacy` e Cookie `/cookie-policy` cookieless. 0 cookie, 0 richieste terze parti, 0 iubenda, nessun banner necessario. Form `/contatti`: label su tutti i campi, checkbox privacy non preselezionata, link privacy presente. |
| Contenuti e fatti | PASS | Due sedi, telefoni 0422 870488 e 0422 918879, email, orari e valutazione 4,5/5 su 17 recensioni presenti in HTML. |

### Lighthouse (27/12/2026)

| Pagina | Profilo | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---|---|---|
| `/` | Mobile | 97 | 100 | 100 | 100 | 1,1 s | 0 | 190 ms |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0,6 s | 0,011 | 0 ms |
| `/prodotti/serramenti-pvc` | Mobile | 99 | 100 | 100 | 100 | 1,0 s | 0 | 110 ms |
| `/prodotti/serramenti-pvc` | Desktop | 99 | 100 | 100 | 100 | 0,9 s | 0 | 0 ms |

Lighthouse Accessibility: 0 audit `color-contrast` falliti su tutti e quattro i run.

### axe-core WCAG AA

| Pagina | Desktop 1440×900 | Mobile 390×844 |
|---|---|---|
| `/` | 0 | 0 |
| `/prodotti/serramenti-pvc` | 0 | 0 |
| `/posaclima` | 0 | 0 |
| `/azienda` | 0 | 0 |
| `/showroom` | 0 | 0 |
| `/contatti` | 0 | 0 |
| `/privacy` | 0 | 0 |
| `/cookie-policy` | 0 | 0 |

Serious 0, critical 0. `aria-hidden-focus` 0. `scrollable-region-focusable` 0.

## 3. Verifica puntuale 6 P0 + 3 P1

| ID | Esito | Evidenza |
|---|---|---|
| P0-1 Contrasto | RISOLTO | `.page-hero .sec-sub`, `.page-hero .sec-kicker`, `.footer-top .sec-kicker`: colore `rgb(181, 189, 196)` su `rgb(22, 26, 29)`, opacity 1, **9,2:1** su Home e pagine interne (`/prodotti/serramenti-pvc`, `/posaclima`, `/azienda`, `/contatti`, più showroom/privacy/cookie), desktop e mobile. 40 misure, minimo 9,2:1. |
| P0-2 Griglia partner | RISOLTO | Home e `/azienda`, desktop: Oknoplast `partner-tile--featured` **815×215** px; tile singole **397×215**. 397+20+397 = 814, quindi Oknoplast occupa 2 tile. Prima riga: Oknoplast + SPI. Seconda riga: Dierre + PosaClima. Lo slot vuoto in basso a destra è la stessa composizione della landing approvata Gate B v3 (`gate-b-v3/desktop-04-partner.png`), non un buco da regressione. |
| P0-3 Three.js / desktop | RISOLTO | 0 `<canvas>` in `#metodo` e su `/posaclima` (desktop e mobile). Nessun riferimento Three.js nell'HTML Home. Desktop Home Performance 100, TBT 0 ms. |
| P0-4 Drawer chiuso | RISOLTO | `#mobileDrawer` chiuso: `inert=true`, `aria-hidden="true"`, `visibility: hidden`; focusable interni con `tabindex="-1"`. Aperto: `inert=false`, `aria-hidden="false"`. axe: 0 `aria-hidden-focus`. |
| P0-5 Slider tastiera | RISOLTO | `#metodoSlider`: `tabindex="0"`, `role="region"`, `aria-label="I tre pilastri del Metodo SZ"`. `#reviewsSlider`: `tabindex="0"`, `role="region"`, `aria-label="Recensioni verificate clienti"`. axe: 0 `scrollable-region-focusable`. |
| P0-6 ScrollChoreography | RISOLTO | Nessun heading/kicker/sub con opacity < 0,99 a riposo. Lighthouse Accessibility 100, 0 `color-contrast`. |
| P1-7 Marquee B2B | RISOLTO | 11 loghi distinti `b2b-*.webp` (22 nodi con il duplicato del loop), desktop e mobile, al caricamento iniziale senza scroll: tutti `loading="eager"`, `complete=true`, `naturalWidth > 0` (146–772). |
| P1-8 Footer mobile | RISOLTO | A 390 px gli intervalli `08:00–12:00`, `14:30–18:00`, `16:00–19:00`, `10:00–12:00` sono `span.nowrap`, `white-space: nowrap`, altezza 14 px (una riga), larghezza 90 px. Screenshot: gli intervalli non si spezzano a metà. L'a capo cade tra l'etichetta del giorno e l'orario, oppure prima di "SAB". |
| P1-9 Metadata 15/15 | RISOLTO | Title massimo 59 caratteri (`/`), description massima 159 (`/prodotti/alluminio-legno`). 0 pagine oltre soglia. |

## 4. Anti-regressione

- Console error 0, pageerror 0, HTTP ≥ 400 0, overflow orizzontale 0, cookie 0, tracker terze parti 0, iubenda 0, su Home e sulle 7 pagine interne, desktop e mobile.
- Immagini rotte 0. Un'immagine lazy desktop `/media/linee/linea-alluminio-9x16.webp` risulta non completata perché è la variante mobile fuori uso su desktop; non è un logo B2B e non risulta rotta.
- Reduced motion: contenuto visibile, hero leggibile.
- Stories: tap cambia slide e il testo resta intero.

## 5. Gate 2 — punteggi

| Iterazione | Design 40% | Usability 30% | Creativity 20% | Content 10% | Totale | Esito |
|---|---:|---:|---:|---:|---:|---|
| 1 | — | — | — | — | — | modifiche richieste (6 P0 + 3 P1) |
| 2 | 9,1 | 9,1 | 9,0 | 9,2 | **9,09** | approvato |

Calcolo: 0,4×9,1 + 0,3×9,1 + 0,2×9,0 + 0,1×9,2 = 3,64 + 2,73 + 1,80 + 0,92 = 9,09.

- **Design 9,1.** Hero fotografica asimmetrica, tipografia Cabinet Grotesk / Switzer, giallo brand disciplinato, alternanza foto/editoriale rispettata. Griglia partner allineata alla landing approvata.
- **Usability 9,1.** Messaggio e CTA chiari in hero, menu mobile in alto a destra, Stories tattili, FAQ compatte, contatti grandi, focus giallo visibile.
- **Creativity 9,0.** Parallelogramma 18° sui pulsanti, Stories a tutta altezza, marquee B2B nero con loghi bianchi grandi. Non è un template generico; non introduce un gesto nuovo oltre la direzione approvata.
- **Content 9,2.** Testi specifici (Oknoplast Premium Partner, PosaClima, due sedi, orari, recensioni Google 4,5/5 su 17), foto reali di showroom e sede.

Nessuna bocciatura immediata della rubrica osservata sugli screenshot ispezionati.

## 6. Cosa è stato corretto rispetto all'Iterazione 1
- Contrasto kicker/sub su hero interne e footer portato a 9,2:1.
- Oknoplast di nuovo su 2 tile desktop.
- Rimosso il canvas Three.js; TBT desktop da critico a 0 ms.
- Drawer mobile chiuso reso `inert` e `aria-hidden`.
- Slider metodo e recensioni raggiungibili da tastiera.
- Heading non più a opacity 0,01 prima dello scroll.
- Loghi B2B eager e già decodificati al load.
- Orari footer mobile non spezzati.
- Title e description entro 60/160 su 15 pagine.

## 7. Punti aperti non bloccanti
- Nessun P0/P1 residuo.
- La pagina 404 è custom e risponde 404, ma riusa il `<title>` della Home. Non blocca il Gate.
- I pallini degli slider mobile misurano 4 px di altezza: il controllo principale resta swipe/tap e la regione è focalizzabile. Non era un difetto dell'Iterazione 1 e non è stato riaperto come blocco.

## 8. Screenshot chiave
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter2/home-desktop-top.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter2/home-desktop-sec-partner.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter2/page-pvc-desktop-top.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter2/home-mobile-footer.png`

---

# Iterazione 3 — Gate C

- **Data:** 27 dicembre 2026, sera (ora di Roma)
- **Preview:** https://sz-serramenti.vercel.app
- **Commit:** `e14a764` (`e14a764c8b3dd4730c234dbfe9b0d41e18308488`)
- **Deployment:** `dpl_DjR4Jt2XZGGEsZFq97TJzMWvcDjj`
- **Screenshot:** `05-qa/screenshots/gate-c-iter3/` (34 file)
- **Verdetto Iterazione 3:** PASS

## I. Cinque miglioramenti richiesti

| # | Richiesta | Esito | Evidenza |
|---|---|---|---|
| 1 | Storicità «dal 1983» in Hero e `#metodo` | PASS | SSR: «Attivi dal 1983, con oltre 40 anni di esperienza…» nel paragrafo hero, contrasto 15,79:1. Non è un titolo né un badge: l'Hero non si appesantisce. In `#metodo`, scheda 03/03 «Un unico referente a Treviso»: «Dal 1983 seguiamo rilievo misure…», contrasto 8,12:1. Su mobile la scheda 03 è raggiungibile con lo swipe dello slider (`home-mobile-metodo-1983.png`). |
| 2 | Form preventivo rapido in `#contatti` + appuntamento showroom | PASS | Sezione `#contatti` sfondo `rgb(22, 26, 29)` = `#161A1D`. Campi con label: NOME *, TELEFONO O EMAIL *, COMUNE *, TIPO DI RICHIESTA *, MESSAGGIO BREVE (FACOLTATIVO), checkbox privacy. Opzioni: Seleziona, **Appuntamento in showroom**, Sopralluogo e preventivo, Informazioni prodotti, Assistenza / Post-vendita. Checkbox privacy `checked=false`. Link «Privacy Policy» → `/privacy` HTTP 200. Label 12,54:1; input/select/textarea 13,93:1; link privacy nel form 13,63:1 (giallo `rgb(255, 228, 3)`); telefoni e `info@szserramenti.it` 17,51:1; bottone «Invia richiesta» 13,63:1. Overflow orizzontale 0 (scrollWidth 1440 e 390). |
| 3 | Header Home + drawer mobile | PASS | Header desktop: Prodotti (`/#linee`), Metodo & PosaClima (`/posaclima`), Realizzazioni, Chi Siamo (`/azienda`), Showroom, Contatti, CTA Contattaci (`/contatti`). Stesso set su `/posaclima`, `/showroom`, `/contatti`. Mobile: hamburger 44×44 in alto a destra. Drawer aperto: stesse 6 voci, nessuna numerazione 02–09, telefoni delle due sedi in fondo. Chiuso dopo l'apertura: `inert=true`, `aria-hidden="true"`, `visibility: hidden`, focusable interni `tabindex="-1"`. axe drawer aperto e chiuso: 0 violazioni, 0 `aria-hidden-focus`. |
| 4 | Staging `*.vercel.app` non indicizzabile | PASS | `curl -sI https://sz-serramenti.vercel.app` → `x-robots-tag: noindex, nofollow`. Stesso header su `/posaclima`, `/showroom`, `/contatti`, `/privacy`, `/llms.txt`. `04-site/src/proxy.ts` imposta l'header solo se `host` termina con `.vercel.app` (o contiene `.vercel.app:`). `szserramenti.it` e `www.szserramenti.it` non soddisfano la condizione, quindi restano indicizzabili. `robots.txt` resta `Allow: /` con sitemap sul dominio di produzione. |
| 5 | GEO/CRO: 8 comuni + Detrazioni/ENEA | PASS | Gli 8 comuni (Montebelluna, Conegliano, Castelfranco Veneto, Paese, Spresiano, Volpago del Montello, Nervesa della Battaglia, Mogliano Veneto) sono nell'HTML Home, nel JSON-LD (Organization/areaServed e FAQPage) e in `llms.txt`. Detrazioni fiscali, Bonus Casa e pratica ENEA sono nella risposta della 4ª FAQ («A cosa servono il taglio termico e la posa qualificata PosaClima?»), presente in SSR e JSON-LD, e nel testo del form. Non è una domanda FAQ dal titolo «Detrazioni», ma il contenuto è nella FAQ. Default: 3 FAQ visibili + pulsante «Vedi altro» (altezza 46 px). Zero occorrenze di REA o PEC nell'HTML delle pagine controllate e in `llms.txt`. `manifest.json`: REA e PEC `null`, non verificati. |

## II. Lighthouse su `/` — Iterazione 3

| Profilo | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---|---|---|
| Mobile | 96 | 100 | 100 | 69 | 1,0 s | 0 | 220 ms |
| Desktop | 99 | 100 | 100 | 69 | 0,8 s | 0,000045 | 0 ms |

SEO 69: unico audit SEO fallito = `is-crawlable`, causato da `X-Robots-Tag: noindex, nofollow` sullo staging. Audit SEO PASS: document-title, meta-description, http-status-code, link-text, crawlable-anchors, robots-txt, image-alt, hreflang, canonical. `structured-data` è manuale, non un fail.

Soglie Gate 1 rispettate: Performance mobile 96 ≥ 90, CLS 0 e 0,000045 ≤ 0,05, LCP ≤ 2,5 s, Accessibility 100, Best Practices 100.

## III. axe-core WCAG AA — Iterazione 3

| Pagina | Desktop 1440×900 | Mobile 390×844 |
|---|---|---|
| `/` | 0 | 0 (drawer chiuso) |
| `/` drawer aperto | — | 0 |
| `/posaclima` | 0 | 0 |
| `/showroom` | 0 | 0 |
| `/contatti` | 0 | 0 |

Serious 0, critical 0. Include il form `#contatti` e il drawer.

## IV. Anti-regressione

- Ordine sezioni Home invariato: `hero`, `metodo`, `linee`, `partner`, `recensioni`, `clienti-b2b`, `sedi`, `faq`, `contatti` (9).
- Stories mobile `#linee` altezza 844 px = 100svh. Testo della story intero, senza «Altro» né «Scorri».
- Nessuna sticky bar fissa in basso, desktop e mobile.
- 0 cookie, 0 richieste terze parti, 0 iubenda.
- 0 errori console, 0 pageerror, 0 HTTP ≥ 400 su Home e sulle pagine interne campionate.
- Overflow orizzontale 0.
- `prefers-reduced-motion: reduce`: 0 elementi testuali invisibili, desktop e mobile; 0 canvas.
- 1 H1, `lang="it"`.
- Redirect 301/308 → 200: 60/60 (ricontrollo).
- Footer legale invariato: SZ di Scotton Mariano & C. S.n.c., Via Prà della Valle 26, P.IVA 01550170268.

## V. Gate 2 Anti-Slop — Iterazione 3

| Criterio | Peso | Voto |
|---|---:|---:|
| Design | 40% | 9,1 |
| Usability | 30% | 9,2 |
| Creativity | 20% | 9,0 |
| Content | 10% | 9,2 |
| **Media ponderata** | | **9,12** |

Calcolo: 0,4×9,1 + 0,3×9,2 + 0,2×9,0 + 0,1×9,2 = 3,64 + 2,76 + 1,80 + 0,92 = 9,12. Nessun criterio sotto 8,5.

- **Design 9,1.** Hero fotografica invariata; «dal 1983» resta una riga di testo, non un badge. Form scuro coerente con la sezione contatti. Il drawer aperto lascia visibile a sinistra il logo dell'header e un secondo logo nel pannello: doppio marchio, non bloccante.
- **Usability 9,2.** Form rapido in Home, opzione appuntamento in showroom, menu e drawer allineati sulle stesse voci, FAQ ancora 3 + «Vedi altro», hamburger 44×44.
- **Creativity 9,0.** Direzione approvata mantenuta: Stories a tutta altezza, parallelogramma sui pulsanti, ritmo foto/editoriale.
- **Content 9,2.** Storicità, 8 comuni, detrazioni/ENEA senza promesse inventate, nessun REA/PEC inventato.

## VI. Punti non bloccanti

- Voce «Prodotti» punta a `/#linee` (sezione linee della Home), non a una pagina indice `/prodotti`. Le etichette richieste ci sono e il comportamento è uguale su Home e pagine interne.
- Drawer mobile: logo duplicato nella fascia sinistra. Nessuna numerazione 02–09.
- La FAQ Detrazioni/ENEA è la risposta della 4ª domanda, quindi compare dopo «Vedi altro». Il testo è comunque in HTML SSR.

## VII. Screenshot chiave Iterazione 3

- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter3/home-desktop-top.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter3/home-desktop-contatti-form.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter3/home-mobile-drawer.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter3/home-mobile-form.png`
- `/workspace/onlia-clients/sz-serramenti/05-qa/screenshots/gate-c-iter3/home-mobile-top.png`
