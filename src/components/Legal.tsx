import Link from "next/link";
import Footer from "@/components/Footer";
import Atmosphere from "@/components/atmosphere/Atmosphere";
import { site } from "@/config/site";

export default function Legal({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Atmosphere />
      <header className="relative z-10 border-b border-gold/18 bg-obsidian/70">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-roman text-[0.68rem] uppercase tracking-[0.38em] text-ivory transition-colors hover:text-gold"
          >
            {site.wordmark}
          </Link>
          <Link
            href="/"
            className="underline-grow font-roman text-[0.6rem] uppercase tracking-[0.24em] text-parchment/60 transition-colors hover:text-gold"
          >
            ← Return to the entrance
          </Link>
        </div>
      </header>

      <main id="main" className="relative z-10 mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="label text-gold/80">{eyebrow}</p>
        <h1 className="display mt-5 text-[clamp(2.2rem,7vw,4.2rem)] uppercase text-ivory">{title}</h1>
        <p className="mt-4 font-roman text-[0.6rem] uppercase tracking-[0.24em] text-parchment/45">
          Last updated {updated} · Editable template
        </p>
        <div className="rule-gold my-9" />
        <div className="prose-arcana space-y-6 [&_h2]:display [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-ivory [&_h2]:uppercase [&_h2]:tracking-wide [&_li]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:text-gold [&_a]:underline">
          {children}
        </div>
        <p className="mt-12 border border-dashed border-gold/25 p-4 text-[0.72rem] leading-relaxed text-parchment/50">
          This page is a template. Replace it with the reader&apos;s approved legal wording, reviewed for the
          jurisdictions they operate in, before going live.
        </p>
      </main>

      <Footer />
    </>
  );
}
