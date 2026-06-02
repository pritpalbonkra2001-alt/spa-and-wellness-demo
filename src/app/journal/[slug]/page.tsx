import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_POSTS } from "@/lib/constants";
import { formatLongDate } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = JOURNAL_POSTS.find((p) => p.slug === params.slug);
  if (!post) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default function JournalPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = JOURNAL_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const more = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article className="container max-w-3xl pt-36 md:pt-44">
        <Reveal>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-nav text-taupe transition-colors hover:text-cocoa"
          >
            <ArrowLeft size={14} /> Back to Journal
          </Link>
          <p className="eyebrow mt-8">
            {post.category} · {post.readMin} min read
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light leading-[1.05] text-cocoa md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xs uppercase tracking-nav text-taupe">
            {post.author} · {formatLongDate(post.date)}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[1.5rem]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        </Reveal>

        <div className="prose-solace mt-12 space-y-6 pb-8">
          {post.body.map((para, i) => (
            <p
              key={i}
              className="text-lg leading-relaxed text-cocoa/80 first:text-xl first:first-letter:float-left first:first-letter:mr-3 first:first-letter:font-serif first:first-letter:text-6xl first:first-letter:leading-[0.8] first:first-letter:text-clay"
            >
              {para}
            </p>
          ))}
        </div>
      </article>

      {/* More */}
      <section className="container max-w-3xl border-t border-border py-16">
        <p className="eyebrow mb-8">Keep reading</p>
        <div className="grid gap-8 sm:grid-cols-2">
          {more.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem]">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-light text-cocoa transition-colors group-hover:text-clay">
                {p.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <CTABand eyebrow="Less Reading, More Resting" title="Book your" italic="ritual" />
    </>
  );
}
