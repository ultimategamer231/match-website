import { z } from "zod";
import { imageIds } from "@/content/images";

// No run-time code generation (blocked by the Content Security Policy).
z.config({ jitless: true });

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
  /** Crop point for the overview image (CSS object-position), from the mock-up. */
  overviewImageFocus: z.string().optional(),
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

const bannerSchema = z.object({
  title: z.string().min(1),
  intro: z.string().min(1),
  image: imageIdSchema.optional(),
  imageFocus: z.string().optional(),
});

export const aboutPageSchema = z.object({
  seo: seoSchema,
  banner: bannerSchema,
  story: z.object({
    heading: z.string().min(1),
    image: imageIdSchema,
    paragraphs: z.array(z.string().min(1)),
    history: fieldSchema,
    registration: fieldSchema,
  }),
  values: z.object({ heading: z.string().min(1), content: fieldSchema }),
  team: z.object({ heading: z.string().min(1) }),
  cta: ctaSchema,
});
export type AboutPage = z.infer<typeof aboutPageSchema>;

export const programsPageSchema = z.object({
  seo: seoSchema,
  banner: bannerSchema,
  moreLinkLabel: z.string().min(1),
  cta: ctaSchema,
});
export type ProgramsPage = z.infer<typeof programsPageSchema>;

/** Text shared by the five program pages. */
export const programPageSchema = z.object({
  whyHeading: z.string().min(1),
  focusHeading: z.string().min(1),
  activitiesHeading: z.string().min(1),
  navHeading: z.string().min(1),
  relatedHeading: z.string().min(1),
  safeguarding: z.object({ heading: z.string().min(1), text: z.string().min(1) }),
  cta: ctaSchema,
});
export type ProgramPage = z.infer<typeof programPageSchema>;

const simplePageSchema = z.object({ seo: seoSchema, banner: bannerSchema, cta: ctaSchema.optional() });
export type SimplePage = z.infer<typeof simplePageSchema>;

const thanksSchema = z.object({ delivered: z.string().min(1), notDelivered: z.string().min(1) });

export const formTextSchema = z.object({
  notDeliveredNotice: z.string().min(1),
  thankYouHeading: z.string().min(1),
  errorHeading: z.string().min(1),
  failed: z.string().min(1),
  tooFast: z.string().min(1),
  rateLimited: z.string().min(1),
  sendAnother: z.string().min(1),
  sending: z.string().min(1),
  thanks: z.object({ contact: thanksSchema, volunteer: thanksSchema, partner: thanksSchema }),
});
export type FormTextContent = z.infer<typeof formTextSchema>;

export const getInvolvedPageSchema = z.object({
  seo: seoSchema,
  banner: bannerSchema,
  volunteer: z.object({ heading: z.string().min(1), lead: z.string().min(1), text: z.string().min(1) }),
  partner: z.object({ heading: z.string().min(1), lead: z.string().min(1), image: imageIdSchema }),
  support: z.object({
    heading: z.string().min(1),
    lead: z.string().min(1),
    ways: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })).min(1),
    link: linkSchema,
  }),
});
export type GetInvolvedPage = z.infer<typeof getInvolvedPageSchema>;

export const contactPageSchema = z.object({
  seo: seoSchema,
  banner: bannerSchema,
  privacyNotice: z.object({ heading: z.string().min(1), text: z.string().min(1) }),
  reach: z.object({
    heading: z.string().min(1),
    labels: z.object({ address: z.string(), telephone: z.string(), email: z.string(), social: z.string() }),
    map: imageIdSchema,
    mapLabel: z.string().min(1),
  }),
});
export type ContactPage = z.infer<typeof contactPageSchema>;

export const pagesSchema = z.object({
  forms: formTextSchema,
  getInvolved: getInvolvedPageSchema,
  contact: contactPageSchema,
  news: simplePageSchema.extend({ cta: ctaSchema, emptyMessage: z.string().min(1) }),
  gallery: simplePageSchema.extend({ emptyMessage: z.string().min(1) }),
  impact: simplePageSchema.extend({
    cta: ctaSchema,
    headings: z.object({ results: z.string(), projects: z.string(), coverage: z.string(), reports: z.string() }),
  }),
  home: homePageSchema,
  about: aboutPageSchema,
  programs: programsPageSchema,
  program: programPageSchema,
});

export const teamMemberSchema = z.object({
  id: slug,
  name: fieldSchema,
  role: fieldSchema,
  bio: fieldSchema.optional(),
  headshot: imageIdSchema,
  status: statusSchema,
});
export type TeamMember = z.infer<typeof teamMemberSchema>;
export const teamSchema = z.array(teamMemberSchema);

export const galleryItemSchema = z.object({
  id: slug,
  image: imageIdSchema,
  category: galleryCategorySchema,
  caption: fieldSchema,
  /** ISO date, or null while MATCH has not supplied one. */
  date: z.iso.date().nullable(),
  /** Takes two columns on wide screens. */
  wide: z.boolean().default(false),
  focus: z.string().optional(),
  status: statusSchema,
});
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export const galleryItemsSchema = z.array(galleryItemSchema);

export const impactResultSchema = z.object({
  figure: z.string().min(1),
  measure: z.string().min(1),
  /** Every published number needs a reporting period and a source (brief 4.4). */
  period: z.string().min(1),
  source: z.string().min(1),
  status: statusSchema,
});

export const projectSchema = z.object({
  title: z.string().min(1),
  program: z.string().min(1),
  location: z.string().min(1),
  dates: z.string().min(1),
  objective: z.string().min(1),
  activities: z.string().min(1),
  results: z.string().min(1),
  image: imageIdSchema,
  imageFocus: z.string().optional(),
  status: statusSchema,
});

export const reportSchema = z.object({
  title: z.string().min(1),
  period: z.string().min(1),
  fileInfo: z.string().min(1),
  /** Path to the file once supplied, e.g. /reports/annual-2026.pdf */
  href: z.string().startsWith("/").optional(),
  status: statusSchema,
});

export const impactSchema = z.object({
  sampleNote: z.string().min(1),
  results: z.array(impactResultSchema),
  projects: z.array(projectSchema),
  coverage: z.object({ text: z.string().min(1), communities: fieldSchema, map: imageIdSchema, mapLabel: z.string().min(1) }),
  reports: z.array(reportSchema),
});
export type Impact = z.infer<typeof impactSchema>;
