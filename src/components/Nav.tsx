"use client";

import { useEffect, useState } from "react";
import { nav, site, useBookingBtn } from "./navConfig";

/**
 * Floating navigation: barely-there at the threshold, solid once you scroll.
 * Includes the golden sweep used as the page-transition language when moving
 * between destinations, plus a full-screen mobile menu.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sweep, setSweep] = useState(0);
  const openBooking = useBookingBtn();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const travel = (href: string) => {
    setMenu(false);
    setSweep((s) => s + 1);
    const el = document.querySelector(href);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", href);
  };

  return (
    <>
      <div key={sweep} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[2px] overflow-hidden">
        <div
          className="sweep-line h-full w-1/3"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(232,214,168,0.95), rgba(182,154,93,0.6), transparent)",
            boxShadow: "0 0 22px rgba(214,178,110,0.8)",
          }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-700 ${
          scrolled
            ? "border-b border-gold/15 bg-obsidian/88 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
          <a
            href="#entrance"
            onClick={(e) => {
              e.preventDefault();
              travel("#entrance");
            }}
            className="group flex items-center gap-3"
            aria-label={`${site.name} — home`}
          >
            <svg width="26" height="26" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
              <circle cx="20" cy="20" r="18" fill="none" stroke="#B69A5D" strokeWidth="1.2" />
              <circle cx="20" cy="20" r="12.5" fill="none" stroke="#B69A5D" strokeWidth="0.6" strokeDasharray="2 5" />
              <path d="M20 6 L26 20 L20 34 L14 20 Z" fill="none" stroke="#B69A5D" strokeWidth="1" />
              <path d="M12.5 15.5 a8.5 8.5 0 1 0 7 14.5 a6.5 6.5 0 1 1 -7 -14.5 Z" fill="#B69A5D" opacity="0.9" />
            </svg>
            <span className="hidden font-roman text-[0.72rem] uppercase tracking-[0.42em] text-ivory/90 transition-colors group-hover:text-gold sm:block">
              {site.wordmark}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  travel(item.href);
                }}
                className="underline-grow font-roman text-[0.62rem] uppercase tracking-[0.26em] text-parchment/65 transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              data-magnetic
              className="hidden border border-gold/50 bg-gold/10 px-5 py-2.5 font-roman text-[0.6rem] uppercase tracking-[0.26em] text-ivory transition-all duration-500 hover:border-gold hover:bg-gold/25 sm:block"
            >
              Book a reading
            </button>

            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-expanded={menu}
              aria-label={menu ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-gold/30 lg:hidden"
            >
              <span
                className={`block h-px w-4 bg-gold transition-transform duration-500 ${menu ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-4 bg-gold transition-transform duration-500 ${menu ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-[75] flex flex-col justify-center bg-obsidian/97 px-8 transition-all duration-[600ms] lg:hidden ${
          menu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menu}
      >
        <nav aria-label="Mobile" className="space-y-1">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={menu ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                travel(item.href);
              }}
              className="display block border-b border-gold/12 py-4 text-[clamp(1.9rem,8vw,3rem)] text-ivory transition-all duration-500 hover:text-gold"
              style={{
                transitionDelay: `${i * 60}ms`,
                transform: menu ? "none" : "translateY(18px)",
                opacity: menu ? 1 : 0,
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          tabIndex={menu ? 0 : -1}
          onClick={() => {
            setMenu(false);
            openBooking();
          }}
          className="btn btn-solid mt-8 w-full"
        >
          Book a reading
        </button>
        <p className="serif-italic mt-6 text-sm text-parchment/45">{site.tagline}</p>
      </div>
    </>
  );
}
