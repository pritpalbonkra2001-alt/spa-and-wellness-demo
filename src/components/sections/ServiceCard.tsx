import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { TiltCard } from "@/components/sections/TiltCard";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <TiltCard className="h-full rounded-[1.5rem]">
      <Link
        href={`/book?service=${service.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition-shadow duration-500 hover:shadow-xl"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.6rem] uppercase tracking-nav text-cocoa">
            {CATEGORY_LABELS[service.category]}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl font-light text-cocoa">
              {service.name}
            </h3>
            <span className="shrink-0 font-serif text-xl text-clay">
              {formatPrice(service.price)}
            </span>
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {service.blurb}
          </p>
          <p className="mt-5 text-[0.65rem] uppercase tracking-nav text-taupe">
            {service.durationMin} min · Book →
          </p>
        </div>
      </Link>
    </TiltCard>
  );
}
