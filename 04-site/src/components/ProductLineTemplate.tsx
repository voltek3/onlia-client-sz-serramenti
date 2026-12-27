import { PagePhoto } from "@/components/PagePhoto";
import { requestUrl } from "@/lib/contact";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  METODO_PILLARS,
  PRODUCT_LINES,
  type ProductLine,
} from "@/data/site-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "@/lib/jsonld";

export function ProductLineTemplate({ line }: { line: ProductLine }) {
  const otherLines = PRODUCT_LINES.filter((l) => l.slug !== line.slug);

  return (
    <>
      <JsonLd data={buildServiceJsonLd(line)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: line.title, path: line.route },
        ])}
      />
      {line.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(line.faqs)} />}

      <SiteHeader variant="overlay" currentPath={line.route} />

      <main id="main-content">
        <section className="page-hero">
          <PagePhoto src={line.imgDesktop} mobile={line.imgMobile} alt={line.imgAlt} />
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#linee">Linee Prodotto</Link>
              <span aria-hidden="true">/</span>
              <span>{line.title}</span>
            </nav>
            <h1>{line.title}</h1>
            <p className="sec-sub">{line.longIntro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href={requestUrl(line.route)} className="btn-sz">
                <span>{line.cta}</span>
              </Link>
              <Link
                href="/showroom"
                className="mono text-xs uppercase tracking-wider text-[#F5F3EE] underline underline-offset-4 hover:text-[#FFE403]"
              >
                Vedi dal vivo in Showroom a Villorba
              </Link>
            </div>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start" data-reveal="stagger">
              <div>
                <h2 className="text-[28px] lg:text-[32px] mb-4">
                  Prestazioni e durata nel tempo.
                </h2>
                <ul className="space-y-3 list-none p-0 m-0 text-[#43494F]">
                  {line.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 pb-3 border-b border-[#D9D5CC]"
                    >
                      <span
                        className="mono text-xs text-[#B80018] pt-1"
                        aria-hidden="true"
                      >
                        ■
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

            <div className="grid gap-8">
              <div className="border-b border-[#D9D5CC] pb-8">
                <h2 className="text-xl mb-4">Modelli e serie trattate</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0 text-sm text-[#161A1D]">
                  {line.models.map((m) => (
                    <li key={m} className="mono text-[13px]">
                      · {m}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl mb-4">Ambiti di applicazione</h2>
                <ul className="space-y-2 list-disc pl-5 text-[#43494F]">
                  {line.applications.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-[#5C636A]">{line.ideal}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Posa Qualificata */}
        <section className="sec sec--dark">
          <div className="container">
            <div className="sec-head">
              <h2>Fornitura e posa diretta in provincia di Treviso.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-reveal="stagger">
              {METODO_PILLARS.map((p) => (
                <article key={p.num} className="pillar-card">
                  <div className="pillar-num">{p.num}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ specifiche della linea */}
        {line.faqs.length > 0 && (
          <section className="sec sec--white">
            <div className="container">
              <div className="sec-head">
                <h2>Informazioni utili prima del sopralluogo.</h2>
              </div>
              <div className="faq-list">
                {line.faqs.map((faq) => (
                  <details key={faq.q} className="faq-item">
                    <summary>
                      <span>{faq.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="faq-answer">{faq.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Altre linee prodotto */}
        <section className="sec sec--canvas">
          <div className="container">
            <div className="sec-head">
              <h2>Esplora la gamma completa.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-reveal="stagger">
              {otherLines.map((other) => (
                <Link
                  key={other.slug}
                  href={other.route}
                  className="bg-white border border-[#D9D5CC] p-6 no-underline hover:border-[#161A1D] flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="text-xl text-[#161A1D] mb-2">
                      {other.title}
                    </h3>
                    <p className="text-sm text-[#43494F]">{other.short}</p>
                  </div>
                  <span className="mono text-xs uppercase tracking-wider text-[#B80018]">
                    Apri scheda
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
