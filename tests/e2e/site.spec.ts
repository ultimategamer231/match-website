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

test("no page logs console errors (including blocked content)", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`${page.url()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`${page.url()}: ${e.message}`));
  // Chrome's Issues panel: catches policy violations that never reach the console.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Audits.enable");
  cdp.on("Audits.issueAdded", (e) => problems.push(`${page.url()}: browser issue ${e.issue.code}`));
  for (const path of pages) {
    await page.goto(path);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });
  }
  expect(problems).toEqual([]);
});

test("sends the security headers", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("unknown addresses show the page-not-found page with a 404 status", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

test("each page has a unique title, description and canonical address", async ({ page }) => {
  const seen = new Map<string, string>();
  for (const path of pages) {
    await page.goto(path);
    const title = await page.title();
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc?.length, path).toBeGreaterThan(40);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path === "/" ? "/?$" : path}$`));
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /og-image\.png$/);
    expect(seen.has(title), `${path} repeats the title of ${seen.get(title)}`).toBe(false);
    seen.set(title, path);
  }
});

test("the sitemap lists every page", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of pages) expect(xml).toContain(`${path === "/" ? "" : path}</loc>`);
});
