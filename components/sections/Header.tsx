"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { siteConfig, featureFlags } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/ui/BrandLogo";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <BrandLogo />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
          <Link href="/#cars" className="text-sm font-medium hover:text-primary transition-colors">Cars</Link>
          {featureFlags.showPackages && (
            <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">Tour Packages</Link>
          )}
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
          {featureFlags.showHindiToggle && (
            <button className="text-sm font-medium hover:text-primary transition-colors px-2 py-1 bg-muted rounded">हिंदी</button>
          )}
        </nav>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-4">
          <a href={telLink(siteConfig.contact.phone1)} className={cn(buttonVariants({ variant: "outline" }), "hidden sm:inline-flex")}>
            Call Now
          </a>
          <a href={whatsappLink(0, "I would like to book a taxi.")} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "default" }), "bg-[#16A34A] hover:bg-[#128038] text-white hidden sm:inline-flex")}>
            Book on WhatsApp
          </a>
          <button 
            className="mobile-only-toggle p-3 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-only-toggle md:hidden border-t border-border bg-background px-4 py-4 space-y-4">
          <nav className="flex flex-col items-center space-y-1">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center py-3 text-base font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/#cars" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center py-3 text-base font-medium hover:text-primary transition-colors">Cars</Link>
            {featureFlags.showPackages && (
              <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center py-3 text-base font-medium hover:text-primary transition-colors">Tour Packages</Link>
            )}
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center py-3 text-base font-medium hover:text-primary transition-colors">About</Link>
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center py-3 text-base font-medium hover:text-primary transition-colors">Contact</Link>
          </nav>
          <div className="flex flex-col gap-3 pt-4 border-t border-border">
            <a href={telLink(siteConfig.contact.phone1)} className={cn(buttonVariants({ variant: "outline" }), "w-full justify-center")}>
              Call Now
            </a>
            <a href={whatsappLink(0, "I would like to book a taxi.")} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "default" }), "w-full justify-center bg-[#16A34A] hover:bg-[#128038] text-white")}>
              Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
