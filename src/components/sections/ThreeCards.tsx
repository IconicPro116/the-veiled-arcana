"use client";

import { useRef, useState } from "react";
import CardBack from "@/components/CardBack";
import CardFace, { FACES, type FaceKey } from "@/components/CardFace";
import Reveal from "@/components/Reveal";
import { useBooking } from "@/components/booking/BookingContext";

const CARDS: { id: string; face: FaceKey }[] = [
  { id: "first", face: "key" },
  { id: "second", face: "flame" },
  { id: "third", face: "path" },
];

export default function ThreeCards() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<string | null>(null);
  const { open: openBooking } = useBooking();

  const toggle = (id: string) => {
    setOpen((o) => ({ ...o, [id]: !o[id] }));
    setRevealed((r) => (r === id ? null : id));
  };

  const reset = () => {
    setOpen({});
    setRevealed(null);
  };

  const active = CARDS.find((c) => c.id === revealed);
  const meta = active ? FACES[active.face] : null;
  const openCount = Object.values(open).filter(Boolean).length;

  return (
    <section id="three-cards" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[70vh] w-[70vh] -translate-x-1/2 opacity-40"
        style={{
          background: "radial-gradient(closest-side, rgba(66,26,39,0.42), transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="label text-gold/80">A small ritual</p>
          <h2 className="display mx-auto mt-5 max-w-4xl text-[clamp(2.3rem,7vw,5.4rem)] uppercase text-ivory">
            A moment. <span className="italic font-light text-gold">Three cards.</span>
          </h2>
          <p className="prose-arcana mx-auto mt-5 max-w-xl">
            There are things worth looking at from another angle. Turn one over and see what it asks of you.
          </p>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {CARDS.map((card, i) => {
            const isFlipped = !!open[card.id];
            const f = FACES[card.face];
            return (
              <Reveal as="li" key={card.id} delay={i * 140} className="mx-auto w-full max-w-[290px]">
                <TiltCard
                  flipped={isFlipped}
                  onToggle={() => toggle(card.id)}
                  label={isFlipped ? `Turn ${f.title} back over` : `Turn over card ${i + 1}`}
                  front={
                    <div className="relative h-full w-full">
                      <CardFace face={card.face} className="h-full w-full" />
                    </div>
                  }
                  back={
                    <div className="relative h-full w-full">
                      <CardBack className="h-full w-full" glow={isFlipped} />
                      <span className="absolute inset-x-0 bottom-6 text-center font-roman text-[0.55rem] uppercase tracking-[0.3em] text-gold/70">
                        turn me
                      </span>
                    </div>
                  }
                />
                <p className="mt-4 text-center font-roman text-[0.58rem] uppercase tracking-[0.26em] text-parchment/45">
                  {["What you carry", "What calls", "What is missing"][i]}
                </p>
              </Reveal>
            );
          })}
        </ul>

        {/* prompt panel */}
        <div
          className="mx-auto mt-12 grid max-w-4xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ gridTemplateRows: meta ? "1fr" : "0fr" }}
          aria-live="polite"
        >
          <div className="min-h-0">
            {meta && (
              <div className="border border-gold/30 bg-black/40 px-6 py-8 text-center">
                <p className="label text-gold/80">{meta.title}</p>
                <p className="display mt-4 text-[clamp(1.6rem,4vw,2.7rem)] italic font-light text-ivory">
                  {meta.prompt}
                </p>
                <p className="serif-italic mx-auto mt-4 max-w-lg text-parchment/65">{meta.line}</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button type="button" className="btn btn-ghost" onClick={reset}>
                    Turn them back
                  </button>
                  <button type="button" className="btn btn-solid" onClick={() => openBooking()}>
                    Explore personal readings
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {!meta && (
          <Reveal className="mx-auto mt-12 max-w-2xl text-center" delay={200}>
            <p className="serif-italic text-[1.05rem] leading-relaxed text-parchment/60">
              {openCount === 0
                ? "Three cards face down. No order is required — take the one that keeps catching your eye."
                : "Keep going, or turn them all back and start again."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Reset the spread
              </button>
              <button type="button" className="btn btn-solid" onClick={() => openBooking()}>
                Explore personal readings
              </button>
            </div>
          </Reveal>
        )}

        <Reveal className="mx-auto mt-14 max-w-2xl border-t border-gold/15 pt-8 text-center" delay={120}>
          <p className="prose-arcana">
            A single card can start a conversation. A personal reading gives you room to explore it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Card wrapper: cursor tilt on hover, physical flip on click/keyboard. */
function TiltCard({
  flipped,
  onToggle,
  label,
  front,
  back,
}: {
  flipped: boolean;
  onToggle: () => void;
  label: string;
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const tiltRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = tiltRef.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${(-py * 16).toFixed(2)}deg) rotateY(${(px * 20).toFixed(2)}deg) translateZ(14px)`;
  };

  const onLeave = () => {
    const el = tiltRef.current;
    if (el) el.style.transform = "";
  };

  return (
    <div className="card3d aspect-[300/470] w-full">
      <div
        ref={tiltRef}
        className="h-full w-full"
        style={{
          perspective: "1400px",
          transition: "transform 700ms cubic-bezier(0.16,1,0.3,1)",
          transformStyle: "preserve-3d",
        }}
      >
        <button
          type="button"
          onClick={onToggle}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          aria-pressed={flipped}
          aria-label={label}
          className="block h-full w-full rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <div className={`card3d-inner ${flipped ? "is-flipped" : ""}`}>
            <div className="card3d-face card3d-face-back">{back}</div>
            <div className="card3d-face card3d-face-front">{front}</div>
          </div>
        </button>
      </div>
    </div>
  );
}
