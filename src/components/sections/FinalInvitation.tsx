"use client";

import Reveal from "@/components/Reveal";
import { copy } from "@/config/site";
import { useBooking } from "@/components/booking/BookingContext";

export default function FinalInvitation() {
  const { open } = useBooking();

  return (
    <section id="threshold" className="relative isolate overflow-hidden pb-28 pt-24 sm:pt-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/15" />

      {/* portal */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div
          className="candle absolute h-[70vmin] w-[70vmin] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,226,170,0.30) 0%, rgba(182,154,93,0.20) 32%, rgba(66,26,39,0.30) 55%, transparent 72%)",
          }}
        />
        <svg className="spin-slow h-[78vmin] w-[78vmin] opacity-70" viewBox="0 0 600 600" fill="none" stroke="#B69A5D">
          <circle cx="300" cy="300" r="286" strokeWidth="0.7" opacity="0.7" />
          <circle cx="300" cy="300" r="252" strokeWidth="1.4" strokeDasharray="2 14" />
          <circle cx="300" cy="300" r="216" strokeWidth="0.6" />
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return (
              <g key={i} transform={`rotate(${(i * 360) / 24} 300 300)`}>
                <line x1="300" y1="14" x2="300" y2="34" strokeWidth={i % 6 === 0 ? 2 : 0.8} />
                {i % 6 === 0 && <circle cx="300" cy="46" r="4" fill="#B69A5D" stroke="none" />}
              </g>
            );
          })}
        </svg>
        <svg
          className="spin-slower absolute h-[52vmin] w-[52vmin] opacity-60"
          viewBox="0 0 600 600"
          fill="none"
          stroke="#E8D6A8"
        >
          <circle cx="300" cy="300" r="180" strokeWidth="0.7" strokeDasharray="4 9" />
          <path d="M300 120 L456 390 L144 390 Z" strokeWidth="0.7" opacity="0.8" />
          <path d="M300 480 L144 210 L456 210 Z" strokeWidth="0.7" opacity="0.5" />
          <circle cx="300" cy="300" r="96" strokeWidth="1" />
        </svg>
        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-[3px] w-[3px] rounded-full bg-gold/80"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              boxShadow: "0 0 10px rgba(232,214,168,0.9)",
              animation: `ember ${6 + (i % 5) * 1.7}s ease-in-out ${i * 0.35}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-8">
        <Reveal>
          <p className="label text-gold/85">The invitation</p>
          <h2 className="display mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,9vw,7rem)] uppercase leading-[0.95] text-ivory">
            The door is <span className="italic font-light text-gold">still open.</span>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="prose-arcana mx-auto mt-7 max-w-xl text-[1.05rem]">
            You have explored the questions. Perhaps now it&apos;s time to explore your own.
          </p>
        </Reveal>

        <Reveal delay={240} className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button type="button" className="btn btn-solid" data-magnetic onClick={() => open()}>
            Book your reading
          </button>
          <a href="#readings" className="btn btn-ghost">
            Return to the reading room
          </a>
        </Reveal>

        <Reveal delay={340}>
          <p className="serif-italic mx-auto mt-10 max-w-md text-sm text-parchment/50">{copy.phrases[4]}</p>
        </Reveal>
      </div>
    </section>
  );
}
