import type { Source } from "@/data/types";
import { formatDate } from "@/lib/format";

/** The primary source shown next to a claim. */
export function SourceLine({ source, label = "Source" }: { source: Source; label?: string }) {
  return (
    <p className="source">
      <span className="source__label">{label}:</span>{" "}
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.title}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <span className="source__meta">
        {" "}
        · {source.publisher} · Published <time dateTime={source.publishedDate}>{formatDate(source.publishedDate)}</time>
        {source.location ? ` · ${source.location}` : null}
      </span>
    </p>
  );
}
