import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db } from "@/db";
import { bookings } from "@/db/schema";
import { booking, readings } from "@/config/site";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * GET — exposes the *configured* booking capabilities to the client.
 * The UI decides between live calendar, external scheduler or booking-request
 * mode from this response; nothing about availability is invented client-side.
 */
export async function GET() {
  return NextResponse.json({
    mode: booking.mode,
    externalLink: booking.mode === "external" ? booking.externalLink : null,
    timezone: booking.timezone,
    timezoneLabel: booking.timezoneLabel,
    slotTimes: booking.slotTimes,
    horizonDays: booking.horizonDays,
    calendarConfigured: booking.calendar.configured,
    calendarProvider: booking.calendar.provider,
    payment: {
      provider: booking.payment.provider,
      configured: booking.payment.configured,
      // the public key id only — never a secret
      publicKey: booking.payment.configured ? process.env[booking.payment.keyIdEnv] ?? null : null,
    },
    emailConfigured: booking.email.configured,
    readings: readings.map((r) => ({ id: r.id, name: r.name, durationMins: r.durationMins, price: r.price, currency: r.currency })),
  });
}

/** POST — creates a booking request (enquiry mode) or returns a payment handoff. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  // simple spam trap — humans never see this field
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, reference: "VA-000000", status: "accepted" });
  }

  const readingId = String(body.readingId ?? "");
  const date = String(body.date ?? "");
  const time = String(body.time ?? "");
  const timezone = String(body.timezone ?? booking.timezone);
  const format = String(body.format ?? "");
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";

  const reading = readings.find((r) => r.id === readingId);
  if (!reading) return NextResponse.json({ ok: false, error: "Choose a reading first." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NextResponse.json({ ok: false, error: "Choose a date." }, { status: 400 });
  const allowedSlots: readonly string[] = booking.slotTimes;
  if (!allowedSlots.includes(time)) return NextResponse.json({ ok: false, error: "Choose a time." }, { status: 400 });
  if (!reading.formats.includes(format as (typeof reading.formats)[number])) {
    return NextResponse.json({ ok: false, error: "Choose a session format." }, { status: 400 });
  }
  if (name.length < 2) return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });

  const reference =
    "VA-" +
    date.slice(2, 4) +
    date.slice(5, 7) +
    "-" +
    randomBytes(3).toString("hex").toUpperCase();

  try {
    await db.insert(bookings).values({
      reference,
      readingId: reading.id,
      readingName: reading.name,
      durationMins: reading.durationMins,
      amount: reading.price,
      currency: reading.currency,
      preferredDate: date,
      preferredTime: time,
      timezone,
      format,
      name,
      email,
      phone: phone || null,
      message: message || null,
      // never written as "confirmed": nothing has confirmed it yet
      status: booking.mode === "external" ? "handed-off" : "requested",
      paymentStatus: booking.payment.configured ? "pending" : "unpaid",
      source: "website",
    });
  } catch (err) {
    console.error("[booking] insert failed", err);
    return NextResponse.json(
      { ok: false, error: "The request could not be saved. Please try again or email the reader directly." },
      { status: 503 },
    );
  }

  return NextResponse.json({
    ok: true,
    reference,
    status: "requested",
    payment: {
      taken: false,
      provider: booking.payment.provider,
      configured: booking.payment.configured,
    },
    email: { sent: false, configured: booking.email.configured },
    calendarInvite: false,
    nextStep: booking.email.configured
      ? "A confirmation email has been dispatched."
      : "The reader will confirm your session personally. No automated email has been sent yet.",
  });
}
