import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} handles the personal information you share when you enquire about or book a tarot reading.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Legal eyebrow="The small print" title="Privacy policy" updated="January 2026">
      <p>
        This policy explains what information is collected when you use this website and book a session with{" "}
        {site.name}, why it is collected, and what is done with it. Replace it with your own approved policy before
        launch.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Your name and email address, provided when you submit a booking request.</li>
        <li>An optional phone number and any message you choose to write.</li>
        <li>The details of the reading you selected: type, preferred date, time and format.</li>
        <li>Basic technical records such as the time of the request, used to keep the booking system reliable.</li>
      </ul>

      <h2>What we do not collect</h2>
      <ul>
        <li>No account, password or social login is created.</li>
        <li>No payment card details are stored by this website. Payment, where enabled, is handled by the payment
          provider (for example Razorpay or Stripe) on their own secure pages.</li>
        <li>No sensitive personal or health information is requested. Please do not include medical, legal or
          financial records in your message.</li>
        <li>No advertising or cross-site tracking profiles are built from your visit.</li>
      </ul>

      <h2>How it is used</h2>
      <p>
        Information is used only to respond to your enquiry, arrange and deliver your session, and keep a record of the
        booking. It is not sold, rented or shared for marketing.
      </p>

      <h2>Storage and retention</h2>
      <p>
        Booking records are stored in the practice&apos;s database until they are no longer needed for accounting or
        service history, after which they are deleted on request.
      </p>

      <h2>Cookies and local storage</h2>
      <p>
        This site does not use advertising cookies. A small amount of browser storage is used to remember that you have
        already seen the entrance sequence, so it does not replay on every navigation.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to see, correct or delete the information held about you by emailing{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. You may also unsubscribe from any message at any time.
      </p>

      <h2>Third parties</h2>
      <p>
        Where a scheduling, payment or email provider is connected, only the information needed to complete that step
        is shared with them, under their own terms. Currently no third-party provider is connected to this build.
      </p>

      <h2>Changes</h2>
      <p>This policy will be updated when the services or providers change. The date at the top will be revised.</p>
    </Legal>
  );
}
