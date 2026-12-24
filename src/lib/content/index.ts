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
import newsData from "@content/news.json";
import pagesData from "@content/pages.json";
import teamData from "@content/team.json";
import galleryData from "@content/gallery.json";
import impactData from "@content/impact.json";
import {
  newsPostsSchema,
  pagesSchema,
  programsSchema,
  siteSettingsSchema,
  teamSchema,
  galleryItemsSchema,
  impactSchema,
  type GalleryItem,
  type Impact,
  type AboutPage,
  type HomePage,
  type NewsPost,
  type Program,
  type ProgramPage,
  type ProgramsPage,
  type SiteSettings,
  type TeamMember,
} from "./schemas";

function parse<T extends z.ZodType>(schema: T, data: unknown, file: string): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Content error in content/${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

const settings = parse(siteSettingsSchema, settingsData, "settings.json");
const programs = parse(programsSchema, programsData, "programs.json");
const news = parse(newsPostsSchema, newsData, "news.json");
const pages = parse(pagesSchema, pagesData, "pages.json");

const team = parse(teamSchema, teamData, "team.json");
const gallery = parse(galleryItemsSchema, galleryData, "gallery.json");
const impact = parse(impactSchema, impactData, "impact.json");

export function getFormText() {
  return pages.forms;
}

export function getGetInvolvedPage() {
  return pages.getInvolved;
}

export function getContactPage() {
  return pages.contact;
}

export function getNewsPage() {
  return pages.news;
}

export function getGalleryPage() {
  return pages.gallery;
}

export function getImpactPage() {
  return pages.impact;
}

export function getGalleryItems(): GalleryItem[] {
  return gallery;
}

export function getImpact(): Impact {
  return impact;
}

export function getHomePage(): HomePage {
  return pages.home;
}

export function getAboutPage(): AboutPage {
  return pages.about;
}

export function getProgramsPage(): ProgramsPage {
  return pages.programs;
}

export function getProgramPage(): ProgramPage {
  return pages.program;
}

export function getTeam(): TeamMember[] {
  return team;
}

export function getSiteSettings(): SiteSettings {
  return settings;
}

export function getPrograms(): Program[] {
  return programs;
}

export function getProgram(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

/**
 * News posts, newest first. Posts with a date come first (newest to oldest);
 * posts still waiting for a date keep their order in content/news.json.
 */
export function getNewsPosts(): NewsPost[] {
  const dated = news.filter((p) => p.date).sort((a, b) => (b.date! > a.date! ? 1 : b.date! < a.date! ? -1 : 0));
  const undated = news.filter((p) => !p.date);
  return [...dated, ...undated];
}

export function getLatestNews(count = 3): NewsPost[] {
  return getNewsPosts().slice(0, count);
}

/** Newest posts in one news category (used for "Related news" on program pages). */
export function getNewsByCategory(category: NewsPost["category"], count = 3): NewsPost[] {
  return getNewsPosts()
    .filter((p) => p.category === category)
    .slice(0, count);
}

export type { GalleryItem, Impact, AboutPage, HomePage, NewsPost, Program, ProgramPage, ProgramsPage, SiteSettings, TeamMember };
