import { afterEach, describe, expect, it } from "vitest";
import { forms } from "@/lib/forms/definitions";
import { pickValues, validateForm } from "@/lib/forms/validate";
import { MIN_FILL_MS, isHoneypotFilled, isRateLimited, isTooFast, resetRateLimit } from "@/lib/forms/spam";
import { buildEmail, escapeHtml, headerSafe } from "@/lib/forms/email";
import { deliveryMode } from "@/lib/forms/deliver";

const contact = { fullName: "A Person", email: "a@example.com", phone: "", organization: "", subject: "Hi", message: "Hello", privacy: "on" };

describe("form validation", () => {
  it("accepts a correct contact form and trims values", () => {
    const r = validateForm("contact", { ...contact, fullName: "  A Person  " });
    expect(r.ok && r.data.fullName).toBe("A Person");
  });

  it("gives the required message for every empty required field", () => {
    const r = validateForm("contact", pickValues("contact", () => ""));
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(["email", "fullName", "message", "privacy", "subject"]);
      expect(r.errors.email).toBe("Enter your email address.");
    }
  });

  it("rejects a bad email, a bad phone and an over-long message", () => {
    const r = validateForm("contact", { ...contact, email: "nope", phone: "abc", message: "x".repeat(3001) });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "message", "phone"]);
  });

  it("rejects line breaks in single-line fields (email header injection)", () => {
    const r = validateForm("contact", { ...contact, subject: "Hi\r\nBcc: victim@example.com" });
    expect(r.ok).toBe(false);
  });

  it("requires the volunteer phone (R5-35) and a valid area", () => {
    const base = { fullName: "V", email: "v@example.com", phone: "", area: "Not an area", experience: "", availability: "", message: "m", consent: "on" };
    const r = validateForm("volunteer", base);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["area", "phone"]);
  });

  it("ignores fields that are not part of the form", () => {
    const values = pickValues("contact", (n) => (n === "childName" ? "x" : ""));
    expect(values).not.toHaveProperty("childName");
  });

  it("never asks for children's details, health information or money", () => {
    const all = Object.values(forms).flatMap((f) => f.fields.map((x) => `${x.name} ${x.label}`.toLowerCase()));
    for (const label of all) expect(label).not.toMatch(/child|health|case|home address|bank|card|mobile money|donat/);
  });
});

describe("spam checks", () => {
  afterEach(() => resetRateLimit());

  it("spots a filled honeypot", () => {
    expect(isHoneypotFilled("")).toBe(false);
    expect(isHoneypotFilled("http://spam")).toBe(true);
  });

  it("holds back forms sent too quickly, and skips the check without JavaScript", () => {
    const now = 1_000_000;
    expect(isTooFast(String(now - 500), now)).toBe(true);
    expect(isTooFast(String(now - MIN_FILL_MS - 1), now)).toBe(false);
    expect(isTooFast("", now)).toBe(false);
    expect(isTooFast(null, now)).toBe(false);
    expect(isTooFast("garbage", now)).toBe(true);
  });

  it("limits each address to five sends in ten minutes", () => {
    const now = 0;
    for (let i = 0; i < 5; i++) expect(isRateLimited("ip", now + i)).toBe(false);
    expect(isRateLimited("ip", now + 10)).toBe(true);
    expect(isRateLimited("other-ip", now + 10)).toBe(false);
    expect(isRateLimited("ip", now + 10 * 60 * 1000 + 20)).toBe(false);
  });
});

describe("notification email", () => {
  it("escapes HTML in every value", () => {
    expect(escapeHtml(`<script>"x"&'y'</script>`)).toBe("&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;");
    const email = buildEmail("contact", { ...contact, message: "<img src=x onerror=alert(1)>" });
    expect(email.html).not.toContain("<img");
    expect(email.html).toContain("&lt;img");
  });

  it("keeps subject and reply-to free of line breaks", () => {
    expect(headerSafe("Hi\r\nBcc: x@example.com")).toBe("Hi Bcc: x@example.com");
    const email = buildEmail("partner", { organizationName: "Org\nBcc: x", contactName: "", email: "a@b.co\r\n", phone: "", organizationType: "", area: "", message: "", consent: "on" });
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.replyTo).not.toMatch(/[\r\n]/);
  });

  it("delivery defaults to 'none' (accepted, not sent)", () => {
    expect(deliveryMode({})).toBe("none");
    expect(deliveryMode({ FORM_DELIVERY: "  " })).toBe("none");
  });
});
