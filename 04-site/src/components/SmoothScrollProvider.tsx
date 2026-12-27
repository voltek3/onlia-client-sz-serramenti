"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const desktop = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let lenis: Lenis | undefined;
    function setup() {
      lenis?.destroy();
      lenis = desktop.matches ? new Lenis({ autoRaf: true, duration: 0.9 }) : undefined;
    }
    setup();
    desktop.addEventListener("change", setup);

    // Intercept only local fragments. Next handles route changes and history restoration.
    function navigate(event: MouseEvent) {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || !link.hash || link.origin !== location.origin ||
          link.pathname !== location.pathname || link.search !== location.search) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      requestAnimationFrame(() => {
        if (lenis) lenis.scrollTo(section);
        else section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      });
    }
    document.addEventListener("click", navigate, true);
    return () => {
      document.removeEventListener("click", navigate, true);
      desktop.removeEventListener("change", setup);
      lenis?.destroy();
    };
  }, []);

  return children;
}
