import { NextResponse } from "next/server";
import { booking } from "@/config/site";

export const runtime = "nodejs";

/**
 * Availability endpoint.
 * · Not configured → returns { configured:false } and the UI falls back to the
 *   configured request windows (never presenting them as confirmed slots).
 * · Cal.com configured → proxies the live busy/free times for that date.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const date = url.searchParams.get("date") ?? "";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Invalid date." }, { status: 400 });
  }

  if (!booking.calendar.configured) {
    return NextResponse.json({ configured: false, provider: booking.calendar.provider, slots: [] });
  }

  if (booking.calendar.provider === "calcom" && process.env.CALCOM_API_KEY) {
    try {
      const res = await fetch("https://api.cal.com/v2/slots", {
        headers: { Authorization: `Bearer ${process.env.CALCOM_API_KEY}` },
        cache: "no-store",
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { data?: Record<string, { start?: string }[]> };
      const day = data.data?.[date] ?? [];
      const slots = day
        .map((s) => (s.start ? new Date(s.start).toISOString().slice(11, 16) : ""))
        .filter(Boolean);
      return NextResponse.json({ configured: true, provider: "calcom", slots });
    } catch (err) {
      console.error("[slots] calendar fetch failed", err);
      return NextResponse.json(
        { configured: true, provider: "calcom", slots: [], error: "The calendar could not be reached." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    configured: false,
    provider: booking.calendar.provider,
    slots: [],
    error: "No scheduling provider is connected yet.",
  });
}
