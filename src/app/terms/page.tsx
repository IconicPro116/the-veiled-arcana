import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { disclaimer, readings, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: `The terms that apply when booking a tarot reading with ${site.name}, including what a reading is and is not.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Legal eyebrow="The small print" title="Terms & conditions" updated="January 2026">
      <p>
        These terms apply to the website and to any session booked through it with {site.name}. Replace them with your
        own approved terms before launch.
      </p>

      <h2>The service</h2>
      <p>
        A tarot reading is a reflective, interpretive conversation. It is offered as a form of personal reflection and
        perspective, and is not a substitute for professional advice of any kind.
      </p>
      <p>{disclaimer}</p>

      <h2>Bookings</h2>
      <ul>
        <li>Sessions are requested through this website and are only confirmed once the reader confirms them.</li>
        <li>Where a scheduling calendar is connected, availability shown there is live. Where it is not, times shown
          are preferred request windows rather than guaranteed slots.</li>
        <li>A booking is not confirmed by submitting the form alone; you will receive a confirmation reference and the
          reader will confirm the session.</li>
        <li>You must provide accurate contact details so the confirmation can reach you.</li>
      </ul>

      <h2>Prices</h2>
      <ul>
        {readings.map((r) => (
          <li key={r.id}>
            {r.name} — {r.durationMins} minutes — {r.currency} {r.price} (demo rate, editable in configuration).
          </li>
        ))}
      </ul>
      <p>
        Prices are shown before payment. Where online payment is enabled, payment is taken through the named provider
        only. Otherwise payment is arranged directly with the reader.
      </p>

      <h2>Rescheduling and cancellation</h2>
      <p>
        See the <a href="/cancellation">cancellation and rescheduling page</a> for the full policy, which forms part of
        these terms.
      </p>

      <h2>Your conduct</h2>
      <p>
        Sessions are conducted respectfully in both directions. The reader may end a session that becomes abusive,
        threatening, or that strays into requests for medical, legal or financial determinations that a tarot reading
        cannot provide.
      </p>

      <h2>Limitation</h2>
      <p>
        To the extent permitted by law, the reader is not liable for decisions made on the basis of a reading. You
        remain responsible for your own choices and their consequences.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The writing, artwork and card illustrations on this website belong to the practice and may not be reproduced
        commercially without permission.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Legal>
  );
}
