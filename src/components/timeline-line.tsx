"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";

export function TimelineLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <div ref={ref} className="timeline">
      <motion.span className="timeline-progress" style={{ scaleY: reduce ? 1 : scrollYProgress }} aria-hidden="true" />
      {children}
    </div>
  );
}
