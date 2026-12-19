# Adding a project

How to add a project page so that several projects can be built at the same time (one
thread or branch each) without their changes clashing. Read `docs/design-language.md` and
the rules in `CLAUDE.md` first: every project page uses the same frame, and only the middle
(overview picture and demo) is unique.

## What you touch: only your own files

| What | Where | Notes |
| --- | --- | --- |
| The project's words and settings | `src/content/projects/<slug>.md` (or `.mdx`) | Already exists as a `draft` for the planned projects. The file name is the page address: `/work/<slug>/`. Rename it if a clearer one fits. |
| Its overview picture and demo | `src/components/demos/<kind>/` | A new folder. `index.ts` exports `Overview` and `Demo` (see below). |
| Its data (invented or exported results only) | `src/data/<slug>/` | A new folder. |
| Its home page preview (optional) | `src/components/previews/<kind>.astro` | A new file. |
| Its link-preview picture | `public/social/<slug>.png` | Made by `node scripts/social-cards.mjs <slug>`. |
| Notes for the next person | `docs/projects/<slug>.md` | Decisions Ben made about this page, and where the data came from. |

You do **not** need to edit any shared file. These all update by themselves from the
project file:

- the home page list and the featured project (first live project by `order`),
- the "Next project" chain at the bottom of each project page (by `order`, wrapping round),
- `sitemap.xml`,
- the link-preview picture's cache-busting fingerprint (computed from the PNG at build),
- the `/design/` page's list of previews.

Don't edit `CLAUDE.md` for a single project; put its notes in `docs/projects/<slug>.md`.
Only change a shared file (the page template, `ProjectIndex`, `content.config.ts`, tokens)
when the frame itself must change for every project, and say so in the PR.

## Steps

1. **Fill in the project file.** The schema in `src/content.config.ts` explains every field.
   Keep `order` as given (each planned project already has its own number, spaced by 10;
   Ben decides the ranking). Every project needs:
   - `title`, `outcome` (what it does, in plain words), `year`, `type`
     (`Client`, `Interview task`, `University`, `School`, `Personal`),
   - `stat` (the headline number on the home page) and two or three `stats` (page opening),
   - `client` (the "Built for" line), `role` ("Behind the project"), `tags`,
   - optionally `intro`, `leadTitle`, `links`, `build` ("How it's built"), `note`.
2. **Build the middle** (skip if the project has no demo worth building; the page still
   looks complete). Make `src/components/demos/<kind>/index.ts`:

   ```ts
   export { default as Overview } from './MyOverview.astro'; // on the shaded band
   export { default as Demo } from './MyDemo.astro';         // under "See it work"
   ```

   The demo gets the "See it work" heading through `<slot name="head" />`; put it where the
   heading should go. Then set `demo: { kind: <kind>, title: "See it work", caption: "…" }`
   in the project file. A kind with no folder stops the build with a clear message.
3. **Optional preview:** add `src/components/previews/<kind>.astro` and set
   `preview: { kind: <kind>, caption: "…" }`. Previews rest on their finished state and play
   once when the parent gets the `play` class (copy the pattern in `po.astro`).
4. **Set `status: live`** when the page is ready. Until then keep `draft`, so nothing shows
   on the live site even if your branch is merged early.
5. **Make the link-preview picture:** `node scripts/social-cards.mjs <slug>` (only your
   picture; don't remake the others).
6. **Check:** `npm run verify`, then look at the page at 360px wide and on desktop. Open a PR;
   tell Ben once the Cloudflare preview link is live.

## Statuses

- `draft`: not shown anywhere. Planned projects wait here.
- `live`: listed on the home page, with its own page.
- `in-progress`: named only, under "Currently working on" on the home page (no page, no
  description). Catan bot and the dissertation use this.
- `coming-soon`: listed greyed out with no page. Not used at the moment.

## If two branches still clash

The only shared things a project might change are its `order` number (Ben's ranking) and a
new `type`. If two PRs both change one of those, keep both changes when merging.
