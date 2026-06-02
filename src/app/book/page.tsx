import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Book",
  description:
    "Reserve your SOLACE treatment in a few calm steps — choose a service, a time, and we'll take care of the rest.",
};

export default function BookPage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  return (
    <div className="container pt-36 md:pt-44">
      <Reveal className="mb-14 text-center">
        <p className="eyebrow">Reservations</p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[0.98] text-cocoa">
          Book your <span className="italic text-clay">escape</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          A few unhurried steps. No payment today — we&apos;ll settle everything in
          spa.
        </p>
      </Reveal>

      <div className="pb-28">
        <BookingFlow initialService={searchParams.service} />
      </div>
    </div>
  );
}
