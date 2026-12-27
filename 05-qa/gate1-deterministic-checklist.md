# Gate 1 — Controlli deterministici (automatici, bloccanti)

Si esegue **prima** del Gate 2. Se un punto bloccante fallisce, il sito torna al Developer senza review visuale.
Regola: ciò che può verificare uno script non si affida a un giudizio.

- **Preview verificata:** {{URL}}
- **Commit:** {{sha}}
- **Data:** {{AAAA-MM-GG}}
- **Eseguito da:** {{}}
- **Esito Gate 1:** {{PASS | FAIL}}

Legenda: **B** = bloccante.

## 1. Aderenza al Design System
| # | Controllo | Come | B | Esito | Note |
|---|---|---|---|---|---|
| 1.1 | Nessun colore fuori da `design-tokens.json` | lint/grep su CSS, classi Tailwind e stili inline | B | {{}} | {{}} |
| 1.2 | Nessun font, dimensione o peso fuori dai token | lint/grep | B | {{}} | {{}} |
| 1.3 | Spaziature, raggi e ombre solo da token | lint/grep | B | {{}} | {{}} |
| 1.4 | Logo reale del cliente usato (non ricreato) | confronto con `02-brand-brief/manifest.json` | B | {{}} | {{}} |
| 1.5 | Durate e curve di motion coerenti con `motion-spec.json` | grep | | {{}} | {{}} |
| 1.6 | Massimo 1–2 momenti firma per pagina | ispezione | | {{}} | {{}} |

## 2. Performance e immagini (Core Web Vitals)
| # | Controllo | Soglia | B | Esito | Note |
|---|---|---|---|---|---|
| 2.1 | LCP (mobile) | ≤ 2,5 s | B | {{}} | {{}} |
| 2.2 | CLS | < 0,05 | B | {{}} | {{}} |
| 2.3 | INP | ≤ 200 ms | | {{}} | {{}} |
| 2.4 | Lighthouse Performance (mobile) | ≥ 90 | | {{}} | {{}} |
| 2.5 | Immagini AVIF/WebP, `width`/`height` o `aspect-ratio`, lazy sotto la piega, hero precaricata se LCP | — | B | {{}} | {{}} |
| 2.6 | Font self-hosted, `font-display: swap`, nessun font da CDN esterni | — | B | {{}} | {{}} |
| 2.7 | Zero errori in console e di rete; nessuno scroll orizzontale (desktop e mobile) | — | B | {{}} | {{}} |
| 2.8 | Effetti pesanti (WebGL, smooth scroll) testati su profilo mobile medio | — | | {{}} | {{}} |

## 3. Accessibilità WCAG 2.1 AA
| # | Controllo | Come | B | Esito | Note |
|---|---|---|---|---|---|
| 3.1 | Zero violazioni | `axe-core` (Playwright) su tutte le pagine, desktop e mobile | B | {{}} | {{}} |
| 3.2 | Lighthouse Accessibility | ≥ 95 | B | {{}} | {{}} |
| 3.3 | Contrasto testo ≥ 4,5:1; testo grande e componenti UI ≥ 3:1 | axe + verifica token | B | {{}} | {{}} |
| 3.4 | Navigazione completa da tastiera, ordine logico, skip link | test manuale con Tab | B | {{}} | {{}} |
| 3.5 | `:focus-visible` sempre visibile, mai rimosso | test manuale | B | {{}} | {{}} |
| 3.6 | Target tattili ≥ 44×44 px su mobile | misurazione | B | {{}} | {{}} |
| 3.7 | `alt` descrittivo sulle immagini significative, `alt=""` su quelle decorative | axe + ispezione | B | {{}} | {{}} |
| 3.8 | Un solo `h1` per pagina, gerarchia `h1 → h2 → h3` | script | B | {{}} | {{}} |
| 3.9 | `label` esplicite sui campi form, `aria-label` sui bottoni solo icona, landmark semantici | axe | B | {{}} | {{}} |
| 3.10 | `lang="it"` su `<html>` | script | B | {{}} | {{}} |
| 3.11 | `prefers-reduced-motion` rispettato | emulazione Playwright | B | {{}} | {{}} |

## 4. SEO tecnica, GEO (ricerca AI) e redirect
| # | Controllo | B | Esito | Note |
|---|---|---|---|---|
| 4.1 | `<title>` unico (50–60 caratteri) e meta description (140–160) per pagina | | {{}} | {{}} |
| 4.2 | Canonical, Open Graph e Twitter card con immagine 1200×630, favicon | | {{}} | {{}} |
| 4.3 | JSON-LD valido `LocalBusiness`/`Organization` con dati identici al manifest | B | {{}} | {{}} |
| 4.4 | `robots.txt` e `sitemap.xml` presenti e corretti (sitemap dichiarata in robots) | B | {{}} | {{}} |
| 4.4b | JSON-LD `FAQPage` presente e valido se la pagina ha FAQ | | {{}} | {{}} |
| 4.4c | **GEO:** `llms.txt` presente nella root, con descrizione del cliente, servizi, zone servite e link alle pagine chiave, solo fatti dal manifest | | {{}} | {{}} |
| 4.4d | **GEO:** contenuti chiave (chi è, servizi, zone, contatti) leggibili nell'HTML anche senza JavaScript | B | {{}} | {{}} |
| 4.5 | Ogni vecchio URL in `redirects-301.csv` risponde con 301 verso la nuova destinazione | B | {{}} | {{}} |
| 4.6 | Nessun link rotto interno o esterno | B | {{}} | {{}} |

