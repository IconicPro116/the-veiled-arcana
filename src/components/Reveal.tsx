import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll reveal: children fade/rise into place the first time they enter the
 * viewport. Respects prefers-reduced-motion (content is simply visible).
 */
export default function Reveal({
  children,
  delay = 0,
  variant = "rise",
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "rise" | "clip";
  as?: "div" | "section" | "li" | "header" | "h2";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setSeen(true));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const classes = `${variant === "clip" ? "reveal-clip" : "reveal"} ${seen ? "is-in" : ""} ${className}`;

  return (
    // @ts-expect-error polymorphic ref typing
    <Tag ref={ref} className={classes} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
