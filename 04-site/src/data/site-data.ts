export interface SedeInfo {
  id: "giavera" | "villorba";
  tabLabel: string;
  role: string;
  name: string;
  shortName: string;
  street: string;
  postalCode: string;
  city: string;
  province: string;
  description: string;
  hoursSummary: string;
  hoursLines: { label: string; times: string[]; suffix?: string }[];
  closedNote: string;
  phoneDisplay: string;
  phoneHref: string;
  faxDisplay?: string;
  mapsUrl: string;
  photo: string;
  photoDetail?: string;
  photoAlt: string;
  geo: { lat: number; lng: number };
  openingHoursSpecification: {
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }[];
}

export interface ProductLine {
  slug: string;
  route: string;
  number: string;
  brand: string;
  title: string;
  tabLabel: string;
  short: string;
  desc: string;
  longIntro: string;
  bullets: string[];
  models: string[];
  applications: string[];
  ideal: string;
  cta: string;
  storyCta: string;
  imgDesktop: string;
  imgMobile: string;
  imgAlt: string;
  seoTitle: string;
  seoDescription: string;
  faqs: { q: string; a: string }[];
}

export interface PartnerItem {
  id: string;
  role: string;
  name: string;
  description: string;
  logo: string;
  logoAlt: string;
  spanTwo?: boolean;
  externalUrl?: string;
}

export interface B2BClient {
  name: string;
  logo: string;
}

export interface ReviewItem {
  author: string;
  source: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const COMUNI_SERVITI = [
  "Montebelluna",
  "Conegliano",
  "Castelfranco Veneto",
  "Paese",
  "Spresiano",
  "Volpago del Montello",
  "Nervesa della Battaglia",
  "Mogliano Veneto",
] as const;

export const SITE_URL = "https://www.szserramenti.it";

export const COMPANY = {
  brandName: "SZ Serramenti",
  legalName: "SZ di Scotton Mariano & C. S.n.c.",
  legalForm: "Società in Nome Collettivo (S.n.c.)",
  vatNumber: "01550170268",
  legalAddress: "Via Prà della Valle, 26 – 31040 Giavera del Montello (TV)",
  email: "info@szserramenti.it",
  territory: "Provincia di Treviso (Veneto)",
  googleRating: "4,5",
  googleRatingNumeric: 4.5,
  googleReviewCount: 17,
  googleMapsGiaveraUrl:
    "https://www.google.com/maps/place/SZ+Serramenti+di+Scotton+Mariano+%26+C.+S.n.c./@45.7722469,12.195519,17z",
  googleMapsVillorbaUrl:
    "https://www.google.com/maps/place/S.Z.+Di+Scotton+Mariano+%26+C.+S.N.C./@45.7347871,12.2507415,17z",
} as const;

export const SEDI: SedeInfo[] = [
  {
    id: "giavera",
    tabLabel: "Giavera del Montello",
    role: "Sede operativa e produzione",
    name: "Giavera del Montello — Via Prà della Valle, 26",
    shortName: "Sede Giavera del Montello",
    street: "Via Prà della Valle, 26",
    postalCode: "31040",
    city: "Giavera del Montello",
    province: "TV",
    description:
      "31040 Giavera del Montello (TV) · Uffici, produzione e gestione cantieri.",
    hoursSummary: "Lun–Ven 08:00–12:00 / 14:30–18:00",
    hoursLines: [
      { label: "Lun–Ven:", times: ["08:00–12:00", "14:30–18:00"] },
    ],
    closedNote: "Sabato: Chiuso",
    phoneDisplay: "0422 870488",
    phoneHref: "tel:+390422870488",
    faxDisplay: "0422 871507",
    mapsUrl: COMPANY.googleMapsGiaveraUrl,
    photo: "/media/showroom/sede-giavera.webp",
    photoAlt: "Realizzazione SZ Serramenti — Sede operativa Giavera del Montello",
    geo: { lat: 45.7722469, lng: 12.195519 },
    openingHoursSpecification: [
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "12:00",
      },
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "14:30",
        closes: "18:00",
      },
    ],
  },
  {
    id: "villorba",
    tabLabel: "Showroom Villorba",
    role: "Showroom espositivo",
    name: "Showroom Villorba — Via Roma, 170",
    shortName: "Showroom Villorba",
    street: "Via Roma, 170",
    postalCode: "31020",
    city: "Villorba",
    province: "TV",
    description:
      "31020 Villorba (TV) · Esposizione serramenti, vetri, scuri e blindati.",
    hoursSummary: "Mar–Ven 16:00–19:00 · Sab 10:00–12:00",
    hoursLines: [
      { label: "Mar–Ven:", times: ["16:00–19:00"], suffix: "Sab:" },
      { label: "Sab:", times: ["10:00–12:00"] },
    ],
    closedNote: "Lunedì: Chiuso",
    phoneDisplay: "0422 918879",
    phoneHref: "tel:+390422918879",
    mapsUrl: COMPANY.googleMapsVillorbaUrl,
    photo: "/media/showroom/showroom-villorba-main.webp",
    photoDetail: "/media/showroom/showroom-villorba-detail.webp",
    photoAlt: "Showroom SZ Serramenti a Villorba",
    geo: { lat: 45.7347871, lng: 12.2507415 },
    openingHoursSpecification: [
      {
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "16:00",
        closes: "19:00",
      },
      {
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "12:00",
      },
    ],
  },
];

