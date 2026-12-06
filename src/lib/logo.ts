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
 * Logo.dev image URL for a U.S. ticker, or null without a key. `fallback=404`
 * makes an unknown logo fail, so we show our own initial instead of Logo.dev's
 * generated monogram.
 */
export function logoUrl(ticker: string, px: number, token: string | null = logoToken()): string | null {
  if (!token) return null;
  const params = new URLSearchParams({
    token,
    size: String(px),
    retina: "true",
    format: "webp",
    fallback: "404",
  });
  return `https://img.logo.dev/ticker/${encodeURIComponent(ticker)}?${params}`;
}

/** First letter of the company name, for the fallback tile. */
export function logoInitial(name: string): string {
  const match = name.match(/\p{L}|\p{N}/u);
  return (match?.[0] ?? "?").toUpperCase();
}
