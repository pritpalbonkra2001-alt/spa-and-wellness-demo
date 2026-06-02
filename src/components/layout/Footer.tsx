import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer className="section-dark relative overflow-hidden">
      <div className="container py-20">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="font-serif text-3xl tracking-[0.3em]">{SITE.name}</p>
              <p className="mt-5 max-w-xs font-serif text-2xl font-light italic text-ivory/80">
                {SITE.tagline}
              </p>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
                {SITE.description}
              </p>
            </div>

            <div>
              <p className="eyebrow text-ivory/50">Explore</p>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/70 transition-colors hover:text-clay"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-ivory/50">Visit</p>
              <address className="mt-5 space-y-3 text-sm not-italic text-ivory/70">
                <p>{SITE.address}</p>
                <p>
                  <a href={`tel:${SITE.phone}`} className="hover:text-clay">
                    {SITE.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${SITE.email}`} className="hover:text-clay">
                    {SITE.email}
                  </a>
                </p>
              </address>
              <ul className="mt-6 flex gap-5">
                {SITE.social.map((s) => (
                  <li key={s.label}>
                    <Link
                      href={s.href}
                      className="text-xs uppercase tracking-nav text-ivory/60 hover:text-clay"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="tracking-nav uppercase">Crafted for stillness</p>
        </div>
      </div>
    </footer>
  );
}
