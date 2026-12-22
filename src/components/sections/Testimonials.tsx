"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { testimonials } from "@/config/site";

/**
 * No testimonials, ratings or identities are ever invented.
 * · quotes configured → editorial carousel
 * · none configured  → clearly marked placeholder in development, hidden in production
 */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const has = testimonials.length > 0;

  useEffect(() => {
    if (!has || testimonials.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => window.clearInterval(t);
  }, [has]);

  if (!has && process.env.NODE_ENV === "production") return null;

  if (!has) {
    return (
      <section className="relative py-20" aria-label="Testimonials placeholder">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="border border-dashed border-gold/30 p-6 text-center">
            <p className="label text-gold/70">Development only</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-parchment/55">
              No testimonials have been configured, so none are shown. Add approved, genuine quotes to{" "}
              <code className="text-gold/80">testimonials</code> in <code className="text-gold/80">src/config/site.ts</code>{" "}
              and this section will render for visitors. Nothing here is fabricated.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const current = testimonials[i];

  return (
    <section id="words" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/15" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[90vw] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse, rgba(66,26,39,0.4), transparent 70%)" }}
      />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="label text-gold/80">Testimony</p>
          <h2 className="display mt-5 text-[clamp(2.1rem,6vw,4.6rem)] uppercase text-ivory">
            Words from those who <span className="italic font-light text-gold">visited</span>
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl text-center" aria-live="polite">
          <span aria-hidden="true" className="display block text-7xl leading-none text-gold/30">
            &ldquo;
          </span>
          <figure key={i}>
            <blockquote className="serif-italic text-[clamp(1.25rem,3vw,2rem)] leading-relaxed text-ivory/90">
              {current.quote}
            </blockquote>
            <figcaption className="mt-6 font-roman text-[0.62rem] uppercase tracking-[0.28em] text-gold/80">
              {current.name} · {current.reading}
            </figcaption>
          </figure>

          {testimonials.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
                className="flex h-10 w-10 items-center justify-center border border-gold/30 text-gold transition-colors hover:bg-gold/15"
              >
                ‹
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Testimonial ${idx + 1}`}
                    aria-current={idx === i}
                    onClick={() => setI(idx)}
                    className={`h-1.5 transition-all duration-500 ${
                      idx === i ? "w-8 bg-gold" : "w-3 bg-gold/25 hover:bg-gold/50"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setI((v) => (v + 1) % testimonials.length)}
                className="flex h-10 w-10 items-center justify-center border border-gold/30 text-gold transition-colors hover:bg-gold/15"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
