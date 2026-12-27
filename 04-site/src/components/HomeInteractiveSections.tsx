"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  COMUNI_SERVITI,
  COMPANY,
  HOME_FAQS,
  METODO_PILLARS,
  PRODUCT_LINES,
  REVIEWS,
  SEDI,
} from "@/data/site-data";

const STORY_DURATION_MS = 5500;

function StarRow() {
  return (
    <span className="stars" role="img" aria-label="5 stelle su 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.4l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8 6.2 20l1.5-6.5-5-4.4 6.6-.6z" />
        </svg>
      ))}
    </span>
  );
}

/* SEZ. 2 — METODO SZ / POSACLIMA (ZERO SVG blueprint) */
export function MetodoSection() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((c, idx) => {
      const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  }, []);

  const scrollToSlide = (idx: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
      setActiveSlide(idx);
    }
  };

  return (
    <section
      id="metodo"
      className="sec sec--dark sec-metodo-stage"
      aria-labelledby="metodo-title"
    >
      <div className="container">
        <div className="sec-head" data-gsap="reveal">
          <div className="sec-kicker">
            Metodo SZ · Taglio Termico &amp; PosaClima
          </div>
          <h2 id="metodo-title">
            Un buon serramento vale metà senza una posa qualificata.
          </h2>
          <div className="arch-hairline" data-gsap="hairline" aria-hidden="true" />
          <p className="sec-sub">
            Il <strong>taglio termico</strong> separa fisicamente il metallo
            esterno da quello interno con barrette isolanti ad alta densità,
            bloccando freddo e condensa; la{" "}
            <strong>posa qualificata PosaClima</strong> sigilla in modo elastico
            il nodo tra telaio e muratura per azzerare spifferi e ponti termici.
          </p>
        </div>

        <div
          className="metodo-slider"
          id="metodoSlider"
          ref={sliderRef}
          data-gsap="stagger"
          onScroll={handleScroll}
          tabIndex={0}
          role="region"
          aria-label="I tre pilastri del Metodo SZ"
        >
          {METODO_PILLARS.map((pillar) => (
            <article key={pillar.num} className="pillar-card">
              <div className="pillar-num">{pillar.num}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>

        <div
          className="slider-dots slider-dots--metodo"
          aria-label="Indicatore schede Metodo SZ"
        >
          {METODO_PILLARS.map((p, idx) => (
            <button
              key={p.num}
              type="button"
              className={`slider-dot ${activeSlide === idx ? "is-active" : ""}`}
              aria-label={`Scheda ${idx + 1}`}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/posaclima"
            className="mono text-xs uppercase tracking-wider text-[#FFE403] no-underline hover:underline"
          >
            Approfondisci il Metodo SZ &amp; PosaClima →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* SEZ. 3 — SEI LINEE TECNICHE (Mobile: IG Stories 100svh | Desktop: 6 Tab) */
export function LineeSection() {
  const [desktopIdx, setDesktopIdx] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const startTimeRef = useRef<number>(0);

  const goStory = useCallback((nextIdx: number) => {
    const wrapped =
      ((nextIdx % PRODUCT_LINES.length) + PRODUCT_LINES.length) %
      PRODUCT_LINES.length;
    setStoryIdx(wrapped);
    setProgress(0);
    startTimeRef.current = performance.now();
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(100);
      return;
    }

    let rafId = 0;
    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(100, (elapsed / STORY_DURATION_MS) * 100);
      setProgress(pct);
      if (elapsed >= STORY_DURATION_MS) {
        setStoryIdx((prev) => (prev + 1) % PRODUCT_LINES.length);
        startTimeRef.current = now;
        setProgress(0);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeStory = PRODUCT_LINES[storyIdx];
  const activeDesk = PRODUCT_LINES[desktopIdx];

  return (
    <section
      id="linee"
      className="sec-linee"
      aria-labelledby="linee-title"
    >
      {/* MOBILE INSTAGRAM STORIES (100svh, tutto testo visibile, zero Altro, zero Scorri) */}
      <div
        className="stories-mobile"
        id="storiesMobile"
        aria-label="Sei linee tecniche — Stories interattive"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0].clientX;
          touchStartY.current = e.changedTouches[0].clientY;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          const dy = e.changedTouches[0].clientY - touchStartY.current;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goStory(storyIdx + 1);
            else goStory(storyIdx - 1);
          }
        }}
      >
        <img
          className="story-slide-img"
          src={activeStory.imgMobile}
          alt={activeStory.imgAlt}
          width={1080}
          height={1920}
          loading="lazy"
        />
        <div className="story-scrim-top" aria-hidden="true" />
        <div className="story-scrim-bottom" aria-hidden="true" />

        <div className="story-progress" aria-hidden="true">
          {PRODUCT_LINES.map((line, i) => (
            <div key={line.slug} className="story-seg">
              <div
                className="story-seg-fill"
                style={{
                  width:
                    i < storyIdx
                      ? "100%"
                      : i === storyIdx
                        ? `${progress}%`
                        : "0%",
                }}
              />
            </div>
          ))}
        </div>

        <div className="story-tap-zones">
          <button
            type="button"
            aria-label="Linea precedente"
            onClick={() => goStory(storyIdx - 1)}
          />
          <button
            type="button"
            aria-label="Linea successiva"
            onClick={() => goStory(storyIdx + 1)}
          />
        </div>

        <div className="story-caption">
          <div className="story-brand">{activeStory.brand}</div>
          <h2 className="story-title">{activeStory.title}</h2>
          <p className="story-short">{activeStory.short}</p>
          <ul className="story-bullets">
            {activeStory.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="story-caption-actions">
            <Link className="btn-sz btn-sz--sm" href="/contatti">
              <span>{activeStory.storyCta}</span>
            </Link>
            <Link
              href={activeStory.route}
              className="mono text-xs uppercase tracking-wider text-[#F5F3EE] underline underline-offset-4 py-2 px-1"
            >
              Scheda tecnica
            </Link>
          </div>
        </div>
      </div>

      {/* DESKTOP SELECTOR (6 tab puliti, ZERO barra gialla sul tab nero) */}
      <div className="linee-desktop">
        <div className="container">
          <div className="sec-head" data-gsap="reveal">
            <div className="sec-kicker">Gamma completa · 6 linee tecniche</div>
            <h2 id="linee-title">
              Sei linee tecniche per luce, silenzio e protezione.
            </h2>
          </div>

          <div
            className="line-tabs"
            role="tablist"
            aria-label="Linee prodotto SZ Serramenti"
          >
            {PRODUCT_LINES.map((line, i) => (
              <button
                key={line.slug}
                type="button"
                className={`line-tab ${desktopIdx === i ? "active" : ""}`}
                role="tab"
                aria-selected={desktopIdx === i}
                onClick={() => setDesktopIdx(i)}
              >
                <small>{line.number}</small>
                {line.tabLabel}
              </button>
            ))}
          </div>

          <div className="line-panel" role="tabpanel">
            <div>
              <div className="line-panel-brand">{activeDesk.brand}</div>
              <h3>{activeDesk.title}</h3>
              <p>{activeDesk.desc}</p>
              <ul>
                {activeDesk.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-5">
                <Link className="btn-sz" href="/contatti">
                  <span>{activeDesk.cta}</span>
                </Link>
                <Link
                  href={activeDesk.route}
                  className="mono text-xs uppercase tracking-wider text-[#161A1D] underline underline-offset-4 hover:text-[#B80018]"
                >
                  Scheda tecnica completa →
                </Link>
              </div>
            </div>
            <div className="parallax-frame">
              <img
                className="line-panel-photo"
                data-gsap="parallax"
                src={activeDesk.imgDesktop}
                alt={activeDesk.imgAlt}
                width={1600}
                height={1200}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SEZ. 5 — RECENSIONI GOOGLE (always-visible opacity:1 SSR, mobile swipe) */
export function ReviewsSection() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((c, idx) => {
      const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  }, []);

  const scrollToSlide = (idx: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
      setActiveSlide(idx);
    }
  };

  return (
    <section
      id="recensioni"
      className="sec sec--white"
      aria-labelledby="recensioni-title"
    >
      <div className="container">
        <div className="reviews-grid">
          <div>
            <div className="sec-kicker">Recensioni pubbliche Google</div>
            <h2 id="recensioni-title">
              Cosa dicono i clienti di SZ Serramenti.
            </h2>
            <div className="score-num mono">{COMPANY.googleRating} / 5</div>
            <div className="mono text-[13px] text-[#5C636A]">
              {COMPANY.googleReviewCount} recensioni verificate su Google Maps ·
              Sede di Giavera del Montello
            </div>
            <a
              className="reviews-link"
              href={COMPANY.googleMapsGiaveraUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Leggi tutte le recensioni su Google Maps →
            </a>
          </div>

          <div>
            <div
              className="review-cards"
              id="reviewsSlider"
              ref={sliderRef}
              onScroll={handleScroll}
              tabIndex={0}
              role="region"
              aria-label="Recensioni verificate clienti"
            >
              {REVIEWS.map((rev) => (
                <article key={rev.author} className="review-card">
                  <blockquote>«{rev.text}»</blockquote>
                  <div className="review-author">
                    <StarRow /> · {rev.author} — {rev.source}
                  </div>
                </article>
              ))}
            </div>

            <div
              className="slider-dots slider-dots--light slider-dots--reviews"
              aria-label="Indicatore recensioni"
            >
              {REVIEWS.map((rev, idx) => (
                <button
                  key={rev.author}
                  type="button"
                  className={`slider-dot ${activeSlide === idx ? "is-active" : ""}`}
                  aria-label={`Recensione ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SEZ. 7 — SHOWROOM / DUE SEDI (Mobile 50/50 tab | Desktop 2 card affiancate) */
export function ShowroomSection() {
  const [activeSede, setActiveSede] = useState(0);

  return (
    <section id="sedi" className="sec sec--canvas" aria-labelledby="sedi-title">
      <div className="container">
        <div className="sec-head" data-gsap="reveal">
          <div className="sec-kicker">Due sedi in provincia di Treviso</div>
          <h2 id="sedi-title">Produzione a Giavera, showroom a Villorba.</h2>
          <p className="sec-sub">
            Vieni a toccare con mano profili, vetri, scuri e finiture dal vivo
            con la consulenza del nostro personale tecnico. Riceviamo clienti da
            tutta la provincia di Treviso, tra cui {COMUNI_SERVITI.join(", ")}.
          </p>
        </div>

        <div
          className="sedi-tabs"
          role="tablist"
          aria-label="Seleziona sede SZ Serramenti"
        >
          {SEDI.map((sede, idx) => (
            <button
              key={sede.id}
              type="button"
              className={`sede-tab ${activeSede === idx ? "is-active" : ""}`}
              role="tab"
              aria-selected={activeSede === idx}
              aria-controls={`sede-${sede.id}`}
              onClick={() => setActiveSede(idx)}
            >
              {sede.tabLabel}
            </button>
          ))}
        </div>

        <div className="sedi-grid" data-gsap="stagger">
          {SEDI.map((sede, idx) => (
            <article
              key={sede.id}
              className={`sede-card ${activeSede === idx ? "is-active" : ""}`}
              id={`sede-${sede.id}`}
              role="tabpanel"
            >
              <div className="parallax-frame">
                <img
                  className="sede-photo"
                  data-gsap="parallax"
                  src={sede.photo}
                  alt={sede.photoAlt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                />
              </div>
              <div className="sede-body">
                <div>
                  <div className="sede-role">{sede.role}</div>
                  <h3>{sede.name}</h3>
                  <p className="sede-addr">{sede.description}</p>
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
      </div>
    </section>
  );
}

/* SEZ. 8 — FAQ GEO (3 visibili chiuse di default + "Vedi altro" -> 6) */
export function FaqSection() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="faq" className="sec sec--white" aria-labelledby="faq-title">
      <div className="container">
        <div className="sec-head" data-gsap="reveal">
          <div className="sec-kicker">Domande frequenti</div>
          <h2 id="faq-title">Risposte chiare prima del sopralluogo.</h2>
        </div>

        <div className="faq-list" id="faqList">
          {HOME_FAQS.map((item, idx) => {
            const isExtra = idx >= 3;
            return (
              <details
                key={item.q}
                className={`faq-item ${isExtra ? "faq-item--extra" : ""}`}
                hidden={isExtra && !showAll}
              >
                <summary>
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="faq-answer">{item.a}</div>
              </details>
            );
          })}
        </div>

        <div className="faq-more-wrap">
          <button
            type="button"
            className="btn-sz btn-sz--sm"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>{showAll ? "Mostra meno" : "Vedi altro"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
