# Prompt per l’agente Vercel

Prendi in carico la V3 di SZ Serramenti dal repository https://github.com/voltek3/onlia-client-sz-serramenti, ramo design/awwwards-v3. Leggi CONSEGNA-V3.md. Usa la testa del ramo che contiene la revisione applicativa 61dc099. Conserva la V2 e non sovrascrivere main.

La V3 include hero video orizzontale e verticale, titolo con enfasi sulla posa, storia dal 1983 con finestra animata allo scroll, Stories prodotto a tap e swipe, testate fotografiche e galleria di realizzazioni. Mantieni testi, video, font sans-serif e interazioni. Non modificare la logica dei form senza approvazione.

Distribuisci la V3 in Preview sul progetto Vercel esistente collegato a sz-serramenti.vercel.app. Verifica team, repository e progetto prima di operare. Se esiste già una preview del commit corretto, controllala. Usa Root Directory 04-site, Next.js, npm, output standard e SZ_PREVIEW_PATH non impostata. Pubblica alla radice /. Verifica il manifest SHA-256 dalla radice del repository, poi esegui npm ci, npm run typecheck e npm run build dentro 04-site. Non esporre segreti.

Verifica sulla preview che entrambi i video, le immagini e i font vengano serviti, che lo scroll avanti e indietro dalla finestra al Metodo funzioni e che menu, tap laterali, galleria e movimento ridotto siano utilizzabili. Controlla Safari su iPhone se disponibile. Segnala eventuali anomalie riproducibili con URL, browser e dimensioni.

Attenzione ai contatti. L’endpoint attuale conferma la richiesta senza recapito o persistenza nel codice. Indica esplicitamente questo limite. Prima di promuovere in produzione verifica il recapito o concorda il rischio con il committente e ottieni autorizzazione alla pubblicazione. Conserva l’ID del deployment precedente per il rollback. Non cambiare DNS o dominio.

Restituisci URL Vercel cliccabile, ambiente effettivo, SHA distribuito, esito dei controlli, eventuali limiti aperti e stato della produzione. Se manca accesso a Vercel, indica quale team o permesso serve.
