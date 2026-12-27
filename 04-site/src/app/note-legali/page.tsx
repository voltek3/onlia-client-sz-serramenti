import { PagePhoto } from "@/components/PagePhoto";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY, SEDI } from "@/data/site-data";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Note Legali & Dati Societari | SZ Serramenti",
  description:
    "Dati societari e note legali di SZ di Scotton Mariano & C. S.n.c., P.IVA 01550170268, Giavera del Montello e Villorba (TV).",
  alternates: { canonical: "/note-legali" },
};

export default function NoteLegaliPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Note Legali", path: "/note-legali" },
        ])}
      />
      <SiteHeader variant="overlay" currentPath="/note-legali" />

      <main id="main-content">
        <section className="page-hero">
          <PagePhoto src="/media/hero/hero-desktop.webp" />
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Note Legali</span>
            </nav>
            <h1>Note Legali</h1>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container">
            <article className="legal-prose">
              <h2>Dati societari</h2>
              <ul>
                <li>
                  <strong>Ragione sociale:</strong> {COMPANY.legalName}
                </li>
                <li>
                  <strong>Forma giuridica:</strong> {COMPANY.legalForm}
                </li>
                <li>
                  <strong>Partita IVA:</strong> {COMPANY.vatNumber}
                </li>
                <li>
                  <strong>Sede legale e operativa:</strong>{" "}
                  {COMPANY.legalAddress} · Tel. {SEDI[0].phoneDisplay} · Fax{" "}
                  {SEDI[0].faxDisplay}
                </li>
                <li>
                  <strong>Showroom espositivo:</strong> {SEDI[1].street} –{" "}
                  {SEDI[1].postalCode} {SEDI[1].city} ({SEDI[1].province}) · Tel.{" "}
                  {SEDI[1].phoneDisplay}
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${COMPANY.email}`} className="underline">
                    {COMPANY.email}
                  </a>
                </li>
              </ul>

              <h2>Proprietà intellettuale e marchi</h2>
              <p>
                Il marchio SZ Serramenti, i testi e i materiali fotografici
                presenti su questo sito appartengono a {COMPANY.legalName} o sono
                utilizzati nel quadro delle partnership ufficiali con Oknoplast,
                SPI Finestre e Persiane, Dierre e PosaClima. Tutti i marchi di
                terzi citati appartengono ai rispettivi proprietari.
              </p>

              <h2>Trattamento dati e cookie</h2>
              <p>
                Per i dettagli sul trattamento dei dati personali e
                sull’architettura cookieless del sito consulta la{" "}
                <Link href="/privacy" className="underline">
                  Privacy Policy
                </Link>{" "}
                e la{" "}
                <Link href="/cookie-policy" className="underline">
                  Cookie Policy
                </Link>
                .
              </p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
