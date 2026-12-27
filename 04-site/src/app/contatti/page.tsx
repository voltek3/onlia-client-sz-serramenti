import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY, SEDI } from "@/data/site-data";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationAndLocationsJsonLd,
} from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Contatti & Richiesta Sopralluogo | SZ Serramenti Treviso",
  description:
    "Contatta SZ Serramenti a Giavera (0422 870488) o allo showroom di Villorba (0422 918879) per un sopralluogo o un preventivo in provincia di Treviso.",
  alternates: { canonical: "/contatti" },
};

export default function ContattiPage() {
  return (
    <>
      <JsonLd data={buildOrganizationAndLocationsJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contatti", path: "/contatti" },
        ])}
      />

      <SiteHeader variant="solid" currentPath="/contatti" />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Contatti</span>
            </nav>
            <div className="sec-kicker">
              Sopralluoghi &amp; Preventivi · Provincia di Treviso
            </div>
            <h1>Parla con il nostro team tecnico.</h1>
            <p className="sec-sub">
              Chiamaci direttamente in sede o invia i dettagli del tuo
              intervento per fissare un sopralluogo o ricevere un preventivo su
              misura.
            </p>
            <p className="sec-sub">
              Puoi fissare un appuntamento in showroom o un sopralluogo. Operiamo
              in provincia di Treviso, tra cui Montebelluna, Conegliano,
              Castelfranco Veneto, Paese, Spresiano, Volpago del Montello,
              Nervesa della Battaglia e Mogliano Veneto. Per la sostituzione dei
              serramenti ti supportiamo anche sulla documentazione per detrazioni
              fiscali, Bonus Casa e pratica ENEA.
            </p>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 bg-white border border-[#D9D5CC] p-7 lg:p-10">
              <div className="sec-kicker">Richiesta sopralluogo / preventivo</div>
              <h2 className="text-2xl lg:text-3xl mb-6">
                Compila i dati dell’intervento.
              </h2>
              <ContactForm />
            </div>

            <div className="lg:col-span-5 grid gap-6">
              {SEDI.map((sede) => (
                <article
                  key={sede.id}
                  className="bg-white border border-[#D9D5CC] p-6"
                >
                  <div className="sede-role">{sede.role}</div>
                  <h3 className="text-xl mb-1">{sede.shortName}</h3>
                  <p className="text-sm text-[#43494F] mb-4">
                    {sede.street} – {sede.postalCode} {sede.city} ({sede.province})
                  </p>
                  <div className="sede-hours">
                    {sede.id === "giavera" ? (
                      <>
                        <strong>Lun–Ven:</strong>{" "}
                        <span className="hrs">08:00–12:00</span> /{" "}
                        <span className="hrs">14:30–18:00</span>
                        <br />
                        <strong>Sabato:</strong> Chiuso
                      </>
                    ) : (
                      <>
                        <strong>Mar–Ven:</strong>{" "}
                        <span className="hrs">16:00–19:00</span> ·{" "}
                        <strong>Sab:</strong>{" "}
                        <span className="hrs">10:00–12:00</span>
                        <br />
                        <strong>Lunedì:</strong> Chiuso
                      </>
                    )}
                  </div>
                  <div className="sede-foot">
                    <a href={sede.phoneHref}>Tel. {sede.phoneDisplay}</a>
                    <a
                      href={sede.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Apri su Maps →
                    </a>
                  </div>
                </article>
              ))}

              <div className="bg-[#161A1D] text-[#F5F3EE] p-6">
                <div className="mono text-xs uppercase tracking-wider text-[#B5BDC4] mb-2">
                  Email diretta
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-xl font-bold no-underline hover:text-[#FFE403]"
                >
                  {COMPANY.email}
                </a>
                <p className="text-xs text-[#B5BDC4] mt-3">
                  {COMPANY.legalName} · P.IVA {COMPANY.vatNumber}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
