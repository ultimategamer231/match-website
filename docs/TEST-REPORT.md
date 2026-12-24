# Test report: first version

Date: 2026-12-24. Tested locally on a production build (`npm run build` then `next start`) in Chromium 1243 (Playwright 1.63). **The deployed Vercel demo has not been tested yet**, because it hasn't been deployed: the GitHub repository is still public, and the first deployment waits for the owner's go-ahead (see "Not done" below).

Commands: `npm run typecheck`, `npm run lint`, `npm test` (38 unit tests), `npm run test:e2e` (132 browser tests), Lighthouse 12 (mobile profile), `npm audit`.

## Summary

| Area | Result |
|---|---|
| Type check, lint, production build | Pass |
| Unit tests (content layer, schemas, filters, forms, spam checks, email escaping, launch check) | 38 / 38 pass |
| Browser tests (every page, 4 widths, menu, filters, gallery, forms, SEO, headers) | 132 / 132 pass |
| Automated accessibility (axe, WCAG 2.2 AA tags) on all 15 pages | No violations |
| Lighthouse mobile: performance / accessibility / best practices | 90–98 / 100 / 100 on all 10 page types |
| Dependencies with known problems (`npm audit`) | 0 |
| Secrets in Git | None (`.env.example` holds names only) |
| Launch check (`npm run check:launch`) | Fails as expected: 69 items to resolve before going public |

## Look and behaviour

- [x] **Every page compared with the mock-up at 1440, 1024, 768 and 390 px**, side by side in screenshots. Layout, spacing, colours and type match. Deliberate differences, all logged in `docs/AUTOPILOT-DECISIONS.md`:
  - footer links are 44 px tall instead of 36 px (touch-target rule);
  - forms show a "Preview: not delivered" note;
  - Our Impact shows "Sample data" labels and a note;
  - the featured news story is the newest one in the content;
  - gallery photos pack without gaps;
  - at 768 px the contact form keeps two columns, where the mock-up's collapsed by accident.
- [x] **No sideways scrolling or broken images** at 1440, 1024, 768 and 390 px on all 15 pages (automated: page width and image load checked after scrolling the whole page).
- [x] **Every link goes to the right place.** Menu and footer links, all five program cards (home), the five "More about this program" links (overview), the program side menu, and breadcrumbs. Unknown addresses return the 404 page.
- [x] **News and gallery filters work**: correct items, pressed state announced, result count announced to screen readers ("Showing 1 story in Education."), and an empty-category message (unit-tested; every category currently has at least one item).
- [x] **All three forms tested** with empty, wrong and correct input, and with a sending failure (a second test server with `FORM_DELIVERY=fail`). Also tested:
  - the spam trap and the minimum fill time;
  - a device clock 3 hours fast;
  - JavaScript turned off;
  - that the tick box stays ticked after a server reply;
  - that no form asks for children's details or money.

## Accessibility (target WCAG 2.2 AA)

- [x] **Keyboard:** skip link first and moves focus to the main content. Phone menu opens with Enter, Tab enters it, Escape closes it and returns focus to the button. Gallery dialog: focus moves to Close, arrow keys move between photos, Escape closes, and focus returns to the photo. Form error summary takes focus and its links jump to fields.
- [x] **Visible focus:** 4 px gold outline with a navy ring on every focusable element (checked visually on blue, white and gold backgrounds).
- [x] **One H1 per page, headings in order:** automated on all 15 pages.
- [x] **Automated check on every page:** axe-core with WCAG 2.0/2.1/2.2 A and AA rules, 0 violations. Lighthouse accessibility 100 on all page types.
- [x] **Manual check of menu, filters, dialog and forms:** done with the keyboard as above; labels, `aria-pressed`, `aria-expanded`, `aria-invalid` and `aria-describedby` checked in the browser tests.
- [x] **Text readable at 200% zoom:** 200% zoom on a 1280 px screen gives a 640 px layout. The 390 px tests (narrower than that) show no sideways scrolling or cut-off text.
- [x] **Reduced motion:** all transitions and animations are switched off when the visitor's device asks for reduced motion (global rule in `globals.css`). There are no carousels.
- [ ] **Screen reader run-through** with NVDA, VoiceOver or TalkBack: **not done** (no screen reader in this environment). Recommended before launch.
- Fixed from the mock-up:
  - the logo link's spoken name now contains its visible text (WCAG 2.5.3);
  - "More about this program" and "Read more" links name what they open;
  - the focus ring stays visible on gold.

