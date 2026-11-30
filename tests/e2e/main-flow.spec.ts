import { expect, test, type Page } from "@playwright/test";

const STORAGE_KEY = "stock-research:shortlist:v1";

async function storedItems(page: Page) {
  return page.evaluate((key) => {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw).items as { ticker: string; why: string; check: string }[]) : null;
  }, STORAGE_KEY);
}

test("Explore → Costco brief → save → notes survive an immediate reload → reopen → remove", async ({ page }) => {
  // Fresh browser context: localStorage starts empty.

  // 1. Explore: browse without a ticker.
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Find a company");
  const cards = page.getByTestId("company-card");
  await expect(cards).toHaveCount(6);
  for (const name of ["Technology", "Retail", "Payments"]) {
    const section = page.getByRole("region", { name });
    await expect(section).toBeVisible();
    await expect(section.locator(".category__description")).not.toBeEmpty();
  }
  // Costco is the ready brief; the other five are labelled as in progress.
  await expect(page.locator('[data-ticker="COST"]').getByText("Brief in progress")).toHaveCount(0);
  await expect(page.getByTestId("company-card").filter({ hasText: "Brief in progress" })).toHaveCount(5);

  // 2. Search is case-insensitive; zero results offer a reset.
  const search = page.getByLabel("Search by company name or ticker");
  await search.fill("COSTCO");
  await expect(cards).toHaveCount(1);
  await search.fill("zzz");
  await expect(page.getByTestId("no-results")).toBeVisible();
  await page.getByTestId("no-results").getByRole("button", { name: "Clear search and filters" }).click();
  await expect(cards).toHaveCount(6);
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

  // 6. Write both notes and reload immediately: no wait, no blur.
  const why = page.getByLabel("Why am I interested?");
  const check = page.getByLabel("What do I still need to check?");
  await why.fill("I shop there and the membership fee model is unusual.");
  await check.fill("Traffic vs. average ticket in the next quarterly report.");
  await page.reload();
  await expect(page.getByLabel("Why am I interested?")).toHaveValue(
    "I shop there and the membership fee model is unusual.",
  );
  await expect(page.getByLabel("What do I still need to check?")).toHaveValue(
    "Traffic vs. average ticket in the next quarterly report.",
  );
  await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
  await expect(page.getByText("Check what you already own")).toHaveCount(0);

  // 7. Reopen the brief from the Shortlist.
  await page.getByRole("link", { name: /Open the brief for Costco/ }).click();
  await expect(page).toHaveURL(/\/company\/COST$/);
  await expect(page.getByRole("button", { name: /On your shortlist/ })).toBeVisible();

  // 8. Remove Costco: the brief offers Save again and the Shortlist is empty, even after reload.
  await page.getByRole("button", { name: /Remove Costco/ }).click();
  await expect(page.getByRole("button", { name: "Save to shortlist" })).toBeVisible();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Shortlist/ }).click();
  await expect(page.getByTestId("shortlist-empty")).toBeVisible();
  await page.reload();
  await expect(page.getByTestId("shortlist-empty")).toBeVisible();
  expect(await storedItems(page)).toEqual([]);
  await page.getByRole("link", { name: "Browse companies on Explore" }).click();
  await expect(page.getByTestId("company-card")).toHaveCount(6);

  // 9. Direct URLs: lowercase ticker redirects; an unsupported ticker offers a way back.
  await page.goto("/company/cost");
  await expect(page).toHaveURL(/\/company\/COST$/);
  await page.goto("/company/XYZ");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("don’t have a brief");
  await page.getByRole("main").getByRole("link", { name: "Back to Explore" }).click();
  await expect(page.getByTestId("company-card")).toHaveCount(6);
});
