import { describe, expect, it } from "vitest";
import { collectLaunchIssues } from "../../scripts/check-launch";

const readyEnv = {
  FORM_DELIVERY: "resend",
  FORM_TO_CONTACT: "a@example.org",
  FORM_TO_VOLUNTEER: "a@example.org",
  FORM_TO_PARTNER: "a@example.org",
  NEXT_PUBLIC_SITE_URL: "https://example.org",
};

describe("launch check", () => {
  it("fails while placeholders, samples and policies remain", () => {
    const issues = collectLaunchIssues(readyEnv);
    const areas = new Set(issues.map((i) => i.area));
    expect(areas).toContain("Waiting for MATCH");
    expect(areas).toContain("Sample images still in use");
    expect(areas).toContain("Policies");
    expect(issues.some((i) => i.what === "[Office address]")).toBe(true);
    expect(issues.some((i) => i.where.startsWith("content/impact.json"))).toBe(true);
  });

  it("flags forms that don't deliver and missing addresses", () => {
    const settings = collectLaunchIssues({}).filter((i) => i.area === "Settings").map((i) => i.where);
    expect(settings).toEqual(["FORM_DELIVERY", "FORM_TO_CONTACT", "FORM_TO_VOLUNTEER", "FORM_TO_PARTNER", "NEXT_PUBLIC_SITE_URL"]);
    expect(collectLaunchIssues(readyEnv).filter((i) => i.area === "Settings")).toEqual([]);
  });

  it("never flags MATCH's original wording kept for the record", () => {
    expect(collectLaunchIssues(readyEnv).some((i) => i.where.includes("original"))).toBe(false);
  });
});
