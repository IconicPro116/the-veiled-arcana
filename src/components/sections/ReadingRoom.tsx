"use client";

import Reveal from "@/components/Reveal";
import { asset, readings } from "@/config/site";
import { useBooking } from "@/components/booking/BookingContext";

const ROMAN = ["I", "II", "III", "IV"];

export default function ReadingRoom() {
  const { open } = useBooking();

  return (
    <section id="readings" className="relative isolate py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/15" />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-gold/80">The collection</p>
            <h2 className="display mt-5 text-[clamp(2.3rem,7vw,5.4rem)] uppercase text-ivory">
              The reading <span className="italic font-light text-gold">room</span>
            </h2>
          </div>
          <p className="prose-arcana max-w-sm md:pb-4">Choose the conversation you would like to have.</p>
        </Reveal>

        <div className="mt-14 space-y-6">
          {readings.map((r, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={r.id} delay={i * 60}>
                <article
                  className={`group relative grid overflow-hidden border border-gold/18 bg-black/25 transition-all duration-700 hover:border-gold/45 md:grid-cols-[1.05fr_1fr] ${
                    flip ? "md:[direction:rtl]" : ""
                  }`}
                >
                  {/* plate */}
                  <div className="relative h-56 overflow-hidden md:h-full md:min-h-[320px] md:[direction:ltr]">
                    <img
                      src={asset(r.image)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={1536}
                      height={1024}
                      className="h-full w-full object-cover opacity-70 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/25 to-obsidian/70" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent md:bg-gradient-to-l" />
                    <span className="absolute left-5 top-5 font-roman text-[0.7rem] tracking-[0.3em] text-gold/85">
                      {ROMAN[i]}
                    </span>
                  </div>

                  {/* copy */}
                  <div className="flex flex-col justify-between gap-6 p-6 md:[direction:ltr] md:p-9">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="display text-[clamp(1.6rem,3.4vw,2.6rem)] text-ivory">{r.name}</h3>
                        <span className="font-roman text-[0.62rem] uppercase tracking-[0.22em] text-gold/80">
                          {r.currency} {r.price}
                        </span>
                      </div>
                      <p className="serif-italic mt-2 text-[1.05rem] text-parchment/70">{r.subtitle}</p>
                      <div className="rule-gold my-5 opacity-60" />
                      <p className="text-sm leading-relaxed text-parchment/65">{r.description}</p>
                    </div>

                    <div>
                      <dl className="flex flex-wrap gap-x-8 gap-y-2 border-t border-gold/15 pt-4 font-roman text-[0.6rem] uppercase tracking-[0.2em]">
                        <div className="flex gap-2">
                          <dt className="text-parchment/40">Length</dt>
                          <dd className="text-parchment/85">{r.durationMins} min</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-parchment/40">Format</dt>
                          <dd className="text-parchment/85">{r.formats.join(" / ")}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-parchment/40">Status</dt>
                          <dd className="text-gold/80">Request a time</dd>
                        </div>
                      </dl>
                      <button
                        type="button"
                        data-magnetic
                        onClick={() => open(r.id)}
                        className="btn btn-solid mt-5 w-full sm:w-auto"
                      >
                        Book this reading
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8" delay={80}>
          <p className="border border-dashed border-gold/25 px-5 py-4 text-[0.72rem] leading-relaxed text-parchment/50">
            Prices, durations and formats shown are demo configuration values from{" "}
            <code className="text-gold/80">src/config/site.ts</code> and must be replaced with the reader&apos;s own
            rates before launch. Availability is requested, not instantly confirmed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
