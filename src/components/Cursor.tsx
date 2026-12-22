"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a small golden point plus a lagging translucent halo.
 * Magnetic pull on [data-magnetic] elements. Disabled entirely for coarse
 * pointers, reduced-motion users, and any device that hides the cursor.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const dot = dotRef.current;
    const halo = haloRef.current;
    if (!dot || !halo) return;

    document.body.classList.add("cursor-custom");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let hx = mx;
    let hy = my;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let visible = false;

    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        halo.style.opacity = "1";
      }
      let hovering = false;
      for (const el of magnets) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > window.innerHeight + 50) continue;
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const dist = Math.hypot(dx, dy);
        const radius = Math.max(r.width, r.height) * 0.75 + 40;
        if (dist < radius) {
          hovering = true;
          const pull = (1 - dist / radius) * 0.32;
          el.style.transform = `translate3d(${dx * pull}px, ${dy * pull}px, 0)`;
        } else if (el.style.transform) {
          el.style.transform = "";
        }
      }
      targetScale = hovering ? 1.85 : 1;
      halo.style.setProperty("--ring", hovering ? "rgba(182,154,93,0.55)" : "rgba(182,154,93,0.3)");
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const interactive = !!t?.closest("a,button,[role='button'],input,select,textarea,label");
      targetScale = interactive ? 2.1 : targetScale;
      halo.style.setProperty("--ring", interactive ? "rgba(238,231,216,0.5)" : "rgba(182,154,93,0.3)");
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      halo.style.opacity = "0";
      visible = false;
    };

    const loop = () => {
      hx += (mx - hx) * 0.13;
      hy += (my - hy) * 0.13;
      scale += (targetScale - scale) * 0.12;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
      halo.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%,-50%) scale(${scale.toFixed(3)})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("cursor-custom");
      magnets.forEach((el) => (el.style.transform = ""));
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={haloRef}
        className="fixed left-0 top-0 h-11 w-11 rounded-full opacity-0 transition-opacity duration-500"
        style={{
          border: "1px solid var(--ring, rgba(182,154,93,0.3))",
          background: "radial-gradient(closest-side, rgba(182,154,93,0.10), transparent 75%)",
          transitionProperty: "opacity",
        }}
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[5px] w-[5px] rounded-full bg-gold opacity-0 transition-opacity duration-300"
        style={{ boxShadow: "0 0 10px rgba(182,154,93,0.9)" }}
      />
    </div>
  );
}
