# Editing guide (first version)

In this version, content is edited in text files in the `content/` folder, not in an admin screen. You can edit them on GitHub in the browser (open the file, click the pencil icon, edit, then **Commit changes**). Vercel rebuilds the site automatically within a couple of minutes. A staff editing system (WordPress or a similar tool) is planned for a later version.

**If you make a mistake, the site isn't harmed.** Every build checks the content. If something is missing or misspelled, the build stops, the live site keeps the last good version, and Vercel shows the error (for example `Content error in content/news.json: title: Too small`).

**Before publishing anything about children,** check the rules in `CLAUDE.md`: written consent for every identifiable child, no names, health, family or case details, no precise locations, and nothing that marks a child as vulnerable.

## How the files work

The files are in JSON format: text goes in "double quotes", items are separated by commas, and lists sit in [square brackets]. Copy an existing entry and change it; that's the easiest way to get the format right.

Every item has a **status**:

| Status | Meaning |
|---|---|
| `"approved"` | Real, approved by MATCH. Shown normally. |
| `"placeholder"` | Waiting for MATCH. Shown in a yellow box. |
| `"sample"` | A stand-in (drawing or dummy data). Always labelled. |

## Add a news story

1. If the story has a new photo, add the photo first (see "Add a photo" below) and note its ID.
2. Open `content/news.json`.
3. Add an entry at the top of the list, after the opening `[`:

```json
  {
    "id": "health-day-march-2027",
    "title": "Community health day in Bong County",
    "excerpt": "Families learned about hand washing and safe water at a health day run with local volunteers.",
    "category": "Health & Hygiene",
    "date": "2027-03-14",
    "image": "health-supplies-group",
    "status": "approved"
  },
```

- `id`: lower-case words joined by hyphens, different from every other story.
- `category`: exactly one of: `Organizational News`, `Health & Hygiene`, `Education`, `Community Engagement`, `Child Development`, `Training & Workshops`, `Announcements`.
- `date`: year-month-day.
- `excerpt`: one or two short sentences.

The home page shows the three newest stories automatically, and program pages show stories from their category. Remove the placeholder stories (those with `"status": "placeholder"`) once real ones exist. Full article pages come in a later version.

## Add a photo

1. Check consent, and agree a caption, date and safe location (county at most).
2. Resize the photo to about 1600 pixels wide and save it as JPG. Use a descriptive file name in lower-case words with hyphens, for example `hand-washing-session-2027.jpg`. Never edit people in photos.
3. Upload it to `src/assets/photos/`.
4. Open `src/content/images.ts`. Add an import line near the top, next to the others:

```ts
import handWashingSession2027 from "@/assets/photos/hand-washing-session-2027.jpg";
```

5. In the `images` list, add an entry:

```ts
  "hand-washing-session-2027": { src: handWashingSession2027, alt: "A volunteer shows a group of children how to wash their hands at a water bucket", kind: "photo", status: "approved" },
```

- `alt`: a plain description of what the photo shows, for people who can't see it. Don't name children.
- Optional `focus: "50% 30%"` sets which part stays visible when the photo is cropped (left–right, then top–bottom).

The photo's ID (`hand-washing-session-2027`) can now be used anywhere in `content/`.

## Add a gallery item

Open `content/gallery.json` and add:

```json
  {
    "id": "hand-washing-session-2027",
    "image": "hand-washing-session-2027",
    "category": "Health and Hygiene",
    "caption": { "value": "Hand-washing session with families, Bong County", "status": "approved" },
    "date": "2027-03-14",
    "wide": false,
    "status": "approved"
  },
```

- `category`: one of `Health and Hygiene`, `Education Awareness`, `Trauma Healing and Social Services`, `Psychosocial Support`, `Livelihood and Skills Training`, `Community Engagement`, `Organizational Activities`.
- `wide: true` makes the photo take two columns on large screens; use it for landscape photos.

To replace a sample drawing, remove its entry (the ones whose `image` starts with `sample-`).

## Add or update a team member

1. Add the headshot as a photo (see above), for example ID `jane-doe`. Use a head-and-shoulders photo, roughly square.
2. Open `content/team.json` and replace a placeholder entry, or add one:

```json
  {
    "id": "jane-doe",
    "name": { "value": "Jane Doe", "status": "approved" },
    "role": { "value": "Executive Director", "status": "approved" },
    "bio": { "value": "Two or three sentences about Jane's work with MATCH.", "status": "approved" },
    "headshot": "jane-doe",
    "status": "approved"
  },
```

Only publish people who have agreed to it. When every member is real, delete the remaining placeholder entries.

## Update contact details

Open `content/settings.json`, find `contact`, and replace each placeholder, setting the status to `approved`:

```json
"email": { "value": "info@example.org", "status": "approved" },
```

These appear in the footer and on Contact Us. Email and phone become tap-to-email and tap-to-call links automatically.

## Change page text

Most page text is in `content/pages.json`, grouped by page (`home`, `about`, `programs`, `program`, `news`, `gallery`, `impact`, `getInvolved`, `contact`, `forms`). Program descriptions are in `content/programs.json`. The mission, vision and goal are in `content/settings.json`; change them only with MATCH's written approval.

## Before the public launch

Run `npm run check:launch` (or ask the developer to). It lists everything still marked placeholder or sample, plus missing settings. The site goes public only when the list is empty and MATCH has approved.