export const METODO_PILLARS = [
  {
    num: "01 / 03",
    title: "Taglio termico strutturale",
    text: "Camere isolanti e barrette in poliammide interrompono la conduzione del calore tra esterno e interno in ogni stagione.",
  },
  {
    num: "02 / 03",
    title: "Posa qualificata PosaClima",
    text: "Controtelaio isolato, nastri autoespandenti e sigillature certificate garantiscono tenuta all’aria, all’acqua e al rumore nel tempo.",
  },
  {
    num: "03 / 03",
    title: "Un unico referente a Treviso",
    text: "Dal 1983 seguiamo rilievo misure, fornitura, posa diretta e assistenza post-montaggio con il nostro team di Giavera del Montello.",
  },
] as const;

export const PRODUCT_LINES: ProductLine[] = [
  {
    slug: "pvc",
    route: "/prodotti/serramenti-pvc",
    number: "01",
    brand: "Oknoplast Premium Partner",
    title: "Serramenti in PVC",
    tabLabel: "Serramenti in PVC",
    short:
      "Finestre, porte balcone e scorrevoli PSK/HST ad alto isolamento termo-acustico senza manutenzione.",
    desc: "Finestre, porte balcone, sistemi scorrevoli PSK e HST, vetrocamere e tapparelle progettati per abbattere i consumi energetici e isolare dai rumori senza manutenzione.",
    longIntro:
      "Come Premium Partner Oknoplast forniamo e posiamo in provincia di Treviso finestre in PVC ad alto isolamento termo-acustico, porte balcone, portoncini e sistemi scorrevoli panoramici PSK e HST. Ogni installazione è eseguita con sistema qualificato PosaClima per eliminare ponti termici e spifferi.",
    bullets: [
      "Alto isolamento termo-acustico certificato",
      "Zero manutenzione nel tempo",
      "Sistemi scorrevoli PSK e HST per grandi aperture",
    ],
    models: [
      "Prolux",
      "Platinium Plus",
      "Winergetic Premium",
      "Winergetic Premium Passive",
      "Koncept Alu",
      "Traslante scorrevole PSK",
      "Alzante scorrevole HST",
      "Portoncini Oknoplast e Cosmo",
      "Vetrocamere selettive e tapparelle",
    ],
    applications: [
      "Ristrutturazioni residenziali con riqualificazione energetica",
      "Nuove costruzioni in classe energetica elevata",
      "Sostituzione vecchi infissi senza opere murarie invasive",
    ],
    ideal:
      "Ideale per abitazioni in ristrutturazione o nuova costruzione che puntano al massimo comfort termico e acustico.",
    cta: "Preventivo Serramenti PVC →",
    storyCta: "Preventivo →",
    imgDesktop: "/media/linee/linea-pvc-4x3.webp",
    imgMobile: "/media/linee/linea-pvc-9x16.webp",
    imgAlt: "Serramenti in PVC Oknoplast posati da SZ Serramenti",
    seoTitle: "Serramenti in PVC Oknoplast a Treviso | SZ Serramenti",
    seoDescription:
      "Finestre, porte balcone e scorrevoli PSK/HST in PVC Oknoplast Premium Partner con posa qualificata PosaClima. Sedi a Giavera del Montello e Villorba (TV).",
    faqs: [
      {
        q: "Quali modelli di finestre in PVC Oknoplast trattate?",
        a: "Trattiamo la gamma Oknoplast tra cui Prolux, Platinium Plus, Winergetic Premium, Winergetic Premium Passive, Koncept Alu, oltre ai sistemi scorrevoli PSK e HST, portoncini e vetrocamere ad alte prestazioni.",
      },
      {
        q: "Come avviene il montaggio dei serramenti in PVC?",
        a: "Il montaggio è eseguito direttamente dal nostro team con metodo PosaClima: rilievo misure in cantiere, preparazione del vano, nastri autoespandenti e sigillature elastiche certificate.",
      },
    ],
  },
  {
    slug: "alluminio",
    route: "/prodotti/serramenti-alluminio",
    number: "02",
    brand: "Taglio Termico & Facciate Continue",
    title: "Serramenti in Alluminio",
    tabLabel: "Serramenti in Alluminio",
    short:
      "Profili sottili a taglio termico ad alta portata strutturale per residenze, uffici e facciate continue.",
    desc: "Sistemi in alluminio a taglio termico (ALLCO.TEC 72, KS 130 AT, TRIALL.CO 6590TT), portoncini e facciate continue FX 50 e FX 65 per grandi luci vetrate e contesti aziendali.",
    longIntro:
      "Realizziamo e posiamo serramenti in alluminio a taglio termico, portoncini e facciate continue strutturali per ville contemporanee, uffici, negozi e stabilimenti industriali in provincia di Treviso. I profili sottili garantiscono massima luminosità e stabilità dimensionale anche su grandi luci vetrate.",
    bullets: [
      "Profili sottili ad alta portata strutturale",
      "Taglio termico contro condensa e ponti termici",
      "Facciate continue FX 50 e FX 65 per aziende e uffici",
    ],
    models: [
      "ALLCO.TEC 72",
      "KS 130 AT",
      "TRIALL.CO 6590TT",
      "Facciata continua FX 50",
      "Facciata continua FX 65",
      "Portoncini in alluminio",
    ],
    applications: [
      "Ville contemporanee e grandi aperture panoramiche",
      "Sedi aziendali, uffici e stabilimenti industriali B2B",
      "Vetrine commerciali e facciate continue architettoniche",
    ],
    ideal:
      "Ideale per ville contemporanee, verande vetrate, uffici e stabilimenti industriali.",
    cta: "Preventivo Alluminio →",
    storyCta: "Preventivo →",
    imgDesktop: "/media/linee/linea-alluminio-4x3.webp",
    imgMobile: "/media/linee/linea-alluminio-9x16.webp",
    imgAlt: "Serramenti in alluminio a taglio termico SZ Serramenti",
    seoTitle: "Serramenti in Alluminio a Treviso | SZ Serramenti",
    seoDescription:
      "Serramenti in alluminio a taglio termico e facciate continue FX 50 / FX 65 a Treviso. Produzione e posa a Giavera del Montello.",
    faqs: [
      {
        q: "L’alluminio a taglio termico evita la formazione di condensa?",
        a: "Sì. Le barrette isolanti in poliammide separano fisicamente il guscio metallico esterno da quello interno, interrompendo il ponte termico e prevenendo condensa superficiale.",
      },
      {
        q: "Realizzate facciate continue per aziende e uffici?",
        a: "Sì, forniamo e posiamo facciate continue serie FX 50 e FX 65 per sedi direzionali, showroom e stabilimenti industriali in provincia di Treviso.",
      },
    ],
  },
  {
    slug: "alluminio-legno",
    route: "/prodotti/alluminio-legno",
    number: "03",
    brand: "Partner SPI Finestre",
    title: "Alluminio-Legno",
    tabLabel: "Alluminio–Legno",
    short:
      "Calore del legno naturale all’interno e scudo in alluminio all’esterno senza riverniciatura.",
    desc: "Sistemi ibridi ALLCO.TEC W, KS 130 AW e linea SPI Finestre e Persiane: estetica calda del legno negli interni unita alla durata totale dell’alluminio esterno.",
    longIntro:
      "I serramenti ibridi alluminio-legno uniscono il rivestimento interno in legno naturale selezionato alla protezione esterna in alluminio resistente a sole, pioggia e gelo. In collaborazione con SPI Finestre e Persiane e con le serie ALLCO.TEC W e KS 130 AW, offriamo soluzioni su misura per abitazioni di pregio a Treviso.",
    bullets: [
      "Rivestimento interno in legno naturale selezionato",
      "Protezione esterna in alluminio resistente agli agenti",
      "Isolamento termo-acustico di fascia alta",
    ],
    models: [
      "ALLCO.TEC W",
      "KS 130 AW",
      "Linea SPI Finestre e Persiane (100% Made in Italy)",
    ],
    applications: [
      "Abitazioni di pregio e ristrutturazioni di immobili storici o rurali",
      "Interni con parquet e arredi in legno naturale",
      "Facciate esposte a intemperie dove si vuole eliminare la riverniciatura",
    ],
    ideal:
      "Ideale per abitazioni di pregio che uniscono calore materico e zero manutenzione esterna.",
    cta: "Preventivo Alluminio-Legno →",
    storyCta: "Preventivo →",
    imgDesktop: "/media/linee/linea-alluminio-legno-4x3.webp",
    imgMobile: "/media/linee/linea-alluminio-legno-9x16.webp",
    imgAlt: "Serramenti in alluminio-legno SPI Finestre SZ Serramenti",
    seoTitle: "Serramenti Alluminio-Legno a Treviso | SZ Serramenti",
    seoDescription:
      "Infissi ibridi alluminio-legno ALLCO.TEC W, KS 130 AW e SPI Finestre e Persiane: calore del legno interno e scudo in alluminio esterno. Showroom Villorba (TV).",
    faqs: [
      {
        q: "Gli infissi in alluminio-legno richiedono manutenzione esterna?",
        a: "No. Il lato esposto agli agenti atmosferici è protetto dall’alluminio verniciato, mentre il legno resta all’interno dell’abitazione al riparo da sole e pioggia.",
      },
    ],
  },
  {
    slug: "scuri-pvc",
    route: "/prodotti/scuri-pvc",
    number: "04",
    brand: "Serie S2 · S3 · S4 · S6 · S8",
    title: "Scuri in PVC",
    tabLabel: "Scuri in PVC",
    short:
      "Scuri esterni su misura resistenti a sole e pioggia, senza bisogno di riverniciatura periodica.",
    desc: "Scuri esterni in PVC (modelli S2, S3, S4, S6, S8) con ferramenta trattata e finiture effetto legno o tinta unita per proteggere le finestre senza manutenzione.",
    longIntro:
      "Gli scuri in PVC SZ Serramenti (serie S2, S3, S4, S6, S8) sostituiscono gli scuri tradizionali in legno mantenendo l’estetica delle facciate venete e azzerando i costi di carteggiatura e riverniciatura periodica.",
    bullets: [
      "Zero riverniciatura contro sole, pioggia e gelo",
      "Profili rinforzati e ferramenta anticorrosione",
      "Finiture personalizzabili per facciate venete",
    ],
    models: ["PVC S2", "Serie S3", "Serie S4", "Serie S6", "Serie S8"],
    applications: [
      "Sostituzione di vecchi scuri in legno deteriorati",
      "Case indipendenti e condomini con vincoli cromatici di facciata",
      "Protezione solare e oscuramento totale",
    ],
    ideal:
      "Ideale per sostituire vecchi scuri in legno deteriorati mantenendo l’estetica della facciata.",
    cta: "Preventivo Scuri in PVC →",
    storyCta: "Preventivo →",
    imgDesktop: "/media/linee/linea-scuri-pvc-4x3.webp",
    imgMobile: "/media/linee/linea-scuri-pvc-9x16.webp",
    imgAlt: "Scuri in PVC su misura serie S2-S8 SZ Serramenti",
    seoTitle: "Scuri in PVC su Misura a Treviso | SZ Serramenti",
    seoDescription:
      "Scuri esterni in PVC su misura serie S2, S3, S4, S6, S8 resistenti agli agenti atmosferici senza riverniciatura. Posa in provincia di Treviso.",
    faqs: [
      {
        q: "Posso sostituire solo gli scuri senza cambiare le finestre?",
        a: "Sì. Rileviamo le misure esatte dei fori esistenti e realizziamo gli scuri in PVC compatibili con cardini e muratura già presenti.",
      },
    ],
  },
  {
    slug: "blindati",
    route: "/prodotti/portoncini-blindati",
    number: "05",
    brand: "Partner Ufficiale Dierre",
    title: "Portoncini Blindati & Tagliafuoco",
    tabLabel: "Portoncini Blindati",
    short:
      "Porte blindate antieffrazione Dierre (Sentry, Single-Double) e porte tagliafuoco certificate.",
    desc: "Portoncini blindati Dierre ad alta classe antieffrazione e porte tagliafuoco in legno con pannelli di rivestimento personalizzabili e posa diretta.",
    longIntro:
      "In qualità di partner ufficiale Dierre, forniamo e installiamo portoncini blindati antieffrazione (linee Sentry e Single-Double) e porte tagliafuoco in legno certificate, con ampia scelta di pannelli esterni e interni coordinati con lo stile dell’edificio.",
    bullets: [
      "Serrature di sicurezza antieffrazione Dierre",
      "Isolamento termico e acustico sull’ingresso",
      "Porte tagliafuoco certificate per locali tecnici",
    ],
    models: [
      "Dierre Sentry",
      "Dierre Single-Double",
      "Porte tagliafuoco in legno certificate",
    ],
    applications: [
      "Ingressi di case indipendenti e ville",
      "Appartamenti in condominio con pannello esterno coordinato",
      "Locali tecnici, centrali termiche e garage comunicanti",
    ],
    ideal:
      "Ideale per ingressi di case indipendenti, appartamenti e locali tecnici a norma.",
    cta: "Preventivo Blindati Dierre →",
    storyCta: "Preventivo →",
    imgDesktop: "/media/linee/linea-blindati-4x3.webp",
    imgMobile: "/media/linee/linea-blindati-9x16.webp",
    imgAlt: "Portoncini blindati Dierre installati da SZ Serramenti",
    seoTitle: "Portoncini Blindati Dierre a Treviso | SZ Serramenti",
    seoDescription:
      "Partner ufficiale Dierre a Treviso: porte blindate antieffrazione Sentry e Single-Double e porte tagliafuoco certificate con posa diretta.",
    faqs: [
      {
        q: "I portoncini blindati Dierre garantiscono anche isolamento termico?",
        a: "Sì. Oltre alla classe di sicurezza antieffrazione, i blindati Dierre integrano battute coibentate e guarnizioni perimetrali per isolare l’ingresso da freddo e rumori.",
      },
    ],
  },
  {
    slug: "garage",
    route: "/prodotti/portoni-garage",
    number: "06",
    brand: "Freebox · Welcome · Stave",
    title: "Portoni per Garage",
    tabLabel: "Portoni per Garage",
    short:
      "Portoni sezionali e basculanti coibentati con automazione silenziosa e dispositivi di sicurezza.",
    desc: "Portoni per garage sezionali e basculanti Freebox, Welcome e Stave progettati per risparmiare spazio interno, isolare il box auto e offrire apertura motorizzata sicura.",
    longIntro:
      "Forniamo e installiamo portoni per garage sezionali e basculanti delle linee Freebox, Welcome e Stave: pannelli coibentati che proteggono dal freddo i box auto collegati all’abitazione, scorrimento a soffitto salvaspazio e motorizzazione silenziosa con dispositivi antischiacciamento.",
    bullets: [
      "Pannelli coibentati per ridurre dispersioni dal box",
      "Motorizzazione silenziosa con sicurezza antischiacciamento",
      "Scorrimento a soffitto per massimo spazio utile",
    ],
    models: ["Freebox", "Welcome", "Stave"],
    applications: [
      "Garage residenziali con accesso diretto all’abitazione",
      "Box auto doppi o con corsia di manovra ridotta",
      "Sostituzione vecchie basculanti non isolate",
    ],
    ideal:
      "Ideale per garage residenziali con accesso diretto all’abitazione.",
    cta: "Preventivo Portoni Garage →",
    storyCta: "Preventivo →",
    imgDesktop: "/media/linee/linea-garage-4x3.webp",
    imgMobile: "/media/linee/linea-garage-9x16.webp",
    imgAlt: "Portoni per garage sezionali e basculanti SZ Serramenti",
    seoTitle: "Portoni per Garage a Treviso | SZ Serramenti",
    seoDescription:
      "Portoni per garage coibentati e motorizzati Freebox, Welcome e Stave. Rilievo misure, installazione e assistenza in provincia di Treviso.",
    faqs: [
      {
        q: "Qual è il vantaggio di un portone sezionale coibentato?",
        a: "Scorrendo a soffitto libera spazio davanti e dentro al garage, mentre i pannelli isolati riducono le dispersioni termiche verso i locali abitativi adiacenti.",
      },
    ],
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: "oknoplast",
    role: "Partner Principale PVC",
    name: "Oknoplast Premium Partner",
    description:
      "Rete ufficiale qualificata per finestre, porte balcone e scorrevoli in PVC ad alte prestazioni termo-acustiche.",
    logo: "/media/logos/partner-oknoplast-premium.png",
    logoAlt: "Oknoplast Premium Partner",
    spanTwo: true,
    externalUrl: "https://www.oknoplast.it/",
  },
  {
    id: "spi",
    role: "Alluminio & Legno-Alluminio",
    name: "SPI Finestre",
    description: "Sistemi ibridi e persiane 100% Made in Italy.",
    logo: "/media/logos/partner-spi.png",
    logoAlt: "SPI Finestre e Persiane",
    externalUrl: "https://www.spifinestre.it/",
  },
  {
    id: "dierre",
    role: "Sicurezza",
    name: "Dierre",
    description: "Portoncini blindati antieffrazione e porte tagliafuoco.",
    logo: "/media/logos/partner-dierre.png",
    logoAlt: "Dierre Porte Blindate",
    externalUrl: "https://www.dierre.it/",
  },
  {
    id: "posaclima",
    role: "Certificazione",
    name: "PosaClima",
    description: "Sistema qualificato per la sigillatura del controtelaio.",
    logo: "/media/logos/partner-posaclima.png",
    logoAlt: "PosaClima Posa Qualificata",
  },
];

