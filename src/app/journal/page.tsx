import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JOURNAL_POSTS } from "@/lib/constants";
import { formatLongDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "The SOLACE Journal — slow living, wellness rituals, and notes from our therapists.",
};

export default function JournalPage() {
  const [lead, ...rest] = JOURNAL_POSTS;

  return (
    <>
      <PageHeader
        eyebrow="The SOLACE Journal"
        title="Notes on slow living"
        accent={["slow"]}
        intro="Rituals, reflections and small wisdoms from our therapists and guides."
      />

      <div className="container space-y-16 py-16">
        {/* Lead article */}
        <Link
          href={`/journal/${lead.slug}`}
          className="group grid gap-8 md:grid-cols-2 md:items-center"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image
              src={lead.image}
              alt={lead.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div>
            <p className="eyebrow">
              {lead.category} · {lead.readMin} min read
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] text-cocoa transition-colors group-hover:text-clay md:text-5xl">
              {lead.title}
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">{lead.excerpt}</p>
            <p className="mt-6 text-xs uppercase tracking-nav text-taupe">
              {lead.author} · {formatLongDate(lead.date)}
            </p>
          </div>
        </Link>

        {/* Rest grid */}
        <Stagger className="grid gap-8 md:grid-cols-2">
          {rest.map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-5">
                  {post.category} · {post.readMin} min
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-cocoa transition-colors group-hover:text-clay">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </>
  );
}
