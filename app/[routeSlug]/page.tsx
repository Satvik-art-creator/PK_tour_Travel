import { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { routes } from "@/data/routes";
import { Header } from "@/components/sections/Header";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingBlock } from "@/components/sections/PricingBlock";
import { FleetGrid } from "@/components/sections/FleetGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTABanner } from "@/components/sections/CTABanner";
import { Footer } from "@/components/sections/Footer";
import { ReviewsBlock } from "@/components/sections/ReviewsBlock";
import { TrustStats } from "@/components/sections/TrustStats";

type ServiceType = "taxi" | "parcel";

function parseSlug(rawSlug: string): { routeSlug: string; serviceType: ServiceType } | null {
  if (rawSlug.endsWith("-parcel")) {
    return { routeSlug: rawSlug.replace("-parcel", ""), serviceType: "parcel" };
  }
  if (rawSlug.endsWith("-taxi")) {
    return { routeSlug: rawSlug.replace("-taxi", ""), serviceType: "taxi" };
  }
  return null;
}

type Props = {
  params: Promise<{ routeSlug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { routeSlug: rawSlug } = await params;
  const parsed = parseSlug(rawSlug);
  if (!parsed) return { title: "Route Not Found" };

  const route = routes.find((r) => r.slug === parsed.routeSlug);
  if (!route) return { title: "Route Not Found" };

  if (parsed.serviceType === "parcel") {
    return {
      title: `${route.origin} to ${route.destination} Parcel & Courier Service`,
      description: `Send parcels safely from ${route.origin} to ${route.destination} with PK Tour and Travels. Fast, reliable, affordable courier service across India. Book on WhatsApp or call now.`,
    };
  }

  return {
    title: `${route.origin} to ${route.destination} Taxi Service`,
    description: `Book a comfortable ${route.origin} to ${route.destination} taxi with PK Tour and Travels. Transparent pricing, professional drivers, 24×7 availability. Book on WhatsApp or call now.`,
  };
}

export async function generateStaticParams() {
  const taxiParams = routes.map((route) => ({
    routeSlug: `${route.slug}-taxi`,
  }));
  const parcelParams = routes.map((route) => ({
    routeSlug: `${route.slug}-parcel`,
  }));
  return [...taxiParams, ...parcelParams];
}

export default async function RoutePage({ params }: Props) {
  const { routeSlug: rawSlug } = await params;
  const parsed = parseSlug(rawSlug);

  if (!parsed) {
    return <div>Route not found</div>;
  }

  const route = routes.find((r) => r.slug === parsed.routeSlug);
  if (!route) {
    return <div>Route not found</div>;
  }

  const isParcel = parsed.serviceType === "parcel";
  const serviceLabel = isParcel ? "Parcel & Courier" : "Taxi & Parcel";
  const serviceTypeSchema = isParcel ? "Parcel Delivery Service" : "Taxi Service";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${route.origin} to ${route.destination} ${isParcel ? "Parcel Delivery" : "Taxi"}`,
        item: `${siteConfig.url}/${rawSlug}`,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: serviceTypeSchema,
    provider: { "@type": "LocalBusiness", name: siteConfig.name },
    areaServed: { "@type": "City", name: route.destination },
    description: isParcel
      ? `Parcel and courier delivery service from ${route.origin} to ${route.destination}`
      : `Taxi service from ${route.origin} to ${route.destination}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <Header />
      <main className="flex-1">
        <section className="bg-primary/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {route.origin} to {route.destination} {serviceLabel} Service
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              {isParcel
                ? `Send parcels safely and affordably from ${route.origin} to ${route.destination} with PK Tour and Travels. Your package travels in a dedicated private vehicle with professional drivers.`
                : `Book a reliable, comfortable outstation taxi or send a parcel from ${route.origin} to ${route.destination} with PK Tour and Travels. Enjoy standard fixed rates for 4-seaters, professional drivers, and dedicated private vehicles for your safety.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold">
              <span className="bg-background text-primary px-3 py-1.5 rounded-full border border-primary/20 shadow-sm">
                ⏱️ Bookings must be done 24 hours in advance
              </span>
              <span className="bg-background text-primary px-3 py-1.5 rounded-full border border-primary/20 shadow-sm">
                {isParcel
                  ? "📦 Dedicated vehicle for your parcel"
                  : "📦 Parcel delivery available on this route"}
              </span>
              <span className="bg-background text-primary px-3 py-1.5 rounded-full border border-primary/20 shadow-sm">
                💰 Same fixed price for parcel or 1-4 passengers (4-seater)
              </span>
            </div>
          </div>
        </section>

        <TrustStrip />
        <PricingBlock />

        <FleetGrid />
        <WhyChooseUs />
        <ReviewsBlock />
        <TrustStats />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
