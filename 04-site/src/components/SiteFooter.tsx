import Link from "next/link";
import { HomeQuickForm } from "@/components/HomeQuickForm";
import { COMUNI_SERVITI, COMPANY, PRODUCT_LINES, SEDI } from "@/data/site-data";

export function SiteFooter() {
  return (
    <footer id="contatti" className="footer-clean">
      <div className="container">
        <div className="footer-top">
          <div className="sec-kicker">Contatto diretto · Provincia di Treviso</div>
          <h2>Parla direttamente con il nostro team tecnico.</h2>

          <div className="contacts-big-list">
            <div className="contact-big-item">
              <span className="contact-big-label">
                {SEDI[0].shortName} · Lun–Ven{" "}
                <span className="nowrap">08:00–12:00</span> /{" "}
                <span className="nowrap">14:30–18:00</span>
              </span>
              <a className="contact-big-link mono" href={SEDI[0].phoneHref}>
                {SEDI[0].phoneDisplay}
              </a>
            </div>
            <div className="contact-big-item">
              <span className="contact-big-label">
                {SEDI[1].shortName} · Mar–Ven{" "}
                <span className="nowrap">16:00–19:00</span> · Sab{" "}
                <span className="nowrap">10:00–12:00</span>
              </span>
              <a className="contact-big-link mono" href={SEDI[1].phoneHref}>
                {SEDI[1].phoneDisplay}
              </a>
            </div>
            <div className="contact-big-item">
              <span className="contact-big-label">
                Email preventivi e progetti
              </span>
              <a
                className="contact-big-link"
                href={`mailto:${COMPANY.email}`}
              >
                {COMPANY.email}
              </a>
            </div>
          </div>

          <div className="home-quick-wrap">
            <h3 className="home-quick-title">Preventivo rapido o appuntamento in showroom</h3>
            <p className="home-quick-lead">
              Lascia nome, un recapito e il comune. Puoi chiedere un appuntamento
              in showroom, un sopralluogo e preventivo, informazioni sui prodotti
              o assistenza post-vendita. Per detrazioni fiscali, Bonus Casa e
              pratica ENEA indica il tipo di intervento nel messaggio.
            </p>
            <HomeQuickForm />
          </div>

          <p className="comuni-note">
            Serviamo privati e aziende in provincia di Treviso, tra cui{" "}
            {COMUNI_SERVITI.join(", ")}.
          </p>

          <nav
            aria-label="Mappa del sito nel footer"
            className="mt-10 pt-8 border-t border-[rgba(245,243,238,0.12)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm text-[#B5BDC4]"
          >
            <div>
              <div className="mono text-[11px] uppercase tracking-wider text-[#F5F3EE] mb-3">
                Linee Prodotto
              </div>
              <ul className="space-y-2 list-none p-0 m-0">
                {PRODUCT_LINES.map((line) => (
                  <li key={line.slug}>
                    <Link
                      href={line.route}
                      className="no-underline hover:text-[#FFE403] transition-colors"
                    >
                      {line.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mono text-[11px] uppercase tracking-wider text-[#F5F3EE] mb-3">
                Azienda &amp; Metodo
              </div>
              <ul className="space-y-2 list-none p-0 m-0">
                <li>
                  <Link href="/posaclima" className="no-underline hover:text-[#FFE403] transition-colors">
                    Metodo SZ &amp; PosaClima
                  </Link>
                </li>
                <li>
                  <Link href="/realizzazioni" className="no-underline hover:text-[#FFE403] transition-colors">
                    Realizzazioni &amp; Clienti B2B
                  </Link>
                </li>
                <li>
                  <Link href="/azienda" className="no-underline hover:text-[#FFE403] transition-colors">
                    Chi Siamo
                  </Link>
                </li>
                <li>
                  <Link href="/showroom" className="no-underline hover:text-[#FFE403] transition-colors">
                    Due Sedi &amp; Showroom
                  </Link>
                </li>
                <li>
                  <Link href="/contatti" className="no-underline hover:text-[#FFE403] transition-colors">
                    Contatti &amp; Richiesta Sopralluogo
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="mono text-[11px] uppercase tracking-wider text-[#F5F3EE] mb-3">
                Informazioni Legali
              </div>
              <ul className="space-y-2 list-none p-0 m-0">
                <li>
                  <Link href="/privacy" className="no-underline hover:text-[#FFE403] transition-colors">
                    Privacy Policy (GDPR)
                  </Link>
                </li>
                <li>
                  <Link href="/cookie-policy" className="no-underline hover:text-[#FFE403] transition-colors">
                    Cookie Policy (Cookieless)
                  </Link>
                </li>
                <li>
                  <Link href="/note-legali" className="no-underline hover:text-[#FFE403] transition-colors">
                    Note Legali &amp; Dati Societari
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand-row">
            <img
              src="/media/logos/logo-sz-dark.svg"
              alt="SZ Serramenti"
              width={110}
              height={62}
            />
            <div className="footer-legal">
              {COMPANY.legalName} · {COMPANY.legalAddress} · P.IVA{" "}
              {COMPANY.vatNumber}
            </div>
          </div>
          <div className="footer-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
            <Link href="/note-legali">Note Legali</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
