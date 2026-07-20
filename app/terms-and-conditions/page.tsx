import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/data/site-config";
import { telLink } from "@/lib/whatsapp";
import { 
  Car, 
  CalendarCheck, 
  Users, 
  ShieldAlert, 
  AlertCircle, 
  RefreshCw,
  Copyright,
  Package,
  Clock,
  Coins,
  Phone
} from "lucide-react";

export default function TermsAndConditions() {
  const terms = [
    {
      icon: <Car className="w-6 h-6 text-primary" />,
      title: "Services Offered",
      description: "PK Tour and Travels provides private outstation taxi rides and parcel delivery services from Gurugram and Delhi to destinations across India. Service is private and booked per vehicle."
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: "24-Hour Booking Rule",
      description: "All bookings for passenger transport or parcel delivery must be requested at least 24 hours prior to the scheduled pickup time. Bookings requested within 24 hours may not be accepted."
    },
    {
      icon: <Coins className="w-6 h-6 text-primary" />,
      title: "Fixed Price Policy",
      description: "Standard 4-seater cars (Dzire, WagonR, Glanza, Swift) are charged at a fixed per-km rate. The pricing remains identical whether the vehicle is used for parcel delivery, for 1 person, or for up to 4 passengers."
    },
    {
      icon: <Package className="w-6 h-6 text-primary" />,
      title: "Parcel Delivery Terms",
      description: "Packages must fit comfortably inside a standard 4-seater car (boot or cabin) and must not block driver view. Banned, illegal, hazardous, toxic, or explosive materials are strictly prohibited. Correct sender and receiver details are required."
    },
    {
      icon: <CalendarCheck className="w-6 h-6 text-primary" />,
      title: "Booking Confirmation",
      description: "Bookings made via phone or WhatsApp are confirmed only once acknowledged by our team with a specific vehicle, driver, and fare, along with receipt of the advance payment."
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Passenger & Sender Conduct",
      description: "Passengers are expected to treat drivers and vehicles respectfully. We reserve the right to refuse service, cancel bookings, or block users in cases of misconduct or illegal parcel requests."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
      title: "Liability & Delays",
      description: "We take reasonable care to ensure safe, timely travel/delivery, but are not liable for delays or losses caused by traffic, weather, road conditions, or other circumstances beyond our control."
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-amber-500" />,
      title: "Genuine Bookings Only",
      description: "This service is intended for customers with a real travel or delivery requirement. PK Tour and Travels reserves the right to refuse, cancel, or block any booking, call, or message found to be a prank or hoax."
    }
  ];

  return (
    <>
      <Header />
      <main className="flex-1 bg-bg-alt pb-20">
        {/* Header Section */}
        <div className="bg-background border-b border-border py-16 mb-12">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Terms &amp; Conditions
            </h1>
            <p className="text-lg text-muted-foreground">
              By using this website or booking a service with PK Tour and Travels, you agree to the following terms.
            </p>
            <p className="text-sm font-medium text-primary mt-6 bg-primary/10 inline-block px-4 py-1.5 rounded-full">
              Last updated: July 2026
            </p>
          </div>
        </div>

        {/* Terms Grid */}
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {terms.map((term, index) => (
              <Card key={index} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    {term.icon}
                  </div>
                  <CardTitle className="text-xl">{term.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {term.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Copyright Section */}
          <div className="max-w-3xl mx-auto">
            <Card className="bg-background border-border/80 shadow-md">
              <CardHeader className="flex flex-row items-center gap-3 border-b border-border/50 bg-muted/30">
                <Copyright className="w-5 h-5 text-foreground/70" />
                <CardTitle className="text-lg">Copyright Policy</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  All content on this website — including text, logos, photographs, graphics, and page layout — is the property of PK Tour and Travels unless otherwise credited, and may not be copied, reproduced, or republished without prior written permission.
                </p>
                <p>
                  If you believe content on this site infringes your copyright, contact us directly at our phone numbers:
                </p>
                <div className="space-y-3 pt-2 text-foreground font-medium">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <a href={telLink(siteConfig.contact.phone1)} className="hover:underline">
                      {siteConfig.contact.phone1}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <a href={telLink(siteConfig.contact.phone2)} className="hover:underline">
                      {siteConfig.contact.phone2}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
