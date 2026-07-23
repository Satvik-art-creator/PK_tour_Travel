import { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { cars } from "@/data/cars";
import { Header } from "@/components/sections/Header";
import { PricingBlock } from "@/components/sections/PricingBlock";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTABanner } from "@/components/sections/CTABanner";
import { buttonVariants } from "@/components/ui/button";
import { Footer } from "@/components/sections/Footer";
import { whatsappLink } from "@/lib/whatsapp";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ carSlug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { carSlug: rawSlug } = await params;
  const carSlug = rawSlug.replace('-taxi', '');
  const car = cars.find(c => c.slug === carSlug);
  
  if (!car) {
    return { title: 'Car Not Found' };
  }

  return {
    title: `${car.name} Taxi Booking`,
    description: `Book the ${car.name} for your next outstation trip from Gurugram or Delhi. ₹${car.ratePerKm}/km, comfortable, well-maintained, professionally driven.`,
  };
}

export async function generateStaticParams() {
  return cars.map((car) => ({
    carSlug: `${car.slug}-taxi`,
  }));
}


export default async function CarPage({ params }: Props) {
  const { carSlug: rawSlug } = await params;
  const carSlug = rawSlug.replace('-taxi', '');
  const car = cars.find(c => c.slug === carSlug);

  if (!car) {
    return <div>Car not found</div>;
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
      { "@type": "ListItem", "position": 2, "name": `${car.name} Taxi`, "item": `${siteConfig.url}/cars/${rawSlug}` }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main className="flex-1">
        <section className="bg-background py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="bg-muted h-64 md:h-96 rounded-xl flex items-center justify-center text-muted-foreground shadow-inner overflow-hidden relative">
                <Image 
                  src={`/images/cars/${car.image}`} 
                  alt={`${car.name} taxi for Gurugram outstation trips`} 
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold">{car.name} Taxi</h1>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xl text-primary font-bold">{car.seats} Seats · {car.ac ? "AC" : "Non-AC"} · ₹{car.ratePerKm}/km</span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 px-3 py-1 rounded-md border border-amber-300 dark:border-amber-700 shadow-sm">
                    + TOLL TAX + PARKING + MCD EXTRA
                  </span>
                </div>
                <p className="text-lg text-muted-foreground">
                  Book the {car.name} for your next outstation trip or parcel delivery — comfortable, well-maintained, and ready when you are.
                </p>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {car.seats === 4 
                      ? "Full-vehicle private booking. Same fixed rate applies whether you use it for parcel delivery, for 1 person, or for up to 4 passengers."
                      : "Full-vehicle private booking only — the entire car is reserved for your party."}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <p className="text-xs font-semibold text-amber-700 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 px-3 py-2 rounded-lg border border-amber-200/40 inline-block">
                      ⏱️ Advance Booking: Must be booked at least 24 hours before pickup.
                    </p>
                  </div>
                </div>
                <div className="pt-6">
                  <a href={whatsappLink(0, `I want to book ${car.name} taxi`)} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "bg-[#16A34A] hover:bg-[#128038] text-white")}>
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PricingBlock />
        <WhyChooseUs />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
