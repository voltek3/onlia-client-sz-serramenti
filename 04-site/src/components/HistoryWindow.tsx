"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import "./history.css";

export function HistoryWindow({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end start"],
  });

  // The frame crosses the camera before the landscape. Counter-scale the
  // image inside the aperture so it stays sharp and keeps its proportions.
  const scale = useTransform(scrollYProgress, progress => {
    const t = Math.max(0, (progress - .11) / .89);
    return 1 + 4.5 * t * t;
  });
  const viewScale = useTransform(scale, value => (.78 + (value - 1) * .115) / value);
  const opacity = useTransform(scale, value => Math.max(0, 1 - (value - 1) * 5));
  const glass = useTransform(scale, value => Math.max(0, 1 - (value - 1) * .8));

  return (
    <div className="history-run">
      <div className="history-track" ref={track} aria-hidden />
      <section id="introduzione" className="history-stage" aria-labelledby="history-title">
        <motion.h2 id="history-title" style={reduced ? undefined : { opacity }}>
          Attivi dal <strong>1983</strong>
        </motion.h2>
        <motion.div className="history-window" style={reduced ? undefined : { scale }} aria-hidden>
          <motion.img
            style={reduced ? undefined : { scale: viewScale }}
            src="/media/hero/luce-collina.webp" loading="lazy"
            width={1536} height={1024} alt=""
          />
          <motion.div className="window-reflection" style={reduced ? undefined : { opacity: glass }} />
          <div className="window-profile" />
        </motion.div>
        <motion.div className="history-caption" style={reduced ? undefined : { opacity }}>
          <p>Con oltre 40 anni di esperienza a Giavera del Montello e in provincia di Treviso.</p>
          <p>Infissi in PVC Oknoplast, alluminio a taglio termico, alluminio-legno, scuri, blindati Dierre e portoni garage con posa qualificata PosaClima.</p>
          <Link href="/realizzazioni" className="archive-link">Realizzazioni</Link>
        </motion.div>
      </section>
      <div className="history-next">{children}</div>
    </div>
  );
}
