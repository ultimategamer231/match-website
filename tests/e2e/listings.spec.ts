import { expect, test } from "@playwright/test";

test.describe("news filter", () => {
  test("shows only the chosen category and announces the result", async ({ page }) => {
    await page.goto("/news");
    await expect(page.locator("article")).toHaveCount(7);
    await page.getByRole("button", { name: "Education" }).click();
    await expect(page.getByRole("button", { name: "Education" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toContainText("Education");
    await expect(page.getByRole("status")).toHaveText("Showing 1 story in Education.");
    await page.getByRole("button", { name: "All" }).click();
    await expect(page.locator("article")).toHaveCount(7);
  });

  test("the first story shown is the featured one with an H2", async ({ page }) => {
    await page.goto("/news");
    await expect(page.locator("article h2")).toHaveCount(1);
    await expect(page.locator("article h3")).toHaveCount(6);
  });

  test("news cards have no Read more links while there are no article pages", async ({ page }) => {
    await page.goto("/news");
    await expect(page.locator("article a")).toHaveCount(0);
  });
});

test.describe("gallery", () => {
  test("filters by category", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.locator("figure")).toHaveCount(12);
    await page.getByRole("button", { name: "Health and Hygiene" }).click();
    await expect(page.locator("figure")).toHaveCount(2);
    await expect(page.getByRole("status")).toHaveText("Showing 2 photos in Health and Hygiene.");
  });

  test("opens a larger view that works with the keyboard and returns focus", async ({ page }) => {
    await page.goto("/gallery");
    const opener = page.getByRole("button", { name: /open larger view/ }).first();
    await opener.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading")).toContainText("(1 of 12)");
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByRole("heading")).toContainText("(2 of 12)");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByRole("heading")).toContainText("(12 of 12)");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("the larger view of a sample illustration keeps its label", async ({ page }) => {
    await page.goto("/gallery");
    await page.getByRole("button", { name: /Sample illustration.*open larger view/ }).first().click();
    await expect(page.getByRole("dialog").getByText("Sample image")).toBeVisible();
  });

  test("has no video player while no videos are supplied", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.locator("video, iframe")).toHaveCount(0);
  });
});

test.describe("our impact", () => {
  test("labels every sample figure and project and explains them", async ({ page }) => {
    await page.goto("/our-impact");
    await expect(page.getByText("Sample data, not real MATCH results")).toHaveCount(5);
    await expect(page.getByText(/are sample data that show how this page will look/)).toBeVisible();
  });

  test("shows a period and a source for every figure", async ({ page }) => {
    await page.goto("/our-impact");
    const cards = page.locator('[data-status] >> text=/^Period:/');
    await expect(cards).toHaveCount(3);
    await expect(page.getByText(/Source:/)).toHaveCount(3);
  });
});
