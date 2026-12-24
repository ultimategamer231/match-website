# Handover: first version

## The demo link

**Not deployed yet.** Two things are needed first:

1. Make the GitHub repository `ultimategamer231/match-website` **private** (it contains photos of children, which can't go into a public repository).
2. Give the go-ahead to create the Vercel project on your Hobby account and deploy.

Then the demo will be at an address like `https://match-website-<random>.vercel.app`. It's open to anyone with the link (your choice, R6-39) and hidden from search engines. Steps are in [`README.md`](../README.md#deploy-vercel).

## What's in this version

All 13 mock-up pages plus a "page not found" page:

- **Pages:** Home, About Us, Our Programs and the five program pages, Our Impact, News & Stories, Gallery, Get Involved, Contact Us.
- **Working parts:** the phone menu, news and gallery filters, a gallery enlarge view, and three checked forms (not delivering email yet).
- **Content:** kept in files and checked on every build, with clearly marked placeholders and samples.
- **Launch check:** one command lists everything still to replace.
- **Tested:** see [`TEST-REPORT.md`](TEST-REPORT.md).

## Documents

| File | For |
|---|---|
| [`README.md`](../README.md) | Running, building and deploying; packages, licences and costs |
| [`CLAUDE.md`](../CLAUDE.md) | Project rules and structure for later work |
| [`PLAN.md`](PLAN.md) | The approved plan |
| [`DECISIONS.md`](DECISIONS.md) | Every question and the owner's answer |
| [`AUTOPILOT-DECISIONS.md`](AUTOPILOT-DECISIONS.md) | Decisions made on the owner's behalf from milestone 4 on |
| [`TEST-REPORT.md`](TEST-REPORT.md) | Tests and results, including what wasn't tested |
| [`CONTENT-NEEDED.md`](CONTENT-NEEDED.md) | What MATCH must supply or confirm, ready to send |
| [`EDITING-GUIDE.md`](EDITING-GUIDE.md) | How to add a news story, photo, gallery item or team member |

## Left for the next version

| Item | Why it waited |
|---|---|
| News article pages (`/news/[slug]`), with author, body, share links and related stories | Owner's decision (R3-20); no real stories yet |
| Staff editing (brief F-04) | Owner's decision (R1-3/4) |
| Real email delivery for the three forms | No recipient address or service yet |
| Privacy policy and child safeguarding policy pages | No approved text |
| Video in the gallery | None supplied |
| Analytics | Needs MATCH's approval |
| Custom domain | MATCH has none yet |
| Donation function | Not planned; needs MATCH's payment arrangements first (brief F-09) |

## Recommended order

1. **Make the repository private and deploy the demo** (minutes). Then MATCH can review a real link.
2. **Send [`CONTENT-NEEDED.md`](CONTENT-NEEDED.md) to MATCH,** especially section 1 (written confirmations) and the contact details.
3. **Set up email delivery** once MATCH names the receiving address. I recommend a transactional email service with a free tier, sending from MATCH's own domain. That needs the domain first.
4. **Choose the editing system.** MATCH is open to non-WordPress options (R1-2). A hosted editing tool (for example Sanity, Contentful or Decap CMS on GitHub) is the lightest. WordPress "behind" the site keeps the brief's original choice but adds hosting and upkeep. The content layer is built so this changes only `src/lib/content/`, not the pages.
5. **Article pages** once MATCH has three or more real stories.
6. **Before launch:** fill everything `npm run check:launch` lists, get MATCH's written approval, decide on the Vercel plan, connect the domain, test on real phones and with a screen reader, then set `SITE_MODE=live`.

## Proposals for the brief's editing-system items

These only make sense once an editing system is chosen (step 4).

| Brief item | Proposal |
|---|---|
| Role-based accounts (section 11) | In the chosen editing tool: one **Administrator** (MATCH's technical or organizational lead), an **Editor** (Communications Officer: publishes), **Authors** (program staff: drafts only). No shared logins. |
| Publishing workflow | Drafts → Communications Officer checks wording, facts, consent and safeguarding → Editor publishes. Most hosted tools support draft/review states. |
| Backups and restore | Content and code are in Git, so every past version can be restored (GitHub history, Vercel "Instant Rollback" to any earlier deployment). With an editing tool: turn on its export or backup and document the restore steps. |
| Security and updates | Vercel provides HTTPS. Keep dependencies updated monthly (`npm outdated`, `npm audit`). Turn on two-factor sign-in for GitHub, Vercel and the editing tool. |
| Form submissions access | Messages go only to MATCH's chosen inbox; nothing is stored on the website (R5-34). Limit inbox access to authorized staff. |
| Staff training and admin guide | A one-hour session using [`EDITING-GUIDE.md`](EDITING-GUIDE.md), updated for the editing tool once chosen. |
