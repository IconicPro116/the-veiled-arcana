"use client";

import { disclaimer, nav, readings, site } from "@/config/site";
import { useBooking } from "@/components/booking/BookingContext";

export default function Footer() {
  const { open } = useBooking();

  return (
    <footer className="relative border-t border-gold/20 bg-obsidian/70">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="18" fill="none" stroke="#B69A5D" strokeWidth="1.2" />
                <path d="M20 6 L26 20 L20 34 L14 20 Z" fill="none" stroke="#B69A5D" strokeWidth="1" />
                <path d="M12.5 15.5 a8.5 8.5 0 1 0 7 14.5 a6.5 6.5 0 1 1 -7 -14.5 Z" fill="#B69A5D" />
              </svg>
              <span className="font-roman text-[0.7rem] uppercase tracking-[0.4em] text-ivory">{site.wordmark}</span>
            </div>
            <p className="serif-italic mt-4 max-w-xs text-sm leading-relaxed text-parchment/60">{site.tagline}</p>
            <button type="button" className="btn btn-solid mt-6" onClick={() => open()}>
              Book a reading
            </button>
          </div>

          <nav aria-label="Footer">
            <p className="label text-gold/70">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="underline-grow text-sm text-parchment/70 transition-colors hover:text-gold"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label text-gold/70">Readings</p>
            <ul className="mt-4 space-y-2.5">
              {readings.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => open(r.id)}
                    className="underline-grow text-left text-sm text-parchment/70 transition-colors hover:text-gold"
                  >
                    {r.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-gold/70">The small print</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="/privacy" className="underline-grow text-sm text-parchment/70 transition-colors hover:text-gold">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="/terms" className="underline-grow text-sm text-parchment/70 transition-colors hover:text-gold">
                  Terms &amp; conditions
                </a>
              </li>
              <li>
                <a
                  href="/cancellation"
                  className="underline-grow text-sm text-parchment/70 transition-colors hover:text-gold"
                >
                  Cancellation &amp; rescheduling
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="underline-grow text-sm text-parchment/70 transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-parchment/45">{site.location}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-gold/15 pt-6">
          <p className="max-w-4xl text-[0.72rem] leading-relaxed text-parchment/50">{disclaimer}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-roman text-[0.58rem] uppercase tracking-[0.24em] text-parchment/40">
              © {new Date().getFullYear()} {site.name} · {site.origin}
            </p>
            <p className="font-roman text-[0.58rem] uppercase tracking-[0.24em] text-parchment/35">
              Demo build · business details are placeholders
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
