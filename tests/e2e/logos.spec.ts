import { LOGO_CDN, expect, test } from "./fixtures";

// Runs against the test build, which has a placeholder key (see package.json),
// with every logo request answered locally by the fixture.

test("cards and featured picks show logo tiles at their sizes, next to name and ticker", async ({ page }) => {
  await page.goto("/");

  const cards = page.getByTestId("company-card");
  await expect(cards).toHaveCount(9);
  for (const card of await cards.all()) {
    const ticker = await card.getAttribute("data-ticker");
    const logo = card.getByTestId("company-logo");
    const img = logo.locator("img");
    await expect(img).toHaveAttribute("src", new RegExp(`^https://img\\.logo\\.dev/ticker/${ticker}\\?`));
    await expect(img).toHaveAttribute("src", /fallback=404/);
    await expect(img).toHaveAttribute("loading", "lazy");
    await expect(img).toHaveAttribute("alt", "");
    expect((await logo.boundingBox())?.width).toBe(24);
    // Name and ticker stay visible beside the logo.
    await expect(card.locator(".card__title")).toBeVisible();
    await expect(card.locator(".ticker")).toHaveText(ticker!);
  }

  const picks = page.getByTestId("featured-company");
  await expect(picks).toHaveCount(2);
  for (const pick of await picks.all()) {
    const logo = pick.getByTestId("company-logo");
    expect((await logo.boundingBox())?.width).toBe(32);
    await expect(logo.locator("img")).toHaveAttribute("src", /size=32/);
  }

  await expect(page.getByRole("link", { name: "Logos provided by Logo.dev" })).toHaveAttribute(
    "href",
    "https://logo.dev",
  );
});

test("the brief header loads its 48px logo right away", async ({ page }) => {
  await page.goto("/company/COST");
  const logo = page.locator(".brief__identity").getByTestId("company-logo");
  expect((await logo.boundingBox())?.width).toBe(48);
  const img = logo.locator("img");
  await expect(img).toHaveAttribute("loading", "eager");
  await expect(img).toHaveAttribute("src", /size=48/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Costco Wholesale");
});

test("a logo the CDN can't find falls back to the company's initial in the same tile", async ({ page }) => {
  // Simulate Logo.dev's fallback=404 answer for Intuitive Surgical only.
  await page.route(LOGO_CDN, (route) =>
    route.request().url().includes("/ticker/ISRG?") ? route.fulfill({ status: 404, body: "" }) : route.fallback(),
  );
  await page.goto("/");

  const isrgCard = page.locator('[data-testid="company-card"][data-ticker="ISRG"]');
  const fallback = isrgCard.getByTestId("company-logo");
  await expect(fallback).toHaveAttribute("data-fallback", "true");
  await expect(fallback).toHaveText("I");
  await expect(fallback.locator("img")).toHaveCount(0);
  expect((await fallback.boundingBox())?.width).toBe(24);

  // The featured pick falls back too, at its own size; other logos are unaffected.
  const pick = page.locator('[data-testid="featured-company"][data-ticker="ISRG"]').getByTestId("company-logo");
  await expect(pick).toHaveText("I");
  expect((await pick.boundingBox())?.width).toBe(32);
  await expect(
    page.locator('[data-testid="company-card"][data-ticker="COST"]').getByTestId("company-logo").locator("img"),
  ).toBeVisible();
});

test("Keep Browsing, search results and the Shortlist use the same tile", async ({ page }) => {
  await page.goto("/company/COST?idea=repeat-revenue");
  const rows = page.getByTestId("keep-browsing-idea").locator(".keep-browsing__others li");
  await expect(rows.first().getByTestId("company-logo")).toBeVisible();
  expect((await rows.first().getByTestId("company-logo").boundingBox())?.width).toBe(24);

  await page.goto("/");
  await page.getByLabel("Search by company name or ticker").fill("visa");
  const result = page.getByTestId("search-results").getByTestId("company-card").first();
  await expect(result.getByTestId("company-logo")).toBeVisible();

  await page.goto("/company/V");
  await page.getByRole("button", { name: /save/i }).first().click();
  await page.goto("/shortlist");
  const item = page.getByTestId("shortlist-item").first();
  await expect(item.getByTestId("company-logo").locator("img")).toHaveAttribute("src", /\/ticker\/V\?/);
  await expect(item.getByRole("heading", { level: 2 })).toContainText("Visa");
});
