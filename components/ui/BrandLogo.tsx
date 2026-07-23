"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  imgClassName?: string;
};

export function BrandLogo({ className, imgClassName }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href="/" className={cn("flex items-center gap-2 hover:opacity-95 transition-opacity py-0 z-10 shrink-0", className)}>
      {!imgError ? (
        <img 
          src="/images/brand/logo.png" 
          alt={siteConfig.name} 
          className={cn(
            "h-20 sm:h-18 md:h-22 lg:h-28 xl:h-[120px] max-h-[125px] w-auto object-contain -my-3 sm:-my-3 md:-my-4 lg:-my-5 transform scale-115 sm:scale-115 md:scale-120 lg:scale-125 xl:scale-130 origin-left transition-transform duration-200", 
            imgClassName
          )}
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-bold text-xl md:text-2xl text-primary">{siteConfig.name}</span>
      )}
    </Link>
  );
}
