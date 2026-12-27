"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";

const projects = [
  [18, "Veranda vetrata con copertura trasparente sul giardino"],
  [28, "Porta finestra in legno sotto il portico"],
  [2, "Dettaglio del profilo bianco della finestra"],
  [26, "Vetrata a tutta altezza in soggiorno"],
  [10, "Luce radente lungo i profili angolari"],
  [19, "Dettaglio della copertura vetrata sul cortile"],
  [25, "Finestra in legno affacciata sul verde"],
  [4, "Finestra panoramica sulla zona pranzo"],
  [8, "Profilo della schermatura esterna"],
  [27, "Serramento in legno con vista sul giardino"],
] as const;

function useGallery(count: number) {
  const [index, setIndex] = useState(0);
  const start = useRef([0, 0]);
  const step = (delta: number) => setIndex(i => (i + count + delta) % count);
  const gestures = {
    onTouchStart(event: React.TouchEvent) {
      const touch = event.touches[0];
      start.current = [touch.clientX, touch.clientY];
    },
    onTouchEnd(event: React.TouchEvent) {
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.current[0];
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(touch.clientY - start.current[1]) * 1.5)
        step(dx < 0 ? 1 : -1);
    },
    onKeyDown(event: React.KeyboardEvent) {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    },
  };
  const controls = (
    <div className="gallery-controls">
      <span className="gallery-count" aria-live="polite" aria-atomic="true">
        {String(index + 1).padStart(2, "0")}
        <span className="gallery-meter"><span style={{transform: `scaleX(${(index + 1) / count})`}} /></span>
        {String(count).padStart(2, "0")}
      </span>
      {[-1, 1].map(delta => (
        <motion.button key={delta} type="button" className="photo-step" whileTap={{scale: .97}}
          onClick={() => step(delta)} aria-label={delta > 0 ? "Foto successiva" : "Foto precedente"}>
          {delta > 0 ? "Avanti" : "Indietro"}
        </motion.button>
      ))}
    </div>
  );
  return { index, setIndex, gestures, controls };
}

export function ProjectGallery() {
  const { index, setIndex, gestures, controls } = useGallery(projects.length);
  const dialog = useRef<HTMLDialogElement>(null);
  const [id, description] = projects[index];
  return (
    <section className="container project-archive" aria-label="Galleria realizzazioni">
      <div className="project-grid" data-reveal="stagger">
        {projects.map(([number, alt], i) => (
          <button type="button" key={number} onClick={() => {
            setIndex(i);
            dialog.current?.showModal();
          }}>
            <img src={`/media/progetti/${number}.webp`} alt={alt} loading="lazy" />

          </button>
        ))}
      </div>
      <dialog ref={dialog} className="project-view" aria-label="Realizzazioni" data-lenis-prevent {...gestures}>
        <button type="button" className="close-view" aria-label="Chiudi foto" onClick={() => dialog.current?.close()}>×</button>
        <img key={id} src={`/media/progetti/${id}.webp`} alt={description} loading="lazy" />
        {controls}
      </dialog>
    </section>
  );
}
