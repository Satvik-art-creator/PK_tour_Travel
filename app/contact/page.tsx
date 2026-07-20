import { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, Clock } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, telLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us | PK Tour and Travels",
  description: "Contact PK Tour and Travels for taxi bookings from Gurugram and Delhi. Available 24x7.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-bg-alt pb-20">
        {/* Header Section */}
        <section className="bg-background border-b border-border py-16 mb-12">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground">
              Have a question, or ready to book? Reach us directly — we're available 24×7.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-2xl">
          <div className="space-y-6 mb-12">
            {/* Call Us */}
            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-xl mt-1">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Call us</h3>
                  <div className="space-y-2">
                    <a href={telLink(siteConfig.contact.phone1)} className="block text-muted-foreground hover:text-primary transition-colors font-medium">
                      {siteConfig.contact.phone1}
                    </a>
                    <a href={telLink(siteConfig.contact.phone2)} className="block text-muted-foreground hover:text-primary transition-colors font-medium">
                      {siteConfig.contact.phone2}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* WhatsApp Us */}
            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="bg-[#16A34A]/10 p-3 rounded-xl mt-1">
                  <MessageCircle className="w-6 h-6 text-[#16A34A]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">WhatsApp us</h3>
                  <div className="space-y-2">
                    <a href={whatsappLink(0, "Hi, I have a query about booking a taxi with PK Tour and Travels.")} target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-[#16A34A] transition-colors font-medium">
                      {siteConfig.contact.phone1}
                    </a>
                    <a href={whatsappLink(1, "Hi, I have a query about booking a taxi with PK Tour and Travels.")} target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-[#16A34A] transition-colors font-medium">
                      {siteConfig.contact.phone2}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Availability */}
            <Card className="border-border/50 shadow-sm bg-primary/5">
              <CardContent className="p-4 flex items-center gap-4">
                <Clock className="w-5 h-5 text-primary" />
                <p className="font-medium text-sm">Availability: 24×7, every day</p>
              </CardContent>
            </Card>
          </div>

          {/* Genuine Note */}
          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-[13px] text-center text-muted-foreground/90 leading-relaxed bg-background p-4 rounded-lg border border-border shadow-sm">
              Please reach out only for genuine travel requirements. Prank messages or fake enquiries may result in your number being blocked from future contact.
            </p>
          </div>


          {/* Closing Line */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Prefer to book directly? Use our <Link href="/#book" className="text-primary hover:underline underline-offset-4">booking form</Link> on the homepage for the fastest response.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
