"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 md:bottom-8 md:right-8">
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={cn(
            buttonVariants({ size: "icon", variant: "default" }),
            "h-10 w-10 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl bg-primary hover:bg-primary-dark cursor-pointer"
          )}
        >
          <ArrowUp className="h-5 w-5 text-white" />
        </button>
      )}
    </div>
  );
}
