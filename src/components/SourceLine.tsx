import type { Source } from "@/data/types";
import { formatDate } from "@/lib/format";

/**
 * The primary source shown next to a claim. `compact` keeps the link and its
 * date but drops the publisher and location, for short panels where the full
 * line would overwhelm the claim; the full line appears again further down.
 */
export function SourceLine({
  source,
  label = "Source",
  compact = false,
}: {
  source: Source;
  label?: string;
  compact?: boolean;
}) {
  return (
    <p className={compact ? "source source--compact" : "source"}>
      <span className="source__label">{label}:</span>{" "}
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.title}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <span className="source__meta">
        {" "}
        · {compact ? null : <>{source.publisher} · </>}
        {compact ? "" : "Published "}
        <time dateTime={source.publishedDate}>{formatDate(source.publishedDate)}</time>
        {!compact && source.location ? ` · ${source.location}` : null}
      </span>
    </p>
  );
}
