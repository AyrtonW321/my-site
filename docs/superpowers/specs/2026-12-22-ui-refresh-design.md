# UI refresh: design

Date: 2026-12-22. Branch: `feat/ui-refresh`. Decided with Ayrton in chat; items marked **(call)** were settled by the author and can be changed.

## Why

Visitors should see Ayrton's finished work within one scroll. Today the projects sit below a long About section, six of nine projects have no picture, and an unfinished project (Lumen) gets the most space. The site should also feel more like him: math and code, F1 and badminton, and his own casual voice.

## Goals

1. The home page leads with Relay, Skill Router and F1 Fantasy.
2. Every listed project has one cover picture.
3. Motion helps people follow what changed.
4. The projects page can be filtered, and project pages tell a fuller story.

**Not in scope:** picture galleries, video clips, live GitHub activity, a search menu, new dependencies, a new colour scheme, resume changes.

**It has failed if:** the page feels slow or jumpy on a phone, content is unreadable with motion off, made-up facts or motives appear in Ayrton's name, or real customer data appears in a picture.

## Approaches considered

| Approach                                                  | For                                                                    | Against                                                 |
| --------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------- |
| **Swipeable row on browser scrolling (picked by Ayrton)** | Swipe, trackpad and keyboard work natively. Falls back to a plain row. | The depth effect depends on browser support.            |
| Button-driven stage                                       | Same motion everywhere.                                                | Swiping has to be hand-built and feels worse on phones. |

## Home page

Order: Hero, Projects, About, Experience, Contact. Renumber the section indexes and reorder `navLinks` to match (Home, Projects, About, Experience, Contact).

```text
AYRTON WONG   <- letters scramble, then settle; faint plotted curve behind
tagline, intro, quick links

PROJECTS                                   View all
  [Skill Router]  [   RELAY   ]  [F1 Fantasy]
   smaller         centre, sharp   smaller
                <   2 / 3   >

ABOUT (3 cards)  ->  EXPERIENCE  ->  CONTACT
```

### Which projects show

- `profile.showcase: string[]` holds the slugs in display order: `skill-router`, `relay`, `f1-fantasy`. The middle one starts centred.
- This replaces the `featured` flag and `getFeatured`. Remove both, and add a `getShowcase` selector. A content test checks that each slug exists and is not planned.
- The "Latest finished projects" card and `getLatestFinished` go away, because the carousel shows the same three.
- Lumen appears nowhere on the home page. Remove `profile.building`, `IntroCard` and `BuildingProject`. Lumen stays on `/projects` and keeps its own page.

### Carousel

- A `<ul>` with horizontal scroll snapping, centre aligned. Reuse `ProjectCard` if it fits.
- Depth comes from `animation-timeline: view(inline)` inside `@supports` and `prefers-reduced-motion: no-preference`. Side cards scale to about 0.88. Blur (3px at most) applies to the picture only, never to text.
- Without support, or with reduced motion, it is a plain swipeable row with no scale or blur.
- On load, centre Relay by setting the list's own scroll position. Do not use `scrollIntoView`, which can move the page.
- Previous and next buttons, at least 44px, with labels, disabled at the ends. The counter reads like "2 / 3" in timing-board style: monospace, tabular digits that roll into place. It is a position, not a ranking.
- No autoplay. The first and last cards can reach the centre. The page itself never scrolls sideways, including at 320px.
- Tabbing to a card brings it into view with its focus ring fully visible.

### About

Three cards: Now, Toolbox, Off the clock. The "based in" fact stays as a line in the section instead of its own card. **(call)**

## Motion

All of it is CSS or browser APIs, respects reduced motion, and never hides content if it fails.

