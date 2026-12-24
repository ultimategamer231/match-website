# Decisions made on the owner's behalf

On 2026-12-24, after approving milestones 1 to 3, the owner said: "I trust your design skills, can you work on autopilot, make sure to do the recommended standard designs, if you make any decision on my behalf, you can put them in an md file."

So from milestone 4 on, Claude Code builds without check-ins and records every decision it makes for the owner here. Each entry says what was decided, why, and how to undo it.

**Still asked first, despite autopilot:** creating the Vercel project, the first deployment, anything that costs money, and committing photos of children while the GitHub repository is public. These affect things outside the project, so they need an explicit yes.

**Never changed by autopilot:** the rules in `CLAUDE.md` (no invented facts, no donations, no sensitive form fields, official wording, sample labels, no altered photos).

| # | Area | Decision | Why | How to undo |
|---|---|---|---|---|
| AP-1 | Milestone 3 | Treated milestone 3 (About Us, Programs, five program pages) as approved. | Owner's autopilot instruction came in reply to the milestone 3 check-in. | – |
| AP-2 | News page | The featured (large) story is simply the first story in the current list: the newest overall, or the newest in the chosen category. In the demo that's the Health & Hygiene placeholder with the health-supplies photo; the mock-up showed the Organizational News one. | Keeps Home and News consistent automatically (both show newest first). | Reorder `content/news.json`, or give posts dates. |
| AP-3 | News page | News cards show no "Read more" link, because there are no article pages yet (R3-20). Links appear when article pages are built. | A link to the same page would be confusing. | – |
| AP-4 | News and Gallery | Filters show a "There are no … in this category yet" message when a category is empty, and announce the number of results to screen readers. The chosen filter isn't saved in the page address. | Standard, accessible filter behaviour; keeps pages fully static. | – |
| AP-5 | Gallery | Photos pack into the grid without gaps when filtered (the mock-up left a hole at one width). Clicking a photo opens a larger view with caption, "1 of 12" counter, Previous/Next buttons, arrow keys, Escape to close, and click on the dark background to close. The play button on the sample drawing was dropped (no videos, R7-46). | Standard lightbox behaviour; no fake video. | – |
| AP-6 | Our Impact | A short note above the figures says they are sample data, not MATCH results, and each figure and project card carries a "Sample data, not real MATCH results" label. Projects use "Example …" text; reports stay as `[Report title]` placeholders. | Makes the dummy data impossible to mistake for real results (R6-39b). | Replace with real figures in `content/impact.json`; the note disappears when nothing is `sample`. |
| AP-7 | Program pages | "Related news" shows real posts from the program's news category first, then marked placeholder cards. Trauma Healing and Psychosocial Counseling both use the "Child Development" category; Livelihood uses "Training & Workshops"; Education uses "Education". | The brief's news categories don't match program names one to one. | Change `newsCategory` in `content/programs.json`. |
| AP-8 | Images | Photos are served as WebP only (no AVIF). | AVIF conversion is slow and doubles Vercel's image transformations on the free plan; WebP works in every current browser. | `images.formats` in `next.config.ts`. |
