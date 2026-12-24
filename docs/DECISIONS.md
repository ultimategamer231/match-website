# Decisions log: MATCH Inc. website, first version

Each entry records the question, the answer, the date, and whether it is **confirmed** by the owner or an **assumption** made by Claude Code.

Source priority when sources disagree: (1) owner's answers, (2) `brief/MATCH-Website-Developer-Brief.pdf`, (3) `mockup/`.

---

## Stage A findings (2026-12-24)

### Conflicts and gaps found in the sources

| # | Topic | What the sources say | Status |
|---|---|---|---|
| A-1 | Platform | Brief section 6 asks for WordPress; owner wants Vercel hosting. PHP is not an official Vercel runtime (only the community `vercel-php` runtime exists, and it cannot run a normal WordPress site: no database, no permanent file storage). | Round 1 |
| A-2 | Empty pages | Brief section 3: "Do not publish empty pages." The mock-up includes Our Impact, News and Leadership, which are almost entirely placeholders. | Round 2, Q10 |
| A-3 | Volunteer Phone | Brief section 8 lists Phone without "(optional)"; mock-up makes it required. | Round 5, Q35 |
| A-4 | Contact privacy tick box | Brief: acknowledgement "where required by the final privacy policy". Mock-up makes it required. | Round 5 |
| A-5 | Home hero | Brief allows "hero slider or hero banner"; mock-up uses a single banner; build prompt forbids automatic carousels. Single banner it is. | Confirmed by sources |
| A-6 | Sample news | Mock-up shows 7 news cards and 3 home cards, several using real photos with placeholder headlines. Build prompt allows at most one clearly labelled sample article. | Round 3, Q20 |
| A-7 | Gallery video | Mock-up shows a play button on a sample illustration (Livelihood). No videos or video host supplied. | Round 7, Q46 |
| A-8 | Mission wording | Brief section 1 paraphrases the mission ("participatory child development programs"); section 2 is the official text ("participatory children development programs"). Section 2 is used, as the mock-up does. | Confirmed by sources |
| A-9 | Program names | Gallery and News categories in the brief use different names from the program titles (e.g. "Psychosocial Support" vs "Psychosocial Counseling"). Kept as the brief lists them. | Assumption |
| A-10 | Pages without design | News article, privacy policy, safeguarding policy, page not found and search have no mock-up. | Round 7, Q44 |
| A-11 | Non-descriptive links | Mock-up repeats "Read more" links (3 on Home, 7 on News). For screen readers each link will include the headline (visually unchanged). | Assumption, a11y fix |
| A-12 | GitHub repository is **public** | `ultimategamer231/match-website` is public. The handoff contains photos of children, unapproved text and placeholders. These must not be pushed to a public repository. | Round 1 (urgent) |

### Mock-up defects to fix (no redesign)

- "Read more" link text (A-11).
- News "Read more" links point to `#posts` (placeholder); will point to real article pages.
- Checked: white text on the green band is 24 px, which meets the contrast rule.

---

## Interview

### Round 1: WordPress and Vercel (2026-12-24)

Vercel docs checked 2026-12-24: PHP is reached only through a community runtime (`vercel-php`), not an official one, and there is no database or permanent disk, so a standard WordPress site cannot run there.

| # | Question | Answer | Status |
|---|---|---|---|
| R1-1 | Demo for approval, or public use? | Demo first, then launch the same site once MATCH supplies and approves the missing content. | Confirmed |
| R1-2 | Has MATCH agreed to move away from WordPress? | MATCH is open to a platform other than WordPress. | Confirmed |
| R1-3 / R1-4 | Who updates the site; must staff edit in v1? | Staff editing can come in a later version. Who exactly will edit after launch, and how often, is not yet known. | Confirmed (who: open) |
| R1-5 | Which option? | **Option 1: Next.js on Vercel, content in structured files in the project.** All pages read content only through typed functions, so a move to option 2 (WordPress behind it) or 3 (hosted editing tool) later changes those functions, not the pages. | Confirmed |

Rejected for this version: option 2 (extra hosting and upkeep before MATCH needs staff editing), option 3 (a choice to make with MATCH later), option 4 (does not use Vercel).

Follow-ups raised:
- A-12: the GitHub repository is public. Nothing from the handoff gets committed until this is settled.
- The future editing tool: since MATCH is open to non-WordPress, option 3 is a strong candidate for version 2. To decide at handover.

### Repository visibility (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| A-12 | Public GitHub repository and child photos | Owner will make `ultimategamer231/match-website` private. Handoff files stay git-ignored until GitHub reports the repository as private. | Confirmed (pending owner action) |

