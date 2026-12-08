import Navbar from '@/components/Navbar';
import PageHero from '@/components/PageHero';
import Services from '@/components/Services';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import { Metadata } from 'next';
import { itHreflangFor } from '@/lib/i18n/page-registry';

export const metadata: Metadata = {
  title: "Private Taxi Services in Italy | All Transfer Solutions",
  description: "Comprehensive taxi services across Italy: airport transfers, city-to-city, hourly hire and wedding transport. NCC-licensed, English-speaking drivers.",
  alternates: {
    canonical: "/services",
    languages: itHreflangFor('/services'),
  }
};

export default function ServicesPage() {
  const hubFaqs = [
    {
      q: "What types of taxi services do you offer in Italy?",
      a: "We offer airport transfers, city-to-city private travel, hourly taxi services, wedding transportation, and customizable private tours across all major Italian destinations."
    },
    {
      q: "How can I get an instant quote for my transfer?",
      a: "You can use our online booking form for an instant quote or contact us via WhatsApp for a personalized price based on your specific requirements."
    },
    {
      q: "What hours can I book a transfer for?",
      a: "Early-morning and late-night transfers are both available on request, including flights outside normal hours. We are not a 24-hour dispatch service, so a pickup outside standard hours is confirmed when you book rather than available on demand. We recommend booking at least 24 hours ahead to secure your vehicle."
    },
    {
      q: "Do you provide luxury vehicles for business and events?",
      a: "Our fleet consists entirely of premium, late-model Mercedes-Benz sedans and minivans, ensuring a high-quality experience for both business and leisure travel."
    },
    {
      q: "Do you cover transfers between all Italian cities?",
      a: "Yes, we provide long-distance point-to-point transfers between any two cities in Italy, offering a more comfortable and door-to-door alternative to trains."
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      <PageHero
        titleTop="Private & Reliable"
        titleBottom="Professional Services"
        description="From airport pickups to luxury city tours, we provide the highest standard of taxi services across Italy."
        backgroundImage="/images/hero.png"
        breadcrumbs={[{ name: "Services", item: "/services" }]}
      />
      
      <div className="py-20">
        <Services />
      </div>

      <FAQSection faqs={hubFaqs} title="Our Services FAQ" />

      <Footer />
    </main>
  );
}


