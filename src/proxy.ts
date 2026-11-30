import { NextResponse, type NextRequest } from "next/server";

/**
 * Tickers are canonical in uppercase. /company/cost redirects to /company/COST
 * before rendering, so every brief has one URL.
 */
export function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(/^\/company\/([^/]+)\/?$/);
  if (!match) return NextResponse.next();
  const ticker = decodeURIComponent(match[1]);
  const canonical = ticker.toUpperCase();
  if (ticker === canonical) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/company/${encodeURIComponent(canonical)}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/company/:ticker",
};
