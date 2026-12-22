"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { faqs } from "@/config/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative isolate py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/15" />

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="label text-gold/80">Before you begin</p>
          <h2 className="display mt-5 text-[clamp(2.1rem,5.5vw,4.2rem)] uppercase text-ivory">
            Questions before you cross the <span className="italic font-light text-gold">threshold</span>
          </h2>
          <p className="prose-arcana mt-5 max-w-sm">
            Honest answers, without the theatre. If something you want to ask is not here, include it with your booking
            and it will be answered before the session.
          </p>
        </Reveal>

        <div>
          <ul className="border-t border-gold/18">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal as="li" key={f.q} delay={i * 50} className="border-b border-gold/18">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors"
                    >
                      <span
                        className={`display text-[clamp(1.1rem,2.2vw,1.5rem)] transition-colors duration-500 ${
                          isOpen ? "text-gold" : "text-ivory group-hover:text-gold"
                        }`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative mt-2 block h-3 w-3 shrink-0"
                        style={{ transition: "transform 600ms cubic-bezier(0.16,1,0.3,1)", transform: isOpen ? "rotate(135deg)" : "none" }}
                      >
                        <span className="absolute left-0 top-1/2 h-px w-3 bg-gold" />
                        <span className="absolute left-1/2 top-0 h-3 w-px bg-gold" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className="grid transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-2xl pb-6 pr-8 text-sm leading-[1.9] text-parchment/70">{f.a}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
