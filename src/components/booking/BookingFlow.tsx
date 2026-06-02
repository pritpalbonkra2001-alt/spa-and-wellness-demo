"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, Loader2 } from "lucide-react";
import {
  SERVICES,
  THERAPISTS,
  CATEGORY_LABELS,
} from "@/lib/constants";
import type { Booking } from "@/lib/types";
import { cn, formatPrice, formatLongDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/booking/Calendar";

type Step = 0 | 1 | 2 | 3 | 4;
const STEP_LABELS = ["Treatment", "Therapist", "Date & Time", "Details", "Confirm"];

interface FormState {
  serviceSlug: string | null;
  therapistId: string | null; // null = "any"
  date: string | null;
  time: string | null;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

const initial: FormState = {
  serviceSlug: null,
  therapistId: null,
  date: null,
  time: null,
  name: "",
  email: "",
  phone: "",
  notes: "",
};

export function BookingFlow({ initialService }: { initialService?: string }) {
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<FormState>({
    ...initial,
    serviceSlug:
      initialService && SERVICES.some((s) => s.slug === initialService)
        ? initialService
        : null,
  });
  const [available, setAvailable] = useState<string[] | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const service = SERVICES.find((s) => s.slug === form.serviceSlug) ?? null;
  const therapist = THERAPISTS.find((t) => t.id === form.therapistId) ?? null;

  const eligibleTherapists = service
    ? THERAPISTS.filter((t) => t.specialties.includes(service.category))
    : THERAPISTS;

  /* Fetch availability whenever date/therapist changes on the date step. */
  useEffect(() => {
    if (step !== 2 || !form.date) return;
    let cancelled = false;
    setLoadingSlots(true);
    setAvailable(null);
    const params = new URLSearchParams({
      date: form.date,
      therapist: form.therapistId ?? "any",
    });
    fetch(`/api/bookings?${params}`)
      .then((r) => r.json())
      .then((data: { available?: string[] }) => {
        if (!cancelled) setAvailable(data.available ?? []);
      })
      .catch(() => !cancelled && setAvailable([]))
      .finally(() => !cancelled && setLoadingSlots(false));
    return () => {
      cancelled = true;
    };
  }, [step, form.date, form.therapistId]);

  const update = (patch: Partial<FormState>) =>
    setForm((f) => ({ ...f, ...patch }));

  const canNext: Record<Step, boolean> = {
    0: !!form.serviceSlug,
    1: true, // therapist optional
    2: !!form.date && !!form.time,
    3: !!form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email),
    4: true,
  };

  const goNext = () => setStep((s) => Math.min(4, s + 1) as Step);
  const goBack = () => setStep((s) => Math.max(0, s - 1) as Step);

  const submit = async () => {
    setSubmitting(true);
    setErrors([]);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceSlug: form.serviceSlug,
          therapistId: form.therapistId,
          date: form.date,
          time: form.time,
          name: form.name,
          email: form.email,
          phone: form.phone,
          notes: form.notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors ?? ["Something went wrong. Please try again."]);
        return;
      }
      setConfirmed(data.booking as Booking);
    } catch {
      setErrors(["We couldn't reach the booking desk. Please try again."]);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return <Confirmation booking={confirmed} />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <ol className="mb-10 flex items-center justify-between">
        {STEP_LABELS.map((label, i) => (
          <li key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-full border text-sm transition-colors",
                  i < step && "border-cocoa bg-cocoa text-ivory",
                  i === step && "border-cocoa text-cocoa",
                  i > step && "border-border text-taupe",
                )}
              >
                {i < step ? <Check size={16} /> : i + 1}
              </span>
              <span className="hidden text-[0.6rem] uppercase tracking-nav text-taupe sm:block">
                {label}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <span
                className={cn(
                  "mx-2 h-px flex-1 transition-colors",
                  i < step ? "bg-cocoa" : "bg-border",
                )}
              />
            )}
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* STEP 0 — Service */}
          {step === 0 && (
            <div>
              <StepHeading eyebrow="Step one" title="Choose your treatment" />
              <div className="grid gap-3 sm:grid-cols-2">
                {SERVICES.map((s) => (
                  <button
                    key={s.slug}
                    onClick={() => update({ serviceSlug: s.slug, therapistId: null })}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border p-4 text-left transition-all",
                      form.serviceSlug === s.slug
                        ? "border-cocoa bg-sage/20"
                        : "border-border hover:border-taupe",
                    )}
                  >
                    <span>
                      <span className="block font-serif text-lg text-cocoa">{s.name}</span>
                      <span className="text-xs uppercase tracking-nav text-taupe">
                        {CATEGORY_LABELS[s.category]} · {s.durationMin} min
                      </span>
                    </span>
                    <span className="font-serif text-lg text-cocoa">
                      {formatPrice(s.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1 — Therapist */}
          {step === 1 && (
            <div>
              <StepHeading
                eyebrow="Step two"
                title="Choose your therapist"
                sub="Optional — we'll match you with the perfect guide if you'd rather."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => update({ therapistId: null })}
                  className={cn(
                    "rounded-2xl border p-5 text-left transition-all",
                    form.therapistId === null
                      ? "border-cocoa bg-sage/20"
                      : "border-border hover:border-taupe",
                  )}
                >
                  <span className="block font-serif text-lg text-cocoa">
                    No preference
                  </span>
                  <span className="text-xs text-muted-foreground">
                    We&apos;ll pair you beautifully.
                  </span>
                </button>
                {eligibleTherapists.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => update({ therapistId: t.id })}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all",
                      form.therapistId === t.id
                        ? "border-cocoa bg-sage/20"
                        : "border-border hover:border-taupe",
                    )}
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                      <Image src={t.image} alt={t.name} fill className="object-cover" sizes="56px" />
                    </span>
                    <span>
                      <span className="block font-serif text-lg text-cocoa">{t.name}</span>
                      <span className="text-xs text-muted-foreground">{t.title}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2 — Date & Time */}
          {step === 2 && (
            <div>
              <StepHeading eyebrow="Step three" title="Pick a date & time" />
              <div className="grid gap-6 md:grid-cols-2">
                <Calendar value={form.date} onChange={(iso) => update({ date: iso, time: null })} />
                <div>
                  <p className="mb-3 text-xs uppercase tracking-nav text-taupe">
                    {form.date ? formatLongDate(form.date) : "Select a date first"}
                  </p>
                  {form.date && loadingSlots && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 size={16} className="animate-spin" /> Checking availability…
                    </p>
                  )}
                  {form.date && !loadingSlots && available && (
                    <div className="grid grid-cols-3 gap-2">
                      {available.length === 0 && (
                        <p className="col-span-3 text-sm text-muted-foreground">
                          Fully booked — please try another day.
                        </p>
                      )}
                      {available.map((t) => (
                        <button
                          key={t}
                          onClick={() => update({ time: t })}
                          className={cn(
                            "rounded-full border py-2 text-sm transition-all",
                            form.time === t
                              ? "border-cocoa bg-cocoa text-ivory"
                              : "border-border text-cocoa hover:border-taupe",
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — Details */}
          {step === 3 && (
            <div>
              <StepHeading eyebrow="Step four" title="Your details" />
              <div className="grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" value={form.name} onChange={(e) => update({ name: e.target.value })} placeholder="Jane Doe" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => update({ email: e.target.value })} placeholder="jane@email.com" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone (optional)</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => update({ phone: e.target.value })} placeholder="+1 …" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="notes">Anything we should know? (optional)</Label>
                  <Textarea id="notes" value={form.notes} onChange={(e) => update({ notes: e.target.value })} placeholder="Allergies, preferences, the occasion…" />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 — Confirm */}
          {step === 4 && service && (
            <div>
              <StepHeading eyebrow="Almost there" title="Review & confirm" />
              <dl className="divide-y divide-border rounded-2xl border border-border bg-card/50 p-6 text-sm">
                <Row label="Treatment" value={`${service.name} · ${service.durationMin} min`} />
                <Row label="Therapist" value={therapist ? therapist.name : "No preference"} />
                <Row label="When" value={`${form.date ? formatLongDate(form.date) : ""} at ${form.time}`} />
                <Row label="Guest" value={`${form.name} · ${form.email}`} />
                <Row label="Total" value={formatPrice(service.price)} emphasis />
              </dl>
              {errors.length > 0 && (
                <ul className="mt-4 space-y-1 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
                  {errors.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-xs text-muted-foreground">
                A confirmation will be sent to your email. No charge today — payment is taken in spa.
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Nav */}
      <div className="mt-10 flex items-center justify-between">
        <Button variant="ghost" onClick={goBack} disabled={step === 0} className={cn(step === 0 && "invisible")}>
          <ChevronLeft size={16} /> Back
        </Button>
        {step < 4 ? (
          <Button onClick={goNext} disabled={!canNext[step]}>
            Continue
          </Button>
        ) : (
          <Button variant="sage" onClick={submit} disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Confirming…
              </>
            ) : (
              "Confirm Booking"
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

function StepHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-8">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl font-light text-cocoa">{title}</h2>
      {sub && <p className="mt-2 text-sm text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Row({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <dt className="text-xs uppercase tracking-nav text-taupe">{label}</dt>
      <dd className={cn("text-cocoa", emphasis && "font-serif text-xl")}>{value}</dd>
    </div>
  );
}

function Confirmation({ booking }: { booking: Booking }) {
  const service = SERVICES.find((s) => s.slug === booking.serviceSlug);
  const therapist = THERAPISTS.find((t) => t.id === booking.therapistId);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-xl text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 160, damping: 14 }}
        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sage text-cocoa"
      >
        <Check size={36} />
      </motion.div>
      <p className="eyebrow mt-8">You&apos;re booked</p>
      <h2 className="mt-3 font-serif text-4xl font-light text-cocoa">
        We can&apos;t wait to welcome you
      </h2>
      <p className="mt-4 text-muted-foreground">
        A confirmation is on its way to {booking.email}.
      </p>
      <dl className="mx-auto mt-8 max-w-sm divide-y divide-border rounded-2xl border border-border bg-card/50 p-6 text-left text-sm">
        <Row label="Confirmation" value={booking.id} />
        <Row label="Treatment" value={service?.name ?? booking.serviceSlug} />
        <Row label="Therapist" value={therapist?.name ?? "No preference"} />
        <Row label="When" value={`${formatLongDate(booking.date)} at ${booking.time}`} />
      </dl>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild variant="outline">
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="sage">
          <Link href="/experiences">Explore experiences</Link>
        </Button>
      </div>
    </motion.div>
  );
}
