import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

// 3D scene is client-only; never server-rendered.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export function Hero() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-beige/60 via-ivory to-ivory">
      {/* Spa photos rendered as 3D panels */}
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* Ivory scrim — lightens the centre so the dark headline stays legible
          over the imagery, while edges keep the photos vivid. */}
      <div className="pointer-events-none absolute inset-0 z-[6] bg-[radial-gradient(ellipse_55%_50%_at_center,hsl(var(--ivory)/0.82),hsl(var(--ivory)/0.35)_60%,transparent_85%)]" />

      <div className="relative z-10 px-6 text-center">
        <p className="eyebrow">{SITE.name} · Wellness Sanctuary</p>

        <h1 className="mx-auto mt-6 max-w-4xl font-serif text-[clamp(2.75rem,9vw,7rem)] font-light leading-[0.92] tracking-tight text-cocoa">
          THE ART <span className="italic font-light text-clay">OF</span>{" "}
          RELAXATION
        </h1>

        <p className="mx-auto mt-8 max-w-md text-base text-cocoa/70">
          Customized wellness experiences, crafted in stillness — massage, yoga,
          spa treatments and thermal therapy.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" variant="sage">
            <Link href="/book">Book Your Escape</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/services">Explore Treatments</Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cocoa/50">
        <ArrowDown size={20} />
      </div>
    </section>
  );
}
