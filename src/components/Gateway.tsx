"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { asset, copy } from "@/config/site";

const SEEN_KEY = "va:gateway-seen";
const NOOP = () => {};

/**
 * THE GATEWAY — full-screen threshold sequence.
 * Two heavy engraved doors part to reveal the site. Skippable, sessionStorage
 * guarded so it never replays on navigation, and reduced-motion aware.
 */
export default function Gateway({ onDone = NOOP }: { onDone?: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const sparksRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const doneRef = useRef(false);
  const [phase, setPhase] = useState<"unknown" | "gate" | "gone">("unknown");
  const [reduced, setReduced] = useState(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    tlRef.current?.kill();
    document.body.style.overflow = "";
    const root = rootRef.current;
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.25 : 0.7;
    if (root) {
      gsap.to(root, {
        opacity: 0,
        duration: dur,
        ease: "power2.inOut",
        onComplete: () => {
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* private mode */
          }
          setPhase("gone");
          onDone();
        },
      });
    } else {
      setPhase("gone");
      onDone();
    }
  }, [onDone]);

  /* Decide on mount whether the sequence should play at all. */
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    queueMicrotask(() => {
      setReduced(rm);
      if (seen) {
        setPhase("gone");
        onDone();
      } else {
        setPhase("gate");
      }
    });
    if (seen) return;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = "";
    };
  }, [onDone]);

  /* Entrance copy, then the opening timeline. */
  useEffect(() => {
    if (phase !== "gate" || reduced) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline();
      intro.fromTo(
        "[data-line]",
        { opacity: 0, y: 26, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, stagger: 0.85, ease: "power3.out", delay: 0.5 },
      );
      intro.fromTo(
        "[data-enter]",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" },
        "-=0.5",
      );

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to("[data-dim]", { opacity: 1, duration: 0.7, ease: "power2.out" }, 0)
        .to(
          pulseRef.current,
          {
            opacity: 1,
            scaleY: 1,
            duration: 0.7,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
          },
          0.1,
        )
        .to(
          "[data-sigil]",
          { opacity: 1, duration: 1.1, ease: "power2.out", stagger: 0.12 },
          0.35,
        )
        .to(lightRef.current, { opacity: 0.5, duration: 0.9, ease: "power2.out" }, 0.4)
        .to(
          leftRef.current,
          { rotationY: -104, duration: 3.1, ease: "power3.inOut" },
          1.15,
        )
        .to(
          rightRef.current,
          { rotationY: 104, duration: 3.1, ease: "power3.inOut" },
          1.15,
        )
        .to(lightRef.current, { opacity: 1, scale: 1.75, duration: 3.1, ease: "power2.in" }, 1.15)
        .to(
          "[data-spark]",
          {
            opacity: 1,
            x: (_i: number, el: Element) => Number((el as HTMLElement).dataset.x) * 1.9,
            y: (_i: number, el: Element) => Number((el as HTMLElement).dataset.y) * 1.9,
            scale: (_i: number, el: Element) => Number((el as HTMLElement).dataset.s),
            duration: 2.4,
            ease: "power2.out",
            stagger: { each: 0.02, from: "random" },
          },
          1.5,
        )
        .to(copyRef.current, { opacity: 0, y: -24, duration: 0.8, ease: "power2.in" }, 1.5)
        .to(rootRef.current, { opacity: 0, duration: 1.1, ease: "power2.inOut" }, 3.9)
        .call(() => finish(), undefined, 5.0);

      tlRef.current = tl;
      return () => {
        intro.kill();
        tl.kill();
      };
    });
    return () => ctx.revert();
  }, [phase, reduced, finish]);

  /* Reduced motion: hold briefly, then fade. */
  useEffect(() => {
    if (phase !== "gate" || !reduced) return;
    const t = window.setTimeout(finish, 900);
    return () => window.clearTimeout(t);
  }, [phase, reduced, finish]);

  /* Before the sessionStorage decision: a plain black curtain so repeat visits
     never see a flash of the sequence. */
  if (phase === "unknown") return <div aria-hidden="true" className="fixed inset-0 z-[100] bg-obsidian" />;
  if (phase === "gone") return null;

  const sparks = Array.from({ length: 34 }, (_, i) => {
    const a = (i / 34) * Math.PI * 2 + (i % 3) * 0.2;
    const dist = 34 + ((i * 37) % 30);
    return {
      x: Math.round(Math.cos(a) * dist * 10) / 10,
      y: Math.round(Math.sin(a) * dist * 7) / 10,
      s: (1.4 + ((i * 13) % 9) / 4).toFixed(2),
      d: i % 5 === 0,
    };
  });

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Entrance"
      className="fixed inset-0 z-[100] overflow-hidden bg-obsidian"
      style={{ perspective: "2000px", perspectiveOrigin: "50% 48%" }}
    >
      {/* light waiting behind the doors */}
      <div
        ref={lightRef}
        aria-hidden="true"
        className="absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(255,232,190,0.98) 0%, rgba(214,178,110,0.75) 18%, rgba(182,154,93,0.42) 34%, rgba(66,26,39,0.35) 56%, rgba(8,8,8,0) 78%)",
        }}
      />

      {/* atmosphere inside the frame */}
      <div
        aria-hidden="true"
        className="drift absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 62%, rgba(66,26,39,0.32), transparent 62%), radial-gradient(ellipse at 50% 8%, rgba(182,154,93,0.10), transparent 55%)",
        }}
      />

      {/* doors */}
      <div aria-hidden="true" className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        <div
          ref={leftRef}
          className="door door-left"
          style={{
            transformOrigin: "left center",
            transform: "rotateY(0deg)",
            backgroundImage: `linear-gradient(180deg, rgba(8, 8, 8, 0.72), rgba(8, 8, 8, 0.18) 35%, rgba(8, 8, 8, 0.55)), url("${asset("/images/gateway-doors.svg")}")`,
          }}
        >
          <Sigil side="left" />
        </div>
        <div
          ref={rightRef}
          className="door door-right"
          style={{
            transformOrigin: "right center",
            transform: "rotateY(0deg)",
            backgroundImage: `linear-gradient(180deg, rgba(8, 8, 8, 0.72), rgba(8, 8, 8, 0.18) 35%, rgba(8, 8, 8, 0.55)), url("${asset("/images/gateway-doors.svg")}")`,
          }}
        >
          <Sigil side="right" />
        </div>
      </div>

      {/* seam light + pulse */}
      <div
        aria-hidden="true"
        ref={pulseRef}
        className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 opacity-0"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(255,236,200,0.95) 22%, rgba(255,255,255,1) 50%, rgba(255,236,200,0.95) 78%, transparent)",
          boxShadow: "0 0 42px 14px rgba(240,206,140,0.55)",
          transform: "translateX(-50%) scaleY(0.2)",
        }}
      />
      <div
        aria-hidden="true"
        data-dim
        className="absolute inset-0 opacity-0"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(8,8,8,0.35), rgba(8,8,8,0.86) 85%)" }}
      />

      {/* sparks travelling toward the viewer */}
      <div ref={sparksRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        {sparks.map((s, i) => (
          <span
            key={i}
            data-spark
            data-x={s.x}
            data-y={s.y}
            data-s={s.s}
            className={`absolute left-1/2 top-1/2 block h-[3px] w-[3px] rounded-full opacity-0 ${
              s.d ? "bg-ivory" : "bg-gold"
            }`}
            style={{
              boxShadow: "0 0 12px rgba(255,226,170,0.95)",
              transform: "translate(-50%,-50%)",
            }}
          />
        ))}
      </div>

      {/* copy */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div
          ref={copyRef}
          className="max-w-xl px-6 py-10"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, rgba(8,8,8,0.82), rgba(8,8,8,0.45) 55%, transparent 78%)",
            textShadow: "0 2px 26px rgba(0,0,0,0.95)",
          }}
        >
          <p className="label mb-10 opacity-70">{siteWordmark}</p>
          {copy.opening.map((line, i) => (
            <p
              key={line}
              data-line
              className="display opacity-0 text-[clamp(1.7rem,5.4vw,3.1rem)] text-parchment"
              style={{ fontStyle: "italic", fontWeight: 300 }}
            >
              {line}
              {i === 0 && <span className="mt-3 block h-px w-16 bg-gold/50 mx-auto" />}
            </p>
          ))}
          <div data-enter className="mt-12 flex flex-col items-center gap-5 opacity-0">
            <button type="button" className="btn btn-solid" onClick={finish} data-magnetic>
              Enter the unknown
            </button>
            <p className="serif-italic text-sm text-parchment/50">The cards have a language of their own.</p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute right-5 top-5 z-20 font-roman text-[0.6rem] uppercase tracking-[0.3em] text-parchment/45 transition-colors hover:text-gold sm:right-8 sm:top-8"
      >
        Skip the sequence
      </button>

      {reduced && (
        <p className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 font-roman text-[0.6rem] uppercase tracking-[0.28em] text-parchment/40">
          Reduced motion · entering quietly
        </p>
      )}
    </div>
  );
}

