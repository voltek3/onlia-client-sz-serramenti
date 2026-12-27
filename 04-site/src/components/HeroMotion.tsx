"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function PhotoFrame({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: hero ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], hero ? ["0%", "6%"] : ["-2%", "2%"]);
  return (
    <div ref={target} className={hero ? "hero-frame" : "parallax-frame"}>
      <motion.div style={reduced ? undefined : { y, scale: hero ? 1 : 1.05 }}>
        {children}
      </motion.div>
    </div>
  );
}