## Quality

- [x] Type check, lint and production build pass.
- [x] Automated tests for forms, filters and the content layer (unit and browser).
- [x] **Lighthouse, mobile profile** (simulated mid-range phone on a slow 4G connection):

| Page | Performance | Accessibility | Best practices | SEO* | Largest paint | Blocking time | Layout shift |
|---|---|---|---|---|---|---|---|
| / | 93 | 100 | 100 | 69 | 3.2 s | 90 ms | 0 |
| /about-us | 93 | 100 | 100 | 69 | 3.0 s | 120 ms | 0 |
| /programs | 94 | 100 | 100 | 69 | 3.0 s | 90 ms | 0 |
| /programs/health-hygiene | 90 | 100 | 100 | 69 | 3.3 s | 160 ms | 0 |
| /programs/trauma-healing | 98 | 100 | 100 | 69 | 2.1 s | 110 ms | 0 |
| /our-impact | 98 | 100 | 100 | 69 | 2.1 s | 100 ms | 0 |
| /news | 97 | 100 | 100 | 69 | 2.2 s | 150 ms | 0 |
| /gallery | 92 | 100 | 100 | 69 | 3.0 s | 180 ms | 0 |
| /get-involved | 93 | 100 | 100 | 69 | 2.8 s | 190 ms | 0 |
| /contact-us | 91 | 100 | 100 | 69 | 3.0 s | 220 ms | 0 |

\* SEO loses points only because the demo is deliberately hidden from search engines (`noindex`), as expected. Scores vary by a few points between runs; Vercel's network will be faster than this local server.

- [x] **Unique title and description on each page** (automated), clean addresses, canonical links, sitemap (`/sitemap.xml`) and a social sharing image (`/og-image.png`). All ready for launch.
- [x] **Organization structured data left out** until MATCH's details are verified.
- [x] **Security headers** (automated check): Content Security Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS, no X-Powered-By. A browser test fails on any console error or Chrome "Issues" entry, including policy violations.
- [x] **No secrets in the repository; dependencies checked** (`npm audit`: 0 known problems).
- [x] **Code review** (bug-focused). Two problems found and fixed:
  - the spam timing check compared the visitor's clock with the server's;
  - React's form reset emptied the timing field and unticked the consent box.

  Tests added for both. A separate run of the security-review skill was not done; the code review covered the security of the forms.

## Safeguarding and truth

- [x] **Official wording compared with the PDF.** The motto, home headline, supporting text, welcome heading and closing call to action match the brief word for word (script check against the PDF text). The site uses the lightly edited mission, vision and goal that the owner says MATCH approved (R3-24). MATCH's original wording is kept in `content/settings.json`, and `docs/CONTENT-NEEDED.md` asks MATCH to confirm in writing.
- [x] **No invented facts, numbers, names or contact details**, including metadata and sample data:
  - contact details, history, leaders, results and captions are bracketed placeholders;
  - Our Impact figures are plainly fake ("000", "Example …") and labelled;
  - metadata descriptions contain only brief-approved statements.
- [x] **Every sample image labelled** (automated on the pages that use them, including the enlarged gallery view). Headshot outlines say "Photo to come".
- [x] **No donation function and no sensitive form fields** (automated checks on form labels and field definitions).
- [x] **Not indexable:** `noindex` meta tag, `X-Robots-Tag` header and `robots.txt` disallowing all, on every page (automated, locally).
- [ ] **Protected preview tested from a signed-out browser:** not applicable. The owner chose an open demo with no password (R6-39). Noindex has been checked locally but not yet on the deployed demo.
- Alt text and captions never mention voting (automated check on alt text). The ID cards in `two-women-village` remain blurred (the photo is unchanged).

## Not done, and why

| Item | Why | Next step |
|---|---|---|
| Deployment to Vercel and testing the live demo | The GitHub repository is still public, so the photos can't be committed and Vercel can't build from it. The first deployment also needs the owner's go-ahead. | Owner makes the repository private and says go. Then deploy, re-run the browser tests and Lighthouse against the live address, and check noindex there. |
| Screen-reader testing | No screen reader available here. | Test with NVDA (Windows) or TalkBack (Android) before launch. |
| Real email delivery | No recipient address or email service yet (R5-31/32). | Add a provider in `src/lib/forms/deliver.ts` and set the environment variables. |
| Testing on real phones | Simulated widths only. | Open the demo on two or three real Android phones on mobile data. |
