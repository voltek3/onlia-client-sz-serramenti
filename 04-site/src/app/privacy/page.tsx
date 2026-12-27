import { PagePhoto } from "@/components/PagePhoto";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY } from "@/data/site-data";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Privacy Policy (GDPR) | SZ Serramenti",
  description:
    "Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR) di SZ di Scotton Mariano & C. S.n.c.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <SiteHeader variant="overlay" currentPath="/privacy" />

      <main id="main-content">
        <section className="page-hero">
          <PagePhoto src="/media/hero/hero-desktop.webp" />
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Privacy Policy</span>
            </nav>
            <h1>Informativa sulla Privacy</h1>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container">
            <article className="legal-prose">
              <h2>1. Titolare del trattamento</h2>
              <p>
                Il Titolare del trattamento dei dati personali è{" "}
                <strong>{COMPANY.legalName}</strong>, con sede legale e operativa
                in <strong>{COMPANY.legalAddress}</strong>, Partita IVA{" "}
                <strong>{COMPANY.vatNumber}</strong>, email{" "}
                <a href={`mailto:${COMPANY.email}`} className="underline">
                  {COMPANY.email}
                </a>
                , tel. 0422 870488.
              </p>

              <h2>2. Tipologia di dati trattati e finalità</h2>
              <p>
                Questo sito ha natura informativa e non utilizza sistemi di
                profilazione pubblicitaria. I dati personali conferiti
                volontariamente dall’utente tramite telefono, email o il modulo
                della pagina Contatti (nome, recapito telefonico, email, comune e
                dettagli tecnici dell’intervento) sono trattati esclusivamente
                per:
              </p>
              <ul>
                <li>
                  rispondere alle richieste di informazioni, sopralluogo tecnico
                  o preventivo personalizzato;
                </li>
                <li>
                  gestire eventuali rapporti precontrattuali e contrattuali di
                  fornitura, posa e assistenza post-montaggio;
                </li>
                <li>
                  adempiere agli obblighi di legge, fiscali e contabili vigenti.
                </li>
              </ul>

              <h2>3. Base giuridica e conservazione</h2>
              <p>
                Il trattamento si fonda sull’art. 6, par. 1, lett. b) del GDPR
                (esecuzione di misure precontrattuali adottate su richiesta
                dell’interessato) e lett. c) (adempimento di obblighi legali). I
                dati sono conservati per il tempo strettamente necessario a
                evadere la richiesta e, in caso di contratto, per i termini
                previsti dalla normativa civile e fiscale.
              </p>

              <h2>4. Comunicazione e diffusione</h2>
              <p>
                I dati non vengono ceduti né venduti a terzi per finalità di
                marketing. Possono essere trattati esclusivamente da personale
                interno autorizzato e da fornitori tecnici strettamente
                necessari all’erogazione del servizio (es. hosting del sito e
                posta elettronica), nominati ove richiesto ai sensi dell’art. 28
                GDPR.
              </p>

              <h2>5. Diritti dell’interessato</h2>
              <p>
                Ai sensi degli artt. 15–22 del Regolamento UE 2016/679,
                l’interessato può chiedere in qualsiasi momento l’accesso ai
                propri dati, la rettifica, la cancellazione, la limitazione o
                l’opposizione al trattamento scrivendo a{" "}
                <a href={`mailto:${COMPANY.email}`} className="underline">
                  {COMPANY.email}
                </a>
                . Resta salvo il diritto di proporre reclamo al Garante per la
                protezione dei dati personali (www.garanteprivacy.it).
              </p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
