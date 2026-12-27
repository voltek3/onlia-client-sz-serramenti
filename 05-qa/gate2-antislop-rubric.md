# Gate 2 — Rubrica anti-slop (Evaluator indipendente)

Si esegue **solo dopo** che il Gate 1 è PASS.
L'Evaluator è un agente **separato dal Developer**, con contesto pulito: legge `../CLIENT.md`, `../03-design-spec/` e questa rubrica, poi guarda il sito vero in un browser.

Obiettivo: certificare un sito da 10.000 €, non un sito "pulito" o "carino".

## Procedura
1. Apri la preview con **Playwright** in un browser reale.
2. Cattura screenshot a **Desktop 1440×900** e **Mobile 390×844**, sopra la piega e a pagina intera, per ogni pagina. Aggiungi 768 e 1920 se utile.
3. Naviga: menu, hover, focus da tastiera, form, scroll; registra un breve video o frame della motion.
4. **Guarda le immagini**: non valutare mai solo dal codice.
5. Confronta con la landing approvata (Golden Slice) e con gli screenshot del vecchio sito in `../01-raw-scrape/screenshots/`.
6. Assegna i punteggi e scrivi i rilievi nel formato **Cosa vedo → Perché danneggia → Correzione esatta**.
7. Correggi prima i problemi di struttura, poi di comportamento, poi di aspetto. Prima togliere il rumore, poi aggiungere.

## Criteri e pesi
| Criterio | Peso | Cosa si valuta |
|---|---|---|
| **Design** | 40% | Gerarchia tipografica, ritmo e respiro, composizione asimmetrica, uso disciplinato dei colori del brand, coerenza con i token, qualità delle immagini |
| **Usability** | 30% | Chiarezza del messaggio in 3 secondi, CTA evidenti, navigazione, leggibilità, mobile ricomposto e non solo rimpicciolito, stati hover/focus |
| **Creativity** | 20% | Originalità rispetto ai template generici, momenti e dettaglio firma, integrazione della geometria del logo, motion con intenzione |
| **Content** | 10% | Testi concreti e specifici del cliente, foto reali (showroom, lavori, team) ben integrate, nessuna frase generica, fatti verificabili |

Ogni criterio si vota da 1 a 10. **Punteggio finale = 0,4·Design + 0,3·Usability + 0,2·Creativity + 0,1·Content.**

## Scala (giuria Awwwards)
| Voto | Significato |
|---|---|
| 7 | Lavoro professionale solido, che nessuno ricorda |
| 8 | Da menzione d'onore |
| 9 | Da Site of the Day |

- **Soglia ONLIA per passare il Gate 2: media ponderata ≥ 9,0/10** e **nessun criterio sotto 8,5/10**.
- Sotto 9,0 di media, oppure con anche un solo criterio sotto 8,5: bocciato, torna al Developer con l'elenco dei fix.

## Bocciature immediate (anti-slop)
Anche con punteggio alto, il sito è bocciato se presenta:
- [ ] Hero centrato generico con gradiente viola-blu, blob o orb lucidi
- [ ] Griglie di card identiche con icone generiche
- [ ] Font di default senza relazione con il brand del cliente
- [ ] Colori del brand sostituiti da una palette neutra anonima
- [ ] Foto stock generiche al posto delle foto reali disponibili
- [ ] Fade-up identico su ogni elemento, preloader bloccante, animazioni ovunque
- [ ] Testi generici ("Soluzioni innovative su misura per te")
- [ ] Fatti, numeri o testimonianze non presenti nel manifest
- [ ] Il sito non regge con le animazioni disattivate
- [ ] Sovrapposizioni accidentali di testo/badge/caption su immagini o loghi partner, o testo su immagine privo di scrim verificato WCAG AA
- [ ] Applicazione incoerente delle geometrie firma del Design System (es. taglio/parallelogramma 18° previsto solo per i pulsanti applicato a foto, card o tab, oppure hover desktop rotto/incoerente)
- [ ] Loghi con box bianco o sfondo sporco non integrato, oppure gerarchia visiva dei partner errata
- [ ] Micro-copy affollati/slop nell'hero, o barre CTA sticky fisse in basso su mobile che mangiano viewport (salvo esplicita richiesta di hard-conversion landing)
- [ ] FAQ aperte di default o poco leggibili, sezioni showcase mobile non progettate realmente mobile-first, o footer anonimo privo di carattere/leitmotiv

- [ ] Due sezioni full-photo consecutive senza respiro tipografico intermedio, oppure pagina mobile ridotta a un muro verticale statico infinito privo di esperienza tattile/movimento intenzionale
- [ ] Header mobile privo di menu navigabile in alto a destra, Stories mobile con testo nascosto dietro "Altro" o bottoni "Scorri" superflui, FAQ > 3 visibili senza "Vedi altro", o disegni tecnici decorativi gratuiti

## Ciclo Generator ↔ Evaluator
- Massimo **2–3 iterazioni** di correzione tra Developer (Generator) ed Evaluator.
- Ogni iterazione: fix → nuovo deploy preview → Gate 1 di nuovo → nuove catture → nuovo punteggio.
- Se dopo 3 iterazioni il sito è ancora sotto soglia, l'Evaluator si ferma e scala alla Regia spiegando cosa lo trattiene.
- Due giri di critica sono la norma: il secondo conferma le correzioni del primo e trova ciò che hanno fatto emergere.

## Scheda di valutazione
| Iterazione | Data | Design (40%) | Usability (30%) | Creativity (20%) | Content (10%) | Totale | Esito |
|---|---|---|---|---|---|---|---|
| 1 | {{}} | {{}} | {{}} | {{}} | {{}} | {{}} | {{}} |
| 2 | {{}} | {{}} | {{}} | {{}} | {{}} | {{}} | {{}} |
| 3 | {{}} | {{}} | {{}} | {{}} | {{}} | {{}} | {{}} |

### Rilievi iterazione {{n}}
| # | Pagina / viewport | Cosa vedo | Perché danneggia | Correzione esatta | Gravità |
|---|---|---|---|---|---|
| 1 | {{}} | {{}} | {{}} | {{}} | {{alta/media/bassa}} |

Screenshot: `05-qa/screenshots/iter-{{n}}/`