### Round 2: goal, audience and scope (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| R2-6 | Goal in one sentence; who approves | Goal (Claude's wording, to confirm): "A protected, working demo of the MATCH website that the owner and MATCH can review and approve, and that can launch once MATCH supplies the missing content." Owner reviews each milestone first, then MATCH approves the finished demo. | Approver confirmed; goal sentence assumption |
| R2-7 | Most important audience | Donors and partners | Confirmed |
| R2-8 | Main visitor action | Send a partner inquiry. "Partner With Us" gets the strongest call to action where the mock-up allows, without redesigning. | Confirmed |
| R2-9 | Deadline | Within a month (about 2027-01-24) | Confirmed |
| R2-10 | Pages with no approved content (Our Impact, News, Leadership) | Show them in the protected demo with clearly marked placeholders, as in the mock-up. `check:launch` fails until filled, or they are hidden before launch. | Confirmed |
| R2-11 | Languages | English only. Text kept in content files so a language can be added later. | Confirmed |
| R2-12 | Reference websites | None; follow the mock-up. | Confirmed |
| R2-13 | Budget for running costs | As close to free as possible. Every cost listed before any spending. | Confirmed |

### Round 3: content still missing (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| R3-14 | Office address, telephone, email, social links | None supplied. Use marked placeholders (`[Office address]` etc.), as in the mock-up. | Confirmed |
| R3-15/16 | History, year, registration, core values | None supplied; marked placeholders. | Confirmed |
| R3-17 | Leadership and board | None supplied; "Photo to come" outlines and `[Full name]` / `[Role or title]` placeholders. | Confirmed |
| R3-18/19 | Verified results, project summaries | **Realistic sample figures and projects** on Our Impact. The brief (section 4.4) forbids sample beneficiary figures; the owner confirmed MATCH agrees, on these conditions: every card labelled "Sample data, not real MATCH results"; content status `sample`; demo (protected preview) only; `check:launch` fails until real, sourced figures replace them. Sample data must not appear in page metadata, social images or structured data. | Confirmed by owner, conflicts with brief 4.4 (owner's answer wins) |
| R3-20 | News for launch, and the article page | **No article pages in this version** (`/news/[slug]` moves to a later version). News cards show image, category, date, headline and excerpt. "Read more" on Home cards links to `/news`; cards on the News page have no link. | Confirmed |
| R3-21 | Counties / communities | None supplied; map without markers, "Communities to be confirmed". | Confirmed |
| R3-22 | Partners | None supplied; no partner names or logos. | Confirmed |
| R3-23 | Unapproved mock-up wording (build prompt section 10) | Owner says it may be used **as approved**. Content status `approved`. | Confirmed by owner |
| R3-24 | Official mission, vision, goal | Owner says **MATCH has approved light edits**. The site uses the edited wording below as official; the original supplied text is kept in the content file for the record. Motto unchanged. | Confirmed by owner |

Official wording from 2026-12-24 (approved by MATCH according to the owner):

- **Mission:** MATCH seeks to promote a solid and versatile foundation for less fortunate children and to restore Hope, Rights and Dignity through a holistic, caring support system and participatory child development programs.
- **Vision:** MATCH will serve as the bedrock for transforming less fortunate children into functional and useful young people and adults in society.
- **Goal:** MATCH's goal is to respond to the health, psychosocial and developmental needs of vulnerable children, and to strengthen parents and community-based organizations to respond to those needs.
- **Motto (unchanged):** Making the Difference through Action

Original supplied wording (brief section 2), kept for reference:

- Mission: MATCH seeks to promote solid and versatile foundation for less fortunate children and restore Hope, Rights and Dignity through a holistic caring support system and participatory children development programs.
- Vision: MATCH will serve as bedrock for the transformation of less fortunate children into functional and useful youth/Adult in society.
- Goal: MATCH Goal is to respond to the health, psychosocial and developmental needs of vulnerable children and strengthen parents/Community Based Organizations to respond to the needs of vulnerable children.

### Round 4: photos and safeguarding (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| R4-25 | Written consent for photos | Owner confirms written consent for all 10 photos in `assets/photos/`, covering public website use and each identifiable child. Content status `approved`. | Confirmed by owner |
| R4-26 | Voter-registration shirts (`village-meeting-megaphone*`, `two-women-village`) | Taken during MATCH's own work; use as in the mock-up. Captions and alt text stay neutral and never mention voting or elections. ID cards in `two-women-village` stay blurred. | Confirmed |
| R4-27 | Captions, dates, locations | Not supplied. Show `[Caption, date]` placeholders plus a neutral description of what the photo shows. No guessed dates or places. `archive-group-photo` date and place stay unknown. | Confirmed |
| R4-28 | Original of `community-snack-sharing` | Use the current 960 px copy for now (light sharpening and compression only, no change to people). Original listed in CONTENT-NEEDED. | Confirmed |
| R4-29 | Sample illustrations | Use them, each with the "Sample image" label; `check:launch` lists every one. Headshot outlines keep "Photo to come". | Confirmed |
| R4-30 | Safeguarding and privacy policies | None yet. Footer keeps "[Privacy Policy, awaiting approval]" and "[Child Safeguarding Policy, awaiting approval]" as non-links; no policy pages are built. | Confirmed |

### Round 5: forms and email (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| R5-31 | Recipient address(es) | Not decided. Built so one address, or one per form, is set by environment variable later. | Confirmed |
| R5-32 | Send email in this version? | **No.** Forms validate in the browser and on the server, run the spam checks and show the confirmation only when the server accepts the message. The page clearly says messages are not delivered yet. Sending switches on later through environment variables. | Confirmed |
| R5-33 | Email-sending service | Not needed in this version; recommendation goes in the plan for later. | Assumption |
| R5-34 | Store messages? | Email only, nothing stored. Revisit when sending is switched on. | Confirmed |
| R5-35 | Volunteer Phone required? | Required, as in the mock-up. | Confirmed |
| R5-36 | Automatic confirmation email | No; page message only. | Confirmed |
| R5-extra | Contact form privacy tick box | Keep it required, as in the mock-up. | Confirmed |

### Round 6: Vercel, domain and accounts (2026-12-24)

Checked 2026-12-24: Vercel Terms of Service section 4 says "You shall only use the Services under a Hobby plan for your personal or non-commercial use." "Commercial" isn't defined and non-profits aren't mentioned. On Hobby: Vercel Authentication covers preview and production (viewers need a Vercel login, and Hobby allows only one outside user); Shareable Links are available; Password Protection is unavailable (Pro: $20 a month per project). Pro costs $20 per developer seat per month. No non-profit programme found.

| # | Question | Answer | Status |
|---|---|---|---|
| R6-37 | Vercel account and plan | The owner's existing Hobby account. Before public launch, MATCH decides between Pro and confirming with Vercel that Hobby use is allowed. | Confirmed |
| R6-38 | GitHub repository | `ultimategamer231/match-website`; owner will make it private (see A-12). | Confirmed |
| R6-39 | Who views; protection | The owner and a few people at MATCH. **No password or login: the demo is open to anyone with the link**, shared internally. Still kept out of search engines (`SITE_MODE=preview`: `noindex` meta tag and `X-Robots-Tag` header on every response, `robots.txt` disallowing all). Departs from build prompt section 13 ("Protect the preview"); the owner's answer wins. | Confirmed by owner |
| R6-39b | Consequence for Our Impact | Because the demo is open, **R3-18/19 changes**: Our Impact uses plainly fake values ("000", "Example project title", "Example period") with a "Sample data" label, not realistic figures. Status `sample`; `check:launch` fails until replaced. | Confirmed (supersedes R3-18/19) |
| R6-40 | Domain | MATCH has no domain yet; the demo uses the free `.vercel.app` address. | Confirmed |
| R6-41 | Analytics | None until MATCH approves an account and privacy approach. | Confirmed |
| R6-region | Function region | Only form submissions run as server code. Use a European region (London or Paris) because routes from Liberia generally go through Europe. Mostly static pages, served from Vercel's network. | Assumption |

### Round 7: design and behaviour (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| R7-42 | Mock-up approved? | Approved as is. Accessibility and spacing fixes only, each reported to the owner. | Confirmed |
| R7-43 | Logo | Final. PNG/WebP only for now; vector (SVG/AI) listed as wanted from MATCH. | Confirmed |
| R7-44 | Pages without design | Design "page not found" in the mock-up's style. No search. No article page (R3-20) and no policy pages (R4-30) in this version. | Confirmed |
| R7-45 | Our Programs in the menu | Links straight to the overview page, as in the mock-up. | Confirmed |
| R7-46 | Gallery enlarge / video | Clicking a gallery item opens a larger view with its caption (keyboard accessible, closes with Escape, focus returns). No video until MATCH supplies one; the mock-up's play button on a sample drawing is dropped. | Confirmed |
| R7-47 | Visitor devices | Mid-range Android phones on mobile data; performance budget set for that. | Assumption |

### Round 8: working together (2026-12-24)

| # | Question | Answer | Status |
|---|---|---|---|
| R8-48 | Detail in updates | Plain and short. Technical detail goes in the docs. | Confirmed |
| R8-49 | Check-ins | After the home page, after each page group, and at the final preview. | Confirmed |
| R8-50 | Coding preferences | None; Claude decides (Next.js, TypeScript, CSS Modules). Nothing else to add. | Confirmed |

### Build check-ins

| # | Check-in | Outcome | Date |
|---|---|---|---|
| C-1 | Plan (`docs/PLAN.md`) | Approved by owner | 2026-12-24 |
| C-2 | Home page (milestone 2), reviewed from screenshots | Approved by owner. Hero keeps the mock-up's button order ("Discover Our Work" in gold). | 2026-12-24 |

### Vercel set-up (2026-12-24)

| # | Item | Outcome | Status |
|---|---|---|---|
| V-1 | Vercel project | Created on the owner's Hobby account at the owner's request: `match-website` (`prj_HgrYvGCGospKHMN4SgIDz8hW31fh`), Next.js, Node.js 22, functions in London (`lhr1`). Environment variables: `SITE_MODE=preview`, `FORM_DELIVERY=none`. **Not connected to GitHub**: the repository stays public (owner, 2026-12-24), so photos can't go through Git. | Done |
| V-2 | Protection | Vercel Authentication limited to preview deployments; the production `.vercel.app` link is open, as the owner chose (R6-39). Search engines stay blocked by the site itself. | Done |
| V-3 | First deployment | Waiting. It needs a way to upload the files with the photos: a Vercel token in the workspace settings, a sign-in approved by the owner, or the owner running the deploy from their own computer. The owner declined the token form on 2026-12-24. | Open |