- **Text decode:** hero letters scramble, then settle left to right in under a second. Replaces the current letter rise. Reserve each final letter's width so nothing shifts (Geist is proportional). Keep the screen-reader name as it is. The tagline still starts after the name settles.
- **Plotted curve:** partial sums of a Fourier series for a square wave, drawn once as a faint SVG line behind the hero. The points come from a pure, tested function in `src/lib`. It is decorative, hidden from screen readers, and must not reduce text contrast. **(call on the curve)**
- **Picture expands to page:** clicking a project uses React Router view transitions, so its cover grows into the detail page's cover, and back again. Only the clicked project gets the shared `view-transition-name`; names must be unique on the page.
- **Conflict to fix first:** the theme wipe in `src/index.css` styles `::view-transition-*(root)` for every transition. Scope it so it runs only while the theme is changing, and keep it looking the same.
- **Nav pill:** the leading edge moves first and the trailing edge catches up.
- **Copy email:** a tick draws itself on success. The status text and live region stay.
- **Icons:** theme and menu icons cross-fade with slight scale and blur.
- **Corner radii:** a nested corner is outer radius minus border minus padding, but not below half the outer radius. As the gap grows it eases back to the element's own radius, fully at twice the outer radius. Check project cards, media boxes and quick links, and leave those that already comply.

## Personality

- A small shuttlecock drawing on the badminton line of the Off the clock card, with a short arc on hover.
- Section headings and short copy become more casual. Facts, names, dates, job titles and links do not change. All text stays in `src/content/`.
- Copy avoids em dashes, hype words and invented opinions. Ayrton approves every changed string before release, so the builder lists each one as before and after.

## Projects page

- Add `kind` to `Project`, using these labels:
  - AI tools: Relay, Skill Router
  - Data and ML: Lumen, Fillsight, F1 Fantasy
  - Web: LooPlanner
  - Games: Electronic Empire, Space Mining
  - Hardware: Person Tracker
- Two filter groups, status (all, finished, in progress) and type (all plus the five above), as real buttons with `aria-pressed` in labelled groups.
- The choice lives in the URL as `?status=` and `?type=`. Unknown values count as "all". Changing a filter replaces the history entry and does not scroll the page.
- The result count is announced politely. An empty result says so and offers a button to clear the filters.
- The filter logic is a pure, tested function in `src/lib`.

## Pictures

WebP, 1280x800, under about 150 KB, at `src/assets/projects/<slug>/thumbnail.webp`. Other project folders are read-only sources.

| Project                         | Source                                                                                                                                                                                                                                                               |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Relay, Skill Router, F1 Fantasy | Already done; keep.                                                                                                                                                                                                                                                  |
| LooPlanner                      | A fresh capture using the mock-user method in `uw-course-planner/.ui-review/check.js`, because existing captures show the old name "UW Planner". If the app itself still says that, use the capture and report it.                                                   |
| Electronic Empire               | `Tech Store/Assets/Marketing/Roblox-Icons/03-build-your-empire.png`. It is square, so set the whole image on a 16:10 background made from it; do not crop the title.                                                                                                 |
| Fillsight                       | Run it and capture the station explorer.                                                                                                                                                                                                                             |
| Lumen                           | Run it on a fresh demo database only, with `LUMEN_DB` and `LUMEN_MODEL` pointing at temporary files. Never open `data/lumen.db`. No real company, person or phone number, and no employer name, may be visible. If that cannot be guaranteed, make a designed cover. |
| Space Mining, Person Tracker    | Designed covers in the style of the Relay one (dark, title, simple diagram) until Ayrton sends pictures. Keep that request in `docs/NEEDS.md`.                                                                                                                       |

## Project stories

Extend `body` using only facts in each project's README, docs or code. Sections: the problem, and how it works or how it was built. Keep the existing F1 "Why I built it" text, which is Ayrton's own.

Do not write what Ayrton learned, felt or wanted. Only he can supply that, so list the questions in `docs/NEEDS.md`. A project without a usable source (Space Mining) keeps no story.

## Quality bar

- WCAG 2.2 AA in both themes, including keyboard use and 44px touch targets.
- No layout shift from the hero or carousel. Images below the fold load lazily.
- New logic has unit tests. The browser tests cover the carousel buttons, filters with URL state, opening a project from the carousel, and reduced motion. Update tests whose subject was removed, and do not weaken the others.
- Record decisions in `docs/SPEC.md`, and update `docs/NEEDS.md`.

## Build order

1. Showcase data, new home order, About, pictures.
2. Carousel.
3. Theme-wipe scoping, then the other motion.
4. Filters, stories, copy.
