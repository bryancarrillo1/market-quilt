import { expect, test, type Page } from "@playwright/test";

const STORAGE_KEY = "stock-research:shortlist:v1";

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

const note = (page: Page, ticker: string, label: string) =>
  page.locator(`[data-testid="shortlist-item"][data-ticker="${ticker}"]`).getByLabel(label);

test.describe("Shortlist across two tabs", () => {
  test("notes edited in different tabs both survive", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "", check: "" }]);
    await a.goto("/shortlist");
    const b = await context.newPage();
    await b.goto("/shortlist");

    await note(a, "COST", "Why am I interested?").fill("Edited in tab A");
    // Tab B has not reloaded since tab A's edit.
    await note(b, "COST", "What do I still need to check?").fill("Edited in tab B");

    expect(await storedItems(a)).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Edited in tab A", check: "Edited in tab B" },
    ]);
    for (const page of [a, b]) {
      await page.reload();
      await expect(note(page, "COST", "Why am I interested?")).toHaveValue("Edited in tab A");
      await expect(note(page, "COST", "What do I still need to check?")).toHaveValue("Edited in tab B");
    }
  });

  test("an open tab shows edits made in another tab without reloading", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "", check: "" }]);
    await a.goto("/shortlist");
    const b = await context.newPage();
    await b.goto("/shortlist");
    await note(a, "COST", "Why am I interested?").fill("Typed in A");
    await expect(note(b, "COST", "Why am I interested?")).toHaveValue("Typed in A");
  });

  test("saving and removing other companies in a stale tab keeps unrelated notes", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "", check: "" },
      { ticker: "AAPL", savedAt: "2026-11-02T00:00:00.000Z", why: "Apple note", check: "" },
    ]);
    const stale = await context.newPage();
    await stale.goto("/company/V"); // loaded before tab A's edit

    await a.goto("/shortlist");
    await note(a, "COST", "Why am I interested?").fill("Costco note from tab A");

    await stale.getByRole("button", { name: "Save to shortlist" }).click();
    await stale.goto("/company/AAPL");
    await stale.getByRole("button", { name: /Remove Apple/ }).click();

    expect(await storedItems(a)).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Costco note from tab A", check: "" },
      { ticker: "V", savedAt: expect.any(String), why: "", check: "" },
    ]);
    await a.reload();
    await expect(note(a, "COST", "Why am I interested?")).toHaveValue("Costco note from tab A");
    await expect(a.getByTestId("shortlist-item")).toHaveCount(2);
  });

  test("Use this question in a stale tab fills the note without erasing other tabs' edits", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "", check: "" }]);
    const stale = await context.newPage();
    await stale.goto("/company/COST");

    await a.goto("/shortlist");
    await note(a, "COST", "Why am I interested?").fill("Why from tab A");

    await stale.getByRole("button", { name: /Use this question/ }).first().click();
    await expect(stale).toHaveURL(/\/shortlist$/);
    const check = note(stale, "COST", "What do I still need to check?");
    await expect(check).toBeFocused();
    await expect(check).toHaveValue(/comparable sales growing/);
    await expect(note(stale, "COST", "Why am I interested?")).toHaveValue("Why from tab A");
    expect((await storedItems(a))[0]).toMatchObject({ why: "Why from tab A", check: expect.stringMatching(/comparable sales/) });
  });
});
