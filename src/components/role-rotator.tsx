"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const roles = ["HELLO, WORLD!", "WEB DEVELOPER", "ANDROID BUILDER", "SYSTEM INTEGRATOR", "IOT TINKERER"];

export function RoleRotator() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <span className="role-rotator">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.22 }}>
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
