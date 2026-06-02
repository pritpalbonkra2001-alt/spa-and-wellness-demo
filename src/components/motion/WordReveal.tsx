"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordRevealProps {
  text: string;
  className?: string;
  /** words to render in italic serif accent (matched case-insensitively) */
  accent?: string[];
  delay?: number;
  as?: "h1" | "h2" | "p";
}

/**
 * Reveals a headline word-by-word with a soft rise.
 * Accent words render in italic for the editorial serif look.
 */
export function WordReveal({
  text,
  className,
  accent = [],
  delay = 0,
  as = "h1",
}: WordRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const accentSet = new Set(accent.map((w) => w.toLowerCase()));
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn("inline-block", className)}
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.12, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => {
        const isAccent = accentSet.has(
          word.toLowerCase().replace(/[^a-z]/gi, ""),
        );
        return (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden">
            <motion.span
              className={cn(
                "inline-block",
                isAccent && "italic font-light text-clay",
              )}
              aria-hidden
              variants={{
                hidden: { y: reduce ? 0 : "110%", opacity: reduce ? 1 : 0 },
                show: {
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}
