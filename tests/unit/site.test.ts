import { describe, expect, it } from "vitest";
import { getSiteMode, isIndexable } from "@/lib/site-mode";
import { isCurrent } from "@/components/layout/MainNav";

describe("SITE_MODE", () => {
  it("defaults to preview (not indexable)", () => {
    expect(getSiteMode({})).toBe("preview");
    expect(isIndexable({})).toBe(false);
    expect(isIndexable({ SITE_MODE: "LIVE" })).toBe(false);
  });
  it("is indexable only when exactly 'live'", () => {
    expect(isIndexable({ SITE_MODE: "live" })).toBe(true);
  });
});

describe("current menu item", () => {
  it("marks Home only on the home page", () => {
    expect(isCurrent("/", "/")).toBe(true);
    expect(isCurrent("/about-us", "/")).toBe(false);
  });
  it("marks Our Programs on program detail pages", () => {
    expect(isCurrent("/programs/health-hygiene", "/programs")).toBe(true);
    expect(isCurrent("/programs-old", "/programs")).toBe(false);
  });
});
