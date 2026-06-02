import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italic?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

/** Editorial section heading with eyebrow + serif title (with optional italic accent). */
export function SectionHeading({
  eyebrow,
  title,
  italic,
  align = "left",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", light && "text-ivory/50")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "mt-4 font-serif text-4xl font-light leading-[1.05] md:text-5xl",
          light ? "text-ivory" : "text-cocoa",
        )}
      >
        {title}{" "}
        {italic && <span className="italic text-clay">{italic}</span>}
      </h2>
    </Reveal>
  );
}
