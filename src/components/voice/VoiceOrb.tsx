"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type VoiceState = "idle" | "listening" | "thinking" | "speaking";

/** Animated orb that pulses to reflect the voice agent's state. */
export function VoiceOrb({ state }: { state: VoiceState }) {
  const speaking = state === "speaking";
  const listening = state === "listening";
  const thinking = state === "thinking";

  return (
    <div className="relative grid h-44 w-44 place-items-center">
      {/* outer halos */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className={cn(
            "absolute rounded-full",
            listening ? "bg-sage/30" : speaking ? "bg-clay/30" : "bg-taupe/20",
          )}
          style={{ width: 176, height: 176 }}
          animate={
            state === "idle"
              ? { scale: 1, opacity: 0.25 }
              : { scale: [1, 1.35, 1], opacity: [0.4, 0, 0.4] }
          }
          transition={{
            duration: speaking ? 1.4 : 2.2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* core */}
      <motion.div
        className="relative grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-clay via-beige to-sage shadow-[0_10px_40px_hsl(var(--cocoa)/0.3)]"
        animate={
          speaking
            ? { scale: [1, 1.08, 0.96, 1.05, 1] }
            : listening
              ? { scale: [1, 1.04, 1] }
              : { scale: 1 }
        }
        transition={{
          duration: speaking ? 0.6 : 1.6,
          repeat: state === "idle" ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.div
          className="h-16 w-16 rounded-full bg-ivory/40 backdrop-blur-sm"
          animate={thinking ? { rotate: 360 } : { rotate: 0 }}
          transition={{
            duration: 3,
            repeat: thinking ? Infinity : 0,
            ease: "linear",
          }}
        />
      </motion.div>
    </div>
  );
}
