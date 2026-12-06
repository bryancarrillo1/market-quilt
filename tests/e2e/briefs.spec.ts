import { expect, test } from "./fixtures";

/** Every published brief opens by URL and shows complete, sourced sections. */
const BRIEFS = [
  { ticker: "AAPL", name: "Apple" },
  { ticker: "MSFT", name: "Microsoft" },
  { ticker: "COST", name: "Costco Wholesale" },
  { ticker: "WMT", name: "Walmart" },
  { ticker: "MA", name: "Mastercard" },
  { ticker: "V", name: "Visa" },
  { ticker: "MCD", name: "McDonald" },
  { ticker: "ISRG", name: "Intuitive Surgical" },
  { ticker: "ADP", name: "ADP" },
];

/** The short version at the top, then the deeper sections below it. Every one keeps its source link. */
const SECTIONS = [
  "How it makes money",
  "One number",
  "What changed recently",
  "More on how it makes money",
  "A number to understand",
  "What changed",
  "One risk",
  "A question this brief leaves open",
];

for (const { ticker, name } of BRIEFS) {
  test(`${ticker} brief is complete and sourced`, async ({ page }) => {
    await page.goto(`/company/${ticker}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
    await expect(page.getByText("Last reviewed")).toBeVisible();
    await expect(page.getByText("Not yet verified")).toHaveCount(0);
    await expect(page.getByText("This brief is still being researched")).toHaveCount(0);

    for (const section of SECTIONS) {
      const region = page.getByRole("region", { name: section, exact: true });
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
    await expect(page.getByTestId("orient-period")).not.toBeEmpty();
    // Discovery pass: no prompts to save or answer a research question.
    await expect(page.getByRole("button", { name: /Use this question/ })).toHaveCount(0);
    await expect(page.getByText("Before you decide")).toHaveCount(0);
  });
}

test("Explore lists all nine briefs as ready", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("company-card")).toHaveCount(9);
  await expect(page.getByText("Brief in progress")).toHaveCount(0);
});
