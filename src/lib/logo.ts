/** Tile sizes in CSS pixels: cards and compact rows, featured picks, brief header. */
export const LOGO_SIZES = { sm: 24, md: 32, lg: 48 } as const;
export type LogoSize = keyof typeof LOGO_SIZES;

/**
 * The Logo.dev publishable key. Next inlines `NEXT_PUBLIC_*` values at build time,
 * so changing the key needs a restart in dev and a new build in production.
 */
export function logoToken(): string | null {
  const token = process.env.NEXT_PUBLIC_LOGO_DEV_TOKEN?.trim();
  return token ? token : null;
}

/**
 * Per-ticker fixes for logos the default ticker lookup gets wrong. Every logo
 * goes through `logoUrl`, so an entry here applies on every page.
 *
 * `trim`: the CDN image has whitespace baked in. Ask Logo.dev to trim it and
 * pad evenly instead (`trimpad`), as a fraction of the tile size.
 */
export type LogoOverride = { trim: number };

export const LOGO_OVERRIDES: Readonly<Record<string, LogoOverride>> = {
  // The ticker image is a small N inside a wide transparent margin.
  NFLX: { trim: 1 / 12 },
};

/**
 * Logo.dev image URL for a U.S. ticker, or null without a key. `fallback=404`
 * makes an unknown logo fail, so we show our own initial instead of Logo.dev's
 * generated monogram.
 */
export function logoUrl(ticker: string, px: number, token: string | null = logoToken()): string | null {
  if (!token) return null;
  const override = LOGO_OVERRIDES[ticker.toUpperCase()];
  const params = new URLSearchParams({
    token,
    size: String(px),
    retina: "true",
    format: "webp",
    fallback: "404",
  });
  if (override) params.set("trimpad", String(Math.round(px * override.trim)));
  return `https://img.logo.dev/ticker/${encodeURIComponent(ticker)}?${params}`;
}

/** First letter of the company name, for the fallback tile. */
export function logoInitial(name: string): string {
  const match = name.match(/\p{L}|\p{N}/u);
  return (match?.[0] ?? "?").toUpperCase();
}
