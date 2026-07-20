import { whatsappLink, telLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site-config";
import { Phone, MessageCircle } from "lucide-react";

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border p-3 flex gap-3 md:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <a
        href={telLink(siteConfig.contact.phone1)}
        className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background hover:bg-muted text-sm font-medium transition-colors"
      >
        <Phone className="w-4 h-4" />
        Call Now
      </a>
      <a
        href={whatsappLink(0, "I would like to book a taxi.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-lg bg-[#16A34A] hover:bg-[#128038] text-white text-sm font-medium transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp
      </a>
    </div>
  );
}
