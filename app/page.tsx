import { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { BookingForm } from "@/components/sections/BookingForm";
import { RoutesGrid } from "@/components/sections/RoutesGrid";
import { FleetGrid } from "@/components/sections/FleetGrid";
import { PricingBlock } from "@/components/sections/PricingBlock";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ConductNotice } from "@/components/sections/ConductNotice";
import { ReviewsBlock } from "@/components/sections/ReviewsBlock";
import { TrustStats } from "@/components/sections/TrustStats";

import { CTABanner } from "@/components/sections/CTABanner";
import { Footer } from "@/components/sections/Footer";
import { PackagesGrid } from "@/components/sections/PackagesGrid";
import { featureFlags } from "@/data/site-config";

export const metadata: Metadata = {
  title: "PK Tour and Travels | Taxi & Parcel Delivery — Gurugram to All India",
  description: "Reliable taxi and parcel delivery from Gurugram & Delhi to all of India. Transparent pricing, professional service, 24×7 booking on call or WhatsApp.",
};

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": siteConfig.name,
    "image": `${siteConfig.url}/logo.png`,
    "@id": siteConfig.url,
    "url": siteConfig.url,
    "telephone": siteConfig.contact.phone1,
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "serviceType": "Taxi Service",
          "description": "Outstation taxi and cab service from Gurugram and Delhi to all India destinations."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "serviceType": "Parcel Delivery Service",
          "description": "Parcel and courier delivery service from Gurugram and Delhi to all India destinations."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <BookingForm />
        <RoutesGrid />
        <FleetGrid />
        <PricingBlock />
        <WhyChooseUs />
        <ConductNotice />
        {featureFlags.showPackages && <PackagesGrid />}
        <ReviewsBlock />
        <TrustStats />

        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
