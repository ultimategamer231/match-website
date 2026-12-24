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
