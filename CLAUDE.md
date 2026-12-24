# MATCH Inc. website

Public website for **Make the Children Happy (MATCH) Inc.**, a children's organization in Liberia. Next.js on Vercel, content in project files. Approved plan: `docs/PLAN.md`. Every owner decision: `docs/DECISIONS.md` (IDs such as R3-24 refer to it).

## Rules that must not be broken

These protect children and MATCH's reputation. They apply in every session.

1. **Never invent facts about MATCH.** This covers address, phone, email, year established, registration, leaders, partners, projects, statistics, donation details, quotes and testimonials. Use a marked placeholder (`status: "placeholder"`, text in square brackets).
2. **Never publish a child's personal, medical or family details,** a precise location, or anything that marks a child as vulnerable.
3. **Public forms must not ask for** children's names, health information, case histories or home addresses. Do not build a case-submission, referral or counseling intake form.
4. **No donation function.** "Support Our Mission" is an inquiry only. No payment buttons, bank details or mobile money numbers.
5. **Keep the official mission, vision, goal and motto word for word** as stored in `content/settings.json` (MATCH-approved edits, R3-24). Change them only if the owner confirms MATCH approved a change.
6. **Do not alter people in photos.** Resizing, cropping, compressing and light colour correction are fine. No AI changes to faces or bodies, and no adding people or places.
7. **Never present sample illustrations as real MATCH work.** Keep the "Sample image" label until each one is replaced.
8. **Do not stretch, recolour or crop the logo,** or place it on a busy background.
9. **Every published number needs a reporting period and a source.** The current Our Impact figures are plainly fake dummy data with a "Sample data" label (R6-39b); never swap in realistic invented numbers.
10. **No secrets in the code or in Git.** Use environment variables (`.env.example` lists them).

Never add the two photos of an injured child in front of a fundraising banner (they show health details, a name and phone numbers), even if supplied.
Captions and alt text for photos with voter-registration shirts stay neutral and never mention voting (R4-26). Keep the ID cards in `two-women-village` blurred.

## Structure

- `src/app/`: pages (App Router). Static wherever possible.
- `src/components/`: `layout/` (header, menu, footer), `ui/` (shared pieces), then one folder per page area.
- `src/lib/content/`: **the content layer.** Pages get content only through `getSiteSettings()`, `getPrograms()`, `getProgram()`, and so on, and never read `content/` directly. Zod schemas in `schemas.ts` validate everything at build time.
- `content/*.json`: the content. Every item has `status`: `approved`, `placeholder` or `sample`.
- `src/content/images.ts`: the image registry. Content refers to images by ID. Illustrations are `sample`.
- `src/styles/tokens.css`: design tokens. Use them; don't hard-code colours or sizes.
- `src/lib/forms/`: the three forms. `definitions.ts` lists the fields (one list drives browser and server checks); `spam.ts`, `email.ts` (escaping), `deliver.ts` (FORM_DELIVERY). Server action: `src/app/actions/forms.ts`.
- `scripts/check-launch.ts`: the launch check.
- Decisions: owner answers in `docs/DECISIONS.md`; decisions made on the owner's behalf in `docs/AUTOPILOT-DECISIONS.md` (add new ones there).
- `brief/`, `mockup/`, `assets/`: handoff reference (git-ignored). The mock-up is the visual reference: match it, don't redesign.

## Design rules (from the approved mock-up)

- Full menu from 1160 px; Menu button below. Main layout change at 820 px.
- Content width 1312 px with 64 px side padding (20 px on phones). Mock-up containers measure width without padding; match that.
- Never white text on gold. White on green only at 24 px or larger, or bold at about 19 px or larger.
- Focus: 4 px gold outline, 3 px offset, plus a navy ring. Touch targets at least 44 px.
- Subtle motion only; respect reduced motion. No automatic carousels.

## Commands

```bash
npm run dev            # local development at http://localhost:3000
npm run build          # production build (fails on invalid content)
npm run typecheck      # TypeScript, strict
npm run lint           # ESLint
npm test               # unit tests (Vitest)
npm run test:e2e       # browser tests (Playwright; run npm run build first)
npm run check:launch   # lists every placeholder, sample and unapproved item; must pass before going live
```

## Environment

Variables are listed in `.env.example`. Pages are static, so changing a variable needs a redeploy. `SITE_MODE` defaults to `preview`: noindex meta tag, `X-Robots-Tag` header and `robots.txt` disallowing everything. Set `live` only after `check:launch` passes and the owner confirms MATCH's approval. Forms don't send email while `FORM_DELIVERY` is `none` (the default), and the page says so.

## Working notes

- Photos of children (`src/assets/photos/`) stay git-ignored while the GitHub repository is public. Remove that line from `.gitignore` only once GitHub shows the repository as private.
- Ask the owner before creating a Vercel project, deploying for the first time, or anything that costs money.
- Compare visual changes with the mock-up (`mockup/*.html`) at 1440, 1024, 768 and 390 px.
- Keep `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e` passing after every change.
