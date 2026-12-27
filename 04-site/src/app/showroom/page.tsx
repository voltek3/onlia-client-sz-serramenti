import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SEDI } from "@/data/site-data";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationAndLocationsJsonLd,
} from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Showroom Villorba e Sede Giavera | SZ Serramenti",
  description:
    "Showroom SZ Serramenti a Villorba (Via Roma, 170) e sede di Giavera del Montello (Via Prà della Valle, 26). Orari, telefoni e indicazioni.",
  alternates: { canonical: "/showroom" },
};

export default function ShowroomPage() {
  return (
    <>
      <JsonLd data={buildOrganizationAndLocationsJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Showroom e Sedi", path: "/showroom" },
        ])}
      />

      <SiteHeader variant="solid" currentPath="/showroom" />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Showroom e Sedi</span>
            </nav>
            <div className="sec-kicker">Due sedi in provincia di Treviso</div>
            <h1>Produzione a Giavera, showroom espositivo a Villorba.</h1>
            <p className="sec-sub">
              Confronta dal vivo infissi in PVC Oknoplast, alluminio,
              alluminio-legno SPI, scuri, portoncini blindati Dierre e portoni
              garage con la consulenza del nostro team tecnico.
            </p>
            <p className="sec-sub">
              Lo showroom di Villorba e la sede di Giavera del Montello accolgono
              clienti da tutta la provincia di Treviso, tra cui Montebelluna,
              Conegliano, Castelfranco Veneto, Paese, Spresiano, Volpago del
              Montello, Nervesa della Battaglia e Mogliano Veneto.
            </p>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8" data-gsap="stagger">
            {SEDI.map((sede) => (
              <article
                key={sede.id}
                className="bg-white border border-[#D9D5CC] flex flex-col"
              >
                <img
                  src={sede.photo}
                  alt={sede.photoAlt}
                  width={1600}
                  height={1067}
                  className="w-full aspect-[3/2] object-cover border-b border-[#D9D5CC]"
                />
                <div className="p-7 flex flex-col justify-between flex-1 gap-6">
                  <div>
                    <div className="sede-role">{sede.role}</div>
                    <h2 className="text-2xl lg:text-3xl mb-2">{sede.name}</h2>
                    <p className="text-sm text-[#43494F]">{sede.description}</p>
                  </div>
                  <div>
                    <div className="sede-hours">
                      {sede.id === "giavera" ? (
                        <>
                          <strong>Lun–Ven:</strong>{" "}
                          <span className="hrs">08:00–12:00</span> /{" "}
                          <span className="hrs">14:30–18:00</span>
                          <br />
                          <strong>Sabato:</strong> Chiuso
                          {sede.faxDisplay && (
                            <>
                              <br />
                              <strong>Fax:</strong>{" "}
                              <span className="hrs">{sede.faxDisplay}</span>
                            </>
                          )}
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
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec sec--white">
          <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 parallax-frame">
              <img data-gsap="parallax"
                src="/media/showroom/showroom-villorba-detail.webp"
                alt="Dettaglio esposizione serramenti nello showroom SZ di Villorba"
                width={1600}
                height={1067}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover border border-[#D9D5CC]"
              />
            </div>
            <div className="lg:col-span-6 grid gap-4">
              <div className="sec-kicker">Showroom Villorba · Via Roma, 170</div>
              <h2>Tocca con mano profili, vetri e maniglie.</h2>
              <p className="text-[#43494F]">
                Nello showroom di Villorba puoi valutare finiture effetto legno,
                alluminio verniciato, sezioni di telaio, scuri in PVC e pannelli
                per portoncini blindati Dierre con il supporto di un nostro
                tecnico.
              </p>
              <div className="pt-2">
                <Link href="/contatti" className="btn-sz">
                  <span>Prenota un appuntamento →</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
