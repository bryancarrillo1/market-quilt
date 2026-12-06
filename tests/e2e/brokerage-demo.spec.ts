import { expect, test, type Page } from "./fixtures";

/*
 * The mock brokerage: the discovery module inside a made-up brokerage shell.
 * Next keeps the previous route mounted (hidden) after client navigation, so
 * locators that could match both pages only count what's visible.
 */

const visible = (page: Page, testId: string) => page.locator(`[data-testid="${testId}"]:visible`);

/**
 * Fund investor with no ticker in mind: featured idea → why Costco and
 * Intuitive belong together → Intuitive's research → cited context → the
 * brokerage's stock page → watchlist → back, and keep browsing.
 */
async function brokerageFlow(page: Page) {
  await page.goto("/demo/brokerage");
  await expect(page.getByText("Mock brokerage demo.")).toBeVisible();
  await expect(page.getByTestId("demo-shell")).toBeVisible();
  await expect(page.getByTestId("portfolio-placeholder")).toContainText("no accounts or holdings");

  const discovery = page.getByTestId("discovery-module");
  await expect(discovery.getByRole("heading", { level: 2 })).toHaveText("How companies earn repeat revenue");
  const pair = discovery.getByTestId("featured-pair");
  await expect(pair.getByRole("heading")).toHaveText(/^Why Costco.* and Intuitive Surgical belong together$/);
  await expect(pair.locator('[data-ticker="COST"]')).toContainText("Membership fees");
  await expect(pair.locator('[data-ticker="ISRG"]')).toContainText("Supplies for every procedure");
  await expect(pair.locator('[data-ticker="ISRG"]')).toContainText("84%");
  // Each side of the pair carries its source.
  await expect(pair.locator('[data-ticker="COST"] .source a')).toHaveAttribute("href", /sec\.gov/);
  await expect(pair.getByTestId("shared-pattern")).toContainText("keep getting paid after the first sale");
  await expect(discovery.getByTestId("module-member")).toHaveCount(5);

  // Explore Intuitive from the pair.
  await pair.getByRole("link", { name: /Explore Intuitive Surgical/ }).click();
  await expect(page).toHaveURL(/\/demo\/brokerage\/company\/ISRG\?idea=repeat-revenue$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Intuitive Surgical");
  for (const panel of ["How it makes money", "One number", "What changed recently"]) {
    await expect(page.getByRole("region", { name: panel, exact: true })).toBeVisible();
  }
  await expect(visible(page, "idea-back-link")).toHaveText(/Back to Repeat revenue/);

  // Open the cited context.
  const context = visible(page, "cited-context");
  await context.getByText("Open the cited context").click();
  await expect(context.getByRole("heading", { name: "One risk" })).toBeVisible();
  await expect(context.locator(".source a").first()).toHaveAttribute("href", /^https:\/\/www\.sec\.gov\//);

  // Continue to the brokerage's own stock page.
  await visible(page, "stock-detail-link").first().click();
  await expect(page).toHaveURL(/\/demo\/brokerage\/stock\/ISRG\?idea=repeat-revenue$/);
  await expect(visible(page, "quote-placeholder")).toContainText("shows no prices");
  await expect(page.getByRole("button", { name: "Trade" })).toBeDisabled();
  const watch = visible(page, "watchlist-button");
  await watch.click();
  await expect(watch).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("demo-watchlist-count")).toHaveText(/1/);

  // Back to the research, then keep browsing the idea.
  await visible(page, "context-back-link").click();
  await expect(page).toHaveURL(/\/demo\/brokerage\/company\/ISRG\?idea=repeat-revenue$/);
  await visible(page, "demo-keep-browsing").getByRole("link", { name: /McDonald's/ }).click();
  await expect(page).toHaveURL(/\/demo\/brokerage\/company\/MCD\?idea=repeat-revenue$/);
  await expect(visible(page, "idea-back-link")).toHaveText(/Back to Repeat revenue/);

  // What a partner could count, for this tab only.
  await page.getByRole("navigation", { name: "Brokerage" }).getByRole("link", { name: "Discover" }).click();
  await expect(visible(page, "pilot-count-discovery_to_stock_detail")).toHaveText("1");
  await expect(visible(page, "pilot-count-watchlist_add")).toHaveText("1");
  await expect(visible(page, "pilot-count-discovery_company_open")).toHaveText("1");
}

test("brokerage demo: featured idea → company research → cited context → stock page → keep browsing", async ({ page }) => {
  await brokerageFlow(page);
  await page.getByRole("navigation", { name: "Brokerage" }).getByRole("link", { name: /Watchlist/ }).click();
  await expect(page.getByTestId("demo-watchlist-item")).toHaveText(/Intuitive Surgical/);
});

test("brokerage demo works at 375 px without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await brokerageFlow(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("the demo leaves out checklists, progress, question prompts, accounts and orders", async ({ page }) => {
  for (const path of ["/demo/brokerage", "/demo/brokerage/company/COST?idea=repeat-revenue", "/demo/brokerage/stock/COST"]) {
    await page.goto(path);
    for (const text of [/Use this question/i, /checklist/i, /progress/i, /Before you decide/i, /Buy|Sell/]) {
      await expect(page.getByRole("button", { name: text }), `${path} ${text}`).toHaveCount(0);
    }
    await expect(page.locator("textarea"), path).toHaveCount(0);
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first(), path).toBeAttached();
  }
});

test("other ideas are browsable inside the demo, and the standalone app is unchanged", async ({ page }) => {
  await page.goto("/demo/brokerage");
  await page.getByTestId("demo-idea-link").click();
  await expect(page).toHaveURL(/\/demo\/brokerage\/ideas\/behind-other-businesses$/);
  await expect(visible(page, "module-member")).toHaveCount(4);
  await expect(visible(page, "featured-pair")).toHaveCount(0);

  await page.getByRole("link", { name: "Open the standalone app" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  await expect(page.locator('[data-testid="idea-tile"]:visible')).toHaveCount(2);
});

test("unknown or unpublished tickers in the demo show not-found", async ({ page }) => {
  for (const path of ["/demo/brokerage/company/XYZ", "/demo/brokerage/stock/XYZ", "/demo/brokerage/ideas/nope"]) {
    await page.goto(path);
    await expect(page.getByTestId("stock-detail"), path).toHaveCount(0);
    await expect(page.getByTestId("discovery-module"), path).toHaveCount(0);
    // The demo layout and the not-found page each mark the page noindex.
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first(), path).toBeAttached();
    await expect(page.getByText(/don’t have|not found|couldn’t find/i).first(), path).toBeVisible();
  }
});
