"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { booking, disclaimer, readings, type ReadingFormat } from "@/config/site";
import { useBooking } from "./BookingContext";

type Step = 1 | 2 | 3 | 4 | 5;

interface ApiConfig {
  mode: "enquiry" | "external";
  externalLink: string | null;
  timezone: string;
  timezoneLabel: string;
  slotTimes: string[];
  horizonDays: number;
  calendarConfigured: boolean;
  calendarProvider: string;
  payment: { provider: string; configured: boolean; publicKey: string | null };
  emailConfigured: boolean;
}

interface Result {
  reference: string;
  status: string;
  payment: { taken: boolean; provider: string; configured: boolean };
  email: { sent: boolean; configured: boolean };
  calendarInvite: boolean;
  nextStep: string;
}

const STEPS: { n: Step; label: string }[] = [
  { n: 1, label: "Reading" },
  { n: 2, label: "Moment" },
  { n: 3, label: "Details" },
  { n: 4, label: "Review" },
  { n: 5, label: "Seal" },
];

const ease = [0.16, 1, 0.3, 1] as const;

/** Safe date formatting — external-scheduler mode may reach review without a date. */
function fmtDate(iso: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "To be arranged with the scheduler";
  return new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingModal() {
  const { isOpen, close, initialReadingId } = useBooking();

  const [step, setStep] = useState<Step>(1);
  const [readingId, setReadingId] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [format, setFormat] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [paymentChoice, setPaymentChoice] = useState<"later" | "now">("later");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [config, setConfig] = useState<ApiConfig | null>(null);
  const [configError, setConfigError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const reading = useMemo(() => readings.find((r) => r.id === readingId), [readingId]);

  /* load configured capabilities once (fall back to static config on static hosts) */
  useEffect(() => {
    if (!isOpen) return;
    let alive = true;
    const fallback: ApiConfig = {
      mode: booking.mode,
      externalLink: booking.mode === "external" ? booking.externalLink : null,
      timezone: booking.timezone,
      timezoneLabel: booking.timezoneLabel,
      slotTimes: [...booking.slotTimes],
      horizonDays: booking.horizonDays,
      calendarConfigured: false,
      calendarProvider: "none",
      payment: { provider: "none", configured: false, publicKey: null },
      emailConfigured: false,
    };
    fetch("/api/booking")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("unavailable"))))
      .then((d: ApiConfig) => alive && setConfig(d))
      .catch(() => {
        if (!alive) return;
        setConfigError(null);
        setConfig(fallback);
      });
    return () => {
      alive = false;
    };
  }, [isOpen]);

  /* open / reset */
  useEffect(() => {
    if (!isOpen) return;
    queueMicrotask(() => {
      setStep(initialReadingId ? 2 : 1);
      setReadingId(initialReadingId ?? "");
      setDate("");
      setTime("");
      setFormat("");
      setErrors({});
      setResult(null);
      setSubmitting(false);
      setPaymentChoice("later");
    });
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !submitting && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, initialReadingId, close, submitting]);

  useEffect(() => {
    if (reading && !reading.formats.includes(format as ReadingFormat)) {
      queueMicrotask(() => setFormat(reading.formats[0]));
    }
  }, [reading, format]);

  const go = useCallback((s: Step) => {
    setErrors({});
    setStep(s);
    const scroller = document.getElementById("booking-scroll");
    scroller?.scrollTo({ top: 0, behavior: "smooth" });
    panelRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = "Please enter a valid email address.";
    if (!format) e.format = "Choose a session format.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          readingId,
          date,
          time,
          timezone: config?.timezone ?? booking.timezone,
          format,
          name,
          email,
          phone,
          message,
          website: honeypot,
        }),
      });
      if (!res.ok) {
        const msg =
          res.status === 404 || res.status === 405
            ? "Static preview mode — live booking submissions require a server & PostgreSQL database."
            : undefined;
        let dataError: string | undefined;
        try {
          const data = (await res.json()) as { error?: string };
          dataError = data.error;
        } catch {
          /* non-JSON response on static host */
        }
        setErrors({ form: msg ?? dataError ?? "Something went wrong. Please try again." });
        setSubmitting(false);
        return;
      }
      const data = (await res.json()) as Result & { ok: boolean; error?: string };
      if (!data.ok) {
        setErrors({ form: data.error ?? "Something went wrong. Please try again." });
        setSubmitting(false);
        return;
      }
      setResult(data);
      setSubmitting(false);
      go(5);
    } catch {
      setErrors({ form: "The request could not reach the server. Check your connection and try again." });
      setSubmitting(false);
    }
  };

  const externalMode = config?.mode === "external" && !!config.externalLink;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto p-0 sm:p-6 md:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <div className="fixed inset-0 bg-obsidian/92 backdrop-blur-[2px]" onClick={close} aria-hidden="true" />

          <motion.div
            id="booking-scroll"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Book a reading"
            initial={{ opacity: 0, y: 40, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.6, ease }}
            className="relative my-0 w-full max-w-5xl border border-gold/25 bg-midnight shadow-[0_40px_120px_rgba(0,0,0,0.8)] sm:my-8"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 20% 0%, rgba(182,154,93,0.09), transparent 55%), radial-gradient(ellipse at 90% 100%, rgba(66,26,39,0.35), transparent 60%)",
            }}
          >
            {/* header */}
            <div className="flex items-start justify-between border-b border-gold/15 px-5 py-5 sm:px-8">
              <div>
                <p className="label text-gold/80">The Reading Chamber</p>
                <h2 className="display mt-2 text-[clamp(1.5rem,3.4vw,2.1rem)] text-ivory">
                  {result ? "Your request is recorded." : "Reserve a session"}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close booking"
                className="-mr-2 -mt-1 flex h-10 w-10 items-center justify-center border border-transparent text-parchment/60 transition-colors hover:border-gold/40 hover:text-gold"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1 L15 15 M15 1 L1 15" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </div>

            {/* stepper */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-gold/10 px-5 py-3 sm:px-8">
              {STEPS.map((s) => (
                <button
                  key={s.n}
                  type="button"
                  disabled={s.n >= 5 || submitting}
                  onClick={() => s.n < step && go(s.n)}
                  className={`flex items-center gap-2 font-roman text-[0.6rem] uppercase tracking-[0.26em] transition-colors ${
                    s.n === step ? "text-gold" : s.n < step ? "text-parchment/55 hover:text-gold" : "text-parchment/25"
                  } ${s.n < step ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span
                    className={`inline-block h-px w-5 ${
                      s.n <= step ? "bg-gold/70" : "bg-parchment/20"
                    } transition-all duration-500`}
                  />
                  {s.label}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-[250px_1fr]">
              {/* persistent summary rail */}
              <aside className="hidden border-r border-gold/12 bg-black/25 p-6 md:block">
                <p className="label text-gold/70">Your session</p>
                {reading ? (
                  <div className="mt-4">
                    <div
                      className="mb-4 h-28 w-full border border-gold/20 bg-cover bg-center"
                      style={{ backgroundImage: `url(${reading.image})` }}
                      aria-hidden="true"
                    />
                    <h3 className="display text-2xl leading-tight text-ivory">{reading.name}</h3>
                    <p className="serif-italic mt-1 text-sm text-parchment/60">{reading.subtitle}</p>
                    <dl className="mt-5 space-y-2 border-t border-gold/15 pt-4 text-sm">
                      <Row k="Duration" v={`${reading.durationMins} min`} />
                      <Row k="Price" v={`${reading.currency} ${reading.price}`} />
                      <Row k="Format" v={format || reading.formats[0]} />
                      <Row k="Date" v={date || "—"} />
                      <Row k="Time" v={time ? `${time} ${config?.timezone ?? ""}` : "—"} />
                    </dl>
                  </div>
                ) : (
                  <p className="serif-italic mt-4 text-sm leading-relaxed text-parchment/50">
                    No reading chosen yet. The room is empty until you decide which conversation you would like to
                    have.
                  </p>
                )}
                <div className="mt-6 border-t border-gold/15 pt-4">
                  <p className="text-[0.7rem] leading-relaxed text-parchment/45">{disclaimer}</p>
                </div>
              </aside>

              {/* step content */}
              <div className="min-h-[440px] px-5 py-6 sm:px-8 sm:py-8">
                {configError && (
                  <p role="alert" className="mb-4 border border-wine/60 bg-wine/20 px-4 py-3 text-sm text-parchment">
                    {configError}
                  </p>
                )}

                <AnimatePresence mode="wait">
                  {/* ── STEP 1 · reading ─────────────────────────────────── */}
                  {step === 1 && (
                    <StepShell key="s1">
                      <StepHead
                        eyebrow="Step one"
                        title="Choose the conversation"
                        body="Every reading is a different kind of question. Select the one that matches what you are carrying."
                      />
                      <ul className="mt-6 space-y-3">
                        {readings.map((r) => {
                          const active = r.id === readingId;
                          return (
                            <li key={r.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setReadingId(r.id);
                                  setErrors({});
                                }}
                                aria-pressed={active}
                                className={`group flex w-full items-start gap-4 border p-4 text-left transition-all duration-500 ${
                                  active
                                    ? "border-gold/80 bg-gold/10"
                                    : "border-gold/18 hover:border-gold/50 hover:bg-gold/[0.04]"
                                }`}
                              >
                                <span
                                  className={`mt-1 block h-3 w-3 shrink-0 rotate-45 border transition-colors ${
                                    active ? "border-gold bg-gold" : "border-gold/50"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="display block text-xl text-ivory sm:text-2xl">{r.name}</span>
                                  <span className="mt-1 block text-sm leading-relaxed text-parchment/65">
                                    {r.subtitle}
                                  </span>
                                  <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-roman text-[0.6rem] uppercase tracking-[0.2em] text-gold/75">
                                    <span>{r.durationMins} min</span>
                                    <span>
                                      {r.currency} {r.price}
                                    </span>
                                    <span className="text-parchment/45">{r.formats.join(" · ")}</span>
                                  </span>
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      {errors.form && <FormError msg={errors.form} />}
                      <div className="mt-7 flex flex-wrap gap-3">
                        <button
                          type="button"
                          className="btn btn-solid"
                          disabled={!readingId}
                          onClick={() => go(2)}
                          style={{ opacity: readingId ? 1 : 0.45 }}
                        >
                          Continue
                        </button>
                        <button type="button" className="btn btn-ghost" onClick={close}>
                          Not yet
                        </button>
                      </div>
                    </StepShell>
                  )}

                  {/* ── STEP 2 · date & time ────────────────────────────── */}
                  {step === 2 && (
                    <StepShell key="s2">
                      <StepHead
                        eyebrow="Step two"
                        title="Reserve your moment"
                        body={
                          externalMode
                            ? "Availability is held by an external scheduling calendar."
                            : "Choose a preferred date and time. Times shown are request windows — your session is confirmed personally by the reader."
                        }
                      />
                      {externalMode ? (
                        <div className="mt-6 border border-gold/25 p-6">
                          <p className="text-sm leading-relaxed text-parchment/70">
                            This practice uses an external scheduler for live availability. Continue to pick a slot —
                            your reading selection will be carried over.
                          </p>
                          <a
                            href={config?.externalLink ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-solid mt-5"
                          >
                            Open the scheduling calendar
                          </a>
                        </div>
                      ) : (
                        <Calendar
                          date={date}
                          time={time}
                          timezone={config?.timezoneLabel ?? booking.timezoneLabel}
                          horizonDays={config?.horizonDays ?? booking.horizonDays}
                          slotTimes={config?.slotTimes ?? [...booking.slotTimes]}
                          calendarConfigured={config?.calendarConfigured ?? false}
                          onPickDate={(d) => {
                            setDate(d);
                            setTime("");
                          }}
                          onPickTime={setTime}
                        />
                      )}
                      {errors.date && <FormError msg={errors.date} />}
                      <div className="mt-7 flex flex-wrap gap-3">
                        <button
                          type="button"
                          className="btn btn-solid"
                          disabled={externalMode ? !readingId : !date || !time}
                          onClick={() => go(3)}
                          style={{
                            opacity: externalMode ? 1 : date && time ? 1 : 0.45,
                          }}
                        >
                          Continue
                        </button>
                        <button type="button" className="btn btn-ghost" onClick={() => go(1)}>
                          Back
                        </button>
                      </div>
                    </StepShell>
                  )}

                  {/* ── STEP 3 · details ────────────────────────────────── */}
                  {step === 3 && (
                    <StepShell key="s3">
                      <StepHead
                        eyebrow="Step three"
                        title="Who is entering the room"
                        body="Only what is needed to hold your session. No account, no password, no sensitive information."
                      />
                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        <Field
                          id="bk-name"
                          label="Full name"
                          value={name}
                          onChange={setName}
                          error={errors.name}
                          autoComplete="name"
                          required
                        />
                        <Field
                          id="bk-email"
                          label="Email address"
                          type="email"
                          value={email}
                          onChange={setEmail}
                          error={errors.email}
                          autoComplete="email"
                          required
                        />
                        <Field
                          id="bk-phone"
                          label="Phone (optional)"
                          type="tel"
                          value={phone}
                          onChange={setPhone}
                          autoComplete="tel"
                        />
                        <div>
                          <label htmlFor="bk-format" className="label block text-gold/80">
                            Session format
                          </label>
                          <select
                            id="bk-format"
                            value={format}
                            onChange={(e) => setFormat(e.target.value)}
                            className="mt-2 w-full border border-gold/25 bg-black/40 px-3 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold"
                          >
                            {(reading?.formats ?? []).map((f) => (
                              <option key={f} value={f} className="bg-midnight">
                                {f}
                              </option>
                            ))}
                          </select>
                          {errors.format && <p className="mt-1 text-xs text-parchment/80">{errors.format}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="bk-message" className="label block text-gold/80">
                            A question or note (optional)
                          </label>
                          <textarea
                            id="bk-message"
                            rows={4}
                            value={message}
                            maxLength={2000}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="You do not need the perfect words. A sentence is enough."
                            className="mt-2 w-full resize-y border border-gold/25 bg-black/40 px-3 py-3 text-sm leading-relaxed text-ivory outline-none transition-colors placeholder:text-parchment/35 focus:border-gold"
                          />
                        </div>
                        {/* spam trap */}
                        <div className="absolute -left-[9999px]" aria-hidden="true">
                          <label htmlFor="bk-website">Website</label>
                          <input
                            id="bk-website"
                            tabIndex={-1}
                            autoComplete="off"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                          />
                        </div>
                      </div>
                      {errors.form && <FormError msg={errors.form} />}
                      <div className="mt-7 flex flex-wrap gap-3">
                        <button type="button" className="btn btn-solid" onClick={() => validateDetails() && go(4)}>
                          Review the booking
                        </button>
                        <button type="button" className="btn btn-ghost" onClick={() => go(2)}>
                          Back
                        </button>
                      </div>
                    </StepShell>
                  )}

                  {/* ── STEP 4 · review & payment ───────────────────────── */}
                  {step === 4 && reading && (
                    <StepShell key="s4">
                      <StepHead eyebrow="Step four" title="Look at it once more" body="Nothing is charged or confirmed until you seal it." />

                      <dl className="mt-6 divide-y divide-gold/12 border border-gold/22">
                        <SummaryRow k="Reading" v={reading.name} />
                        <SummaryRow k="Duration" v={`${reading.durationMins} minutes`} />
                        <SummaryRow k="Date" v={fmtDate(date)} />
                        <SummaryRow
                          k="Time"
                          v={
                            time
                              ? `${time} · ${config?.timezoneLabel ?? booking.timezoneLabel}`
                              : `To be confirmed · ${config?.timezoneLabel ?? booking.timezoneLabel}`
                          }
                        />
                        <SummaryRow k="Format" v={format} />
                        <SummaryRow k="Name" v={name} />
                        <SummaryRow k="Email" v={email} />
                        <SummaryRow k="Price" v={`${reading.currency} ${reading.price}.00`} strong />
                      </dl>

                      <div className="mt-5 border border-gold/20 bg-black/30 p-4">
                        <p className="label text-gold/70">Cancellation</p>
                        <p className="mt-2 text-sm leading-relaxed text-parchment/70">{booking.cancellationPolicy}</p>
                        <p className="mt-2 text-sm leading-relaxed text-parchment/70">{booking.noShowPolicy}</p>
                      </div>

                      <fieldset className="mt-5 border border-gold/20 p-4">
                        <legend className="label px-2 text-gold/70">Payment</legend>
                        {config?.payment.configured ? (
                          <p className="text-sm text-parchment/70">
                            Online payment via {config.payment.provider} will be presented on the next screen.
                          </p>
                        ) : (
                          <div className="space-y-3">
                            <label className="flex cursor-pointer items-start gap-3 text-sm text-parchment/80">
                              <input
                                type="radio"
                                name="pay"
                                checked={paymentChoice === "later"}
                                onChange={() => setPaymentChoice("later")}
                                className="mt-1 accent-[#B69A5D]"
                              />
                              <span>
                                Reserve now, pay the reader directly
                                <span className="mt-1 block text-parchment/50">
                                  Payment is arranged with the reader when your session is confirmed.
                                </span>
                              </span>
                            </label>
                            <label className="flex items-start gap-3 text-sm text-parchment/45">
                              <input type="radio" name="pay" disabled className="mt-1" />
                              <span>
                                Pay online now
                                <span className="mt-1 block text-parchment/40">
                                  Online payment (Razorpay / Stripe) activates once merchant credentials are
                                  connected — it is not available in this build.
                                </span>
                              </span>
                            </label>
                          </div>
                        )}
                      </fieldset>

                      <p className="mt-4 text-[0.7rem] leading-relaxed text-parchment/45">{disclaimer}</p>

                      {errors.form && <FormError msg={errors.form} />}

                      <div className="mt-7 flex flex-wrap gap-3">
                        <button type="button" className="btn btn-solid" onClick={submit} disabled={submitting}>
                          {submitting ? "Sealing your request…" : "Seal the booking"}
                        </button>
                        <button type="button" className="btn btn-ghost" onClick={() => go(3)} disabled={submitting}>
                          Back
                        </button>
                      </div>
                    </StepShell>
                  )}

                  {/* ── STEP 5 · confirmation ───────────────────────────── */}
                  {step === 5 && result && reading && (
                    <StepShell key="s5">
                      <div className="flex flex-col items-center py-4 text-center">
                        <motion.svg
                          width="92"
                          height="92"
                          viewBox="0 0 100 100"
                          initial={{ opacity: 0, rotate: -25, scale: 0.8 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          transition={{ duration: 1.1, ease }}
                          aria-hidden="true"
                        >
                          <motion.circle
                            cx="50"
                            cy="50"
                            r="44"
                            fill="none"
                            stroke="#B69A5D"
                            strokeWidth="1"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.4, ease, delay: 0.15 }}
                          />
                          <motion.path
                            d="M32 51 L45 64 L70 37"
                            fill="none"
                            stroke="#E8D6A8"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, ease, delay: 0.7 }}
                          />
                        </motion.svg>

                        <motion.h3
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.9, ease, delay: 0.5 }}
                          className="display mt-6 text-[clamp(1.7rem,4.5vw,2.6rem)] uppercase tracking-[0.06em] text-ivory"
                        >
                          Your place has been requested
                        </motion.h3>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 1, delay: 0.9 }}
                          className="serif-italic mt-3 text-lg text-parchment/70"
                        >
                          The next chapter begins with a conversation.
                        </motion.p>

                        <motion.div
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.9, ease, delay: 1.1 }}
                          className="mt-7 w-full border border-gold/25 bg-black/30 p-5 text-left"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gold/15 pb-3">
                            <span className="label text-gold/80">Reference</span>
                            <span className="font-roman text-lg tracking-[0.2em] text-ivory">{result.reference}</span>
                          </div>
                          <dl className="mt-3 space-y-2 text-sm">
                            <SummaryRow k="Status" v="Awaiting reader confirmation" />
                            <SummaryRow k="Reading" v={reading.name} />
                            <SummaryRow
                              k="When"
                              v={
                                time
                                  ? `${fmtDate(date)} · ${time} · ${config?.timezone ?? booking.timezone}`
                                  : `${fmtDate(date)} · time to be confirmed`
                              }
                            />
                            <SummaryRow k="Format" v={format} />
                            <SummaryRow k="Price" v={`${reading.currency} ${reading.price}.00`} />
                          </dl>
                        </motion.div>

                        <motion.ul
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 1, delay: 1.35 }}
                          className="mt-6 space-y-2 text-left text-sm text-parchment/65"
                        >
                          <li className="flex gap-3">
                            <Bullet />
                            {result.nextStep}
                          </li>
                          <li className="flex gap-3">
                            <Bullet />
                            {result.email.sent
                              ? "A confirmation email has been sent to " + email + "."
                              : "No automated email has been sent — no mail provider is connected to this build yet."}
                          </li>
                          <li className="flex gap-3">
                            <Bullet />
                            {result.payment.taken
                              ? "Payment was completed through the connected provider."
                              : "No payment has been taken."}
                          </li>
                          <li className="flex gap-3">
                            <Bullet />
                            {booking.cancellationPolicy}
                          </li>
                        </motion.ul>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                          <button type="button" className="btn btn-solid" onClick={close}>
                            Return to the archive
                          </button>
                          <a href="#readings" className="btn btn-ghost" onClick={close}>
                            Explore other readings
                          </a>
                        </div>
                      </div>
                    </StepShell>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── small building blocks ─────────────────────────────────────────────────── */

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-parchment/45">{k}</dt>
      <dd className="text-right text-parchment/85">{v}</dd>
    </div>
  );
}

