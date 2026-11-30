"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { shortlistStore, useShortlist } from "@/lib/useShortlist";

export function SiteHeader() {
  const pathname = usePathname();
  const { ready, items } = useShortlist();
  const onExplore = pathname === "/";
  const onShortlist = pathname === "/shortlist";

  // Leaving the Shortlist ends that visit, so a "Use this question"
  // confirmation doesn't reappear on a normal return. The header is always
  // mounted, so it sees every navigation.
  useEffect(() => {
    if (!onShortlist) shortlistStore.endShortlistVisit();
  }, [onShortlist]);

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
