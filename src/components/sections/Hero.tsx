"use client";

import { useEffect, useRef } from "react";
import CardBack from "@/components/CardBack";
import { asset, copy, site } from "@/config/site";
import { useBooking } from "@/components/booking/BookingContext";

const LINES = ["There is more", "to your story."];

export default function Hero() {
  const openBooking = useBooking();
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const mx = useRef(0);
  const my = useRef(0);

  /* pointer parallax — cheap, transform-only */
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.current = (e.clientX / window.innerWidth - 0.5) * 2;
      my.current = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0;
    const loop = () => {
      const card = cardRef.current;
      const text = textRef.current;
      if (card) {
        card.style.setProperty("--px", `${mx.current * 26}px`);
        card.style.setProperty("--py", `${my.current * 18}px`);
        card.style.setProperty("--rx", `${-my.current * 6}deg`);
        card.style.setProperty("--ry", `${mx.current * 10}deg`);
      }
      if (text) {
        text.style.setProperty("--tx", `${mx.current * -10}px`);
        text.style.setProperty("--ty", `${my.current * -7}px`);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section id="entrance" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {/* chamber photograph, dissolved into the dark */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img
          src={asset("/images/reading-room.jpg")}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-[0.30]"
          style={{
            maskImage: "radial-gradient(ellipse at 60% 50%, black 30%, transparent 82%)",
            WebkitMaskImage: "radial-gradient(ellipse at 60% 50%, black 30%, transparent 82%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/55 to-obsidian" />
        <div
          className="candle absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 72% 45%, rgba(182,154,93,0.22), transparent 58%), radial-gradient(ellipse at 20% 80%, rgba(66,26,39,0.4), transparent 60%)",
          }}
        />
      </div>

      {/* rotating celestial seal */}
      <svg
        aria-hidden="true"
        className="spin-slow pointer-events-none absolute right-[-18vw] top-1/2 -z-10 h-[92vmin] w-[92vmin] -translate-y-1/2 opacity-30 md:right-[-8vw]"
        viewBox="0 0 600 600"
        fill="none"
        stroke="#B69A5D"
      >
        <circle cx="300" cy="300" r="280" strokeWidth="0.8" />
        <circle cx="300" cy="300" r="236" strokeWidth="0.5" strokeDasharray="4 10" />
        <circle cx="300" cy="300" r="188" strokeWidth="0.8" />
        <circle cx="300" cy="300" r="120" strokeWidth="0.5" strokeDasharray="2 8" />
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * Math.PI * 2;
          const r1 = i % 3 === 0 ? 246 : 268;
          const round = (n: number) => Math.round(n * 100) / 100;
          return (
            <line
              key={i}
              x1={round(300 + Math.cos(a) * r1)}
              y1={round(300 + Math.sin(a) * r1)}
              x2={round(300 + Math.cos(a) * 280)}
              y2={round(300 + Math.sin(a) * 280)}
              strokeWidth="0.9"
            />
          );
        })}
        <path d="M300 80 L490 405 L110 405 Z" strokeWidth="0.6" />
        <path d="M300 520 L110 195 L490 195 Z" strokeWidth="0.6" />
      </svg>

      {/* floating card */}
      <div
        ref={cardRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[6vw] top-[16vh] -z-10 hidden w-[clamp(150px,17vw,260px)] opacity-[0.85] lg:block"
        style={{
          transform:
            "translate3d(var(--px, 0), var(--py, 0), 0) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) rotate(-7deg)",
          transformStyle: "preserve-3d",
          transition: "transform 700ms cubic-bezier(0.16,1,0.3,1)",
          animation: "float-card 9s ease-in-out infinite",
          filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.8))",
        }}
      >
        <CardBack className="h-auto w-full" />
      </div>

      <div ref={textRef} className="mx-auto w-full max-w-[1400px] px-5 pb-24 pt-32 sm:px-8">
        <div
          className="max-w-5xl"
          style={{ transform: "translate3d(var(--tx, 0), var(--ty, 0), 0)", transition: "transform 900ms cubic-bezier(0.16,1,0.3,1)" }}
        >
          <p className="label enter text-gold/85">{copy.heroEyebrow}</p>

          <h1 className="display mt-6 text-[clamp(2.4rem,8vw,6.5rem)] uppercase text-ivory">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <span
                  className="enter block"
                  style={{ "--d": `${180 + i * 140}ms`, fontStyle: i === 1 ? "italic" : "normal", fontWeight: i === 1 ? 300 : 500 } as React.CSSProperties}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-8 h-px w-40 origin-left bg-gradient-to-r from-gold via-gold/50 to-transparent enter" style={{ "--d": "520ms" } as React.CSSProperties} />

          <p
            className="prose-arcana mt-7 max-w-xl enter"
            style={{ "--d": "620ms" } as React.CSSProperties}
          >
            {copy.heroBody}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center enter" style={{ "--d": "760ms" } as React.CSSProperties}>
            <button type="button" className="btn btn-solid" data-magnetic onClick={() => openBooking.open()}>
              Discover your reading
            </button>
            <a href="#readings" className="btn btn-ghost">
              Explore the archive
            </a>
          </div>

          <p className="serif-italic mt-8 text-sm text-parchment/45 enter" style={{ "--d": "900ms" } as React.CSSProperties}>
            {site.tagline}
          </p>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex" aria-hidden="true">
        <span className="font-roman text-[0.55rem] uppercase tracking-[0.36em] text-parchment/40">Descend</span>
        <span className="relative block h-16 w-px bg-gold/25">
          <span className="absolute inset-x-0 top-0 block h-5 bg-gold/80" style={{ animation: "cue 2.6s ease-in-out infinite" }} />
        </span>
      </div>

    </section>
  );
}
