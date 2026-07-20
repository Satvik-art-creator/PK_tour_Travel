import { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/data/site-config";
import { telLink } from "@/lib/whatsapp";
import { 
  Shield, 
  Database, 
  Eye, 
  Share2, 
  UserCheck, 
  Phone
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | PK Tour and Travels",
  description: "Privacy Policy for PK Tour and Travels. Learn how we handle your information for taxi and parcel delivery services.",
};

export default function PrivacyPolicy() {
  const policies = [
    {
      icon: <Database className="w-6 h-6 text-primary" />,
      title: "Information We Collect",
      description: "We collect contact details you voluntarily provide when reaching out via WhatsApp, phone, or contact forms (name, phone number, travel details). We also collect basic anonymous website usage data via analytics tools (e.g. pages visited, device type)."
    },
    {
      icon: <Eye className="w-6 h-6 text-primary" />,
      title: "How We Use Your Information",
      description: "Your details are used solely to respond to booking inquiries, arrange your taxi or parcel delivery services, and improve website usability. We do not sell, rent, or trade your personal information to third parties."
    },
    {
      icon: <Share2 className="w-6 h-6 text-primary" />,
      title: "Third-Party Services",
      description: "Our website may use third-party tools (e.g., Google Analytics, WhatsApp Business) which have their own privacy practices governing data sent through them. We recommend reviewing their respective privacy policies."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      title: "Your Rights & Control",
      description: "You have complete control over your data. You may contact us at any time to ask what personal information we hold about you or to request its deletion from our booking logs."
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
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              PK Tour and Travels values your privacy. Learn how we collect, use, and protect your information.
            </p>
            <p className="text-sm font-medium text-primary mt-6 bg-primary/10 inline-block px-4 py-1.5 rounded-full">
              Last updated: July 2026
            </p>
          </div>
        </div>

        {/* Policies Grid */}
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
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

          {/* Contact Section */}
          <div className="max-w-3xl mx-auto">
            <Card className="bg-background border-border/80 shadow-md">
              <CardHeader className="flex flex-row items-center gap-3 border-b border-border/50 bg-muted/30">
                <Shield className="w-5 h-5 text-foreground/70" />
                <CardTitle className="text-lg">Privacy Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  If you have any questions or concerns regarding this Privacy Policy, or if you wish to request deletion of your information, please contact us directly:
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
