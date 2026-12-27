"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollChoreography() {
  const path = usePathname();
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.remove("awaiting-entry");
      }
    }, { rootMargin: "0px 0px 90px" });

    // Never rewind visible elements on hydration or history restoration.
    const items = Array.from(document.querySelectorAll(
      '[data-reveal="reveal"], [data-reveal="hairline"], [data-reveal="stagger"] > *'
    )).filter(item => item.getBoundingClientRect().top > innerHeight + 90);
    for (const item of items) {
      item.classList.add("awaiting-entry");
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      items.forEach(item => item.classList.remove("awaiting-entry"));
    };
  }, [path]);
  return null;
}
