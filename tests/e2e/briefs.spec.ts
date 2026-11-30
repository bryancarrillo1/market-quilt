import { expect, test } from "@playwright/test";

/** Every brief in the six-company MVP opens by URL and shows complete, sourced sections. */
const BRIEFS = [
  { ticker: "AAPL", name: "Apple" },
  { ticker: "MSFT", name: "Microsoft" },
  { ticker: "COST", name: "Costco Wholesale" },
  { ticker: "WMT", name: "Walmart" },
  { ticker: "MA", name: "Mastercard" },
  { ticker: "V", name: "Visa" },
];

const SECTIONS = ["How it makes money", "A number to understand", "What changed", "One risk", "Your next question"];

for (const { ticker, name } of BRIEFS) {
  test(`${ticker} brief is complete and sourced`, async ({ page }) => {
    await page.goto(`/company/${ticker}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
    await expect(page.getByText("Last reviewed")).toBeVisible();
    await expect(page.getByText("Not yet verified")).toHaveCount(0);
    await expect(page.getByText("This brief is still being researched")).toHaveCount(0);

    for (const section of SECTIONS) {
      const region = page.getByRole("region", { name: section });
      await expect(region, section).toBeVisible();
      const sourceLinks = region.locator(".source a");
      expect(await sourceLinks.count(), `${section} source links`).toBeGreaterThanOrEqual(1);
      for (const href of await sourceLinks.evaluateAll((links) => links.map((a) => a.getAttribute("href")))) {
        expect(href, `${section} source link`).toMatch(/^https:\/\//);
      }
    }

    await expect(page.getByTestId("metric-headline")).not.toBeEmpty();
    await expect(page.getByTestId("metric-units")).not.toBeEmpty();
    await expect(page.getByTestId("metric-period")).not.toBeEmpty();
    await expect(page.getByRole("button", { name: /Use this question/ })).toHaveCount(2);
  });
}

test("Explore lists all six briefs as ready", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("company-card")).toHaveCount(6);
  await expect(page.getByText("Brief in progress")).toHaveCount(0);
});
