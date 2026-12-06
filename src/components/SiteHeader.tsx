"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShortlist } from "@/lib/useShortlist";

export function SiteHeader() {
  const pathname = usePathname();
  const { ready, items } = useShortlist();
  const onExplore = pathname === "/" || pathname.startsWith("/sectors/") || pathname.startsWith("/themes/");
  const onShortlist = pathname === "/shortlist";

  if (pathname.startsWith("/demo/")) {
    // Inside the mock brokerage: say plainly that it's a demo and how to get back.
    return (
      <header className="site-header site-header--demo">
        <div className="site-header__inner">
          <p className="site-header__demo-note">
            <strong>Mock brokerage demo.</strong> The brokerage around it is made up. The discovery content is the
            same reviewed content as the standalone app.
          </p>
          <Link href="/" className="site-header__demo-exit">
            Open the standalone app
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand">
          Stock research
          <span className="site-header__tagline">for fund investors</span>
        </Link>
        <nav aria-label="Main">
          <ul className="site-nav">
            <li>
              <Link href="/" aria-current={onExplore ? "page" : undefined}>
                Explore
              </Link>
            </li>
            <li>
              <Link href="/shortlist" aria-current={onShortlist ? "page" : undefined}>
                Shortlist
                {ready && (
                  <span className="count-badge" data-testid="shortlist-count">
                    <span className="visually-hidden">, </span>
                    {items.length}
                    <span className="visually-hidden">{items.length === 1 ? " company" : " companies"}</span>
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
