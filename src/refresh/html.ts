/**
 * Plain text from an SEC HTML document, one block element per line. Kept
 * deliberately simple and deterministic: the same stored file always gives
 * the same text, so an excerpt found once can be found again by anyone.
 */

const NAMED: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "’",
  lsquo: "‘",
  ldquo: "“",
  rdquo: "”",
  ndash: "–",
  mdash: "—",
  bull: "•",
};

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] === "#") {
      const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    }
    return NAMED[code.toLowerCase()] ?? whole;
  });
}

const BLOCK = /<(?:p|div|tr|br|li|h[1-6]|table)\b[^>]*>/gi;
const CELL = /<(?:td|th)\b[^>]*>/gi;

export function htmlToLines(html: string): string[] {
  const text = html
    .replace(/<ix:header>[\s\S]*?<\/ix:header>/gi, "")
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, "")
    .replace(BLOCK, "\n")
    .replace(CELL, " | ")
    .replace(/<[^>]+>/g, "");
  return decodeEntities(text)
    .replace(/ /g, " ")
    .split("\n")
    .map((line) => normalizeSpace(line))
    .filter((line) => line !== "" && !/^[|\s]+$/.test(line));
}

/** Collapses runs of whitespace; used on both sides whenever excerpts are compared. */
export function normalizeSpace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}