function SummaryRow({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className={`flex flex-wrap justify-between gap-2 px-4 py-2.5 ${strong ? "bg-gold/10" : ""}`}>
      <dt className="font-roman text-[0.62rem] uppercase tracking-[0.2em] text-parchment/50">{k}</dt>
      <dd className={`text-sm ${strong ? "font-medium text-gold" : "text-parchment/85"}`}>{v}</dd>
    </div>
  );
}

function StepShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 26 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -22 }}
      transition={{ duration: 0.5, ease }}
    >
      {children}
    </motion.div>
  );
}

function StepHead({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div>
      <p className="label text-gold/75">{eyebrow}</p>
      <h3 className="display mt-2 text-[clamp(1.5rem,3.6vw,2.2rem)] text-ivory">{title}</h3>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-parchment/60">{body}</p>
    </div>
  );
}

function FormError({ msg }: { msg: string }) {
  return (
    <p role="alert" className="mt-4 border-l-2 border-wine bg-wine/20 px-4 py-3 text-sm text-parchment">
      {msg}
    </p>
  );
}

function Bullet() {
  return <span className="mt-2 block h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />;
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  error,
  autoComplete,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="label block text-gold/80">
        {label}
        {required && <span className="ml-1 text-wine">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-2 w-full border bg-black/40 px-3 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-parchment/35 focus:border-gold ${
          error ? "border-wine" : "border-gold/25"
        }`}
      />
      {error && (
        <p role="alert" className="mt-1 text-xs text-parchment/80">
          {error}
        </p>
      )}
    </div>
  );
}

/* ── calendar ──────────────────────────────────────────────────────────────── */

function Calendar({
  date,
  time,
  timezone,
  horizonDays,
  slotTimes,
  calendarConfigured,
  onPickDate,
  onPickTime,
}: {
  date: string;
  time: string;
  timezone: string;
  horizonDays: number;
  slotTimes: string[];
  calendarConfigured: boolean;
  onPickDate: (d: string) => void;
  onPickTime: (t: string) => void;
}) {
  const today = useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }, []);
  const maxDate = useMemo(() => new Date(today.getTime() + horizonDays * 86400000), [today, horizonDays]);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [liveSlots, setLiveSlots] = useState<string[] | null>(null);
  const [slotError, setSlotError] = useState<string | null>(null);

  const iso = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  useEffect(() => {
    if (!calendarConfigured || !date) return;
    let alive = true;
    fetch(`/api/booking/slots?date=${date}`)
      .then((r) => r.json())
      .then((d: { slots?: string[]; error?: string }) => {
        if (!alive) return;
        setSlotError(d.error ?? null);
        setLiveSlots(d.slots ?? []);
      })
      .catch(() => alive && setSlotError("Availability could not be loaded. Please try again."));
    return () => {
      alive = false;
    };
  }, [date, calendarConfigured]);

  const shownLiveSlots = calendarConfigured && date ? liveSlots : null;

  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7;
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const out: (Date | null)[] = Array.from({ length: lead }, () => null);
    for (let i = 1; i <= count; i++) out.push(new Date(month.getFullYear(), month.getMonth(), i));
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [month]);

  const disabled = (d: Date) => d < today || d > maxDate;
  const prevDisabled = month <= new Date(today.getFullYear(), today.getMonth(), 1);
  const nextDisabled = month >= new Date(maxDate.getFullYear(), maxDate.getMonth(), 1);

  const times = calendarConfigured ? (shownLiveSlots ?? []) : slotTimes;

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div className="border border-gold/22 p-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            disabled={prevDisabled}
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
            className="flex h-9 w-9 items-center justify-center border border-gold/25 text-gold transition-colors hover:bg-gold/10 disabled:opacity-25"
          >
            ‹
          </button>
          <p className="font-roman text-[0.7rem] uppercase tracking-[0.3em] text-ivory">
            {month.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
          </p>
          <button
            type="button"
            aria-label="Next month"
            disabled={nextDisabled}
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
            className="flex h-9 w-9 items-center justify-center border border-gold/25 text-gold transition-colors hover:bg-gold/10 disabled:opacity-25"
          >
            ›
          </button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="py-1 font-roman text-[0.58rem] tracking-[0.2em] text-parchment/40">
              {d}
            </span>
          ))}
          {cells.map((d, i) => {
            if (!d) return <span key={i} className="h-9" />;
            const isDisabled = disabled(d);
            const isoStr = iso(d);
            const isToday = isoStr === iso(today);
            const isSelected = isoStr === date;
            return (
              <button
                key={i}
                type="button"
                disabled={isDisabled}
                aria-pressed={isSelected}
                aria-label={d.toDateString()}
                onClick={() => onPickDate(isoStr)}
                className={`relative h-9 border text-sm transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/20 text-ivory"
                    : isDisabled
                      ? "cursor-not-allowed border-transparent text-parchment/20 line-through decoration-parchment/25"
                      : "border-transparent text-parchment/80 hover:border-gold/50 hover:bg-gold/10"
                }`}
              >
                {d.getDate()}
                {isToday && !isSelected && (
                  <span className="absolute inset-x-2 bottom-1 h-px bg-gold/60" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-4 flex flex-wrap items-center gap-3 font-roman text-[0.58rem] uppercase tracking-[0.18em] text-parchment/40">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 border border-gold/50" /> available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 bg-parchment/20" /> unavailable
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-px w-4 bg-gold" /> today
          </span>
        </p>
      </div>

      <div className="border border-gold/22 p-4">
        <p className="label text-gold/75">Preferred time</p>
        {!date ? (
          <p className="serif-italic mt-3 text-sm text-parchment/50">Choose a date first.</p>
        ) : slotError ? (
          <p role="alert" className="mt-3 text-sm text-parchment/70">
            {slotError}
          </p>
        ) : times.length === 0 ? (
          <p className="mt-3 text-sm text-parchment/60">
            No times are open on this date. Try another day or{" "}
            <span className="text-gold">send an enquiry</span> for a different hour.
          </p>
        ) : (
          <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {times.map((t) => (
              <li key={t}>
                <button
                  type="button"
                  onClick={() => onPickTime(t)}
                  aria-pressed={time === t}
                  className={`w-full border px-3 py-2 text-center font-roman text-[0.68rem] tracking-[0.16em] transition-all duration-300 ${
                    time === t
                      ? "border-gold bg-gold/20 text-ivory"
                      : "border-gold/25 text-parchment/75 hover:border-gold/60 hover:bg-gold/10"
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 border-t border-gold/15 pt-3 text-[0.72rem] leading-relaxed text-parchment/45">
          {calendarConfigured
            ? "Live availability from the connected calendar."
            : "Booking-request mode: these are preferred times, not confirmed slots."}
          <br />
          <span className="text-parchment/35">{timezone}</span>
        </p>
      </div>
    </div>
  );
}
