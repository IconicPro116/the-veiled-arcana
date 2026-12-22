# THE VEILED ARCANA

An immersive, cinematic website for an independent tarot reader — a threshold sequence, a
persistent atmospheric environment, a fully interactive three-card spread, and a working
multi-step booking flow that stores real enquiries in PostgreSQL.

> **Demo build.** Every business detail (name, prices, biography, policies) lives in
> `src/config/site.ts` and is marked as placeholder. Nothing about a real person, their
> credentials, availability, prices or clients has been invented.

---

## Quick start

```bash
npm install
cp .env.example .env          # DATABASE_URL is the only required value
npx drizzle-kit push          # creates the `bookings` table
npm run dev                   # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

### Environment variables

See `.env.example`. Minimum viable configuration is only `DATABASE_URL`.
With no payment / email / calendar credentials the site runs honestly in **booking-request
mode**: enquiries are stored and confirmed by the reader, and the UI never claims that a
payment, email or appointment has been confirmed.

| Variable | Purpose | Required |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection for Drizzle | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph | recommended |
| `PAYMENT_KEY_ID` / `PAYMENT_KEY_SECRET` | Razorpay or Stripe merchant keys (server-side only) | only when payments are enabled |
| `RESEND_API_BOOKING_KEY`, `BOOKING_FROM_ADDRESS`, `BOOKING_TO_ADDRESS` | booking confirmation email | optional |
| `CALCOM_API_KEY` / `CALENDLY_API_TOKEN` | live availability | optional |

---

## Architecture

```
src/
├── app/
│   ├── page.tsx               # homepage composition + JSON-LD
│   ├── layout.tsx             # fonts, metadata, providers
│   ├── privacy|terms|cancellation/   # editable legal templates
│   ├── sitemap.ts, robots.ts
│   └── api/
│       ├── booking/route.ts   # GET = capabilities, POST = create enquiry
│       └── booking/slots/route.ts     # live availability (Cal.com) or honest fallback
├── components/
│   ├── Gateway.tsx            # the opening threshold sequence (GSAP)
│   ├── Nav.tsx                # floating nav + golden sweep page transition
│   ├── Cursor.tsx             # golden point + halo, magnetic buttons
│   ├── atmosphere/Atmosphere.tsx      # grain, vignette, constellations, dust canvas
│   ├── CardBack.tsx, CardFace.tsx     # original SVG tarot artwork
│   ├── booking/               # BookingContext, 5-step BookingModal
│   └── sections/              # Hero, Curiosity, ThreeCards, ReadingRoom, Reader, Ritual, Testimonials, FAQ, FinalInvitation
├── config/site.ts             # ← single source of truth for all business content
└── db/                        # Drizzle client + `bookings` table
```

### Configuration

Edit `src/config/site.ts` to re-skin the practice:

- `site` — name, tagline, location, contact, canonical origin
- `readings` — the Reading Room (name, copy, duration, price, currency, formats, artwork)
- `reader` — portrait, biography, philosophy, message
- `faqs`, `ritual`, `testimonials` (leave `testimonials: []` — nothing is fabricated)
- `booking` — mode, timezone, slot windows, payment / email / calendar providers
- `disclaimer`, `seo`

### Integration status

| Integration | State | To activate |
| --- | --- | --- |
| Booking enquiries + PostgreSQL | ✅ live | nothing |
| Calendar / live availability | ⛔ request mode | set `booking.calendar.configured = true`, `provider: "calcom"`, add `CALCOM_API_KEY` |
| Payments (Razorpay / Stripe) | ⛔ disabled | set `booking.payment.provider` + `configured: true`, add keys to `.env`. Secrets stay server-side; the browser only ever receives the public key from `GET /api/booking` |
| Email confirmations | ⛔ not connected | set `booking.email.configured = true`, add a provider key |
| Sitemap, robots, Open Graph, JSON-LD (service + FAQ) | ✅ live | set `site.url` |

---

## Design notes

- **Type** — Cormorant Garamond (display, italic voice), Cinzel (tracked small-caps labels),
  Inter (body). Loaded from Google Fonts with preconnect.
- **Palette** — obsidian `#080808`, midnight `#101014`, charcoal `#171519`, antique gold
  `#B69A5D`, tarnished brass `#78633D`, blood wine `#421A27`, burgundy `#281016`, parchment
  `#D7C9AA`, ivory `#EEE7D8`.
- **Motion** — GSAP timeline for the doors; Framer Motion for the booking chamber;
  IntersectionObserver reveals; transform-only parallax and tilt.
- **Accessibility** — semantic landmarks, skip link, visible focus rings, keyboard-operable
  cards and accordion, `aria-live` for revealed prompts, full `prefers-reduced-motion`
  fallbacks, and a static entrance when motion is reduced.
- **Performance** — lazy-loaded imagery, capped device-aware particle count, GPU-friendly
  transforms, no layout-triggering animation, no autoplaying audio.
- **Usability of the gateway** — skippable, remembered in `sessionStorage` so it never
  replays on navigation, and bypassed entirely for reduced-motion users.

## Deployment

Any Node host that runs Next.js with a reachable PostgreSQL:

1. Set `DATABASE_URL` (and optionally the provider keys) in the host's environment.
2. `npx drizzle-kit push` once, to create tables.
3. `npm run build && npm start` (or use the platform's managed build).
4. Point `site.url` in `src/config/site.ts` at the production origin so canonical URLs,
   the sitemap and Open Graph tags are correct.

## Ethics

Tarot is presented as reflective and interpretive. There are no countdowns, fake
availability, fake testimonials, guaranteed predictions or fear-based prompts, and the
disclaimer is displayed in the booking flow, the footer and the legal pages.
