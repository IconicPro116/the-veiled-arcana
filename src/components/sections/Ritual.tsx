"use client";

import Reveal from "@/components/Reveal";
import { ritual } from "@/config/site";
import { useBooking } from "@/components/booking/BookingContext";

export default function Ritual() {
  const { open } = useBooking();

  return (
    <section id="experience" className="relative isolate py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/15" />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="label text-gold/80">How it works</p>
          <h2 className="display mx-auto mt-5 max-w-4xl text-[clamp(2.3rem,7vw,5.4rem)] uppercase text-ivory">
            The ritual of a <span className="italic font-light text-gold">reading</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* drawn connecting line */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-[46px] hidden h-6 w-full lg:block"
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
          >
            <line
              x1="60"
              y1="12"
              x2="1140"
              y2="12"
              stroke="#B69A5D"
              strokeWidth="1"
              strokeDasharray="6 10"
              opacity="0.55"
              pathLength={1}
              style={{
                animation: "draw-line 3s cubic-bezier(0.16,1,0.3,1) forwards",
                strokeDashoffset: 0,
              }}
            />
          </svg>

          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {ritual.map((r, i) => (
              <Reveal as="li" key={r.step} delay={i * 160} className="relative">
                <div className="flex items-start gap-5">
                  <span className="relative z-10 flex h-24 w-24 shrink-0 items-center justify-center border border-gold/35 bg-obsidian">
                    <span className="display text-4xl text-gold">{r.step}</span>
                    <span
                      aria-hidden="true"
                      className="spin-slower absolute inset-2 border border-dashed border-gold/25"
                    />
                  </span>
                  <div className="pt-2">
                    <h3 className="display text-[clamp(1.4rem,2.6vw,2rem)] uppercase tracking-wide text-ivory">
                      {r.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-parchment/65">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14 text-center" delay={200}>
          <button type="button" className="btn btn-solid" data-magnetic onClick={() => open()}>
            Begin the ritual
          </button>
          <p className="mt-5 font-roman text-[0.6rem] uppercase tracking-[0.24em] text-parchment/45">
            No account required · Request mode · Cancel up to 24 hours before
          </p>
        </Reveal>
      </div>
    </section>
  );
}
