"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE } from "@/lib/constants";
import { WordReveal } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/button";

// 3D scene is client-only; never server-rendered.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export function Hero() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-beige/60 via-ivory to-ivory">
      {/* 3D layer */}
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* soft vignette so text stays legible over the 3D */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--ivory)/0.55)_85%)]" />

      <div className="relative z-10 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="eyebrow"
        >
          {SITE.name} · Wellness Sanctuary
        </motion.p>

        <WordReveal
          as="h1"
          text="THE ART OF RELAXATION"
          accent={["OF"]}
          delay={0.4}
          className="mx-auto mt-6 max-w-4xl font-serif text-[clamp(2.75rem,9vw,7rem)] font-light leading-[0.92] tracking-tight text-cocoa"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mx-auto mt-8 max-w-md text-base text-cocoa/70"
        >
          Customized wellness experiences, crafted in stillness — massage, yoga,
          spa treatments and thermal therapy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" variant="sage">
            <Link href="/book">Book Your Escape</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/services">Explore Treatments</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2, duration: 1 }, y: { delay: 2, duration: 2.4, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cocoa/50"
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}
