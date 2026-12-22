import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { booking, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Cancellation & rescheduling",
  description: `How to reschedule or cancel a tarot reading session with ${site.name}, and what to expect afterwards.`,
  alternates: { canonical: "/cancellation" },
};

export default function CancellationPage() {
  return (
    <Legal eyebrow="The small print" title="Cancellation & rescheduling" updated="January 2026">
      <p>
        Life happens, and moving a session is normal. This is the policy that applies to every booking made with{" "}
        {site.name}. Replace it with your approved policy before launch.
      </p>

      <h2>The policy</h2>
      <p>{booking.cancellationPolicy}</p>
      <p>{booking.noShowPolicy}</p>

      <h2>How to reschedule</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          Reply to your booking confirmation or email <a href={`mailto:${site.email}`}>{site.email}</a> with your
          reference number.
        </li>
        <li>Include two or three alternative times that suit you, quoting your timezone.</li>
        <li>You will receive a reply confirming the new slot, or a suggestion of another time if that one is taken.</li>
      </ol>

      <h2>If the reader needs to move the session</h2>
      <p>
        If the reader must reschedule, you will be offered a new time at no cost, or a full refund of any payment taken.
      </p>

      <h2>Refunds</h2>
      <p>
        Cancellations made more than 24 hours before the session are refunded in full where payment was taken. Inside
        24 hours, refunds are at the reader&apos;s discretion. Where no payment has been taken through this website,
        there is nothing to refund — simply let the reader know you will not be attending.
      </p>

      <h2>Running late</h2>
      <p>
        If you are running late, send a message. The session will still run for the remaining time where possible, as
        the following slot is often already reserved.
      </p>

      <h2>Questions</h2>
      <p>
        Anything unclear can be raised before you book by including it in the message field of your booking request, or
        by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Legal>
  );
}
