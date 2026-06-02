import { NextRequest, NextResponse } from "next/server";
import {
  createBooking,
  getTakenSlots,
  isSlotTaken,
} from "@/lib/bookingStore";
import { SERVICES, THERAPISTS, TIME_SLOTS } from "@/lib/constants";
import type { BookingRequest } from "@/lib/types";

export const runtime = "nodejs";

/**
 * GET /api/bookings?date=yyyy-mm-dd&therapist=<id|any>
 * Returns which slots are taken / available for that day.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  const therapistParam = searchParams.get("therapist");
  const therapistId =
    therapistParam && therapistParam !== "any" ? therapistParam : null;

  if (!date) {
    return NextResponse.json({ error: "Missing date." }, { status: 400 });
  }

  const taken = await getTakenSlots(date, therapistId);
  const available = TIME_SLOTS.filter((t) => !taken.includes(t));

  return NextResponse.json({ date, taken, available });
}

/**
 * POST /api/bookings — create a booking.
 */
export async function POST(req: NextRequest) {
  let body: BookingRequest;
  try {
    body = (await req.json()) as BookingRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const errors: string[] = [];

  const service = SERVICES.find((s) => s.slug === body.serviceSlug);
  if (!service) errors.push("Please choose a valid treatment.");

  if (body.therapistId && !THERAPISTS.find((t) => t.id === body.therapistId)) {
    errors.push("That therapist isn't available.");
  }

  if (!body.date) errors.push("Please choose a date.");
  if (!body.time || !TIME_SLOTS.includes(body.time as (typeof TIME_SLOTS)[number])) {
    errors.push("Please choose a valid time.");
  }
  if (!body.name?.trim()) errors.push("Please share your name.");
  if (!body.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    errors.push("Please share a valid email.");
  }

  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const therapistId = body.therapistId ?? null;

  if (await isSlotTaken(body.date, body.time, therapistId)) {
    return NextResponse.json(
      { errors: ["That time has just been taken — please pick another."] },
      { status: 409 },
    );
  }

  const booking = await createBooking({
    serviceSlug: body.serviceSlug,
    therapistId,
    date: body.date,
    time: body.time,
    name: body.name.trim(),
    email: body.email.trim(),
    phone: body.phone?.trim() ?? "",
    notes: body.notes?.trim() ?? "",
  });

  return NextResponse.json({ booking }, { status: 201 });
}
