import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { StorageNotice } from "@/components/StorageNotice";
import { getPublishedTickers } from "@/data/catalog";
import { ShortlistProvider } from "@/lib/useShortlist";
import { logoToken } from "@/lib/logo";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Stock research for fund investors",
    template: "%s · Stock research for fund investors",
  },
  description:
    "Short, sourced company briefs for people who own funds and want to research a first individual stock.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <ShortlistProvider knownTickers={getPublishedTickers()}>
          <SiteHeader />
          <StorageNotice />
          <main id="main" tabIndex={-1} className="page">
            {children}
          </main>
        </ShortlistProvider>
        <footer className="site-footer">
          <p>
            <strong>Editorial snapshot.</strong> Briefs are written by hand from company releases and
            SEC filings and don&rsquo;t update automatically. This is a learning tool, not investment
            advice.
          </p>
          {logoToken() && (
            <p className="site-footer__credit">
              <a href="https://logo.dev">Logos provided by Logo.dev</a>
            </p>
          )}
        </footer>
      </body>
    </html>
  );
}
