# MATCH Inc. website

The public website for **Make the Children Happy (MATCH) Inc.**, a children's organization in Liberia. First version: a working demo for MATCH to review, built to launch once MATCH supplies the missing content.

- Built with **Next.js 16** (App Router) and **TypeScript**, styled with CSS Modules and design tokens.
- Content lives in **`content/*.json`** and is checked automatically on every build.
- Hosted on **Vercel**. Pages are static; only the forms run server code.

Project rules (safeguarding, no invented facts, no donations) are in [`CLAUDE.md`](CLAUDE.md). Read them before changing anything.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Changes to code or content appear as you save.

**Photos:** the real photos in `src/assets/photos/` are not in Git while the GitHub repository is public (they show children). If they're missing, copy them from the handoff package's `assets/photos/` folder (all except `independence-day-program-tall.jpg`).

## Check and build

```bash
npm run typecheck      # TypeScript, strict
npm run lint           # code style and accessibility rules
npm test               # unit tests
npm run build          # production build; fails if any content is invalid
npm run test:e2e       # browser tests (builds must exist: run npm run build first)
npm run check:launch   # lists everything that must change before going public
```

`check:launch` is expected to fail during the demo: it lists placeholders, sample images and missing settings. It must pass before the site goes live.

## Deploy (Vercel)

1. The repository must be **private** on GitHub (photos of children).
2. In Vercel, **Add New → Project**, import the GitHub repository. Framework: Next.js (detected). No build settings to change.
3. Under **Settings → Environment Variables**, add the variables in [`.env.example`](.env.example). For the demo only `SITE_MODE=preview` is needed (it's also the default).
4. Deploy. Every branch pushed to GitHub gets its own preview address; the `main` branch is the shared demo link.
5. Changing an environment variable needs a redeploy (**Deployments → … → Redeploy**).

Going live (later): run `npm run check:launch` until it passes, get MATCH's written approval, connect MATCH's domain in Vercel, set `NEXT_PUBLIC_SITE_URL`, set up email sending (`FORM_DELIVERY` and the `FORM_TO_*` addresses), then set `SITE_MODE=live` and redeploy.

## Where things are

| Path | What |
|---|---|
| `content/` | All text, news, gallery items, team, impact data. See [`docs/EDITING-GUIDE.md`](docs/EDITING-GUIDE.md). |
| `src/content/images.ts` | The list of every image, with its description (alt text) and status. |
| `src/assets/` | Photos, sample drawings, logo, program icons. |
| `src/app/` | One folder per page. |
| `src/components/` | Header, footer, banners, cards, forms, gallery. |
| `src/lib/content/` | The content layer: pages read content only through these functions. |
| `src/lib/forms/` | Form fields, validation, spam checks, email building, delivery. |
| `src/styles/tokens.css` | Colours, type sizes, spacing (from the approved mock-up). |
| `scripts/check-launch.ts` | The launch check. |
| `tests/` | Unit tests (`unit/`) and browser tests (`e2e/`). |
| `docs/` | Plan, decisions, test report, content needed from MATCH, editing guide. |

## Documents

- [`docs/PLAN.md`](docs/PLAN.md): the approved plan
- [`docs/DECISIONS.md`](docs/DECISIONS.md): every question asked and the owner's answer
- [`docs/AUTOPILOT-DECISIONS.md`](docs/AUTOPILOT-DECISIONS.md): decisions made on the owner's behalf
- [`docs/TEST-REPORT.md`](docs/TEST-REPORT.md): what was tested and the results
- [`docs/CONTENT-NEEDED.md`](docs/CONTENT-NEEDED.md): what MATCH must supply, ready to send
- [`docs/EDITING-GUIDE.md`](docs/EDITING-GUIDE.md): how to add news, photos and team members

## Packages, services and costs

| Item | Version | Licence | Cost |
|---|---|---|---|
| Next.js, React, React DOM | 16.5.3, 19.3.1 | MIT | Free |
| Zod (content and form checks) | 4.6.7 | MIT | Free |
| Atkinson Hyperlegible Next (font, served from the site) | variable | SIL Open Font License 1.1 | Free |
| TypeScript, ESLint, Vitest, Playwright, axe-core (development only) | 6.0, 10, 5.1, 1.63, 4.14 | Apache-2.0 / MIT / MPL-2.0 | Free |
| Vercel Hobby (hosting) | – | Vercel terms: "personal or non-commercial use" | Free; Pro is US$20 per developer seat per month if needed |
| GitHub private repository | – | – | Free |
| Domain name | – | – | Not yet; typically US$10–20 a year |
| Email sending service | – | – | Not yet; free tiers exist for this volume |

Prices checked on 2026-12-24.
