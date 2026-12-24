/**
 * The content layer. Pages get content ONLY through these functions and never
 * read files in `content/` directly. Moving to WordPress or another editing tool
 * later means rewriting these functions, not the pages.
 *
 * Content is validated when the module loads, so a missing title or image
 * description fails the build with a clear message.
 */
import { z } from "zod";
import settingsData from "@content/settings.json";
import programsData from "@content/programs.json";
import { programsSchema, siteSettingsSchema, type Program, type SiteSettings } from "./schemas";

function parse<T extends z.ZodType>(schema: T, data: unknown, file: string): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Content error in content/${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

const settings = parse(siteSettingsSchema, settingsData, "settings.json");
const programs = parse(programsSchema, programsData, "programs.json");

export function getSiteSettings(): SiteSettings {
  return settings;
}

export function getPrograms(): Program[] {
  return programs;
}

export function getProgram(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export type { Program, SiteSettings };
