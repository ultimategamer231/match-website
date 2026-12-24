/**
 * npm run check:launch
 *
 * Lists everything that must change before the site goes public: placeholders,
 * sample images and data, unapproved text, missing policies and missing
 * settings. Exits with an error while anything is left. It must pass before
 * SITE_MODE is set to "live"; it does not need to pass for the preview.
 *
 * Plain Node (type stripping), no build step: run it anywhere.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export type Issue = { area: string; where: string; what: string };

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BRACKETS = /\[[^\]]{2,}\]/;

function walk(value: unknown, path: string, file: string, out: Issue[]): void {
  if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, `${path}[${i}]`, file, out));
    return;
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if (typeof obj.status === "string" && obj.status !== "approved") {
      const caption = obj.caption as { value?: string } | undefined;
      const label =
        typeof obj.image === "string" && caption
          ? `Caption, date and consent check for the photo "${obj.image}"`
          : ([obj.title, obj.value, obj.label, obj.figure, obj.id].find((x) => typeof x === "string") as string | undefined);
      out.push({
        area: obj.status === "sample" ? "Sample content (stands in for real content)" : "Waiting for MATCH",
        where: `${file} ${path}`,
        what: label ?? `item marked "${obj.status}"`,
      });
      return; // one entry per item is enough
    }
    for (const [k, v] of Object.entries(obj)) {
      if (k === "original") continue; // MATCH's original wording, kept for the record
      walk(v, path ? `${path}.${k}` : k, file, out);
    }
    return;
  }
  if (typeof value === "string" && BRACKETS.test(value)) {
    out.push({ area: "Waiting for MATCH", where: `${file} ${path}`, what: value });
  }
}

function imageStatuses(): Map<string, string> {
  const src = readFileSync(join(root, "src/content/images.ts"), "utf8");
  const map = new Map<string, string>();
  for (const m of src.matchAll(/^\s*"([a-z0-9-]+)": \{[^\n]*status: "(approved|placeholder|sample)"/gm)) map.set(m[1]!, m[2]!);
  return map;
}

export function collectLaunchIssues(env: Record<string, string | undefined> = process.env): Issue[] {
  const issues: Issue[] = [];
  const dir = join(root, "content");
  const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  const allText: string[] = [];
  for (const f of files) {
    const raw = readFileSync(join(dir, f), "utf8");
    allText.push(raw);
    walk(JSON.parse(raw), "", `content/${f}`, issues);
  }

  // Sample illustrations and placeholder images still used anywhere in the content.
  const used = allText.join("\n");
  for (const [id, status] of imageStatuses()) {
    if (status !== "approved" && used.includes(`"${id}"`)) {
      issues.push({ area: "Sample images still in use", where: "src/content/images.ts", what: id });
    }
  }

  const settings = JSON.parse(readFileSync(join(dir, "settings.json"), "utf8")) as { policies: { status: string; href?: string; label: string }[] };
  for (const p of settings.policies) {
    if (p.status !== "approved" || !p.href) issues.push({ area: "Policies", where: "content/settings.json policies", what: `${p.label}: needs MATCH's approved text and a page` });
  }

  const delivery = env.FORM_DELIVERY?.trim() || "none";
  if (delivery === "none" || delivery === "fail") issues.push({ area: "Settings", where: "FORM_DELIVERY", what: `is "${delivery}": forms must deliver messages to MATCH before launch` });
  for (const name of ["FORM_TO_CONTACT", "FORM_TO_VOLUNTEER", "FORM_TO_PARTNER"]) {
    if (!env[name]?.trim()) issues.push({ area: "Settings", where: name, what: "no recipient email address set" });
  }
  if (!env.NEXT_PUBLIC_SITE_URL?.trim()) issues.push({ area: "Settings", where: "NEXT_PUBLIC_SITE_URL", what: "MATCH's own web address is not set" });

  return issues;
}

function main(): void {
  const issues = collectLaunchIssues();
  if (issues.length === 0) {
    console.log("Launch check passed: no placeholders, samples or missing settings found.");
    console.log("Before going live, also confirm MATCH's written approval (CLAUDE.md), then set SITE_MODE=live.");
    return;
  }
  const byArea = new Map<string, Issue[]>();
  for (const i of issues) byArea.set(i.area, [...(byArea.get(i.area) ?? []), i]);
  console.log(`Launch check: ${issues.length} item(s) to resolve before the site can go public.\n`);
  for (const [area, list] of byArea) {
    console.log(`${area} (${list.length})`);
    for (const i of list) console.log(`  - ${i.what}\n      ${i.where}`);
    console.log("");
  }
  console.log("See docs/CONTENT-NEEDED.md for what MATCH needs to supply.");
  process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
