"use client";

import Reveal from "@/components/Reveal";
import { asset, reader } from "@/config/site";

export default function ReaderSection() {
  return (
    <section id="reader" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-20%] top-1/3 -z-10 h-[80vh] w-[80vh]"
        style={{ background: "radial-gradient(closest-side, rgba(66,26,39,0.4), transparent 70%)" }}
      />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* portrait, revealed from shadow */}
          <Reveal variant="clip">
            <figure className="relative">
              <div className="relative overflow-hidden border border-gold/25">
                <img
                  src={asset(reader.portrait)}
                  alt={reader.portraitAlt}
                  loading="lazy"
                  decoding="async"
                  width={1024}
                  height={1536}
                  className="aspect-[3/4] w-full object-cover object-center grayscale-[0.15] transition-all duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:grayscale-0"
                  style={{ filter: "contrast(1.05) saturate(0.9)" }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_25%,rgba(238,231,216,0.14),transparent_55%)]" />
              </div>
              <figcaption className="mt-4 flex items-center justify-between font-roman text-[0.6rem] uppercase tracking-[0.24em] text-parchment/45">
                <span>{reader.role}</span>
                <span className="text-gold/70">Portrait placeholder</span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal>
              <p className="label text-gold/80">Behind the cards</p>
              <h2 className="display mt-5 text-[clamp(2.3rem,7vw,5.4rem)] uppercase text-ivory">
                Behind the <span className="italic font-light text-gold">cards</span>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p className="display mt-8 text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.25] text-parchment">
                {reader.philosophy}
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 grid gap-6 border-t border-gold/20 pt-8 sm:grid-cols-2">
                <div>
                  <p className="label text-parchment/50">The reader</p>
                  <h3 className="display mt-3 text-3xl text-ivory">{reader.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-parchment/70">{reader.intro}</p>
                </div>
                <div>
                  <p className="label text-parchment/50">The approach</p>
                  <p className="mt-3 text-sm leading-relaxed text-parchment/70">{reader.approach}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <blockquote className="relative mt-8 border border-gold/25 bg-black/35 p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="display absolute -top-5 left-5 text-7xl leading-none text-gold/30"
                >
                  &ldquo;
                </span>
                <p className="serif-italic relative text-[clamp(1.05rem,2.2vw,1.35rem)] leading-relaxed text-ivory/90">
                  {reader.message}
                </p>
                <footer className="mt-4 font-roman text-[0.6rem] uppercase tracking-[0.26em] text-gold/75">
                  A personal note to visitors
                </footer>
              </blockquote>
            </Reveal>

            {reader.experience ? (
              <Reveal delay={280}>
                <p className="mt-6 text-sm leading-relaxed text-parchment/65">{reader.experience}</p>
              </Reveal>
            ) : (
              <Reveal delay={280}>
                <p className="mt-6 border-l border-gold/30 pl-4 text-[0.72rem] leading-relaxed text-parchment/45">
                  Demo content: no experience, credentials or accreditations have been stated, because none have been
                  supplied. Add the reader&apos;s approved biography in <code className="text-gold/75">src/config/site.ts</code>.
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
