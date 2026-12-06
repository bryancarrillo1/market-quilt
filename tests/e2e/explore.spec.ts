import { expect, test, type Page } from "./fixtures";

const STORAGE_KEY = "stock-research:shortlist:v1";

/*
 * Next keeps the previous route mounted (hidden) after client navigation, so
 * locators that could match both pages only count what's visible.
 */
const visibleCards = (page: Page) => page.locator('[data-testid="company-card"]:visible');
const visibleCard = (page: Page, ticker: string) =>
  page.locator(`[data-testid="company-card"][data-ticker="${ticker}"]:visible`);

async function inViewport(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.top < window.innerHeight && r.left >= 0 && r.right <= window.innerWidth;
    }),
  );
}

/**
 * The main discovery path, with no ticker in mind: choose an idea → see how
 * companies fit it in different ways → open a brief → go back to the idea →
 * open another company from it.
 */
async function discoveryFlow(page: Page) {
  await page.goto("/");
  const idea = page.locator('[data-testid="idea-tile"][data-theme="repeat-revenue"]');
  await expect(idea).toContainText("Repeat revenue");
  // The featured theme leads with two real companies and what they share.
  await expect(idea.getByTestId("idea-shared")).toContainText("a surgical-robot maker look unrelated");
  await expect(idea.getByTestId("featured-company")).toHaveCount(2);
  await expect(idea.locator('[data-testid="featured-company"][data-ticker="COST"]')).toContainText("Membership fees");
  await expect(idea.locator('[data-testid="featured-company"][data-ticker="ISRG"]')).toContainText(
    "Supplies for every procedure",
  );
  await idea.getByTestId("idea-link").click();

  await expect(page).toHaveURL(/\/themes\/repeat-revenue$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Companies that get paid again and again");
  // At a glance: at least two different ways of fitting the idea, each naming its companies.
  const glance = page.getByTestId("at-a-glance");
  await expect(glance.getByText("Membership fees")).toBeVisible();
  await expect(glance.getByText("Supplies for every procedure")).toBeVisible();
  const mechanisms = await visibleCards(page).getByTestId("card-mechanism").allInnerTexts();
  expect(new Set(mechanisms).size).toBeGreaterThanOrEqual(2);
  await expect(visibleCard(page, "COST").getByTestId("card-mechanism")).toHaveText("Membership fees");
  await expect(visibleCard(page, "ISRG").getByTestId("card-fit")).toContainText("84%");

  // Open Intuitive's brief from its card: the short version leads.
  await visibleCard(page, "ISRG").getByRole("link", { name: /Read the brief/ }).click();
  await expect(page).toHaveURL(/\/company\/ISRG\?idea=repeat-revenue$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Intuitive Surgical");
  for (const panel of ["How it makes money", "One number", "What changed recently"]) {
    await expect(page.getByRole("region", { name: panel, exact: true })).toBeVisible();
  }
  await expect(page.getByTestId("orient-period")).toContainText("September 30, 2026");

  // Keep browsing: the other companies in this idea, each with how it fits.
  const keep = page.locator('[data-testid="keep-browsing-idea"]:visible');
  await expect(keep).toContainText("Supplies for every procedure");
  await expect(keep.getByRole("link", { name: /McDonald's/ })).toBeVisible();

  // Back to the idea, then on to another member.
  const back = page.locator('[data-testid="idea-back-link"]:visible');
  await expect(back).toHaveText(/Back to Repeat revenue/);
  await back.click();
  await expect(page).toHaveURL(/\/themes\/repeat-revenue$/);
  await visibleCard(page, "MCD").getByRole("link", { name: /Read the brief/ }).click();
  await expect(page).toHaveURL(/\/company\/MCD\?idea=repeat-revenue$/);
  await expect(page.locator('[data-testid="idea-back-link"]:visible')).toHaveText(/Back to Repeat revenue/);
}

test("discovery with no ticker: idea → different fits → brief → back to the idea → another company", async ({
  page,
}) => {
  await discoveryFlow(page);
});

test.describe("on a phone (375 × 667)", () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test("the same discovery flow works", async ({ page }) => {
    await discoveryFlow(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });

  test("search, sectors and the lead theme all start in the first screen", async ({ page }) => {
    await page.goto("/");
    // Phones skip the jump row: the content it points to is already on screen.
    await expect(page.getByRole("navigation", { name: "Ways to browse" })).toBeHidden();
    expect(await inViewport(page, 'input[type="search"]')).toEqual([true]);
    expect((await inViewport(page, '[data-testid="sector-link"]'))[0]).toBe(true);
    expect((await inViewport(page, '[data-testid="idea-link"]'))[0]).toBe(true);
    expect(await inViewport(page, '[data-testid="idea-shared"]')).toEqual([true]);

    // The sector row scrolls sideways without widening the page.
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});

test("a brief opened directly links back to Explore and still offers its ideas", async ({ page }) => {
  await page.goto("/company/V");
  await expect(page.getByRole("main").getByRole("link", { name: "Back to Explore" })).toBeVisible();
  await expect(page.getByTestId("idea-back-link")).toHaveCount(0);
  const keep = page.getByTestId("keep-browsing-idea");
  await expect(keep).toContainText("Paid by banks");
  await expect(keep.getByRole("link", { name: /Mastercard/ })).toHaveAttribute("href", /\/company\/MA\?idea=behind-other-businesses/);
  // An idea the company isn't in doesn't produce a back link.
  await page.goto("/company/V?idea=repeat-revenue");
  await expect(page.getByTestId("idea-back-link")).toHaveCount(0);
});

test("the behind-other-businesses page says plainly where two companies work the same way", async ({ page }) => {
  await page.goto("/themes/behind-other-businesses");
  const glance = page.getByTestId("at-a-glance");
  await expect(glance.getByText("Paid by banks")).toBeVisible();
  await expect(glance.getByText("Paid by employers")).toBeVisible();
  await expect(page.getByText("Visa and Mastercard are paid by banks in similar ways")).toBeVisible();
  await expect(page.getByText("Question to research")).toHaveCount(0);
});

test("a sector button opens the sector page, with counts and a way back", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Browse by sector" }).getByRole("link", { name: /^Financials/ }).click();
  await expect(page).toHaveURL(/\/sectors\/financials$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Financials");
  await expect(page.getByText("2 companies covered so far")).toBeVisible();
  await expect(visibleCards(page)).toHaveCount(2);
  await expect(
    page.getByRole("navigation", { name: "Browse by sector" }).getByRole("link", { name: /^Financials/ }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Explore" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await visibleCard(page, "V").getByRole("link", { name: /Read the brief/ }).click();
  await page.locator(".crumbs").getByRole("link", { name: "Financials" }).click();
  await expect(page).toHaveURL(/\/sectors\/financials$/);
});

test.describe("global search", () => {
  const results = (page: Page) =>
    page
      .getByTestId("search-results")
      .getByTestId("company-card")
      .evaluateAll((els) => els.map((e) => e.getAttribute("data-ticker")));

  test("ranks exact ticker matches first and searches every company from any page", async ({ page }) => {
    await page.goto("/themes/repeat-revenue");
    const search = page.getByLabel("Search by company name or ticker");
    await search.fill("ma");
    await expect(page.getByTestId("search-results")).toBeVisible();
    expect(await results(page)).toEqual(["MA", "WMT"]);
    await search.fill("V");
    expect(await results(page)).toEqual(["V"]);
    await search.fill("$cost");
    expect((await results(page))[0]).toBe("COST");
    await expect(page.getByRole("status").filter({ hasText: "across all 9 companies" })).toBeVisible();

    await page.getByRole("button", { name: /Clear search/ }).click();
    await expect(page.getByTestId("search-results")).toHaveCount(0);
    await expect(page.getByTestId("at-a-glance")).toBeVisible();
    await expect(search).toBeFocused();
  });

  test("zero results say how many companies are covered and offer a reset", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("Search by company name or ticker").fill("tesla");
    await expect(page.getByTestId("no-results")).toContainText("We cover 9 companies so far");
    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(visibleCards(page)).toHaveCount(9);
  });
});

test("unknown sectors, ideas and tickers show not-found with a way back", async ({ page }) => {
  // Unlisted params stream the static shell first, so Next keeps status 200 and
  // marks the not-found page noindex (documented Next 16 behaviour).
  for (const path of ["/sectors/energy", "/sectors/nope", "/themes/nope"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: "Back to Explore" }), path).toBeVisible();
    await expect(page.locator('meta[name="robots"][content*="noindex"]'), path).toHaveCount(1);
    await expect(page.getByTestId("company-card"), path).toHaveCount(0);
  }
  await page.goto("/company/XYZ");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("don’t have a brief");
  await expect(page.getByText("covers 9 companies")).toBeVisible();
});

test("production shows no drafts on any Explore page", async ({ page }) => {
  for (const path of ["/", "/sectors/health-care", "/themes/repeat-revenue", "/themes/behind-other-businesses"]) {
    await page.goto(path);
    await expect(page.getByText("Brief in progress"), path).toHaveCount(0);
  }
});

test("saved entries for companies that aren't published stay stored, hidden and untouched", async ({ page }) => {
  const hidden = { ticker: "ZZZZ", savedAt: "2026-10-01T00:00:00.000Z", why: "Old note", check: "Keep me" };
  await page.goto("/");
  await page.evaluate(
    ([key, value]) => window.localStorage.setItem(key, value),
    [
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        items: [hidden, { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Membership", check: "" }],
      }),
    ] as const,
  );
  await page.goto("/shortlist");
  await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
  await expect(page.getByTestId("shortlist-count")).toContainText("1");
  await page.getByTestId("note-why").getByRole("button", { name: /^Edit/ }).click();
  await page.getByLabel("Why I was interested").fill("Membership model");

  const stored = await page.evaluate((key) => JSON.parse(window.localStorage.getItem(key) ?? "null").items, STORAGE_KEY);
  expect(stored).toEqual([hidden, { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Membership model", check: "" }]);
});

test("smooth jumps respect a reduced-motion preference", async ({ page }) => {
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("smooth");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
});
