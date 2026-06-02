import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { THERAPISTS, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story and philosophy behind SOLACE — a sanctuary built around the art of relaxation.",
};

const VALUES = [
  {
    title: "Presence",
    body: "We design for the senses and the nervous system — slow light, warm stone, quiet rooms.",
  },
  {
    title: "Personalisation",
    body: "Every ritual begins with listening. No two guests, and no two visits, are the same.",
  },
  {
    title: "Provenance",
    body: "Botanical, sustainably-sourced products and practitioners who never stop learning.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="A refuge built for stillness"
        accent={["for"]}
        intro={`Founded on a simple belief — that rest is the foundation of a life well lived. ${SITE.name} opened its doors in ${SITE.address.split(",").pop()?.trim()}.`}
      />

      <section className="container grid gap-12 py-16 md:grid-cols-2 md:items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden arch">
            <Image
              src="https://images.unsplash.com/photo-1532926381893-7542290edf1d?auto=format&fit=crop&w=900&q=80"
              alt="Soft folded linens and oils"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <SectionHeading
            eyebrow="Philosophy"
            title="The art of doing"
            italic="less"
          />
          <p className="mt-6 text-muted-foreground">
            We started SOLACE because the world had grown loud, and we craved
            somewhere genuinely quiet. Somewhere unhurried, where the only thing
            asked of you is to arrive.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today our therapists, guides and skin specialists share one
            discipline: attention. They notice what the body needs and shape each
            visit around it — never a template, always a conversation.
          </p>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-beige/40">
        <div className="container py-24">
          <SectionHeading
            eyebrow="What We Value"
            title="Three quiet"
            italic="principles"
            align="center"
            className="mb-14"
          />
          <Stagger className="grid gap-8 md:grid-cols-3">
            {VALUES.map((v) => (
              <StaggerItem
                key={v.title}
                className="rounded-[1.5rem] bg-ivory p-8 text-center shadow-sm"
              >
                <h3 className="font-serif text-3xl font-light text-cocoa">
                  {v.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Team */}
      <section className="container py-28">
        <SectionHeading
          eyebrow="The Hands Behind SOLACE"
          title="Meet your"
          italic="guides"
          align="center"
          className="mb-14"
        />
        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {THERAPISTS.map((t) => (
            <StaggerItem key={t.id}>
              <div className="group text-center">
                <div className="relative mx-auto aspect-[3/4] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-light text-cocoa">
                  {t.name}
                </h3>
                <p className="text-xs uppercase tracking-nav text-taupe">
                  {t.title}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CTABand
        eyebrow="Come See For Yourself"
        title="Your sanctuary"
        italic="awaits"
      />
    </>
  );
}
