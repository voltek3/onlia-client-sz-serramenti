import Link from "next/link";
import { HeroMotion } from "@/components/HeroMotion";
import {
  FaqSection,
  LineeSection,
  MetodoSection,
  ReviewsSection,
  ShowroomSection,
} from "@/components/HomeInteractiveSections";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { B2B_CLIENTS, HOME_FAQS, PARTNERS } from "@/data/site-data";
import {
  buildFaqJsonLd,
  buildOrganizationAndLocationsJsonLd,
} from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationAndLocationsJsonLd()} />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      <SiteHeader variant="overlay" currentPath="/" />

      <main id="main-content">
        {/* SEZ. 1 — HERO FULL-BLEED PULITO (picture AVIF/WebP 16:9 desktop + 9:16 mobile) */}
        <section id="hero" className="hero">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/media/hero/hero-desktop.avif"
              type="image/avif"
            />
            <source
              media="(min-width: 768px)"
              srcSet="/media/hero/hero-desktop.webp"
              type="image/webp"
            />
            <source
              media="(max-width: 767px)"
              srcSet="/media/hero/hero-mobile.avif"
              type="image/avif"
            />
            <source
              media="(max-width: 767px)"
              srcSet="/media/hero/hero-mobile.webp"
              type="image/webp"
            />
            <img
              className="hero-bg"
              src="/media/hero/hero-desktop.webp"
              alt="Serramenti e vetrate su misura SZ Serramenti in provincia di Treviso"
              width={2560}
              height={1440}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="hero-scrim" aria-hidden="true" />
          <div className="container">
            <HeroMotion>
              <h1>Serramenti su misura, posati a regola d’arte a Treviso.</h1>
              <p className="hero-lead">
                Attivi dal 1983, con oltre 40 anni di esperienza a Giavera del
                Montello e in provincia di Treviso. Infissi in PVC Oknoplast,
                alluminio a taglio termico, alluminio-legno, scuri, blindati
                Dierre e portoni garage con posa qualificata PosaClima.
              </p>
              <Link className="btn-sz" href="#contatti">
                <span>Richiedi sopralluogo →</span>
              </Link>
            </HeroMotion>
          </div>
        </section>

        {/* SEZ. 2 — METODO SZ / POSACLIMA (Dark #161A1D, ZERO SVG blueprint) */}
        <MetodoSection />

        {/* SEZ. 3 — SEI LINEE TECNICHE (Mobile IG Stories 100svh | Desktop 6 Tab) */}
        <LineeSection />

        {/* SEZ. 4 — PARTNER UFFICIALI (Oknoplast 2 tile + SPI, Dierre, PosaClima) */}
        <section
          id="partner"
          className="sec sec--canvas"
          aria-labelledby="partner-title"
        >
          <div className="container">
            <div className="sec-head" data-gsap="reveal">
              <div className="sec-kicker">
                Partner ufficiali &amp; certificazioni
              </div>
              <h2 id="partner-title">
                Marchi certificati e posa qualificata.
              </h2>
              <p className="sec-sub">
                Selezioniamo solo produttori certificati e sistemi di posa
                testati per prestazioni durature nel tempo.
              </p>
            </div>

            <div className="arch-hairline mb-8" data-gsap="hairline" aria-hidden="true" />
            <div className="partners-grid" data-gsap="stagger">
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

        {/* SEZ. 5 — RECENSIONI GOOGLE (White, opacity:1 SSR, mobile swipe) */}
        <ReviewsSection />

        {/* SEZ. 6 — FASCIA NERA MARQUEE 11 REALTÀ B2B (#161A1D, loghi 2x bianchi) */}
        <section
          id="clienti-b2b"
          className="sec sec--dark sec--b2b"
          aria-labelledby="b2b-title"
        >
          <div className="container b2b-head" data-gsap="reveal">
            <div className="sec-kicker">
              Referenze aziendali &amp; industriali
            </div>
            <h2 id="b2b-title">
              Realtà industriali e commerciali servite in provincia di Treviso.
            </h2>
          </div>

          <div
            className="marquee-viewport"
            aria-label="11 realtà industriali e commerciali servite da SZ Serramenti"
          >
            <div className="marquee-track">
              <div className="marquee-group">
                {B2B_CLIENTS.map((client) => (
                  <div key={client.name} className="b2b-item">
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <div className="marquee-group" aria-hidden="true">
                {B2B_CLIENTS.map((client) => (
                  <div key={`dup-${client.name}`} className="b2b-item">
                    <img src={client.logo} alt="" loading="eager" decoding="async" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEZ. 7 — SHOWROOM / DUE SEDI */}
        <ShowroomSection />

        {/* SEZ. 8 — FAQ GEO (3 visibili chiuse di default + Vedi altro -> 6) */}
        <FaqSection />
      </main>

      {/* SEZ. 9 — CONTATTI & FOOTER PULITO (ZERO form, ZERO disegno tecnico) */}
      <SiteFooter />
    </>
  );
}