const siteWordmark = "The Veiled Arcana";

/** Engraved ornament that begins to glow as the doors part. */
function Sigil({ side }: { side: "left" | "right" }) {
  const flip = side === "right" ? "scaleX(-1)" : undefined;
  return (
    <svg
      data-sigil
      viewBox="0 0 300 600"
      className="absolute inset-0 h-full w-full opacity-0"
      style={{ transform: flip, mixBlendMode: "screen" }}
      fill="none"
      stroke="#F0D9A4"
      strokeWidth="1.1"
    >
      <g style={{ filter: "drop-shadow(0 0 6px rgba(240,214,164,0.85))" }}>
        <circle cx="150" cy="300" r="86" strokeWidth="1" opacity="0.9" />
        <circle cx="150" cy="300" r="70" strokeWidth="0.6" strokeDasharray="3 7" />
        <path d="M150 214 L176 300 L150 386 L124 300 Z" strokeWidth="0.9" />
        <path d="M64 300 L150 274 L236 300 L150 326 Z" strokeWidth="0.9" />
        <path d="M150 240 a60 60 0 1 0 34 109 a48 48 0 1 1 -34 -109 Z" strokeWidth="1.2" opacity="0.75" />
        <circle cx="150" cy="300" r="6" fill="#F5E3BC" stroke="none" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 150 300)`}>
            <line x1="150" y1="200" x2="150" y2="178" strokeWidth="1.4" />
            <circle cx="150" cy="168" r="4" strokeWidth="1" />
          </g>
        ))}
        <path d="M40 130 L260 130 M40 470 L260 470" strokeWidth="0.7" opacity="0.6" />
        <path d="M70 150 L70 450 M230 150 L230 450" strokeWidth="0.5" opacity="0.45" />
        <path d="M110 100 Q150 70 190 100" strokeWidth="0.8" opacity="0.7" />
        <path d="M110 500 Q150 530 190 500" strokeWidth="0.8" opacity="0.7" />
        <circle cx="150" cy="84" r="7" strokeWidth="1" />
        <circle cx="150" cy="516" r="7" strokeWidth="1" />
      </g>
    </svg>
  );
}