export const B2B_CLIENTS: B2BClient[] = [
  { name: "Electrolux", logo: "/media/logos/b2b-electrolux.webp" },
  { name: "Hilti", logo: "/media/logos/b2b-hilti.webp" },
  { name: "Fassa Bortolo", logo: "/media/logos/b2b-fassa.webp" },
  { name: "Faram", logo: "/media/logos/b2b-faram.webp" },
  { name: "Grigolin", logo: "/media/logos/b2b-grigolin.webp" },
  { name: "Baldassar", logo: "/media/logos/b2b-baldassar.webp" },
  { name: "Cometal", logo: "/media/logos/b2b-cometa.webp" },
  { name: "Mion", logo: "/media/logos/b2b-mion.webp" },
  { name: "Scandiuzzi", logo: "/media/logos/b2b-scandiuzzi.webp" },
  { name: "Bit Fox", logo: "/media/logos/b2b-bitfox.webp" },
  { name: "Bingo", logo: "/media/logos/b2b-bingo.webp" },
];

export const REVIEWS: ReviewItem[] = [
  {
    author: "Alberto Dal Col",
    source: "Google Maps",
    rating: 5,
    text: "Azienda con grande esperienza. Sanno consigliare e trovano le migliori soluzioni per soddisfare le esigenze del cliente. Prodotti di alta qualità ad un prezzo davvero conveniente.",
  },
  {
    author: "Greta Mazzochel",
    source: "Google Maps",
    rating: 5,
    text: "Molto disponibile tutto lo staff nelle varie fasi dell’acquisto e dell’installazione, buona anche l’assistenza dopo il montaggio. Ottimo rapporto qualità prezzo.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    q: "Dove opera SZ Serramenti?",
    a: "Operiamo in tutta la provincia di Treviso dalla sede produttiva di Giavera del Montello (Via Prà della Valle, 26) e dallo showroom di Villorba (Via Roma, 170), anche per clienti di Montebelluna, Conegliano, Castelfranco Veneto, Paese, Spresiano, Volpago del Montello, Nervesa della Battaglia e Mogliano Veneto.",
  },
  {
    q: "Quali sono gli orari di apertura delle due sedi?",
    a: "La sede di Giavera del Montello è aperta dal lunedì al venerdì 08:00–12:00 e 14:30–18:00 (sabato chiuso). Lo showroom di Villorba è aperto da martedì a venerdì 16:00–19:00 e il sabato 10:00–12:00 (lunedì chiuso).",
  },
  {
    q: "Quali marchi trattate per infissi e blindati?",
    a: "Siamo Premium Partner Oknoplast per i serramenti in PVC, partner ufficiali SPI Finestre e Persiane per sistemi in alluminio e legno-alluminio, e partner Dierre per portoncini blindati e porte tagliafuoco.",
  },
  {
    q: "A cosa servono il taglio termico e la posa qualificata PosaClima?",
    a: "Il taglio termico interrompe il passaggio di freddo e calore attraverso il profilo metallico; PosaClima sigilla in modo elastico e certificato il giunto tra telaio e muratura per eliminare spifferi, dispersioni energetiche e condensa. Per gli interventi di sostituzione dei serramenti possiamo supportare la documentazione per le detrazioni fiscali, il Bonus Casa e la pratica ENEA, in base ai requisiti vigenti.",
  },
  {
    q: "Collaborate anche con geometri, architetti e aziende?",
    a: "Sì. Oltre ai privati in ristrutturazione, forniamo serramenti in alluminio, facciate continue FX 50 / FX 65 e chiusure tecniche a studi professionali e aziende industriali del territorio.",
  },
  {
    q: "Come posso richiedere un sopralluogo o un preventivo?",
    a: "Chiamaci direttamente in sede a Giavera allo 0422 870488, allo showroom di Villorba allo 0422 918879 oppure scrivici a info@szserramenti.it indicando il comune e il tipo di intervento.",
  },
];

export const SITE_ROUTES = [
  "/",
  "/prodotti/serramenti-pvc",
  "/prodotti/serramenti-alluminio",
  "/prodotti/alluminio-legno",
  "/prodotti/scuri-pvc",
  "/prodotti/portoncini-blindati",
  "/prodotti/portoni-garage",
  "/posaclima",
  "/realizzazioni",
  "/azienda",
  "/showroom",
  "/contatti",
  "/privacy",
  "/cookie-policy",
  "/note-legali",
] as const;
