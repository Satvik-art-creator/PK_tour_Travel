import { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FleetGrid } from "@/components/sections/FleetGrid";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us | PK Tour and Travels",
  description: "Learn about PK Tour and Travels, a reliable Gurugram and Delhi-based taxi service offering transparent, comfortable outstation rides across India.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-background border-b border-border py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              About PK Tour and Travels
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              PK Tour and Travels is a Gurugram and Delhi-based taxi service, offering reliable outstation cab rides to destinations across India. We focus on transparent pricing, professional drivers, and a comfortable ride from start to finish — whether it&apos;s a family trip, a business journey, or a one-way drop.
            </p>
          </div>
        </section>

        {/* How We Work */}
        <section className="py-16 bg-bg-alt">
          <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
            <h2 className="text-2xl font-bold mb-6">How We Work</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Every booking is for the full vehicle — private, never shared or pooled. We offer passenger transport (up to 4 people) and secure parcel delivery on all outstation routes in our 4-seater cars (Dzire, WagonR, Glanza, Swift) at the <strong>same fixed per-km rate</strong>. To ensure punctuality and maintain the highest service quality, all bookings must be requested <strong>at least 24 hours in advance</strong>.
            </p>
          </div>
        </section>

        {/* Fleet Intro & Grid */}
        <section className="pt-16 bg-background">
          <div className="container mx-auto px-4 max-w-4xl text-center mb-8">
            <p className="text-lg text-muted-foreground">
              From compact hatchbacks to spacious MUVs, our fleet is maintained and ready for outstation travel — see our full range of vehicles below.
            </p>
          </div>
        </section>
        <FleetGrid />

        {/* CTA */}
        <section className="py-16 bg-bg-alt text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Ready to plan your trip?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href={whatsappLink(0, "I would like to book a taxi.")} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "bg-[#16A34A] hover:bg-[#128038] text-white")}>
                Book on WhatsApp
              </a>
              <a href={`tel:${siteConfig.contact.phone1}`} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "bg-background")}>
                Call Now
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
