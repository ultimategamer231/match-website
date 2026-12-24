# Plan: MATCH Inc. website, first version

Status: **draft, awaiting owner approval** (2026-12-24)
Decisions referenced as R1-1, A-12 and so on are in `docs/DECISIONS.md`.

---

## 1. Goal and scope

**Goal:** an open but unindexed, working demo of the MATCH website that the owner and MATCH can review and approve. Once MATCH supplies the missing content, the same site launches. Target: about 2027-01-24.

**Audience and main action:** donors and partners; send a partner inquiry (R2-7, R2-8).

### In this version

- All 13 mock-up pages as real pages, matching the mock-up at desktop, tablet and phone sizes: Home, About Us, Our Programs, five program pages (one shared template), Our Impact, News & Stories (list only), Gallery, Get Involved, Contact Us.
- A "page not found" page in the mock-up's style (R7-44).
- Working menu (full menu from 1160 px, Menu button below), news and gallery filters, gallery enlarge view (R7-46).
- Three forms (Contact, Volunteer, Partner) with browser and server checks and spam protection. They show a confirmation but **do not send email** yet, and the page says so (R5-32).
- All content (programs, news, gallery, team, impact, contact details, page text) in typed content files read only through content functions.
- Placeholders, sample images and sample data clearly marked. A `check:launch` command lists everything that must change before launch.
- Kept out of search engines (R6-39). No password (owner's decision).

### Not in this version, and why

| Item | Why | When |
|---|---|---|
| News article pages (`/news/[slug]`) | Owner's decision; no real posts yet (R3-20) | Next version |
| Staff editing (WordPress or another editing tool) | Owner's decision (R1-3/4); content layer is built so this can be added without changing pages | Next version |
| Real email sending | No recipient address or sending service yet (R5-31/32) | When MATCH supplies an address |
| Privacy and safeguarding policy pages | No approved text (R4-30) | When MATCH supplies it |
| Donation function | Forbidden until MATCH confirms its payment process (brief F-09) | Not planned |
| Search, analytics, custom domain, video | Not needed or not approved yet (R6-40, R6-41, R7-44, R7-46) | Later |

## 2. Decisions

| Decision | Chosen | Rejected alternatives |
|---|---|---|
| Platform | **Next.js on Vercel, content in project files** (R1-5) | WordPress behind Next.js (extra hosting before it's needed); hosted editing tool (decide with MATCH later; MATCH is open to it, R1-2); plain WordPress (not Vercel) |
| Styling | **CSS Modules + CSS custom properties for design tokens** | Tailwind: an extra build dependency, and the mock-up's values map more directly onto named tokens in plain CSS. Inline styles as in the mock-up: not maintainable |
| Content format | **JSON files in `content/`, validated with Zod at build time** | Markdown/YAML: an extra parser dependency for no gain while no article bodies exist. A database: not needed, and Vercel can't write files at run time |
| Images | **An image registry (`src/content/images.ts`) that statically imports every image**; content files refer to image IDs | Free paths in `public/`: no automatic sizes, and a typo would only show as a broken image at run time |
| Forms | **React Server Actions** with one shared Zod schema per form, used in the browser and on the server; a delivery adapter set by `FORM_DELIVERY` (`none` in this version) | A third-party form service: sends personal data elsewhere and costs money. CAPTCHA: only if hidden field + timing + rate limit isn't enough |
| Gallery enlarge view | **Native `<dialog>` element** | Lightbox library: unnecessary dependency |
| Hiding from search engines | `SITE_MODE` environment variable, default `preview`: `noindex` meta tag, `X-Robots-Tag: noindex, nofollow` header, `robots.txt` disallows all | Vercel deployment protection: not used, owner's decision (R6-39) |
| Function region | London (`lhr1`) for the form actions; pages are static and served from Vercel's network | US default: further from Liberia |

## 3. Technology

Versions checked with `npm view` on 2026-12-24. Exact versions are pinned in `package-lock.json` at set-up.

| Package | Version | Why | Licence |
|---|---|---|---|
| next | 16.5.x | Framework: pages, images, fonts, server actions | MIT |
| react, react-dom | 19.3.x | Required by Next.js | MIT |
| typescript | 7.1.x (fall back to the newest version Next.js accepts if 7.x fails) | Strict type checking | Apache-2.0 |
| zod | 4.6.x | Validates content at build time, and form input in the browser and on the server | MIT |
| sharp | 0.35.x | Image optimization at build time (Next.js uses it automatically) | Apache-2.0 |
| **Development only** | | | |
| eslint, eslint-config-next | 10.x, 16.5.x | Lint, including Next.js accessibility rules | MIT |
| vitest | 5.1.x | Unit tests: content layer, form schemas, filter logic, launch check | MIT |
| @testing-library/react | 16.3.x | Component tests for filters and forms | MIT |
| @playwright/test | 1.63.x (matches the browser installed here) | Browser tests at 4 widths, keyboard tests | Apache-2.0 |
| @axe-core/playwright | 4.14.x | Automated accessibility checks on every page | MPL-2.0 |

Lighthouse runs with `npx lighthouse` during testing and is not added as a dependency. No other packages are planned; any addition will be explained first.

Font: Atkinson Hyperlegible Next (variable font from `mockup/fonts/`, SIL Open Font License), loaded with `next/font/local`, so pages make no third-party requests.

## 4. Structure

```
src/
  app/
    layout.tsx               fonts, header, footer, skip link, robots meta
    page.tsx                 /
    about-us/page.tsx
    programs/page.tsx
    programs/[slug]/page.tsx five pages from one template (static)
    our-impact/page.tsx
    news/page.tsx
    gallery/page.tsx
    get-involved/page.tsx
    contact-us/page.tsx
    not-found.tsx
    robots.ts, sitemap.ts
    actions/forms.ts         server actions for the three forms
  components/
    layout/                  SiteHeader, MobileMenu, SiteFooter, SkipLink, Breadcrumbs
    ui/                      Button, Placeholder, SampleLabel, ArchImage, Section, CtaBand
    home/                    Hero, Welcome, ProgramCards
    programs/                ProgramRow, ProgramNav, FocusList
    news/                    NewsCard, NewsFilter
    gallery/                 GalleryGrid, GalleryFilter, GalleryDialog
    impact/                  ResultCard, ProjectCard, ReportList, CoverageMap
    forms/                   Field, ErrorSummary, ContactForm, VolunteerForm, PartnerForm
  content/images.ts          image registry (ID -> static import + alt text + status)
  lib/
    content/                 schemas.ts (Zod), loaders: getSiteSettings(), getPages(),
                             getPrograms(), getProgram(slug), getNewsPosts(), getGalleryItems(),
                             getTeam(), getImpact()
    forms/                   schemas.ts, spam.ts (honeypot, timing, rate limit), deliver.ts
    site-mode.ts
  styles/tokens.css, globals.css
content/                     settings.json, pages.json, programs.json, news.json,
                             gallery.json, team.json, impact.json
public/                      favicon, social image
scripts/check-launch.ts      npm run check:launch
tests/                       unit/ and e2e/
docs/                        PLAN, DECISIONS, TEST-REPORT, CONTENT-NEEDED, EDITING-GUIDE
CLAUDE.md, README.md, .env.example
```

The handoff folders (`brief/`, `mockup/`, `assets/`) stay as a reference. Images used by the site are copied, resized and optimized into `src/assets/`.

### Content types

Every item has `status`: `approved`, `placeholder` (awaiting MATCH) or `sample` (illustration or dummy data).

| Type | Fields |
|---|---|
| SiteSettings | name, short name, motto, mission, vision, goal (plus original wording, R3-24), contact fields (each with status), social links, policy links |
| PageText | per page: title, introduction, call-to-action text, SEO title and description |
| Program | slug, title, short title, icon, summary, card text, focus areas, "why this program", activities, banner image, gallery images, related news category, safeguarding note on/off |
| NewsPost | id, title, date, category, excerpt, image, status (no body yet) |
| GalleryItem | id, image, category, caption, date, status |
| TeamMember | name, role, bio, headshot, status |
| Impact | results (figure, measure, period, source), projects, coverage, reports |
| Image (registry) | id, file, alt text, kind (`photo` or `illustration`), status, consent note |

Validation rules include: every image has alt text; a `sample` image always shows the "Sample image" label; every result has a period and a source; categories come from fixed lists (brief 4.5 and 4.6).

## 5. Skills

| Milestone | Skill or tool | Use |
|---|---|---|
| 1–7 | Playwright + Chromium (built-in `run` skill for launching) | Compare with the mock-up at 1440, 1024, 768, 390 px; keyboard tests |
| 5, 7 | security-review | Forms, headers, secrets |
| 7 | code-review | Bug check before handover |
| 7 | Vercel connector, Vercel:optimize-performance | Project set-up, deployment, performance on the live demo |
| – | frontend-design | **Not used**: it encourages new design, and the mock-up is approved |

## 6. Milestones

Check-ins with the owner after milestones 2, 3, 4, 5 and 7 (R8-49). Each check-in: what's done, what to look at, what I need. Kept short (R8-48).

**How the owner looks at work in progress:** I'll ask before the first deployment (stage G rule). My proposal is to deploy at milestone 2, so every later check-in has a real link. Until then, screenshots.

**Blocker before milestone 1 can be committed:** the GitHub repository must be private (A-12). It still shows as public. Until it is, code is committed but images stay out of Git.

| # | Work | Files | How I check it | Done when |
|---|---|---|---|---|
| 1 | Set-up: Next.js, TypeScript strict, lint, tests; design tokens; font; header (with mobile menu), footer, skip link, breadcrumbs; `SITE_MODE` and noindex; content schemas and loaders; image registry; `CLAUDE.md` with project rules | `src/app/layout.tsx`, `src/components/layout/*`, `src/styles/*`, `src/lib/content/*`, `content/settings.json` | Header and footer side by side with the mock-up at 4 widths; menu by keyboard (open, Escape, focus); noindex header present; build and type check pass | A blank page with a pixel-matching header and footer, building cleanly |
| 2 | Home page: hero with arch, welcome and mission box, five program cards, latest news (3 newest posts automatically), CTA band with logo | `src/app/page.tsx`, `src/components/home/*`, `content/news.json`, `content/programs.json` | Mock-up comparison at 4 widths; hero image loads first; axe check | **Check-in: the owner approves the home page.** Sets the standard for the rest |
| 3 | About Us; Our Programs; the five program pages from one template | `about-us`, `programs`, `programs/[slug]` | Comparison at 4 widths; all five program cards and side navigation open the right page | Check-in |
| 4 | News & Stories (list, filter, empty-category message); Gallery (filter, enlarge dialog); Our Impact (dummy sample data, map, reports) | `news`, `gallery`, `our-impact` | Filters by mouse and keyboard; announcement of results; dialog traps focus, closes with Escape, returns focus | Check-in |
| 5 | Get Involved and Contact Us; three forms with errors beside fields, error summary, kept input; server checks; honeypot, timing check, rate limit; "not delivered yet" notice | `get-involved`, `contact-us`, `src/components/forms/*`, `src/lib/forms/*`, `src/app/actions/forms.ts` | Unit tests for each schema; browser tests with empty, wrong and correct input; with JavaScript turned off; with a simulated delivery failure | Check-in |
| 6 | Page not found; unique titles and descriptions; sitemap; social sharing image; security headers; `check:launch`; accessibility and performance pass | `not-found.tsx`, `robots.ts`, `sitemap.ts`, `next.config.ts`, `scripts/check-launch.ts` | axe on every page; Lighthouse (phone); 200% zoom; headers checked with curl | All checks in section 8 pass locally |
| 7 | Full test; Vercel project and deployment (with approval); test the deployed demo from a signed-out browser; handover documents | `docs/*`, `README.md`, `.env.example` | Section 8 on the live link | **Final check-in**; handover (build prompt section 15) |

## 7. Requirements (brief section 7)

| ID | Feature | Status | Reason |
|---|---|---|---|
| F-01 | Responsive navigation | This version | |
| F-02 | Hero section | This version | |
| F-03 | Program cards | This version | |
| F-04 | News publishing by editors | **Later** | No staff editing in v1 (R1-3/4). News is added by editing `content/news.json` (EDITING-GUIDE). Article pages also later (R3-20) |
| F-05 | Gallery by category, alt text | This version | Photos only; no video yet (R7-46) |
| F-06 | Contact form | This version, **partly** | Validates, blocks spam, confirms. Sending to an approved address is **blocked**: no address yet (R5-31) |
| F-07 | Volunteer form | This version, partly | As F-06 |
| F-08 | Partner inquiry | This version, partly | As F-06 |
| F-09 | Donation path | **Blocked** | MATCH has not confirmed a payment process. "Support Our Mission" is an inquiry only |
| F-10 | Search/SEO | This version, **partly** | Titles, descriptions, clean addresses and sitemap built; indexing stays off (`SITE_MODE=preview`) until launch. Organization structured data waits for verified details |
| F-11 | Analytics | **Later** | Needs MATCH's approval (R6-41) |
| F-12 | Accessibility | This version | Target WCAG 2.2 AA |
| F-13 | Security | This version, **partly** | HTTPS (Vercel), security headers, spam controls, no secrets in Git. Backups, roles and admin access depend on staff editing: later |
| F-14 | Social links | **Blocked** | No official profile URLs yet (placeholders) |

## 8. Testing

Results go in `docs/TEST-REPORT.md`, including anything I couldn't check.

- **Look:** every page compared with the mock-up at 1440, 1024, 768 and 390 px; no sideways scrolling, cut-off text or broken images.
- **Links:** every link checked automatically, including all five program cards.
- **Behaviour:** filters (including empty category), menu, gallery dialog, three forms (empty, wrong, correct, delivery failure, JavaScript off).
- **Accessibility:** axe on every page; keyboard-only run through the menu, filters, dialog and forms; one H1 per page and headings in order; 200% zoom; reduced-motion setting.
- **Quality:** type check, lint, production build; unit tests (content layer, schemas, filters, launch check); Lighthouse on a phone profile, aiming for 90+ in performance, accessibility and best practices (SEO loses points because of noindex, as expected); `npm audit`.
- **Truth and safeguarding:** official wording compared with DECISIONS.md (R3-24) word for word; no invented contact details, names or partners anywhere, including metadata; every sample image and sample figure labelled; no donation function; no sensitive form fields; noindex confirmed on the live link.

## 9. Deployment

- GitHub repository `ultimategamer231/match-website` (private, A-12), connected to a Vercel project on the owner's Hobby account (R6-37). Each branch gets its own preview address; `main` gives the shared demo link.
- **I'll ask before:** creating the Vercel project, the first deployment, and anything that costs money.
- Environment variables (documented in `.env.example`, values set in Vercel, separately for Preview and Production):
  - `SITE_MODE` = `preview` (default; `live` only after the launch check passes and MATCH approves)
  - `FORM_DELIVERY` = `none` (later, the name of the email service)
  - `FORM_TO_CONTACT`, `FORM_TO_VOLUNTEER`, `FORM_TO_PARTNER` (later)
  - `EMAIL_API_KEY` (later; secret)
- Protection: none, owner's decision (R6-39). Search engines blocked by the noindex tag, header and `robots.txt`. **Note:** anyone who has the link can see the demo.

## 10. Risks and open questions

| Risk or question | Effect | What I'll do |
|---|---|---|
| Repository still public | Photos of children would become public if committed | Commit no images until GitHub shows it as private |
| Demo has no password | Placeholder text and photos of children visible to anyone with the link; may be passed on | Noindex everywhere; dummy (not realistic) sample figures (R6-39b); remind at handover |
| Vercel Hobby terms ("personal or non-commercial use") | A charity site's status is unclear | Fine for the demo in my reading; MATCH decides before launch (R6-37) |
| Mission, vision and goal edits are approved by MATCH according to the owner | If MATCH didn't approve in writing, the site shows unofficial wording | Original kept in the content file; CONTENT-NEEDED asks MATCH to confirm in writing |
| Unapproved mock-up text marked as approved on the owner's word (R3-23) | Same | Listed in CONTENT-NEEDED for MATCH to confirm |
| Home photo is low resolution | Soft on large screens | Light sharpening; original requested |
| Rate limiting without a database is per server instance | Determined spammers can get round it | Honeypot and timing check do most of the work; Vercel Firewall rules or a store when sending is switched on |
| TypeScript 7 is new | Next.js may not accept it yet | Fall back to the newest supported version |
| Waiting on MATCH | Launch | Contact details, history, registration, values, leaders, results, projects, reports, communities, partners, captions, policies, social links, recipient email, domain, original home photo, vector logo (all in CONTENT-NEEDED) |

## 11. Running costs

Prices checked 2026-12-24 (vercel.com/pricing and Terms of Service).

| Item | Cost now | Later |
|---|---|---|
| Vercel Hobby | Free | Pro $20 per developer seat per month if MATCH or Vercel decides Hobby doesn't fit (viewer seats free) |
| GitHub private repository | Free | |
| Domain | Not needed | Typically $10–20 a year; price checked when MATCH chooses one |
| Email sending | Not needed | Several services have free tiers for this volume; checked when sending is switched on |
| Vercel Password Protection | Not used | $20 a month per project on Pro, if ever wanted |

Nothing in this plan costs money.
