import { Fragment } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  /** dark cocoa band instead of light */
  dark?: boolean;
}

/**
 * Infinite horizontal marquee of statement words, set in the Fraunces
 * display serif. Pure CSS animation (respects reduced-motion via globals.css).
 */
export function Marquee({ items, className, dark = false }: MarqueeProps) {
  // duplicate the list so the -50% translate loops seamlessly
  const loop = [...items, ...items];

  return (
    <div
      className={cn(
        "group relative flex overflow-hidden border-y py-8",
        dark
          ? "border-ivory/10 bg-cocoa text-ivory"
          : "border-border bg-beige/40 text-cocoa",
        className,
      )}
      aria-hidden
    >
      <div className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]">
        {loop.map((item, i) => (
          <Fragment key={i}>
            <span className="px-8 font-display text-3xl font-light italic md:text-5xl">
              {item}
            </span>
            <span
              className={cn(
                "text-2xl",
                dark ? "text-clay" : "text-clay",
              )}
            >
              ✦
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
