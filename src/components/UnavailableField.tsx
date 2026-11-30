import type { Unavailable } from "@/data/types";

export function UnavailableField({ field }: { field: Unavailable }) {
  return (
    <div className="unavailable">
      <p className="unavailable__title">Not yet verified: {field.reason}</p>
      <p>
        This part of the brief hasn&rsquo;t been checked against a primary source yet, so it&rsquo;s left
        blank instead of guessing.
      </p>
    </div>
  );
}
