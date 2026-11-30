import { expect, test, type Page } from "@playwright/test";

const STORAGE_KEY = "stock-research:shortlist:v1";
const QUESTION =
  "Are comparable sales growing because members shop more often, or because they spend more per visit?";

async function seed(page: Page, items: { ticker: string; savedAt: string; why: string; check: string }[]) {
  await page.goto("/");
  await page.evaluate(
    ([key, value]) => window.localStorage.setItem(key, value),
    [STORAGE_KEY, JSON.stringify({ version: 1, items })] as const,
  );
}

async function storedItems(page: Page) {
  return page.evaluate((key) => JSON.parse(window.localStorage.getItem(key) ?? "null")?.items, STORAGE_KEY);
}

async function useQuestionFromBrief(page: Page) {
  await page.goto("/company/COST");
  await page.getByRole("button", { name: /Use this question/ }).first().click();
  await expect(page).toHaveURL(/\/shortlist$/);
}

/** After the one-time jump: a reload and a normal visit keep the note but don't jump or confirm again. */
async function expectNoRepeatJump(page: Page, expectedCheck: string) {
  const check = page.getByLabel("What do I still need to check?");

  await page.reload();
  await expect(check).toHaveValue(expectedCheck);
  await expect(page.getByTestId("handoff-status")).toHaveCount(0);
  await expect(check).not.toBeFocused();

  await page.goto("/company/COST");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Shortlist/ }).click();
  await expect(page).toHaveURL(/\/shortlist$/);
  await expect(check).toHaveValue(expectedCheck);
  await expect(page.getByTestId("handoff-status")).toHaveCount(0);
  await expect(check).not.toBeFocused();
  await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
}

test.describe("Use this question", () => {
  test("unsaved company: saves it, fills the check note, jumps to it once", async ({ page }) => {
    await useQuestionFromBrief(page);

    const check = page.getByLabel("What do I still need to check?");
    await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
    await expect(check).toBeFocused();
    await expect(check).toHaveValue(QUESTION);
    await expect(page.getByLabel("Why am I interested?")).toHaveValue("");
    await expect(page.getByTestId("handoff-status")).toContainText("Added the question from the Costco Wholesale brief");
    expect(await storedItems(page)).toHaveLength(1);

    await expectNoRepeatJump(page, QUESTION);
  });

  test("saved company with an empty note: fills it and keeps the other note", async ({ page }) => {
    await seed(page, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "I shop there", check: "" }]);
    await useQuestionFromBrief(page);

    const check = page.getByLabel("What do I still need to check?");
    await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
    await expect(check).toBeFocused();
    await expect(check).toHaveValue(QUESTION);
    await expect(page.getByLabel("Why am I interested?")).toHaveValue("I shop there");
    await expect(page.getByTestId("handoff-status")).toContainText("Added the question");

    await expectNoRepeatJump(page, QUESTION);
  });

  test("saved company with an existing note: keeps it and says so", async ({ page }) => {
    await seed(page, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "W", check: "My own question" }]);
    await useQuestionFromBrief(page);

    const check = page.getByLabel("What do I still need to check?");
    await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
    await expect(check).toBeFocused();
    await expect(check).toHaveValue("My own question");
    await expect(page.getByLabel("Why am I interested?")).toHaveValue("W");
    await expect(page.getByTestId("handoff-status")).toHaveText(/Your existing note was kept\./);
    expect(await storedItems(page)).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "W", check: "My own question" },
    ]);

    await expectNoRepeatJump(page, "My own question");
  });

  test("works the same on another brief (Visa)", async ({ page }) => {
    const visaQuestion =
      "Are the incentives Visa pays banks and other clients taking a growing share of its revenue before incentives?";
    await seed(page, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "I shop there", check: "Mine" }]);
    await page.goto("/company/V");
    await page.getByRole("button", { name: /Use this question/ }).first().click();
    await expect(page).toHaveURL(/\/shortlist$/);

    const visaItem = page.locator('[data-testid="shortlist-item"][data-ticker="V"]');
    const check = visaItem.getByLabel("What do I still need to check?");
    await expect(page.getByTestId("shortlist-item")).toHaveCount(2);
    await expect(check).toBeFocused();
    await expect(check).toHaveValue(visaQuestion);
    await expect(page.getByTestId("handoff-status")).toContainText("Added the question from the Visa brief");

    // Costco's notes are untouched, and the Visa note survives a reload without jumping again.
    const stored = await storedItems(page);
    expect(stored.find((i: { ticker: string }) => i.ticker === "COST")).toMatchObject({ why: "I shop there", check: "Mine" });
    await page.reload();
    await expect(check).toHaveValue(visaQuestion);
    await expect(page.getByTestId("handoff-status")).toHaveCount(0);
    await expect(check).not.toBeFocused();
  });

  test("same tab: the confirmation clears after leaving, and a fresh use shows it again", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Main" });
    const check = page.getByLabel("What do I still need to check?");
    const why = page.getByLabel("Why am I interested?");

    // 1. Save Costco and write your own research note, using only in-app links.
    await page.goto("/");
    await page.locator('[data-ticker="COST"]').getByRole("link", { name: /Read the brief/ }).click();
    await page.getByRole("button", { name: "Save to shortlist" }).click();
    await page.getByRole("link", { name: "Add notes on your Shortlist" }).click();
    await expect(page).toHaveURL(/\/shortlist$/);
    await why.fill("I shop there");
    await check.fill("My own question");

    // 2. Open the brief and use its question: the existing note is kept and focused.
    await page.getByRole("link", { name: /Open the brief for Costco/ }).click();
    await expect(page).toHaveURL(/\/company\/COST$/);
    await page.getByRole("button", { name: /Use this question/ }).first().click();
    await expect(page).toHaveURL(/\/shortlist$/);
    await expect(check).toBeFocused();
    await expect(page.getByTestId("handoff-status")).toHaveText(/Your existing note was kept\./);

    // 3. Leave via "Open the brief", come back via the header: no banner, no focus, notes intact.
    await page.getByRole("link", { name: /Open the brief for Costco/ }).click();
    await expect(page).toHaveURL(/\/company\/COST$/);
    await nav.getByRole("link", { name: /Shortlist/ }).click();
    await expect(page).toHaveURL(/\/shortlist$/);
    await expect(why).toHaveValue("I shop there");
    await expect(check).toHaveValue("My own question");
    await expect(page.getByTestId("handoff-status")).toHaveCount(0);
    await expect(check).not.toBeFocused();

    // 4. A fresh "Use this question" still focuses the note and confirms again.
    await nav.getByRole("link", { name: "Explore" }).click();
    await page.locator('[data-ticker="COST"]').getByRole("link", { name: /Read the brief/ }).click();
    await page.getByRole("button", { name: /Use this question/ }).last().click();
    await expect(page).toHaveURL(/\/shortlist$/);
    await expect(check).toBeFocused();
    await expect(page.getByTestId("handoff-status")).toHaveText(/Your existing note was kept\./);
    await expect(check).toHaveValue("My own question");
    await expect(page.getByTestId("shortlist-item")).toHaveCount(1);
  });
});
