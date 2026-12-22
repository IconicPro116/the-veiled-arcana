"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { useBooking } from "@/components/booking/BookingContext";
import { readings } from "@/config/site";

type Key = "love" | "crossroads" | "growth" | "beginnings" | "curious";

const CHOICES: {
  key: Key;
  label: string;
  readingId: string;
  text: string;
  tint: string;
  symbol: React.ReactNode;
}[] = [
  {
    key: "love",
    label: "Love & Connection",
    readingId: "heart",
    tint: "rgba(66,26,39,0.55)",
    symbol: (
      <>
        <path d="M32 54 C10 40 12 18 28 18 C35 18 40 23 40 30 C40 23 45 18 52 18 C68 18 70 40 48 54 L40 61 Z" />
        <circle cx="40" cy="34" r="26" strokeDasharray="2 6" />
      </>
    ),
    text: "The patterns we repeat with the people closest to us are rarely visible from inside them. This is a reading about what you give, what you expect, and what you might see differently tomorrow morning.",
  },
  {
    key: "crossroads",
    label: "Life's Crossroads",
    readingId: "crossroads",
    tint: "rgba(120,99,61,0.5)",
    symbol: (
      <>
        <path d="M40 68 L40 42 M40 42 L18 18 M40 42 L62 18" />
        <path d="M18 18 L8 30 M62 18 L72 30" strokeDasharray="3 4" />
        <circle cx="40" cy="42" r="6" fill="currentColor" stroke="none" />
        <circle cx="40" cy="42" r="30" strokeDasharray="2 7" />
      </>
    ),
    text: "When two roads look equally plausible, the useful question is rarely which one is correct. It is which one you are willing to walk honestly. This reading lays out the forces on each side.",
  },
  {
    key: "growth",
    label: "Personal Growth",
    readingId: "compass",
    tint: "rgba(182,154,93,0.38)",
    symbol: (
      <>
        <circle cx="40" cy="40" r="26" />
        <path d="M40 14 L48 40 L40 66 L32 40 Z" />
        <path d="M14 40 L40 32 L66 40 L40 48 Z" />
        <circle cx="40" cy="40" r="5" fill="currentColor" stroke="none" />
        <circle cx="40" cy="40" r="34" strokeDasharray="1 8" />
      </>
    ),
    text: "Direction is quieter than motivation. This is a reading about what is genuinely yours, what you have been carrying for someone else, and where your attention keeps returning when nobody is asking.",
  },
  {
    key: "beginnings",
    label: "New Beginnings",
    readingId: "chapter",
    tint: "rgba(238,231,216,0.24)",
    symbol: (
      <>
        <path d="M16 66 L16 24 Q16 14 26 14 L54 14 Q64 14 64 24 L64 66" />
        <path d="M40 66 L40 30" />
        <path d="M40 30 L58 30" />
        <path d="M64 40 L74 46 L64 52" strokeDasharray="3 4" />
        <circle cx="40" cy="44" r="3" fill="currentColor" stroke="none" />
      </>
    ),
    text: "Every threshold holds two things at once: something closing and something arriving. This reading looks at both, and at how you might meet the change with both feet on the ground.",
  },
  {
    key: "curious",
    label: "Simply Curious",
    readingId: "crossroads",
    tint: "rgba(16,16,20,0.7)",
    symbol: (
      <>
        <circle cx="36" cy="36" r="22" />
        <path d="M52 52 L68 68" strokeWidth="3" />
        <path d="M28 44 C30 34 42 32 46 40" strokeDasharray="3 4" />
        <circle cx="36" cy="36" r="32" strokeDasharray="1 8" />
      </>
    ),
    text: "No question is too small, and arriving without one is allowed. Some of the most useful readings begin with nothing more than a wish to see the week from a different angle.",
  },
];

