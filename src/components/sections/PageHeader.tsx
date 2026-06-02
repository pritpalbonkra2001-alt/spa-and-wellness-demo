import { WordReveal } from "@/components/motion/WordReveal";
import { Reveal } from "@/components/motion/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string[];
  intro?: string;
}

/** Standard top-of-page header for inner pages (sits below the fixed navbar). */
export function PageHeader({ eyebrow, title, accent, intro }: PageHeaderProps) {
  return (
    <header className="container pb-12 pt-36 text-center md:pt-44">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <WordReveal
        as="h1"
        text={title}
        accent={accent}
        delay={0.15}
        className="mx-auto mt-5 max-w-4xl font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[0.98] text-cocoa"
      />
      {intro && (
        <Reveal delay={0.3}>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
