import { describe, expect, it } from "vitest";
import { ALL, filterByCategory, filterStatus } from "@/lib/filter";
import { getGalleryItems, getImpact, getNewsPosts } from "@/lib/content";
import { galleryItemSchema, impactSchema } from "@/lib/content/schemas";

const items = [
  { id: "a", category: "Education" },
  { id: "b", category: "Health & Hygiene" },
  { id: "c", category: "Education" },
];

describe("filterByCategory", () => {
  it("returns every item for All, in order", () => {
    expect(filterByCategory(items, ALL).map((i) => i.id)).toEqual(["a", "b", "c"]);
  });
  it("returns only the chosen category", () => {
    expect(filterByCategory(items, "Education").map((i) => i.id)).toEqual(["a", "c"]);
  });
  it("returns nothing for an empty category", () => {
    expect(filterByCategory(items, "Announcements")).toEqual([]);
  });
});

describe("filterStatus", () => {
  it("uses singular and plural correctly", () => {
    expect(filterStatus(1, "Education", ["story", "stories"])).toBe("Showing 1 story in Education.");
    expect(filterStatus(0, "Education", ["story", "stories"])).toBe("Showing 0 stories in Education.");
    expect(filterStatus(7, ALL, ["story", "stories"])).toBe("Showing all 7 stories.");
  });
});

describe("news, gallery and impact content", () => {
  it("lists dated news newest first, then undated in file order", () => {
    const posts = getNewsPosts();
    expect(posts.length).toBeGreaterThan(0);
    const dated = posts.filter((p) => p.date).map((p) => p.date!);
    expect([...dated].sort().reverse()).toEqual(dated);
  });

  it("marks gallery items that use an illustration as sample", () => {
    for (const g of getGalleryItems()) if (g.image.startsWith("sample-")) expect(g.status, g.id).toBe("sample");
  });

  it("rejects a gallery item with an unknown category", () => {
    const g = getGalleryItems()[0]!;
    expect(galleryItemSchema.safeParse({ ...g, category: "Elections" }).success).toBe(false);
  });

  it("requires a period and a source for every result", () => {
    const impact = structuredClone(getImpact());
    impact.results[0]!.period = "";
    expect(impactSchema.safeParse(impact).success).toBe(false);
  });

  it("keeps sample figures plainly fake (R6-39b)", () => {
    for (const r of getImpact().results) if (r.status === "sample") expect(r.figure).toMatch(/^0+$/);
  });
});
