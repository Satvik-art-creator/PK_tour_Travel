import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { telLink } from "@/lib/whatsapp";

import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4">
          <div className="mb-2"><BrandLogo imgClassName="h-20 sm:h-24 md:h-28 max-h-[112px]" /></div>
          <p className="text-sm font-medium text-foreground mb-2">
            Ride Comfortable. Travel Trusted.
          </p>
          <p className="text-sm text-muted-foreground">
            PK Tour and Travels provides safe, reliable, and comfortable taxi services from Gurugram and Delhi to destinations across India. Available 24×7 for one-way trips, outstation rides, and airport transfers.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link href="/#book" className="hover:text-primary transition-colors">Book a Ride</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-primary transition-colors">Terms &amp; Conditions</Link></li>
            <li><Link href="/cancellation-refund-policy" className="hover:text-primary transition-colors">Cancellation &amp; Refund Policy</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold">Contact Us</h4>
          <address className="not-italic text-sm text-muted-foreground space-y-2">
            <p>
              Phone 1:{" "}
              <a href={telLink(siteConfig.contact.phone1)} className="hover:text-primary transition-colors">
                {siteConfig.contact.phone1}
              </a>
            </p>
            <p>
              Phone 2:{" "}
              <a href={telLink(siteConfig.contact.phone2)} className="hover:text-primary transition-colors">
                {siteConfig.contact.phone2}
              </a>
            </p>
          </address>
        </div>
      </div>
      
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground pt-8 border-t border-border">
        © {new Date().getFullYear()} PK Tour and Travels. All rights reserved.
      </div>
    </footer>
  );
}
