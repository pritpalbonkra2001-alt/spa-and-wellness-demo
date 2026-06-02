import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside SOLACE — our rooms, rituals and thermal sanctuary.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="A Look Inside"
        title="Spaces made for breathing"
        accent={["for"]}
        intro="Soft light, warm stone and quiet corners. A glimpse of the sanctuary that awaits."
      />

      <section className="container py-16">
        <GalleryGrid />
      </section>

      <CTABand
        eyebrow="See It In Person"
        title="Come"
        italic="visit"
      />
    </>
  );
}