export default function Curiosity() {
  const [active, setActive] = useState<Key | null>(null);
  const { open } = useBooking();
  const choice = CHOICES.find((c) => c.key === active);
  const reading = readings.find((r) => r.id === choice?.readingId);

  return (
    <section id="curiosity" className="relative isolate overflow-hidden py-24 sm:py-32">
      {/* atmosphere responds to the choice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-all duration-[1400ms]"
        style={{
          background: choice
            ? `radial-gradient(ellipse at 50% 40%, ${choice.tint}, transparent 62%)`
            : "radial-gradient(ellipse at 50% 40%, rgba(182,154,93,0.06), transparent 62%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gold/15" />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <p className="label text-gold/80">A question before the cards</p>
          <h2 className="display mt-5 max-w-4xl text-[clamp(2.3rem,7vw,5.4rem)] uppercase text-ivory">
            What brought <span className="italic font-light text-gold">you</span> here?
          </h2>
          <p className="prose-arcana mt-5 max-w-xl">
            Perhaps there is a question you haven&apos;t found the words for. Choose the one that sits closest — it only
            suggests where a conversation might begin.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CHOICES.map((c, i) => {
            const isActive = active === c.key;
            return (
              <Reveal as="li" key={c.key} delay={i * 90}>
                <button
                  type="button"
                  data-magnetic
                  aria-pressed={isActive}
                  onClick={() => setActive(isActive ? null : c.key)}
                  className={`group relative flex h-full w-full flex-col items-start gap-5 border p-5 text-left transition-all duration-700 ${
                    isActive
                      ? "border-gold bg-gold/10"
                      : "border-gold/18 bg-black/20 hover:border-gold/55 hover:bg-gold/[0.05]"
                  }`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-px transition-opacity duration-700 ${
                      isActive ? "bg-gold opacity-100" : "bg-gold/40 opacity-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                  <svg
                    viewBox="0 0 80 80"
                    aria-hidden="true"
                    className={`h-14 w-14 transition-all duration-700 ${
                      isActive ? "scale-110 text-gold" : "text-parchment/55 group-hover:text-gold"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    style={{
                      filter: isActive ? "drop-shadow(0 0 14px rgba(182,154,93,0.75))" : "none",
                    }}
                  >
                    {c.symbol}
                  </svg>
                  <span
                    className={`font-roman text-[0.66rem] uppercase leading-relaxed tracking-[0.22em] transition-colors ${
                      isActive ? "text-gold" : "text-parchment/80"
                    }`}
                  >
                    {c.label}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </ul>

        {/* reflective reveal */}
        <div
          className="mt-10 grid overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ gridTemplateRows: choice ? "1fr" : "0fr" }}
          aria-live="polite"
        >
          <div className="min-h-0">
            {choice && reading && (
              <div className="grid gap-8 border border-gold/25 bg-black/35 p-6 md:grid-cols-[1.4fr_1fr] md:p-9">
                <div>
                  <p className="label text-gold/75">Where this might lead</p>
                  <p className="serif-italic mt-4 text-[clamp(1.15rem,2.4vw,1.6rem)] leading-relaxed text-ivory">
                    {choice.text}
                  </p>
                  <p className="mt-5 text-[0.72rem] leading-relaxed text-parchment/45">
                    This is an introduction to help you find a starting point — not a diagnosis, and not a prediction
                    of what will happen to you.
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-5 border-t border-gold/15 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <div>
                    <p className="label text-parchment/50">Suggested reading</p>
                    <h3 className="display mt-3 text-[clamp(1.5rem,3vw,2.1rem)] text-ivory">{reading.name}</h3>
                    <p className="mt-2 text-sm text-parchment/60">{reading.subtitle}</p>
                    <p className="mt-3 font-roman text-[0.62rem] uppercase tracking-[0.2em] text-gold/80">
                      {reading.durationMins} min · {reading.currency} {reading.price}
                    </p>
                  </div>
                  <button type="button" className="btn btn-solid" onClick={() => open(reading.id)}>
                    Begin this reading
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
