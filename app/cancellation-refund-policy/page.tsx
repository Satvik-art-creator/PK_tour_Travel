import { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/data/site-config";
import { telLink } from "@/lib/whatsapp";
import { 
  Coins, 
  UserX, 
  RefreshCw, 
  Clock, 
  Hourglass, 
  Info,
  Phone
} from "lucide-react";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | PK Tour and Travels",
  description: "Cancellation and refund policy for PK Tour and Travels taxi and parcel bookings from Gurugram and Delhi.",
};

export default function CancellationRefundPolicy() {
  const policies = [
    {
      icon: <Coins className="w-6 h-6 text-primary" />,
      title: "Advance Payment Requirement",
      description: "An advance payment of ₹1,000 for Delhi pickups and ₹500 for Gurugram pickups is required to confirm your booking for outstation travel or parcel delivery."
    },
    {
      icon: <UserX className="w-6 h-6 text-primary" />,
      title: "Customer Cancellations",
      description: "If a booking is cancelled by the customer, the advance payment is strictly non-refundable. This helps cover driver commitment and initial dispatch coordination."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-primary" />,
      title: "Company Cancellations",
      description: "If PK Tour and Travels cancels a booking due to vehicle unavailability, driver issues, or other operational limits, the customer receives a 100% full refund of the advance paid."
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: "24-Hour Lead Time",
      description: "Bookings must be placed at least 24 hours prior to the scheduled pickup time. Booking requests made inside this 24-hour window may not be accepted."
    },
    {
      icon: <Hourglass className="w-6 h-6 text-primary" />,
      title: "Refund Processing Time",
      description: "Approved refunds (applicable to company-side cancellations only) will be processed and returned to the customer's original payment method within 5 to 7 business days."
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
              Cancellation &amp; Refund Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              We strive to keep our booking terms fair and transparent. Here is how cancellations and refunds are handled.
            </p>
            <p className="text-sm font-medium text-primary mt-6 bg-primary/10 inline-block px-4 py-1.5 rounded-full">
              Last updated: July 2026
            </p>
          </div>
        </div>

        {/* Policies Grid */}
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {policies.map((policy, index) => (
              <Card key={index} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    {policy.icon}
                  </div>
                  <CardTitle className="text-xl">{policy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {policy.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="max-w-3xl mx-auto">
            <Card className="bg-background border-border/80 shadow-md">
              <CardHeader className="flex flex-row items-center gap-3 border-b border-border/50 bg-muted/30">
                <Info className="w-5 h-5 text-foreground/70" />
                <CardTitle className="text-lg">Need Support?</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  If you need to cancel a booking or inquire about a refund, please contact us directly on WhatsApp or call our phone numbers:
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
                <p className="text-xs text-muted-foreground mt-2">
                  Please ensure you provide your booking details or phone number used during booking when calling.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
