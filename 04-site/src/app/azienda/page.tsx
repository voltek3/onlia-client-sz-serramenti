import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY, PARTNERS, REVIEWS } from "@/data/site-data";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationAndLocationsJsonLd,
} from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Chi Siamo | SZ Serramenti Treviso",
  description:
    "SZ di Scotton Mariano & C. S.n.c.: produzione e posa PosaClima di serramenti su misura a Treviso, con sede a Giavera del Montello e showroom a Villorba.",
  alternates: { canonical: "/azienda" },
};

export default function AziendaPage() {
  return (
    <>
      <JsonLd data={buildOrganizationAndLocationsJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Chi Siamo", path: "/azienda" },
        ])}
      />

      <SiteHeader variant="solid" currentPath="/azienda" />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Chi Siamo</span>
            </nav>
            <div className="sec-kicker">{COMPANY.legalName}</div>
            <h1>
              Produzione diretta, marchi certificati e un unico referente a
              Treviso.
            </h1>
            <p className="sec-sub">
              Uniamo officina e gestione cantieri a Giavera del Montello con uno
              showroom dedicato a Villorba per seguire privati, geometri e
              aziende dal primo rilievo fino all’assistenza post-montaggio.
            </p>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 grid gap-5">
              <div className="sec-kicker">Identità &amp; territorio</div>
              <h2>Due sedi fisiche per toccare con mano qualità e dettagli.</h2>
              <p className="text-[#43494F]">
                <strong>{COMPANY.legalName}</strong> (P.IVA {COMPANY.vatNumber})
                opera in tutta la provincia di Treviso. Nella sede di{" "}
                <strong>Giavera del Montello</strong> (Via Prà della Valle,
                26) gestiamo produzione, uffici tecnici e squadre di posa; nello{" "}
                <strong>showroom di Villorba</strong> (Via Roma, 170) accogliamo
                i clienti per confrontare dal vivo profili, vetri, scuri,
                blindati e finiture.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/showroom" className="btn-sz">
                  <span>Orari e sedi →</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src="/media/showroom/showroom-villorba-main.webp"
                alt="Showroom espositivo SZ Serramenti a Villorba"
                width={1600}
                height={1067}
                className="w-full aspect-[3/2] object-cover border border-[#D9D5CC]"
              />
            </div>
          </div>
        </section>

        <section className="sec sec--white">
          <div className="container">
            <div className="sec-head">
              <div className="sec-kicker">Partner ufficiali</div>
              <h2>Solo produttori selezionati e posa qualificata.</h2>
            </div>
            <div className="partners-grid">
              {PARTNERS.map((partner) => (
                <article
                  key={partner.id}
                  className={`partner-tile ${
                    partner.spanTwo ? "partner-tile--featured" : ""
                  }`}
                >
                  <div className="partner-logo-wrap">
                    <img
                      src={partner.logo}
                      alt={partner.logoAlt}
                      loading="lazy"
                    />
                  </div>
                  <div className="partner-meta">
                    <div className="partner-meta-role">{partner.role}</div>
                    <h3>{partner.name}</h3>
                    <p>{partner.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container">
            <div className="sec-head">
              <div className="sec-kicker">
                Google Maps · {COMPANY.googleRating} / 5 ({COMPANY.googleReviewCount} recensioni)
              </div>
              <h2>La parola ai nostri clienti.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REVIEWS.map((rev) => (
                <article key={rev.author} className="review-card">
                  <blockquote>«{rev.text}»</blockquote>
                  <div className="review-author">
                    ★★★★★ · {rev.author} — {rev.source}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
