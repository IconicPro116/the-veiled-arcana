/**
 * ─────────────────────────────────────────────────────────────────────────────
 * THE VEILED ARCANA — central business configuration
 *
 * Everything a client would need to change for a different tarot reader lives
 * in this file. No business fact anywhere else in the codebase is hard-coded:
 * components read from here, so the site can be re-branded without touching
 * layout, animation or booking logic.
 *
 * ⚠ DEMO CONTENT MARKER
 * Fields wrapped in [ ] or flagged `demo: true` are placeholders. Replace them
 * with the reader's approved details before launch. Nothing in here has been
 * invented as fact about a real person or business.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export type ReadingFormat = "Video call" | "Voice call" | "Chat" | "In person";

export interface Reading {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  durationMins: number;
  price: number;
  currency: string;
  formats: ReadingFormat[];
  image: string;
  /** demo content until the reader supplies final wording */
  demo: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Testimonial {
  name: string;
  reading: string;
  quote: string;
}

/* ── Site identity ─────────────────────────────────────────────────────────── */
export const site = {
  name: "The Veiled Arcana",
  wordmark: "THE VEILED ARCANA",
  tagline: "Some doors are not meant to be found. Others are waiting for you.",
  origin: "Independent tarot practice",
  /** demo — replace with the reader's actual base of operations */
  location: "Online worldwide · [City] by appointment",
  email: "hello@[your-domain].com",
  languages: "English",
  url: "https://theveiledarcana.example.com",
  demo: true,
} as const;

/* ── Atmosphere copy (used across the experience) ──────────────────────────── */
export const copy = {
  opening: ["You weren't looking for this place.", "And yet, here you are."],
  heroEyebrow: "An archive of questions",
  heroTitle: "There is more to your story.",
  heroBody:
    "The questions that follow you. The moments that change you. The paths you haven't yet considered. Sometimes, all it takes is a different perspective.",
  footerNote: "The cards have a language of their own.",
  phrases: [
    "There are questions we never say aloud.",
    "Step beyond the ordinary.",
    "Not every answer arrives in the way you expect.",
    "Your next chapter is waiting to be explored.",
    "A moment of reflection. A different perspective.",
  ],
} as const;

/* ── Navigation ────────────────────────────────────────────────────────────── */
export const nav = [
  { label: "The Entrance", href: "#entrance" },
  { label: "The Reader", href: "#reader" },
  { label: "The Readings", href: "#readings" },
  { label: "The Experience", href: "#experience" },
  { label: "FAQ", href: "#faq" },
] as const;

/* ── The Reading Room ──────────────────────────────────────────────────────── */
export const readings: Reading[] = [
  {
    id: "crossroads",
    name: "The Crossroads Reading",
    subtitle: "For times when the way forward is not yet clear.",
    description:
      "A reflective reading for moments of uncertainty. We lay out the forces at play, the options in front of you and the perspective you may not have considered yet — so you can decide from a calmer place.",
    durationMins: 45,
    price: 65,
    currency: "USD",
    formats: ["Video call", "Voice call", "Chat"],
    image: "/images/reading-crossroads.jpg",
    demo: true,
  },
  {
    id: "heart",
    name: "The Heart's Reflection",
    subtitle: "Relationships, emotional patterns, connection.",
    description:
      "An exploration of the bonds that shape you — what you give, what you expect and what keeps repeating. A reading about seeing a familiar dynamic from an unfamiliar angle.",
    durationMins: 60,
    price: 80,
    currency: "USD",
    formats: ["Video call", "Voice call", "In person"],
    image: "/images/reading-heart.svg",
    demo: true,
  },
  {
    id: "compass",
    name: "The Inner Compass",
    subtitle: "Personal growth, priorities, direction.",
    description:
      "A quieter reading about direction rather than decision. We look at what is genuinely yours, what you have been carrying for someone else, and where your attention is quietly asking to go.",
    durationMins: 45,
    price: 65,
    currency: "USD",
    formats: ["Video call", "Voice call", "Chat", "In person"],
    image: "/images/reading-compass.svg",
    demo: true,
  },
  {
    id: "chapter",
    name: "The New Chapter",
    subtitle: "Transition, change and beginnings.",
    description:
      "For the threshold moments — a move, a departure, a beginning. This reading looks at what is closing, what is arriving, and how you might meet the change with both feet on the ground.",
    durationMins: 75,
    price: 95,
    currency: "USD",
    formats: ["Video call", "Voice call", "In person"],
    image: "/images/reading-chapter.svg",
    demo: true,
  },
];

/* ── The reader (all fields editable; no credentials are invented) ─────────── */
export const reader = {
  name: "[Reader name]",
  role: "Independent tarot reader",
  portrait: "/images/reader-portrait.svg",
  portraitAlt:
    "A reader seated at a candlelit table, hands resting on a spread of tarot cards, face hidden in shadow.",
  intro:
    "I read tarot the way I would sit with a friend at the end of a long week: slowly, honestly, and without pretending I know more than the cards allow me to say.",
  approach:
    "Every session begins with your question — spoken or unspoken — and moves at the pace the conversation needs. Some readings are structured and detailed. Others become a quiet hour of thinking out loud.",
  philosophy:
    "Tarot is not about telling someone who they must become. It is about making space for questions, exploring possibilities, and seeing familiar things from an unfamiliar perspective.",
  message:
    "You do not need to arrive with the right words. Bring the situation as it is, and we will find the shape of it together.",
  /** demo — only populate once the reader supplies real, approved facts */
  experience: "",
  demo: true,
} as const;

