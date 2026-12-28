# SZ Serramenti · Consegna V3
> Candidato successivo b23d08e in revisione. Vedi [QA mobile](05-qa/v3/README.md). Il modulo ora restituisce 503 senza provider. Il recapito resta bloccante.

La V3 si trova nel ramo [design/awwwards-v3](https://github.com/voltek3/onlia-client-sz-serramenti/tree/design/awwwards-v3). L’ultima revisione applicativa verificata è `61dc099`. Il ramo include anche questa documentazione e il [prompt operativo](PROMPT-VERCEL.md). La V2 rimane separata. Il push su GitHub e la pubblicazione su Vercel sono due operazioni distinte.

## Cosa cambia

- La home apre con un filmato silenzioso di 10 secondi, animato a partire dalla foto della villa. Il movimento dell’anta e della camera è simulato. Il titolo valorizza “posati a regola d’arte”. Il comando Pausa e il fotogramma statico gestiscono la riproduzione.
- Nella sezione “Attivi dal 1983” il telaio si espande durante lo scroll e introduce il Metodo. Il paesaggio è generato e ha funzione illustrativa. Le foto di lavori reali sono nella galleria Realizzazioni.
- Cabinet Grotesk e Switzer sono i caratteri principali. Fragment Mono serve per i dettagli tecnici. Le pagine interne hanno testate fotografiche. Sono state rimosse frecce decorative, soprattitoli, CTA flottante e carosello della hero.
- Le sei linee prodotto usano tab su desktop e Stories manuali su mobile con tap laterali e swipe. La galleria permette anche la navigazione da tastiera. Lenis è limitato ai dispositivi desktop con puntatore preciso. Su touch lo scroll è nativo.

## Materiali inclusi

Il [manifest SHA-256](ASSET-V3.sha256) elenca tutti i 59 file binari. I percorsi sotto sono relativi a `04-site/`.

| Percorso | Contenuto |
| --- | --- |
| `public/media/hero/luce-desktop.mp4` | H.264, 1600×900, 24 fps |
| `public/media/hero/luce-mobile.mp4` | H.264, 720×1280, 24 fps |
| `public/media/hero/` | Poster WebP, paesaggio luce-collina.webp e immagini originali |
| `public/media/progetti/` | 10 foto del sito SZ e file fonti.txt |
| `public/media/linee/`, `showroom/`, `logos/` sotto `public/media/` | Prodotti, sedi e marchi |
| `src/fonts/` | 6 file WOFF2 locali |

## Verifiche per Vercel

Usare il progetto esistente associato a sz-serramenti.vercel.app. Verificare che **Root Directory** sia `04-site`, con preset Next.js, npm e output predefinito. Il sito va servito alla radice del dominio. Lasciare **SZ_PREVIEW_PATH non impostata**. Il prefisso /v3 appartiene all’anteprima privata. Evitare l’esportazione statica perché esiste una route API.

Dalla radice del repository, con Node.js 24 e npm, eseguire in una copia pulita:

```sh
sha256sum -c ASSET-V3.sha256
cd 04-site
unset SZ_PREVIEW_PATH
npm ci
npm run typecheck
npm run build
npm start
```

Controllare l’anteprima Vercel su telefono e desktop. Verificare i due MP4 con richieste Range, i poster, la home senza prefisso, la galleria, le sei linee e il ritorno alle ancore. Per lo scroll della storia provare entrambe le direzioni, la rotazione e il movimento ridotto. È stata segnalata un’anomalia generica ancora da identificare. Le prove locali Chromium e WebKit con viewport mobile hanno mostrato la transizione in entrambe le direzioni. Manca conferma su Safari iOS fisico.

## Prima della produzione

**Form** — `src/app/api/contatti/route.ts` valida e risponde con successo senza salvare né recapitare il contatto. Verificare eventuali integrazioni esterne e la ricezione effettiva prima di dichiarare i form operativi. Conservare la logica esistente finché il committente non autorizza modifiche. Usare esclusivamente dati di prova concordati.

**SEO** — `next.config.ts` e `src/proxy.ts` applicano noindex agli host vercel.app. Controllare il dominio canonico in `src/data/site-data.ts` prima di intervenire sul dominio finale.

**Ripristino** — Annotare URL e ID della produzione corrente prima di promuovere una preview. In caso di regressione ripristinare il deployment precedente dalla dashboard Vercel.
