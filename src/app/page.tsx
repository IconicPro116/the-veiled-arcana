import Atmosphere from "@/components/atmosphere/Atmosphere";
import Cursor from "@/components/Cursor";
import Gateway from "@/components/Gateway";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookingModal from "@/components/booking/BookingModal";
import Hero from "@/components/sections/Hero";
import Curiosity from "@/components/sections/Curiosity";
import ThreeCards from "@/components/sections/ThreeCards";
import ReadingRoom from "@/components/sections/ReadingRoom";
import ReaderSection from "@/components/sections/ReaderSection";
import Ritual from "@/components/sections/Ritual";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import FinalInvitation from "@/components/sections/FinalInvitation";
import { faqs, readings, seo, site } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}#practice`,
      name: site.name,
      description: seo.description,
      url: site.url,
      image: `${site.url}${seo.ogImage}`,
      areaServed: "Worldwide",
      priceRange: "$$",
      knowsLanguage: site.languages,
      serviceType: "Tarot reading",
      makesOffer: readings.map((r) => ({
        "@type": "Offer",
        name: r.name,
        description: r.subtitle,
        price: r.price,
        priceCurrency: r.currency,
        availability: "https://schema.org/OnlineOnly",
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Atmosphere />
      <Cursor />
      <Gateway />
      <Nav />
      <BookingModal />

      <main id="main" className="relative z-10">
        <Hero />
        <Curiosity />
        <ThreeCards />
        <ReadingRoom />
        <ReaderSection />
        <Ritual />
        <Testimonials />
        <Faq />
        <FinalInvitation />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        // structured data for search engines
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