/* ── The ritual (how booking works) ────────────────────────────────────────── */
export const ritual = [
  {
    step: "01",
    title: "Choose your reading",
    body: "Explore the reading styles and select the one that feels right for the question you are carrying.",
  },
  {
    step: "02",
    title: "Reserve your moment",
    body: "Select an available date, time and session format. You will see exactly what you are booking before anything is confirmed.",
  },
  {
    step: "03",
    title: "Enter the reading room",
    body: "Receive your confirmation with the session details and everything you need to prepare. Nothing is a mystery until the cards are.",
  },
];

/* ── Testimonials ────────────────────────────────────────────────────────────
 * DELIBERATELY EMPTY. No testimonials, ratings or client identities have been
 * fabricated. Populate only with approved, genuine quotes — the section stays
 * hidden in production until you do, and shows a marked placeholder in dev.  */
export const testimonials: Testimonial[] = [];

/* ── FAQ ───────────────────────────────────────────────────────────────────── */
export const faqs: FaqItem[] = [
  {
    q: "What happens during a tarot reading?",
    a: "We begin with whatever question you bring — or with none at all. Cards are laid out, and we talk through them together: what the imagery suggests, how it connects to your situation, and what it might be worth sitting with afterwards. You are welcome to ask questions at any point.",
  },
  {
    q: "Do I need previous tarot knowledge?",
    a: "Not at all. You do not need to know a single card. The reading is a conversation, not a test, and I will explain anything that needs explaining as we go.",
  },
  {
    q: "Are readings conducted online?",
    a: "Yes. Most sessions are held by video or voice call, and a chat option is available if you would rather not be on camera. In-person sessions can be arranged where availability allows — the format is selected during booking.",
  },
  {
    q: "How long does a reading take?",
    a: "Between 45 and 75 minutes depending on the reading you choose. The exact duration is listed on each reading before you book, and it is included in your confirmation.",
  },
  {
    q: "What should I prepare?",
    a: "Somewhere you will not be interrupted, and a question or situation on your mind. That is genuinely enough. Some people write theirs down beforehand; some prefer to arrive and see what surfaces.",
  },
  {
    q: "Can I reschedule?",
    a: "Yes. Rescheduling and cancellation terms are shown on the review step before you confirm, and in your confirmation message. Reach out as early as you can and we will find another time.",
  },
  {
    q: "What happens after booking?",
    a: "You receive a booking reference together with the session details. If a calendar invitation or confirmation email service is connected, it is sent automatically — otherwise your booking is logged as a request and confirmed personally with you.",
  },
  {
    q: "Does tarot guarantee future events?",
    a: "No — and anyone who says otherwise should be treated with caution. A tarot reading is a reflective and interpretive practice: it offers perspective on a situation, not a fixed prediction. It is not a substitute for medical, legal, financial or mental-health advice, and you remain the author of your own decisions.",
  },
];

/* ── Booking configuration ───────────────────────────────────────────────────
 * `mode`:
 *   "enquiry"  → bookings are stored via POST /api/booking and confirmed by the
 *                reader. Works out of the box, no credentials required.
 *   "external" → the flow hands off to `externalLink` (Cal.com, Calendly, …).
 * `payment`:
 *   provider is only activated when `configured: true` AND the matching server
 *   side secrets exist. Private keys are never exposed to the browser.       */
export const booking = {
  mode: "enquiry" as "enquiry" | "external",
  externalLink: "",
  timezone: "Asia/Kolkata",
  timezoneLabel: "India Standard Time (UTC+5:30)",
  /** demo configuration — replace with live merchant credentials before launch */
  payment: {
    provider: "none" as "none" | "razorpay" | "stripe",
    configured: false,
    keyIdEnv: "PAYMENT_KEY_ID",
    keySecretEnv: "PAYMENT_KEY_SECRET",
  },
  /** demo configuration — replace with a transactional email provider */
  email: {
    configured: false,
    provider: "none" as "none" | "resend" | "smtp",
  },
  /** demo configuration — connect a scheduling provider to enable live slots */
  calendar: {
    configured: false,
    provider: "none" as "none" | "calcom" | "calendly" | "google",
  },
  /** hours offered in booking-request mode (24h, local to `timezone`) */
  slotTimes: ["10:00", "11:30", "14:00", "15:30", "17:00", "18:30", "20:00"],
  /** days ahead the calendar may be opened */
  horizonDays: 60,
  cancellationPolicy:
    "Sessions may be rescheduled or cancelled free of charge up to 24 hours before the booked time. Cancellations inside 24 hours are refundable at the reader's discretion. Full terms are on the Cancellation & Rescheduling page.",
  noShowPolicy:
    "If you are more than 15 minutes late without notice, the session may be treated as a no-show and a new time must be arranged.",
} as const;

/* ── Ethics / legal copy ───────────────────────────────────────────────────── */
export const disclaimer =
  "Tarot readings are reflective and interpretive in nature. They are not guaranteed predictions and do not constitute medical, legal, financial or mental-health advice. Nothing said in a reading should replace consultation with a qualified professional. You always remain responsible for your own decisions.";

export const seo = {
  title: "The Veiled Arcana — Personal Tarot Readings, Online & In Person",
  description:
    "Private tarot readings with an independent reader: The Crossroads, The Heart's Reflection, The Inner Compass and The New Chapter. Book a reflective, unhurried tarot consultation online or in person.",
  keywords: [
    "tarot readings",
    "online tarot reader",
    "personal tarot reading",
    "tarot consultation",
    "love tarot reading",
    "spiritual guidance through tarot",
  ],
  ogImage: "/images/reading-room.jpg",
};
