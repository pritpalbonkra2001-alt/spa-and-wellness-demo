import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Visit, call or write to ${SITE.name}. Hours, location and how to reach our concierge.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Say Hello"
        title="We'd love to hear from you"
        accent={["from"]}
        intro="Questions, special requests, or simply curious? Our concierge is here — by message, phone, or the chat in the corner."
      />

      <section className="container grid gap-12 py-16 lg:grid-cols-[1fr_0.9fr]">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.12} className="space-y-10">
          <div>
            <p className="eyebrow">Visit</p>
            <p className="mt-3 font-serif text-2xl font-light text-cocoa">
              {SITE.address}
            </p>
          </div>

          <div>
            <p className="eyebrow">Hours</p>
            <ul className="mt-3 space-y-2">
              {SITE.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex justify-between border-b border-border/60 py-2 text-sm"
                >
                  <span className="text-cocoa/80">{h.day}</span>
                  <span className="text-taupe">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <p className="eyebrow">Call</p>
              <a
                href={`tel:${SITE.phone}`}
                className="mt-2 block font-serif text-xl text-cocoa hover:text-clay"
              >
                {SITE.phone}
              </a>
            </div>
            <div>
              <p className="eyebrow">Write</p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-2 block font-serif text-xl text-cocoa hover:text-clay"
              >
                {SITE.email}
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow">Follow</p>
            <ul className="mt-3 flex gap-5">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm uppercase tracking-nav text-cocoa/70 hover:text-clay"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Map */}
      <section className="container pb-24">
        <Reveal className="overflow-hidden rounded-[1.5rem] border border-border">
          <iframe
            title="SOLACE location map"
            className="h-[420px] w-full grayscale-[0.3]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-122.50%2C37.84%2C-122.45%2C37.87&layer=mapnik&marker=37.8591%2C-122.4853"
          />
        </Reveal>
      </section>
    </>
  );
}
