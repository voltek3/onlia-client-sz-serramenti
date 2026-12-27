import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY } from "@/data/site-data";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Cookie Policy (Sito Cookieless) | SZ Serramenti",
  description:
    "Informativa sui cookie di SZ Serramenti: architettura cookieless senza cookie di profilazione né script pubblicitari di terze parti.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy" },
        ])}
      />
      <SiteHeader variant="solid" currentPath="/cookie-policy" />

      <main id="main-content">
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Percorso di navigazione">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Cookie Policy</span>
            </nav>
            <div className="sec-kicker">
              Architettura Cookieless · Conformità Garante Privacy
            </div>
            <h1>Informativa sui Cookie</h1>
          </div>
        </section>

        <section className="sec sec--canvas">
          <div className="container">
            <article className="legal-prose">
              <h2>1. Titolare del sito</h2>
              <p>
                <strong>{COMPANY.legalName}</strong> · {COMPANY.legalAddress} ·
                P.IVA <strong>{COMPANY.vatNumber}</strong> ·{" "}
                <a href={`mailto:${COMPANY.email}`} className="underline">
                  {COMPANY.email}
                </a>
                .
              </p>

              <h2>2. Scelta progettuale cookieless</h2>
              <p>
                Questo sito è progettato con architettura{" "}
                <strong>cookieless</strong>:
              </p>
              <ul>
                <li>
                  <strong>Zero cookie di profilazione o marketing</strong>;
                </li>
                <li>
                  <strong>Zero pixel pubblicitari o traccianti di terze parti</strong>;
                </li>
                <li>
                  <strong>Font ospitati localmente</strong> sul dominio del sito
                  (nessuna richiesta verso server esterni di terze parti);
                </li>
                <li>
                  <strong>Nessun iframe di terze parti</strong> incorporato nelle
                  pagine (i collegamenti a Google Maps si aprono solo su clic
                  esplicito dell’utente in una nuova scheda).
                </li>
              </ul>

              <h2>3. Assenza di banner invasivi</h2>
              <p>
                In conformità alle Linee Guida del Garante per la protezione dei
                dati personali in materia di cookie e altri strumenti di
                tracciamento, non utilizzando cookie non tecnici né di
                profilazione non è richiesto un banner di acquisizione del
                consenso pubblicitario.
              </p>

              <h2>4. Eventuali aggiornamenti futuri</h2>
              <p>
                Qualora in futuro venissero introdotti cookie analitici non
                anonimizzati o strumenti di marketing di terze parti, questa
                informativa sarà aggiornata preventivamente e verrà attivato un
                meccanismo di raccolta del consenso esplicito prima del
                caricamento di qualsiasi script non tecnico.
              </p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
