import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";

interface CTABandProps {
  eyebrow?: string;
  title?: string;
  italic?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/** Sage-green invitation band. */
export function CTABand({
  eyebrow = "An Invitation",
  title = "An Invitation to",
  italic = "Indulge",
  body = "Step away from the noise. Let us craft a few hours that belong entirely to you.",
  ctaLabel = "Book Now",
  ctaHref = "/book",
}: CTABandProps) {
  return (
    <section className="bg-sage">
      <div className="container py-24 text-center md:py-32">
        <Reveal>
          <p className="eyebrow text-cocoa/60">{eyebrow}</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-6xl">
            {title} <span className="font-display italic">{italic}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-cocoa/70">{body}</p>
          <div className="mt-10">
            <Button asChild size="lg" variant="default">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
