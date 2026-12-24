import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { pages, widths } from "./pages";

for (const path of pages) {
  test.describe(`page ${path}`, () => {
    test("has no automatically detectable accessibility problems (WCAG 2.2 AA)", async ({ page }) => {
      await page.goto(path);
      // Cast: @axe-core/playwright is typed against a newer Playwright than the one pinned here (1.63).
      const results = await new AxeBuilder({ page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"] }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
    });

    test("has exactly one H1 and headings in order", async ({ page }) => {
      await page.goto(path);
      const levels = await page.$$eval("h1,h2,h3,h4,h5,h6", (els) => els.map((e) => Number(e.tagName[1])));
      expect(levels.filter((l) => l === 1)).toHaveLength(1);
      for (let i = 1; i < levels.length; i++) expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1);
    });

    test("is not indexable in preview mode", async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.headers()["x-robots-tag"]).toContain("noindex");
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    });

    for (const width of widths) {
      test(`has no sideways scrolling or broken images at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 500) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
          }
        });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        const broken = await page.$$eval("img", (imgs) =>
          imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src")),
        );
        expect(broken).toEqual([]);
      });
    }
  });
}

test("the robots.txt blocks all crawlers in preview mode", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(await res.text()).toContain("Disallow: /");
});
