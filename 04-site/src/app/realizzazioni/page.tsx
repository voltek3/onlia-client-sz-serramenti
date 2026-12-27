import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { B2B_CLIENTS, PRODUCT_LINES } from "@/data/site-data";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Realizzazioni & Clienti B2B a Treviso | SZ Serramenti",
  description:
    "Serramenti, vetrate, facciate continue e chiusure tecniche realizzate da SZ Serramenti per privati e 11 aziende industriali in provincia di Treviso.",
  alternates: { canonical: "/realizzazioni" },
};

export default function RealizzazioniPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Realizzazioni", path: "/realizzazioni" },
        ])}
      />

      <SiteHeader variant="solid" currentPath="/realizzazioni" />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Realizzazioni</span>
            </nav>
            <div className="sec-kicker">
              Cantieri residenziali &amp; referenze B2B
            </div>
            <h1>Progetti residenziali e forniture industriali a Treviso.</h1>
            <p className="sec-sub">
              Dalle ristrutturazioni di abitazioni private alle facciate
              continue e chiusure tecniche per sedi aziendali e stabilimenti del
              territorio trevigiano.
            </p>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container">
            <div className="sec-head">
              <div className="sec-kicker">Ambiti di intervento</div>
              <h2>Sei linee applicate su misura in cantiere.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-gsap="stagger">
              {PRODUCT_LINES.map((line) => (
                <article
                  key={line.slug}
                  className="bg-white border border-[#D9D5CC] flex flex-col"
                >
                  <img
                    src={line.imgDesktop}
                    alt={line.imgAlt}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover border-b border-[#D9D5CC]"
                  />
                  <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                    <div>
                      <div className="mono text-xs uppercase tracking-wider text-[#5C636A] mb-2">
                        {line.number} · {line.brand}
                      </div>
                      <h3 className="text-xl mb-2">{line.title}</h3>
                      <p className="text-sm text-[#43494F]">{line.short}</p>
                    </div>
                    <Link
                      href={line.route}
                      className="mono text-xs uppercase tracking-wider text-[#B80018] no-underline hover:underline"
                    >
                      Vedi scheda tecnica →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec--dark">
          <div className="container">
            <div className="sec-head">
              <div className="sec-kicker">
                Referenze aziendali &amp; industriali (B2B)
              </div>
              <h2>
                11 realtà industriali e commerciali servite sul territorio.
              </h2>
              <p className="sec-sub">
                Collaboriamo con aziende, studi tecnici, geometri e architetti
                per serramenti in alluminio a taglio termico, facciate continue
                FX 50 / FX 65 e chiusure certificate.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 items-center" data-gsap="stagger">
              {B2B_CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="border border-[rgba(245,243,238,0.14)] bg-[#20252A] p-6 flex items-center justify-center min-h-[112px]"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="eager"
                    decoding="async"
                    className="h-[54px] md:h-[68px] w-auto max-w-[200px] object-contain"
                    style={{ filter: "brightness(0) invert(1)", opacity: 0.9 }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link href="/contatti" className="btn-sz">
                <span>Richiedi una consulenza per il tuo progetto →</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
