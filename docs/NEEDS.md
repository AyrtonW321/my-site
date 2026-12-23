# What is still needed from Ayrton

Kept current by whoever works on the site. Tick items off (and delete them) as they land.
Nothing here may be faked: the content test and the launch gate (`npm run test:launch`) exist to stop placeholders shipping.

## Resume

- [ ] The published Dec 2026 resume still calls LooPlanner "UW Course Planner". Send a new PDF once it is renamed; replace `public/resume.pdf` and `public/resume.png`.

## Projects

- [ ] What Ayrton learned from LooPlanner, Lumen, Fillsight, Electronic Empire and Person Tracker (he is sending these later).
- [ ] **Space Mining**: a screenshot (it has a designed cover until then), a short write-up, and the collaborator name(s) if they want credit.
- [ ] **GitHub links** for Space Mining and Electronic Empire (no repos yet). The pill and button appear once `links.github` is set.
- [ ] Optional: detail for the Richmond Hill Public Library role (dates only today), and company URLs (`url`) to link the company names.
- Note: Haneco is set to end Dec 2026. From Jan 2027 the About "Now" card moves on to the next current role (Kumon), so revisit the site then.

## Design

- [ ] Optional: exact dark-theme colour values from Figma (current dark tokens are sampled by eye).

## Before deploy (Vercel side, not code)

- [ ] Enable **Web Analytics** for the project in the Vercel dashboard. The `/_vercel/insights/script.js` 404 in local previews is expected and disappears once hosted there.
- [ ] Check what the Vercel to GitHub link auto-deploys. Non-production branch pushes create preview deployments by default.
- [ ] Set the production branch (repo default is `master`).
- [ ] Domain: `https://ayrtonwong.vercel.app` is assumed in `index.html`, `public/robots.txt` and `public/sitemap.xml`; change all three if it differs.
- [ ] After the first deploy: check the link preview (`og.png`, regenerate with `node scripts/make-og.mjs` after any hero change) in a social debugger, and add the URL to Google Search Console if wanted.
- [ ] If you add or remove projects, update `public/sitemap.xml` (a test fails if a browsable project is missing).

## Checks that need a real device or browser (not possible from the dev environment)

- [ ] Safari (macOS and iOS): theme toggle falls back to an instant switch without View Transitions, the mobile popover menu, the typed tagline, the new dot-wave theme transition.
- [ ] Firefox: same spot checks.
- [ ] A real phone at 320 to 390px wide.
