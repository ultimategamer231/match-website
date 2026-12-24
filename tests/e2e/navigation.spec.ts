import { expect, test } from "@playwright/test";

test.describe("main menu", () => {
  test("shows the full menu at 1160px and marks the current page", async ({ page }) => {
    await page.setViewportSize({ width: 1160, height: 800 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main menu" }).first();
    await expect(nav).toBeVisible();
    await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
  });

  test("opens and closes the phone menu with the keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Home");
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });

  test("starts with a skip link that moves focus to the main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });
});

test.describe("home page", () => {
  test("the five program cards open the right pages", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator('a[href^="/programs/"]').filter({ has: page.locator("img") });
    await expect(cards).toHaveCount(5);
    expect(await cards.evaluateAll((as) => as.map((a) => a.getAttribute("href")))).toEqual([
      "/programs/health-hygiene",
      "/programs/education-awareness",
      "/programs/trauma-healing",
      "/programs/psychosocial-counseling",
      "/programs/livelihood-skills",
    ]);
  });

  test("shows the official headline and the three newest posts", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Every Child Deserves Hope, Dignity and a Brighter Future.");
    await expect(page.locator("#news-heading ~ * article, section[aria-labelledby=news-heading] article")).toHaveCount(3);
  });
});
