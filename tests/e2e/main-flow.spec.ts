import { expect, test, type Page } from "./fixtures";

const STORAGE_KEY = "stock-research:shortlist:v1";

async function storedItems(page: Page) {
  return page.evaluate((key) => {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw).items as { ticker: string; why: string; check: string }[]) : null;
  }, STORAGE_KEY);
}

test("Explore → Costco brief → optional save → existing notes stay editable → reopen → remove", async ({ page }) => {
  // Fresh browser context: localStorage starts empty.

  // 1. Explore: browse without a ticker. Sector buttons come first, with counts.
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Find a business");
  const cards = page.getByTestId("company-card");
  await expect(cards).toHaveCount(9);
  const sectorNav = page.getByRole("navigation", { name: "Browse by sector" });
  for (const [name, count] of [["Consumer staples", 2], ["Financials", 2], ["Technology", 2]] as const) {
    await expect(sectorNav.getByRole("link", { name: new RegExp(`^${name}\\s*, ${count} companies$`) })).toBeVisible();
  }
  // Every brief is complete: none is labelled as in progress.
  await expect(cards.filter({ hasText: "Brief in progress" })).toHaveCount(0);

  // 2. Search is global and case-insensitive; zero results offer a reset.
  const search = page.getByLabel("Search by company name or ticker");
  await search.fill("COSTCO");
  await expect(cards).toHaveCount(1);
  await search.fill("zzz");
  await expect(page.getByTestId("no-results")).toBeVisible();
  await page.getByTestId("no-results").getByRole("button", { name: "Clear search" }).click();
  await expect(cards).toHaveCount(9);
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");

  // 3. Open the Costco brief from its card.
  await page.locator('[data-ticker="COST"]').getByRole("link", { name: /Read the brief/ }).click();
  await expect(page).toHaveURL(/\/company\/COST$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Costco Wholesale");
  await expect(page.getByText("Last reviewed")).toBeVisible();
  await expect(page.getByTestId("metric-headline")).toHaveText(
    "Comparable sales rose 7.3% from a year earlier, excluding gas price and currency effects.",
  );
  await expect(page.getByText("Comparable sales measure dollars spent.")).toBeVisible();
  const concept = page.getByTestId("concept-question");
  await expect(concept).toContainText("price-to-earnings ratio compare with its own historical range");
  await expect(concept).toContainText("Concept to look up: Price-to-earnings (P/E) ratio");
  await expect(concept.getByRole("link")).toHaveCount(0);
  await expect(page.getByTestId("metric-units")).not.toBeEmpty();
  await expect(page.getByTestId("metric-period")).toContainText("November 1, 2026");
  const metricSection = page.getByRole("region", { name: "A number to understand" });
  await expect(metricSection.getByRole("link", { name: /October Sales Results/ })).toHaveAttribute(
    "href",
    /investor\.costco\.com/,
  );
  await expect(page.getByRole("region", { name: "One risk" }).getByRole("link")).toHaveAttribute("href", /sec\.gov/);

  // 4. Save is idempotent and shows "On your shortlist".
  await page.getByRole("button", { name: "Save to shortlist" }).click();
  const onShortlist = page.getByRole("button", { name: /On your shortlist/ });
  await expect(onShortlist).toBeVisible();
  await onShortlist.click(); // repeat save
  await expect(onShortlist).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /On your shortlist/ })).toBeVisible();
  await expect(page.getByTestId("shortlist-count")).toContainText("1");
  expect(await storedItems(page)).toHaveLength(1);

  // 5. Open the Shortlist: exactly one entry.
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Shortlist/ }).click();
  await expect(page).toHaveURL(/\/shortlist$/);
  await expect(page.getByTestId("shortlist-item")).toHaveCount(1);

  // 6. No prompts to write notes: a fresh save has no note fields at all.
  await expect(page.locator("textarea")).toHaveCount(0);
  await expect(page.getByText("Why am I interested?")).toHaveCount(0);

  // 7. A note saved before this pass stays readable and editable, and an edit survives an immediate reload.
  await page.evaluate((key) => {
    const data = JSON.parse(window.localStorage.getItem(key)!);
    data.items[0].why = "I shop there and the membership fee model is unusual.";
    window.localStorage.setItem(key, JSON.stringify(data));
  }, STORAGE_KEY);
  await page.reload();
  const note = page.getByTestId("note-why");
  await expect(note).toContainText("Why I was interested");
  await expect(note).toContainText("I shop there and the membership fee model is unusual.");
  await expect(page.getByTestId("note-check")).toHaveCount(0);
  await note.getByRole("button", { name: /^Edit/ }).click();
  const editor = page.getByLabel("Why I was interested");
  await expect(editor).toBeFocused();
  await editor.fill("Membership fees, edited.");
  await page.reload();
  await expect(page.getByTestId("note-why")).toContainText("Membership fees, edited.");
  await expect(page.getByTestId("shortlist-item")).toHaveCount(1);

  // 8. Reopen the brief from the Shortlist.
  await page.getByRole("link", { name: /Open the brief for Costco/ }).click();
  await expect(page).toHaveURL(/\/company\/COST$/);
  await expect(page.getByRole("button", { name: /On your shortlist/ })).toBeVisible();

  // 9. Remove Costco: the brief offers Save again and the Shortlist is empty, even after reload.
  await page.getByRole("button", { name: /Remove Costco/ }).click();
  await expect(page.getByRole("button", { name: "Save to shortlist" })).toBeVisible();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Shortlist/ }).click();
  await expect(page.getByTestId("shortlist-empty")).toBeVisible();
  await page.reload();
  await expect(page.getByTestId("shortlist-empty")).toBeVisible();
  expect(await storedItems(page)).toEqual([]);
  await page.getByRole("link", { name: "Browse companies on Explore" }).click();
  await expect(page.getByTestId("company-card")).toHaveCount(9);

  // 10. Direct URLs: lowercase ticker redirects; an unsupported ticker offers a way back.
  await page.goto("/company/cost");
  await expect(page).toHaveURL(/\/company\/COST$/);
  await page.goto("/company/XYZ");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("don’t have a brief");
  await page.getByRole("main").getByRole("link", { name: "Back to Explore" }).click();
  await expect(page.getByTestId("company-card")).toHaveCount(9);
});
