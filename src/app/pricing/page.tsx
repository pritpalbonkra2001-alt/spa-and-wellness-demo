import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { PricingTiers } from "@/components/sections/PricingTiers";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/sections/ParallaxImage";

export const metadata: Metadata = {
  title: "Memberships",
  description:
    "SOLACE membership tiers — monthly devotions with treatments, unlimited thermal access and member pricing.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Memberships"
        title="Make stillness a habit"
        accent={["a"]}
        intro="Our members return not for the occasion, but for the rhythm. Choose the cadence that suits your life."
      />

      <section className="container py-16">
        <PricingTiers />
      </section>

      <ParallaxImage
        src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80"
        alt="The SOLACE thermal sanctuary at dusk"
        caption="Unlimited access to the"
        italic="sanctuary"
      />

      <section className="container py-24">
        <Reveal className="mx-auto max-w-2xl rounded-[1.5rem] border border-border bg-card/50 p-8 text-center">
          <p className="eyebrow">Not ready to commit?</p>
          <p className="mt-3 font-serif text-2xl font-light text-cocoa">
            Every treatment is available à la carte, too.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Memberships simply make the ritual a little easier to keep. Pause or
            change tiers anytime.
          </p>
        </Reveal>
      </section>

      <CTABand
        eyebrow="Questions?"
        title="Let's find your"
        italic="rhythm"
        body="Our concierge can help you choose the membership that fits — or design something custom."
        ctaLabel="Ask the Concierge"
        ctaHref="/contact"
      />
    </>
  );
}
