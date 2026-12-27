"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(el.children, {
        y: 16,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="hero-content">
      {children}
    </div>
  );
}
