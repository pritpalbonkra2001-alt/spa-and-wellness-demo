import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Featured SOLACE packages — half-day rituals and curated escapes that weave treatments together.",
};

const PACKAGES = [
  {
    name: "The Half-Day Reset",
    duration: "4 hours",
    price: 420,
    blurb:
      "A thermal circuit, an 80-minute deep tissue ritual, a botanical facial and a long, quiet lunch.",
    includes: ["Thermal bathing circuit", "Deep Tissue Ritual", "Signature Facial", "Seasonal lunch"],
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Couples' Onsen Escape",
    duration: "3 hours",
    price: 520,
    blurb:
      "A private mineral soak for two, side-by-side hot stone massage, and champagne by candlelight.",
    includes: ["Private onsen soak", "Hot Stone Reverie ×2", "Champagne & fruit", "Relaxation lounge"],
    image:
      "https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "The Stillness Retreat",
    duration: "Full day",
    price: 780,
    blurb:
      "Our most complete devotion — morning yoga, two treatments, thermal access and a guided rest.",
    includes: ["Morning Vinyasa", "Two signature treatments", "Unlimited thermal", "Guided yoga nidra"],
    image:
      "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curated Packages"
        title="Escapes worth surrendering to"
        accent={["surrendering"]}
        intro="When a single treatment isn't quite enough, our experiences weave several rituals into one unbroken stretch of calm."
      />

      <div className="space-y-0 py-16">
        {PACKAGES.map((pkg, i) => (
          <section
            key={pkg.name}
            className={i % 2 === 1 ? "bg-beige/40" : ""}
          >
            <div className="container grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16">
              <Reveal
                className={`relative ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-lg">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.12} className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="eyebrow">
                  {pkg.duration} · {formatPrice(pkg.price)}
                </p>
                <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] text-cocoa md:text-5xl">
                  {pkg.name}
                </h2>
                <p className="mt-5 max-w-md text-muted-foreground">{pkg.blurb}</p>
                <ul className="mt-6 space-y-2.5">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-cocoa/80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button asChild variant="sage">
                    <Link href="/book">Reserve This Experience</Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <CTABand
        eyebrow="Crafted to Order"
        title="Want something"
        italic="bespoke?"
        body="Tell our concierge what you have in mind — we love designing one-of-a-kind days."
        ctaLabel="Talk to Concierge"
        ctaHref="/contact"
      />
    </>
  );
}
