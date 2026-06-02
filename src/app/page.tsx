import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { CTABand } from "@/components/sections/CTABand";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants";

const FEATURED = SERVICES.filter((s) =>
  [
    "deep-tissue-massage",
    "restorative-yoga",
    "signature-facial",
    "thermal-circuit",
  ].includes(s.slug),
);

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Animated statement ribbon */}
      <Marquee
        items={["Massage", "Yoga", "Thermal Therapy", "Botanical Facials", "Stillness"]}
      />

      {/* Intro */}
      <section className="container grid gap-12 py-28 md:grid-cols-2 md:items-center md:py-36">
        <Reveal>
          <p className="eyebrow">Customized Wellness Experiences</p>
          <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] text-cocoa md:text-5xl">
            A sanctuary designed around{" "}
            <span className="italic text-clay">you</span>, and the way you wish to
            feel.
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            SOLACE is a quiet refuge from the pace of the world. Every visit
            begins with a conversation and unfolds into a ritual shaped entirely
            around your body, your mood, and your moment.
          </p>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href="/about">Our Philosophy</Link>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden arch">
            <Image
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80"
              alt="A serene treatment room"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Service grid */}
      <section className="container pb-28">
        <SectionHeading
          eyebrow="Our Offerings"
          title="Four paths to"
          italic="restoration"
          align="center"
          className="mb-14"
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((s) => (
            <StaggerItem key={s.slug} className="h-full">
              <ServiceCard service={s} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12 text-center">
          <Button asChild>
            <Link href="/services">View Full Menu</Link>
          </Button>
        </div>
      </section>

      {/* Dark philosophy strip */}
      <section className="section-dark">
        <div className="container grid gap-12 py-28 md:grid-cols-2 md:items-center">
          <Reveal className="relative order-2 md:order-1">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem]">
              <Image
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80"
                alt="Thermal pool at dusk"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 md:order-2">
            <SectionHeading
              eyebrow="The SOLACE Way"
              title="Slow is the new"
              italic="luxury"
              light
            />
            <p className="mt-6 max-w-md text-ivory/70">
              We believe rest is not indulgence but maintenance for a life well
              lived. Our therapists are trained to read the body and adapt — no
              two visits are ever the same.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Bespoke treatments, never templated",
                "Botanical, sustainably-sourced products",
                "A thermal sanctuary open to every guest",
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-ivory/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Marquee
        dark
        items={["Breathe", "Restore", "Renew", "Unwind", "Indulge"]}
      />

      <CTABand />
    </>
  );
}
