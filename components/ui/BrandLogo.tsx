"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export function BrandLogo() {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
      {!imgError ? (
        <img 
          src="/images/brand/logo.png" 
          alt={siteConfig.name} 
          style={{ height: "12rem", width: "auto", objectFit: "contain" }}
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-bold text-xl text-primary">{siteConfig.name}</span>
      )}
    </Link>
  );
}
