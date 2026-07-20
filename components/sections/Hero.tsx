import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 z-10" />
      <div className="container relative z-20 mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
          Gurugram &amp; Delhi&apos;s Trusted Taxi &amp; Delivery Services — All India Routes
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-200">
          Transparent per-km pricing, professional drivers, and clean, comfortable cars for every outstation journey.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={whatsappLink(0, "I would like to book a taxi.")} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "bg-[#16A34A] hover:bg-[#128038] text-white w-full sm:w-auto")}>
            Book on WhatsApp
          </a>
          <a href={telLink(siteConfig.contact.phone1)} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "bg-white/10 hover:bg-white/20 text-white hover:text-white border-white w-full sm:w-auto")}>
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
