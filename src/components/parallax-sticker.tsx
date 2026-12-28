"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ReactNode } from "react";

type ParallaxStickerProps = {
  children: ReactNode;
  className?: string;
  speed?: number;
  rotate?: number;
};

export function ParallaxSticker({ children, className, speed = 35, rotate = 0 }: ParallaxStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y: reduceMotion ? 0 : y, rotate }}
    >
      {children}
    </motion.div>
  );
}
