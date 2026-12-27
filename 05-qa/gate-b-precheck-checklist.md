# Gate B — Pre-Check Visivo (Preview navigabile, bloccante)

Si esegue **prima** che l'Art Director consegni la preview navigabile (Golden Slice / Gate B) alla Regia (ONLIA CEO) e a Nicolò.
Regola: nessun difetto visivo, nessuna sovrapposizione accidentale e nessuna incoerenza di Design System deve mai arrivare a Nicolò. Se anche un solo punto bloccante (**B**) fallisce, la preview torna indietro all'Art Director con fix puntuali.

- **Preview verificata:** {{URL}}
- **Commit / deploy:** {{sha}}
- **Data:** {{AAAA-MM-GG}}
- **Eseguito da:** ONLIA QA & Evaluator
- **Esito Gate B:** {{PASS | FAIL}}

## Procedura obbligatoria
1. Apri la preview live con **Playwright** in un browser reale.
2. Cattura screenshot reali a **Mobile 390×844** e **Desktop 1440×900** (scroll 0%, 25%, 50%, 75%, 100% + full-page) e con `prefers-reduced-motion: reduce`.
3. Testa stati interattivi reali: hover desktop su pulsanti/link/card, apertura/chiusura FAQ, menu mobile, scroll delle sezioni showcase.
4. Ispeziona sia il DOM (bounding box, collisioni, overflow) sia **gli screenshot reali** (mai solo codice).

## Checklist bloccante Gate B
Legenda: **B** = bloccante (bocciatura automatica se FAIL).

| # | Controllo | Verifica (DOM + Playwright 390×844 e 1440×900) | B | Esito | Note |
|---|---|---|---|---|---|
| B.1 | **Zero sovrapposizioni** | Nessun testo sopra immagini/loghi se non intenzionale con scrim verificato WCAG AA (contrasto ≥ 4,5:1); nessuna collisione tra badge/caption e loghi partner; nessun elemento tagliato o in overflow orizzontale | B | {{}} | {{}} |
| B.2 | **Coerenza assoluta delle geometrie firma** | Se il Design System definisce una forma firma (es. taglio/parallelogramma 18°) solo per i pulsanti, **bocciatura automatica** per qualsiasi applicazione incoerente su foto, card o tab. Verifica sia lo stato mobile sia l'hover desktop (colore, testo, angoli, easing) | B | {{}} | {{}} |
| B.3 | **Pulizia asset & loghi** | Zero loghi con box bianco o sfondo sporco non integrato nel fondo della sezione; verifica della gerarchia visiva dei partner (es. partner principale su 2 tile quando previsto dal brief) | B | {{}} | {{}} |
| B.4 | **Anti-slop Hero & Mobile Viewport** | Zero micro-copy affollati/slop nell'hero (pillole inutili, badge ridondanti, righe di trust superflue); nessuna barra CTA sticky fissa in basso su mobile che mangia viewport (salvo esplicita richiesta di hard-conversion landing) | B | {{}} | {{}} |
| B.5 | **UX componenti** | FAQ chiuse di default ma chiaramente leggibili e apribili; sezioni showcase mobile progettate realmente mobile-first (es. Stories full-viewport quando richiesto); footer con carattere/leitmotiv coerente con il brand e non anonimo | B | {{}} | {{}} |

| B.6 | **Ritmo fotografico & Mobile vivo (non statico)** | Mai due sezioni full-photo consecutive (alternare pieno fotografico e respiro tipografico); su mobile 390px menu navigabile in alto a destra (mai sostituito da una sola CTA), niente muri verticali statici infiniti, ma esperienza tattile/movimento intenzionale (Stories con testo visibile senza "Altro"/"Scorri →", schede selezionabili sinistra/destra, FAQ 3 di default + "Vedi altro", zero disegni tecnici decorativi superflui) | B | {{}} | {{}} |

## Rilievi (se FAIL)
| # | Viewport | Cosa vedo | Perché danneggia | Correzione esatta |
|---|---|---|---|---|
| 1 | {{390×844 / 1440×900}} | {{}} | {{}} | {{}} |

Screenshot: `05-qa/screenshots/gate-b-iter-{{n}}/`
