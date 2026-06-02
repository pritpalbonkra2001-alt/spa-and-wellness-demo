import { promises as fs } from "fs";
import path from "path";
import type { Booking, BookingRequest } from "@/lib/types";

/*
 * Dev booking store.
 * Persists to a JSON file under /data so bookings survive dev reloads.
 *
 * // TODO: connect Supabase/DB or Cal.com
 * Replace the read/write helpers below with your provider's client.
 * The public API (getBookings / createBooking / isSlotTaken) can stay identical.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "bookings.json");

async function readAll(): Promise<Booking[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(raw) as Booking[];
  } catch {
    return [];
  }
}

async function writeAll(bookings: Booking[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(bookings, null, 2), "utf8");
}

export async function getBookings(): Promise<Booking[]> {
  return readAll();
}

/** Slots already taken for a given date (optionally for a single therapist). */
export async function getTakenSlots(
  date: string,
  therapistId?: string | null,
): Promise<string[]> {
  const all = await readAll();
  return all
    .filter((b) => b.date === date)
    .filter((b) =>
      therapistId ? b.therapistId === therapistId : true,
    )
    .map((b) => b.time);
}

export async function isSlotTaken(
  date: string,
  time: string,
  therapistId: string | null,
): Promise<boolean> {
  const all = await readAll();
  return all.some(
    (b) =>
      b.date === date &&
      b.time === time &&
      // a specific therapist clashes only with their own bookings;
      // "any therapist" clashes only with other "any" bookings.
      b.therapistId === therapistId,
  );
}

export async function createBooking(req: BookingRequest): Promise<Booking> {
  const all = await readAll();

  const booking: Booking = {
    ...req,
    id: `bk_${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`,
    createdAt: new Date().toISOString(),
    status: "confirmed",
  };

  all.push(booking);
  await writeAll(all);

  // // TODO: send real confirmation email (Resend / Postmark / SES).
  // Currently stubbed — see sendConfirmationEmail below.
  await sendConfirmationEmail(booking);

  return booking;
}

/** Stubbed confirmation email. Logs to the server console for now. */
async function sendConfirmationEmail(booking: Booking): Promise<void> {
  // // TODO: swap console.log for an email provider call.
  console.log(
    `[SOLACE] (stub) Confirmation email → ${booking.email} for ${booking.serviceSlug} on ${booking.date} ${booking.time}`,
  );
}
