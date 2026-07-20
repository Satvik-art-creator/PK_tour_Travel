import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function CTABanner() {
  return (
    <section className="py-16 bg-muted border-t border-border">
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <h2 className="text-3xl font-bold mb-4">Ready to hit the road?</h2>
        <p className="text-muted-foreground mb-8 text-lg">
          Send us a booking request on WhatsApp — we&apos;ll confirm your fare and availability directly.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href={whatsappLink(0, "I would like to book a taxi.")} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "bg-[#16A34A] hover:bg-[#128038] text-white")}>
            Book on WhatsApp
          </a>
          <a href={telLink(siteConfig.contact.phone1)} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "bg-background")}>
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
