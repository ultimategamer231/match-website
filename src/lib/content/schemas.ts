import { z } from "zod";
import { imageIds } from "@/content/images";

/**
 * approved:    MATCH (or the owner on MATCH's behalf) has approved it.
 * placeholder: MATCH has not supplied it yet. Shown in a marked box.
 * sample:      illustration or dummy data that stands in. Always labelled.
 */
export const statusSchema = z.enum(["approved", "placeholder", "sample"]);
export type Status = z.infer<typeof statusSchema>;

export const imageIdSchema = z.enum(imageIds);

/** A piece of text that may still be waiting for MATCH. */
export const fieldSchema = z.object({
  value: z.string().min(1),
  status: statusSchema,
});
export type Field = z.infer<typeof fieldSchema>;

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "use lower-case words joined by hyphens");

export const newsCategories = [
  "Organizational News",
  "Health & Hygiene",
  "Education",
  "Community Engagement",
  "Child Development",
  "Training & Workshops",
  "Announcements",
] as const;
export const newsCategorySchema = z.enum(newsCategories);
export type NewsCategory = z.infer<typeof newsCategorySchema>;

export const galleryCategories = [
  "Health and Hygiene",
  "Education Awareness",
  "Trauma Healing and Social Services",
  "Psychosocial Support",
  "Livelihood and Skills Training",
  "Community Engagement",
  "Organizational Activities",
] as const;
export const galleryCategorySchema = z.enum(galleryCategories);
export type GalleryCategory = z.infer<typeof galleryCategorySchema>;

export const officialTextSchema = z.object({
  text: z.string().min(1),
  /** The wording MATCH originally supplied (brief section 2), kept for the record. */
  original: z.string().min(1),
  status: statusSchema,
});

export const navItemSchema = z.object({ label: z.string().min(1), href: z.string().startsWith("/") });

export const siteSettingsSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  tagline: z.string().min(1),
  motto: z.string().min(1),
  country: z.string().min(1),
  mission: officialTextSchema,
  vision: officialTextSchema,
  goal: officialTextSchema,
  contact: z.object({
    address: fieldSchema,
    telephone: fieldSchema,
    email: fieldSchema,
    social: fieldSchema,
  }),
  policies: z.array(z.object({ label: z.string().min(1), href: z.string().startsWith("/").optional(), status: statusSchema })),
  mainNav: z.array(navItemSchema).min(1),
  footerLinks: z.array(navItemSchema).min(1),
});
export type SiteSettings = z.infer<typeof siteSettingsSchema>;

export const programSchema = z.object({
  slug,
  title: z.string().min(1),
  icon: z.enum(["health-hygiene", "education-awareness", "trauma-healing", "psychosocial-counseling", "livelihood-skills"]),
  /** Short line on the home page card. */
  cardText: z.string().min(1),
  /** Introduction under the page title, also used on the overview page. */
  summary: z.string().min(1),
  why: z.string().min(1),
  focus: z.array(z.string().min(1)).min(1),
  activities: fieldSchema,
  overviewImage: imageIdSchema,
  bannerImage: imageIdSchema,
  activityImages: z.array(imageIdSchema),
  relatedImages: z.array(imageIdSchema).length(3),
  showSafeguardingNote: z.boolean(),
  galleryCategory: galleryCategorySchema,
  newsCategory: newsCategorySchema,
  seoDescription: z.string().min(1).max(170),
  status: statusSchema,
});
export type Program = z.infer<typeof programSchema>;
export const programsSchema = z.array(programSchema).length(5);

export const newsPostSchema = z.object({
  id: slug,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: newsCategorySchema,
  /** ISO date (YYYY-MM-DD), or null while MATCH has not supplied one. */
  date: z.iso.date().nullable(),
  image: imageIdSchema,
  status: statusSchema,
});
export type NewsPost = z.infer<typeof newsPostSchema>;
export const newsPostsSchema = z.array(newsPostSchema).superRefine((posts, ctx) => {
  const seen = new Set<string>();
  for (const p of posts) {
    if (seen.has(p.id)) ctx.addIssue({ code: "custom", message: `duplicate news id "${p.id}"` });
    seen.add(p.id);
  }
});

export const linkSchema = z.object({ label: z.string().min(1), href: z.string().startsWith("/") });

export const ctaSchema = z.object({
  heading: z.string().min(1),
  text: z.string().min(1),
  primary: linkSchema,
  secondary: linkSchema,
});
export type Cta = z.infer<typeof ctaSchema>;

const seoSchema = z.object({ title: z.string().min(1), description: z.string().min(1).max(170) });

export const homePageSchema = z.object({
  seo: seoSchema,
  hero: z.object({
    heading: z.string().min(1),
    text: z.string().min(1),
    image: imageIdSchema,
    buttons: z.array(linkSchema).length(3),
  }),
  welcome: z.object({
    headingLines: z.array(z.string().min(1)).min(1),
    approach: z.string().min(1),
    aboutLink: linkSchema,
  }),
  programs: z.object({ heading: z.string().min(1), link: linkSchema }),
  news: z.object({ heading: z.string().min(1), link: linkSchema }),
  cta: ctaSchema,
});
export type HomePage = z.infer<typeof homePageSchema>;

export const pagesSchema = z.object({ home: homePageSchema });
