"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { siteConfig, featureFlags } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Cars", href: "/#cars" },
  ...(featureFlags.showPackages ? [{ name: "Tour Packages", href: "/packages" }] : []),
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const checkIsActive = (href: string) => {
    if (!mounted || !pathname) return false;
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#") || href.startsWith("#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-xs">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        <BrandLogo />
        
        {/* Desktop Navigation (visible on xl screens 1280px+ where horizontal space fits big logo & links) */}
        <nav className="hidden xl:flex items-center gap-2 xl:gap-3">
          {NAV_LINKS.map((link) => {
            const isActive = checkIsActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("#") || link.href.startsWith("/#")) {
                    e.preventDefault();
                    const id = link.href.replace(/^\/#?/, "");
                    const element = document.getElementById(id);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group flex items-center justify-center whitespace-nowrap",
                  isActive
                    ? "text-primary font-semibold bg-primary/10 dark:bg-primary/20 shadow-xs"
                    : "text-foreground/80 hover:text-primary hover:bg-muted/80"
                )}
              >
                <span>{link.name}</span>
                {/* Active & Hover Underline Accent */}
                <span
                  className={cn(
                    "absolute bottom-1 left-3 right-3 h-[2px] bg-primary rounded-full transition-transform duration-300 origin-center scale-x-0 group-hover:scale-x-100",
                    isActive && "scale-x-100"
                  )}
                />
              </Link>
            );
          })}

          {featureFlags.showHindiToggle && (
            <button className="text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted/80 transition-all duration-200 px-3 py-1.5 bg-muted rounded-lg border border-border ml-2">
              हिंदी
            </button>
          )}
        </nav>

        {/* Action Buttons & Mobile/Tablet Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={telLink(siteConfig.contact.phone1)}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "hidden sm:inline-flex border-primary/30 hover:border-primary hover:bg-primary/5 transition-all duration-200 text-sm px-3.5 sm:px-4 shrink-0 whitespace-nowrap"
            )}
          >
            Call Now
          </a>
          <a
            href={whatsappLink(0, "I would like to book a taxi.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-[#16A34A] hover:bg-[#128038] text-white hidden sm:inline-flex shadow-sm hover:shadow transition-all duration-200 text-sm px-3.5 sm:px-4 shrink-0 whitespace-nowrap"
            )}
          >
            Book on WhatsApp
          </a>
          <button 
            className="xl:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors shrink-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Navigation Drawer Menu (for viewports below 1280px) */}
      {isMobileMenuOpen && (
        <div className="xl:hidden border-t border-border bg-background/95 backdrop-blur-lg px-4 py-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = checkIsActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (link.href.startsWith("#") || link.href.startsWith("/#")) {
                      e.preventDefault();
                      const id = link.href.replace(/^\/#?/, "");
                      const element = document.getElementById(id);
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }
                  }}
                  className={cn(
                    "block w-full text-center py-2.5 px-4 text-base font-medium rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                      : "text-foreground hover:bg-muted hover:text-primary"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-col sm:hidden gap-2.5 pt-4 border-t border-border">
            <a
              href={telLink(siteConfig.contact.phone1)}
              className={cn(buttonVariants({ variant: "outline" }), "w-full justify-center")}
            >
              Call Now
            </a>
            <a
              href={whatsappLink(0, "I would like to book a taxi.")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "default" }), "w-full justify-center bg-[#16A34A] hover:bg-[#128038] text-white")}
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
