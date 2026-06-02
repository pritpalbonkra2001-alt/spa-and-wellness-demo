"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Wraps page content in a soft enter transition. Rendered from app/template.tsx,
 * which re-mounts on every route change — so this fires on each navigation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
