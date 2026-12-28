# Revisione SZ · Gate C sospeso

Versione candidata b23d08ec26d9a9fb9871392174d56dede8826d11 rispetto a db62f31. Nessuna pubblicazione. Build Next di produzione locale senza SZ_PREVIEW_PATH, Chromium e WebKit emulato su Linux. Non è un audit indipendente. Il voto storico è escluso.

## Riproduzione

In 04-site eseguire npm ci, npm run build, npm start -- -p 3021. In questa cartella, con Python Playwright, Chromium in /usr/bin/chromium e WebKit installato, eseguire con cartelle nuove.

```sh
python check.py chromium
python check.py webkit --webkit
python contract.py
python targets.py
python journey.py chromium
python journey.py webkit --webkit
bash lighthouse.sh
```

Solo loopback, nessuna integrazione. Le richieste UI valide vengono intercettate. Le prove HTTP locali usano campi non validi. Verificare che i log non contengano ERROR o FAIL. Matrice 320×568, 360×740, 375×667, 390×844, 430×932, 844×390, 768×1024, 1440×900, 1920×1080. Le prove specifiche per gesture e form a 390 non coprono l’intera matrice.

| ID e categoria | Riproduzione e osservato nella base | Correzione e criterio di regressione | Prova sul candidato |
|---|---|---|---|
| P0 recapito | Leggere api/contatti. Risposta positiva senza inoltro. Contratto diverso fra client e server | Validatore condiviso, email e telefono obbligatori, messaggio e linea inclusi, 503 esplicito senza provider. Nessun reset su errore, retry manuale con stessa chiave per body invariato | contract.log e journey*.log PASS per validazione e simulazione. FAIL recapito. UNKNOWN deduplica server e integrazioni esterne. Prima di produzione richiedere evidenza di un solo recapito in staging autorizzato anche dopo retry |
| P1 menu | Aprire e scorrere due volte. Ultimo recapito a 577/568 e 539/390 px. Vedi before-*.jpg | Testata fissa, interno scorrevole, safe area, focus e blocco sfondo. Ultimo telefono cliccabile e chiusura sempre disponibile | PASS drawer 320 e 844, screenshot e log. Tap intercettato senza chiamata. Ritorno focus e posizione all’apertura da inizio pagina |
| P1 catalogo | Timer già rimosso nella V3. Zone laterali invisibili | Etichette laterali. Singolo swipe e tap, link e titolo stabili per 15 s prima e dopo scelta | PASS Chromium 390 check.py e contract.py. Cambio sede A–B–A verificato su due motori |
| P1 CTA | Hero verso #contatti e form nel footer condiviso | Rimuovere modulo rapido, aprire /contatti#richiesta, esplicitare indisponibilità e telefono | PASS navigazione e ritorno. Invio bloccato dal P0 |
| P2 prodotto | Preventivo senza linea | Slug pubblico della route, modificabile. Valore ignoto non preselezionato e rifiutato dal server se inviato | PASS sei linee fino al payload intercettato, journey*.log |
| P2 ergonomia | Input 15 px, email alta 25 px rilevata nel controllo intermedio | Campi 16 px e link ≥44 px. Obiettivo interno distinto da WCAG | PASS targets.log a 320 per controlli visibili delle quattro pagine campione, form nella matrice. UNKNOWN tastiera e zoom iOS fisico |
| UX telaio | Segnalazione generica senza causa identificata | Conservare la scena. Ruotare, ritardare il caricamento, scorrere avanti e indietro, verificare anno leggibile | PASS ritorno in journey*.log, screenshot zoom simulato 200% in Chromium. UNKNOWN fluidità e Safari fisico. Nessuna diagnosi conclusiva |

## Motion

Hero silenziosa 10 s in loop, variante per orientamento, pausa manuale o fuori viewport, poster statico con movimento ridotto. Il titolo entra in meno di 800 ms con curva 0.22,1,0.36,1. La finestra collega storia e Metodo su 128svh con scala quadratica reversibile, immagine compensata e disposizione verticale mobile. Sotto le soglie in history.css o in modalità ridotta la sezione è statica. Drawer con molla 320/32/0.9 e inversione alla chiusura. Stories manuali, disclosure accessibili anche senza animazioni. Costo isolato delle singole animazioni UNKNOWN.

## Prestazioni

Home locale, tre esecuzioni sequenziali per profilo, Lighthouse 13.9.1. In evidence/perf-summary.json le colonne sono Performance, LCP ms, CLS, TBT ms. Mediane mobile 97 / 918 / 0 / 182, desktop 100 / 261 / 0,00001 / 16. Un TBT mobile di 208,5 ms supera l’obiettivo per singola prova. INP p75 sul campo UNKNOWN. Ripetere sul deployment candidato. Il gate rimane sospeso anche con mediane positive.
