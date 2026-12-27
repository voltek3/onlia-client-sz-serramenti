import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { METODO_PILLARS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Metodo SZ e Posa PosaClima | SZ Serramenti",
  description:
    "Taglio termico e posa qualificata PosaClima a Treviso: controtelaio isolato, nastri autoespandenti e sigillature contro spifferi e condensa.",
  alternates: { canonical: "/posaclima" },
};

const POSA_FAQS = [
  {
    q: "Perché la posa qualificata PosaClima è determinante quanto il serramento?",
    a: "Perché anche il miglior infisso disperde calore e lascia passare rumore se il giunto tra telaio e muratura non è progettato e sigillato con materiali elastici certificati.",
  },
  {
    q: "Che cos’è il taglio termico negli infissi in alluminio?",
    a: "È l’interposizione di barrette isolanti in poliammide tra il guscio metallico esterno e quello interno del profilo, che interrompe la conduzione termica e previene la condensa.",
  },
  {
    q: "Il rilievo misure e la posa sono svolti direttamente da SZ Serramenti?",
    a: "Sì. Dalla sede operativa di Giavera del Montello seguiamo direttamente rilievo misure, fornitura, installazione qualificata e assistenza post-montaggio in provincia di Treviso.",
  },
];

export default function PosaClimaPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Metodo SZ & PosaClima", path: "/posaclima" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(POSA_FAQS)} />

      <SiteHeader variant="solid" currentPath="/posaclima" />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Metodo SZ &amp; PosaClima</span>
            </nav>
            <div className="sec-kicker">
              Metodo SZ · Taglio Termico &amp; PosaClima
            </div>
            <h1>Un buon serramento vale metà senza una posa qualificata.</h1>
            <p className="sec-sub">
              Il taglio termico interrompe il ponte termico nel profilo; la posa
              qualificata PosaClima protegge il giunto tra telaio e muratura da
              spifferi, infiltrazioni d’acqua, muffe e rumore.
            </p>
            <p className="sec-sub">
              Sulla sostituzione dei serramenti possiamo supportare la
              documentazione per le detrazioni fiscali, il Bonus Casa e la
              pratica ENEA, secondo i requisiti vigenti.
            </p>
            <div className="mt-8">
              <Link href="/contatti" className="btn-sz">
                <span>Richiedi un sopralluogo tecnico →</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="sec sec--dark sec-metodo-stage">
          <div className="container">
            <div className="sec-head" data-gsap="reveal">
              <div className="sec-kicker">I 3 pilastri operativi</div>
              <h2>Come lavoriamo in cantiere in provincia di Treviso.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-gsap="stagger">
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

        <section className="sec sec--canvas">
          <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 grid gap-5">
              <div className="sec-kicker">Certificazione PosaClima</div>
              <h2>Sigillatura elastica e duratura del nodo di posa.</h2>
              <p className="text-[#43494F]">
                Il sistema PosaClima sostituisce i vecchi riempimenti rigidi con
                una stratigrafia studiata per assorbire i movimenti naturali tra
                telaio e muratura nel corso degli anni: barriera al vapore sul
                lato interno, isolamento termico e acustico nel giunto centrale,
                protezione alla pioggia battente verso l’esterno.
              </p>
              <ul className="space-y-2 list-disc pl-5 text-[#43494F]">
                <li>Riduzione di dispersioni energetiche e spifferi</li>
                <li>Prevenzione di condensa e muffe sul perimetro del foro</li>
                <li>Tenuta acustica coerente con la vetrocamera scelta</li>
                <li>Assistenza post-montaggio garantita dal team SZ</li>
              </ul>
            </div>
            <div className="lg:col-span-6 bg-white border border-[#D9D5CC] p-10 flex flex-col items-center justify-center gap-6">
              <img
                src="/media/logos/partner-posaclima.png"
                alt="Certificazione PosaClima"
                className="max-h-28 w-auto object-contain"
              />
              <p className="text-center text-sm text-[#43494F] max-w-md">
                SZ Serramenti applica il protocollo qualificato PosaClima su
                serramenti in PVC Oknoplast, alluminio a taglio termico,
                alluminio-legno e portoncini blindati Dierre.
              </p>
            </div>
          </div>
        </section>

        <section className="sec sec--white">
          <div className="container">
            <div className="sec-head">
              <div className="sec-kicker">Domande frequenti</div>
              <h2>Chiarimenti sulla posa qualificata.</h2>
            </div>
            <div className="faq-list">
              {POSA_FAQS.map((faq) => (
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
      </main>

      <SiteFooter />
    </>
  );
}
