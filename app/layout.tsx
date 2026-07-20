import type { Metadata } from "next";
import { Inter, Poppins, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

import { siteConfig } from "@/data/site-config";
import { StickyMobileCTA } from "@/components/sections/StickyMobileCTA";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: './',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", inter.variable, poppins.variable, "font-sans", geist.variable)}>
      <head>
        {/* TODO: Replace GTM-XXXXXXX with the client's real Google Tag Manager container ID.
            Track as separate conversion events:
            - WhatsApp click (taxi)
            - WhatsApp click (parcel)
            - Call click
            - Taxi booking-form submit
            - Parcel booking-form submit
        */}
        {/*
        <script dangerouslySetInnerHTML={{ __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-XXXXXXX');
        `}} />
        */}
      </head>
      <body className="min-h-full flex flex-col pb-[72px] md:pb-0" suppressHydrationWarning>
        {/* GTM noscript fallback — uncomment when GTM is activated
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
            height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
        */}
        {children}
        <StickyMobileCTA />
        <ScrollToTop />
      </body>
    </html>
  );
}


