import type { Metadata } from "next";
import Link from "next/link";
import { DemoNav } from "@/components/demo/DemoNav";
import { DEMO_BASE } from "@/data/demo";

export const metadata: Metadata = {
  title: { default: "Brokerage demo", template: "%s · Brokerage demo" },
  // A mock for partner conversations, not a page to be found by search.
  robots: { index: false, follow: false },
};

/**
 * A generic, made-up brokerage shell. It exists to show where the discovery
 * module would sit inside a partner's app. No accounts, quotes or orders.
 */
export default function DemoBrokerageLayout({ children }: LayoutProps<"/demo/brokerage">) {
  return (
    <div className="demo-shell" data-testid="demo-shell">
      <div className="demo-shell__bar">
        <Link href={DEMO_BASE} className="demo-shell__brand">
          <span className="demo-shell__logo" aria-hidden="true">
            ◆
          </span>
          Demo Brokerage
        </Link>
        <DemoNav />
      </div>
      <div className="demo-shell__body">{children}</div>
    </div>
  );
}
