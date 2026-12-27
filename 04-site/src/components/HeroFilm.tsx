"use client";

import { useEffect, useRef, useState } from "react";

export function HeroFilm() {
  const toggleFilm = useRef<() => void>(() => {});
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = matchMedia("(orientation: portrait)");
    let paused = reduced.matches;
    let visible = false;

    function sync() {
      if (!visible || paused || document.hidden) {
        video.pause();
        return;
      }
      video.muted = true;
      video.play().catch(() => setPlaying(false));
    }
    function source() {
      setLoaded(false);
      setFailed(false);
      const format = portrait.matches ? "mobile" : "desktop";
      video.src = "/media/hero/luce-" + format + ".mp4";
      sync();
    }
    function preference() {
      paused = reduced.matches;
      sync();
    }
    function toggle() {
      paused = !video.paused;
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    source();
    portrait.addEventListener("change", source);
    reduced.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    toggleFilm.current = toggle;
    return () => {
      observer.disconnect();
      portrait.removeEventListener("change", source);
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  return (
    <div className="hero-film">
      <picture>
        <source media="(orientation: portrait)" srcSet="/media/hero/luce-mobile.webp" />
        <img src="/media/hero/luce-desktop.webp" width={1600} height={900}
          fetchPriority="high" loading="eager" alt="Vetrate scorrevoli affacciate sulle colline al tramonto" />
      </picture>
      <video ref={film} muted loop playsInline preload="none" aria-hidden="true"
        className={loaded && !failed ? "ready" : ""}
        onPlaying={() => { setLoaded(true); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)} />
      {!failed && <button type="button" className="film-toggle" onClick={() => toggleFilm.current()}>
        {playing ? "Pausa" : "Riproduci"}
      </button>}
    </div>
  );
}
