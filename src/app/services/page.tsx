import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/sections/ParallaxImage";
import { SERVICES, CATEGORY_LABELS } from "@/lib/constants";
import type { ServiceCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "Services",
  description:
    "The full SOLACE treatment menu — massage, yoga, spa treatments and thermal therapy, with pricing.",
};

const ORDER: ServiceCategory[] = [
  "massage",
  "spa-treatments",
  "thermal-therapy",
  "yoga",
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Treatment Menu"
        title="Every ritual, considered"
        accent={["considered"]}
        intro="Browse our full collection. Hover a card for a closer look, then tap to begin your booking."
      />

      <ParallaxImage
        src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80"
        alt="A serene SOLACE treatment room"
        caption="Every treatment, shaped"
        italic="around you"
        height="h-[48vh] min-h-[320px]"
        className="mt-6"
      />

      <div className="container space-y-24 py-16">
        {ORDER.map((category) => {
          const items = SERVICES.filter((s) => s.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category}>
              <Reveal className="mb-10 flex items-end justify-between border-b border-border pb-5">
                <h2 className="font-serif text-3xl font-light text-cocoa md:text-4xl">
                  {CATEGORY_LABELS[category]}
                </h2>
                <span className="text-xs uppercase tracking-nav text-taupe">
                  {items.length} treatments
                </span>
              </Reveal>
              <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <StaggerItem key={s.slug} className="h-full">
                    <ServiceCard service={s} />
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          );
        })}
      </div>

      <CTABand
        eyebrow="Ready When You Are"
        title="Begin your"
        italic="ritual"
        ctaLabel="Book Now"
      />
    </>
  );
}
