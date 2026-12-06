/**
 * Global company search. Ranking, best first:
 *   0. exact ticker ("v" → V, "$cost" → COST)
 *   1. ticker starts with the query
 *   2. name starts with the query
 *   3. a word in the name starts with the query
 *   4. name contains the query (two or more characters only, to avoid noise)
 * Ties are A–Z by name. Matching ignores case, apostrophes and a leading "$".
 */

export interface Searchable {
  ticker: string;
  name: string;
}

function normalise(value: string): string {
  return value.toLowerCase().replace(/['’]/g, "");
}

export function normaliseQuery(query: string): string {
  return normalise(query.trim().replace(/^\$/, "").trim());
}

function rank(item: Searchable, q: string): number | null {
  const ticker = item.ticker.toLowerCase();
  const name = normalise(item.name);
  if (ticker === q) return 0;
  if (ticker.startsWith(q)) return 1;
  if (name.startsWith(q)) return 2;
  if (name.split(/[^a-z0-9]+/).some((word) => word.startsWith(q))) return 3;
  if (q.length >= 2 && name.includes(q)) return 4;
  return null;
}

export function rankCompanies<T extends Searchable>(items: readonly T[], query: string): T[] {
  const q = normaliseQuery(query);
  if (q === "") return [];
  return items
    .map((item) => ({ item, score: rank(item, q) }))
    .filter((entry): entry is { item: T; score: number } => entry.score !== null)
    .sort((a, b) => a.score - b.score || a.item.name.localeCompare(b.item.name, "en"))
    .map((entry) => entry.item);
}
