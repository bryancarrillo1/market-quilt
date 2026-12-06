"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEMO_BASE } from "@/data/demo";
import { WatchlistCount } from "./DemoClient";

export function DemoNav() {
  const pathname = usePathname();
  const onWatchlist = pathname === `${DEMO_BASE}/watchlist`;
  const onDiscover = !onWatchlist;
  return (
    <nav aria-label="Brokerage" className="demo-nav">
      <ul>
        <li>
          <Link href={DEMO_BASE} aria-current={onDiscover ? "page" : undefined}>
            Discover
          </Link>
        </li>
        <li>
          <Link href={`${DEMO_BASE}/watchlist`} aria-current={onWatchlist ? "page" : undefined}>
            Watchlist <WatchlistCount />
          </Link>
        </li>
        <li>
          <span className="demo-nav__off" aria-disabled="true" title="Accounts aren't part of this demo">
            Account
          </span>
        </li>
      </ul>
    </nav>
  );
}
