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

test.describe("programs", () => {
  test("each overview row links to its program page", async ({ page }) => {
    await page.goto("/programs");
    const links = page.getByRole("link", { name: /^More about this program/ });
    await expect(links).toHaveCount(5);
    for (const [i, slug] of ["health-hygiene", "education-awareness", "trauma-healing", "psychosocial-counseling", "livelihood-skills"].entries()) {
      await expect(links.nth(i)).toHaveAttribute("href", `/programs/${slug}`);
    }
  });

  test("program pages mark the current program and Our Programs in the menu", async ({ page }) => {
    await page.goto("/programs/psychosocial-counseling");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Psychosocial Counseling");
    await expect(page.getByRole("navigation", { name: "Our five programs" }).getByRole("link", { name: "Psychosocial Counseling" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("navigation", { name: "Main menu" }).first().getByRole("link", { name: "Our Programs" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("heading", { name: "Protecting children" })).toBeVisible();
  });

  test("the safeguarding note shows only on the trauma and counseling pages", async ({ page }) => {
    for (const [slug, shown] of [["health-hygiene", false], ["trauma-healing", true], ["livelihood-skills", false]] as const) {
      await page.goto(`/programs/${slug}`);
      await expect(page.getByRole("heading", { name: "Protecting children" })).toHaveCount(shown ? 1 : 0);
    }
  });

  test("an unknown program address shows the not-found page", async ({ page }) => {
    const res = await page.goto("/programs/not-a-program");
    expect(res?.status()).toBe(404);
  });

  test("every sample illustration carries the Sample image label", async ({ page }) => {
    for (const path of ["/programs", "/programs/trauma-healing", "/about-us"]) {
      await page.goto(path);
      const samples = page.locator('[data-image-status="sample"]');
      const count = await samples.count();
      for (let i = 0; i < count; i++) await expect(samples.nth(i).getByText("Sample image")).toBeVisible();
    }
  });
});

test("About Us shows the official mission, vision and goal word for word", async ({ page }) => {
  await page.goto("/about-us");
  const settings = (await import("../../content/settings.json", { with: { type: "json" } })).default;
  for (const key of ["mission", "vision", "goal"] as const) await expect(page.getByText(settings[key].text, { exact: true })).toBeVisible();
});
