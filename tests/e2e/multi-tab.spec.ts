import { expect, test, type Page } from "./fixtures";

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

const WHY = "Why I was interested";
const CHECK = "What I wanted to check";
const item = (page: Page, ticker: string) => page.locator(`[data-testid="shortlist-item"][data-ticker="${ticker}"]`);
const noteText = (page: Page, ticker: string, field: "why" | "check") => item(page, ticker).getByTestId(`note-${field}`);

/** Opens an existing note for editing and returns its textarea. */
async function edit(page: Page, ticker: string, field: "why" | "check") {
  await noteText(page, ticker, field).getByRole("button", { name: /^Edit/ }).click();
  return item(page, ticker).getByLabel(field === "why" ? WHY : CHECK);
}

test.describe("Shortlist across two tabs", () => {
  test("existing notes edited in different tabs both survive", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Old why", check: "Old check" }]);
    await a.goto("/shortlist");
    const b = await context.newPage();
    await b.goto("/shortlist");

    await (await edit(a, "COST", "why")).fill("Edited in tab A");
    // Tab B opens its editor after tab A's edit and changes only the other note.
    await (await edit(b, "COST", "check")).fill("Edited in tab B");

    expect(await storedItems(a)).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Edited in tab A", check: "Edited in tab B" },
    ]);
    for (const page of [a, b]) {
      await page.reload();
      await expect(noteText(page, "COST", "why")).toContainText("Edited in tab A");
      await expect(noteText(page, "COST", "check")).toContainText("Edited in tab B");
    }
  });

  test("an open tab shows edits made in another tab without reloading", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Old why", check: "" }]);
    await a.goto("/shortlist");
    const b = await context.newPage();
    await b.goto("/shortlist");
    await (await edit(a, "COST", "why")).fill("Typed in A");
    await expect(noteText(b, "COST", "why")).toContainText("Typed in A");
  });

  test("saving and removing other companies in a stale tab keeps unrelated notes", async ({ context }) => {
    const a = await context.newPage();
    await seed(a, [
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Old Costco note", check: "" },
      { ticker: "AAPL", savedAt: "2026-11-02T00:00:00.000Z", why: "Apple note", check: "" },
    ]);
    const stale = await context.newPage();
    await stale.goto("/company/V"); // loaded before tab A's edit

    await a.goto("/shortlist");
    await (await edit(a, "COST", "why")).fill("Costco note from tab A");

    await stale.getByRole("button", { name: "Save to shortlist" }).click();
    await stale.goto("/company/AAPL");
    await stale.getByRole("button", { name: /Remove Apple/ }).click();

    expect(await storedItems(a)).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "Costco note from tab A", check: "" },
      { ticker: "V", savedAt: expect.any(String), why: "", check: "" },
    ]);
    await a.reload();
    await expect(noteText(a, "COST", "why")).toContainText("Costco note from tab A");
    await expect(a.getByTestId("shortlist-item")).toHaveCount(2);
  });
});
