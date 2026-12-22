"use client";

import { useEffect, useRef } from "react";

/**
 * Persistent atmospheric environment:
 *  · animated film grain + vignette (CSS)
 *  · a slow ambient radial light that breathes
 *  · drifting constellation / celestial line-work (SVG)
 *  · canvas dust field, tuned down on small or low-memory devices
 * Everything is pointer-events:none and honours prefers-reduced-motion.
 */
export default function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const count = small ? 26 : memory <= 4 ? 45 : 90;

    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number };
    const parts: P[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      parts.length = 0;
      for (let i = 0; i < count; i++) {
        parts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.5 + 0.35,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -(Math.random() * 0.16 + 0.02),
          a: Math.random() * 0.45 + 0.12,
          tw: Math.random() * Math.PI * 2,
        });
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.tw += 0.008;
          if (p.y < -10) p.y = h + 10;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
        }
        const flicker = reduced ? 1 : 0.65 + Math.sin(p.tw + t * 0.0006) * 0.35;
        ctx.beginPath();
        ctx.fillStyle = `rgba(214, 186, 128, ${p.a * flicker})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    seed();
    raf = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      seed();
      if (reduced) draw(0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* ambient light source */}
      <div
        className="candle absolute -top-1/3 left-1/2 h-[120vh] w-[120vw] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(182,154,93,0.16), rgba(66,26,39,0.10) 45%, transparent 72%)",
        }}
      />
      <div
        className="drift absolute bottom-[-20%] right-[-15%] h-[80vh] w-[80vh]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(66,26,39,0.38), rgba(40,16,22,0.16) 55%, transparent 75%)",
        }}
      />

      {/* celestial line-work */}
      <svg
        className="spin-slow absolute left-1/2 top-[18%] h-[135vmin] w-[135vmin] -translate-x-1/2 opacity-[0.13]"
        viewBox="0 0 800 800"
        fill="none"
        stroke="#B69A5D"
      >
        <circle cx="400" cy="400" r="360" strokeWidth="0.7" />
        <circle cx="400" cy="400" r="300" strokeWidth="0.4" strokeDasharray="2 9" />
        <circle cx="400" cy="400" r="220" strokeWidth="0.7" />
        {Array.from({ length: 48 }).map((_, i) => {
          const a = (i / 48) * Math.PI * 2;
          const r1 = i % 4 === 0 ? 336 : 352;
          const round = (n: number) => Math.round(n * 100) / 100;
          return (
            <line
              key={i}
              x1={round(400 + Math.cos(a) * r1)}
              y1={round(400 + Math.sin(a) * r1)}
              x2={round(400 + Math.cos(a) * 360)}
              y2={round(400 + Math.sin(a) * 360)}
              strokeWidth="0.8"
            />
          );
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + 0.26;
          const round = (n: number) => Math.round(n * 100) / 100;
          return (
            <circle
              key={i}
              cx={round(400 + Math.cos(a) * 300)}
              cy={round(400 + Math.sin(a) * 300)}
              r="2.6"
              fill="#B69A5D"
              stroke="none"
            />
          );
        })}
        <path d="M400 130 L466 400 L400 670 L334 400 Z" strokeWidth="0.5" />
        <path d="M130 400 L400 334 L670 400 L400 466 Z" strokeWidth="0.5" />
      </svg>

      <canvas ref={canvasRef} className="absolute inset-0" />
      </div>

      {/* overlays sit above the content, below the chrome */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[54]">
        <div className="vignette" />
      </div>
      <div aria-hidden="true" className="grain" />
    </>
  );
}
