"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export interface IdeaLinkTarget {
  id: string;
  label: string;
}

/**
 * "← Back to <idea>" when the page was opened from one of the company's idea
 * pages (`?idea=<id>`), otherwise the fallback link ("← Back to Explore" by
 * default). Render inside <Suspense> with <ExploreBackLink /> (same props) as
 * the fallback: the page stays prerendered and only this link reads the URL.
 * The mock brokerage passes its own `ideaBase` and fallback.
 */
export function IdeaBackLink({
  ideas,
  ideaBase = "/themes",
  fallbackHref = "/",
  fallbackLabel = "Explore",
}: {
  ideas: IdeaLinkTarget[];
  ideaBase?: string;
  fallbackHref?: string;
  fallbackLabel?: string;
}) {
  const from = useSearchParams().get("idea");
  const idea = ideas.find((i) => i.id === from);
  if (!idea) return <ExploreBackLink href={fallbackHref} label={fallbackLabel} />;
  return (
    <p className="back-link">
      <Link href={`${ideaBase}/${idea.id}`} data-testid="idea-back-link">
        <span aria-hidden="true">← </span>Back to {idea.label}
      </Link>
    </p>
  );
}

export function ExploreBackLink({ href = "/", label = "Explore" }: { href?: string; label?: string }) {
  return (
    <p className="back-link">
      <Link href={href}>
        <span aria-hidden="true">← </span>Back to {label}
      </Link>
    </p>
  );
}
