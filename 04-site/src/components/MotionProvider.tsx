"use client";

import { MotionConfig, motion, useReducedMotion, useScroll } from "motion/react";
import type { ReactNode } from "react";

export const spring = { type: "spring", stiffness: 320, damping: 32, mass: 0.9 } as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.42 }}>
      {!reduced && <motion.div aria-hidden className="reading-progress" style={{ scaleX: scrollYProgress }} />}
      {children}
    </MotionConfig>
  );
}
