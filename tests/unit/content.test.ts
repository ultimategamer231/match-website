import { describe, expect, it } from "vitest";
import { getProgram, getPrograms, getSiteSettings } from "@/lib/content";
import { programSchema, siteSettingsSchema } from "@/lib/content/schemas";
import { images } from "@/content/images";

describe("content layer", () => {
  it("has the five programs in brief order, each with a unique slug", () => {
    const programs = getPrograms();
    expect(programs.map((p) => p.slug)).toEqual([
      "health-hygiene",
      "education-awareness",
      "trauma-healing",
      "psychosocial-counseling",
      "livelihood-skills",
    ]);
  });

  it("finds a program by slug and returns undefined for an unknown one", () => {
    expect(getProgram("trauma-healing")?.title).toBe("Trauma Healing & Social Services");
    expect(getProgram("nope")).toBeUndefined();
  });

  it("keeps the motto word for word", () => {
    expect(getSiteSettings().motto).toBe("Making the Difference through Action");
  });

  it("keeps Contact Us as the last main-menu item", () => {
    expect(getSiteSettings().mainNav.at(-1)).toEqual({ label: "Contact Us", href: "/contact-us" });
  });

  it("rejects a program without a title, or with an unknown image", () => {
    const valid = getPrograms()[0];
    expect(programSchema.safeParse({ ...valid, title: "" }).success).toBe(false);
    expect(programSchema.safeParse({ ...valid, bannerImage: "not-an-image" }).success).toBe(false);
  });

  it("rejects a contact field without a status", () => {
    const s = structuredClone(getSiteSettings()) as Record<string, unknown>;
    (s.contact as Record<string, unknown>).email = { value: "[Email address]" };
    expect(siteSettingsSchema.safeParse(s).success).toBe(false);
  });
});

describe("image registry", () => {
  it("gives every meaningful image alt text", () => {
    for (const [id, img] of Object.entries(images)) {
      if (img.kind === "outline") continue; // decorative, explained by visible "Photo to come"
      expect(img.alt, id).not.toBe("");
    }
  });

  it("marks every illustration as a sample, and its alt text says so", () => {
    for (const [id, img] of Object.entries(images)) {
      if (img.kind !== "illustration") continue;
      expect(img.status, id).toBe("sample");
      expect(img.alt.startsWith("Sample illustration:"), id).toBe(true);
    }
  });

  it("never mentions voting or elections in alt text", () => {
    for (const img of Object.values(images)) expect(img.alt).not.toMatch(/vote|voter|election/i);
  });
});
