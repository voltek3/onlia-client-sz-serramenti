"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollChoreography() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // 1. Subtle scroll-linked parallax on Hero background (<picture> img)
      const heroBg = document.querySelector<HTMLElement>(".hero .hero-bg");
      if (heroBg) {
        gsap.to(heroBg, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 2. Architectural hairline draw (scaleX 0 -> 1, GPU-only)
      gsap.utils.toArray<HTMLElement>('[data-gsap="hairline"]').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // 3. Editorial heading & section-head subtle vertical reveal (stays readable SSR)
      gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // 4. Calibrated stagger for card grids (Partner, Metodo desktop, Sedi, Prodotti)
      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger"]').forEach((container) => {
        const items = Array.from(container.children) as HTMLElement[];
        if (!items.length) return;
        gsap.from(items, {
          y: 20,
          duration: 0.6,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        });
      });

      // 5. Gentle scroll-linked parallax on showroom & product photography (desktop only)
      if (window.matchMedia("(min-width: 1024px)").matches) {
        gsap.utils.toArray<HTMLElement>('[data-gsap="parallax"]').forEach((media) => {
          gsap.fromTo(
            media,
            { yPercent: -4, scale: 1.04 },
            {
              yPercent: 4,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: media,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
