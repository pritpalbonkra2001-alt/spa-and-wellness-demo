"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  /** caption overlaid in the centre */
  caption?: string;
  italic?: string;
  className?: string;
  height?: string;
}

/**
 * Full-bleed image band whose photo drifts slowly as you scroll (parallax),
 * with an optional editorial caption. Used as a breather between sections.
 */
export function ParallaxImage({
  src,
  alt,
  caption,
  italic,
  className,
  height = "h-[55vh] min-h-[360px]",
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // image is taller than the frame; slide it within for the parallax effect
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", height, className)}
    >
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[12%] h-[124%]">
        <Image src={src} alt={alt} fill className="object-cover" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 bg-cocoa/30" />
      {caption && (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl font-serif text-4xl font-light leading-[1.05] text-ivory md:text-6xl"
          >
            {caption}{" "}
            {italic && <span className="font-display italic text-clay">{italic}</span>}
          </motion.h2>
        </div>
      )}
    </div>
  );
}
