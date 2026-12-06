"use client";

import Image from "next/image";
import { useState } from "react";
import { LOGO_SIZES, type LogoSize, logoInitial, logoUrl } from "@/lib/logo";

/**
 * A company's logo in a neutral square tile, always shown next to the company
 * name, so the image itself is decorative (empty alt). Without a Logo.dev key,
 * or when the request fails, the tile shows the first letter of the name.
 */
export function CompanyLogo({
  ticker,
  name,
  size = "sm",
  priority = false,
}: {
  ticker: string;
  name: string;
  size?: LogoSize;
  /** Load right away (brief header) instead of lazily. */
  priority?: boolean;
}) {
  const px = LOGO_SIZES[size];
  const src = logoUrl(ticker, px);
  // Remember which URL failed, so a different company (or key) gets a fresh try.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = src !== null && failedSrc !== src;

  return (
    <span
      className={`logo logo--${size}${showImage ? "" : " logo--fallback"}`}
      data-testid="company-logo"
      data-ticker={ticker}
      data-fallback={showImage ? undefined : "true"}
      aria-hidden="true"
    >
      {showImage ? (
        <Image
          src={src}
          alt=""
          width={px}
          height={px}
          unoptimized
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        logoInitial(name)
      )}
    </span>
  );
}