## 5. Legal Italia
| # | Controllo | B | Esito | Note |
|---|---|---|---|---|
| 5.1 | **Ragione sociale** nel footer, identica al manifest | B | {{}} | {{}} |
| 5.2 | **Partita IVA** nel footer | B | {{}} | {{}} |
| 5.3 | **Sede legale** nel footer | B | {{}} | {{}} |
| 5.4 | **REA** (numero e ufficio) se società iscritta al Registro Imprese | B | {{}} | {{}} |
| 5.5 | **Capitale sociale** (e stato di liquidazione, se applicabile) per società di capitali (S.r.l., S.p.A., S.a.p.a.) | B | {{}} | {{}} |
| 5.6 | PEC se prevista / indicata dal cliente | | {{}} | {{}} |
| 5.7 | **Privacy Policy** presente e linkata nel footer (vanilla-cookieconsent (o cookieless) o equivalente), coerente con i dati raccolti dai form | B | {{}} | {{}} |
| 5.8 | **Cookie Policy** presente e linkata nel footer (vanilla-cookieconsent (o cookieless) o equivalente) | B | {{}} | {{}} |
| 5.9 | Banner cookie conforme alle Linee guida cookie del Garante: **rifiutare facile quanto accettare** (stesso livello, stesso peso visivo), nessuna prosecuzione dello scroll come consenso, link a preferenze | B | {{}} | {{}} |
| 5.10 | **Zero tracker prima del consenso**: nessun cookie non tecnico, analytics, pixel, mappe o video incorporati che traccino prima dell'accettazione | B | verifica con browser pulito, prima di interagire col banner | {{}} |
| 5.11 | Consenso revocabile in ogni momento (link "Preferenze cookie") | B | {{}} | {{}} |
| 5.12 | Form: informativa privacy linkata, consenso non preselezionato dove richiesto | B | {{}} | {{}} |
| 5.13 | Font, icone e script non caricati da terze parti che trasferiscono IP senza necessità | | {{}} | {{}} |

> Questa checklist è un controllo operativo, non una consulenza legale. In caso di dubbi sulla forma societaria o sugli obblighi, segnalare alla Regia.

## 6. Contenuti e fatti
| # | Controllo | B | Esito | Note |
|---|---|---|---|---|
| 6.1 | Nessun segnaposto `{{...}}`, lorem ipsum o testo di template | B | {{}} | {{}} |
| 6.2 | Ogni dato, numero, testimonianza riconducibile a `02-brand-brief/manifest.json` | B | {{}} | {{}} |
| 6.3 | NAP identico tra footer, pagina contatti, JSON-LD e Google Business Profile | B | {{}} | {{}} |
| 6.4 | Nessun refuso, link con parametri di test, date o "anni di attività" non aggiornati | | {{}} | {{}} |

## 7. Integrità visiva, geometrie firma e UX componenti (DOM + Playwright 390×844 e 1440×900)
Controlli bloccanti permanenti ONLIA (attivi sia al Gate B sia al Gate C).

| # | Controllo | Come | B | Esito | Note |
|---|---|---|---|---|---|
| 7.1 | **Zero sovrapposizioni:** nessun testo sopra immagini/loghi se non intenzionale con scrim verificato WCAG AA; nessuna collisione tra badge/caption e loghi partner | DOM bounding-box + screenshot Playwright 390×844 e 1440×900 | B | {{}} | {{}} |
| 7.2 | **Coerenza assoluta delle geometrie firma:** se il Design System assegna una forma (es. taglio/parallelogramma 18°) solo ai pulsanti, nessuna applicazione incoerente su foto, card o tab; stati mobile e hover desktop (colore, testo, angoli, easing) conformi | ispezione screenshot + hover reale desktop/mobile | B | {{}} | {{}} |
| 7.3 | **Pulizia asset & loghi:** nessun logo con box bianco o sfondo sporco non integrato; gerarchia visiva dei partner rispettata (es. partner principale su 2 tile) | ispezione screenshot 390×844 e 1440×900 | B | {{}} | {{}} |
| 7.4 | **Anti-slop Hero & Mobile Viewport:** nessun micro-copy affollato/slop nell'hero; nessuna barra CTA sticky fissa in basso su mobile che mangia viewport (salvo esplicita richiesta di hard-conversion landing) | ispezione above-the-fold mobile e desktop | B | {{}} | {{}} |
| 7.5 | **UX componenti:** FAQ chiuse di default ma chiaramente leggibili; sezioni showcase mobile progettate realmente mobile-first (es. Stories full-viewport quando richiesto); footer con carattere/leitmotiv e non anonimo | interazione Playwright + screenshot 390×844 e 1440×900 | B | {{}} | {{}} |

## Esito
- Bloccanti falliti: {{elenco}}
- Azioni per il Developer: {{elenco}}
