# Briggs portfolio maintenance

The homepage **Selected Work** section is driven by `lib/portfolio.ts`. The first project is the homepage feature; subsequent projects appear below. When a new project launches, move it to the top of that array and keep earlier clients in the archive. Only publish confirmed client facts and working links.

## Repeatable screenshot capture

`scripts/capture-portfolio.mjs` uses Playwright Chromium to capture the live websites at desktop **1440 × 760** and mobile **390 × 844**. Screenshots are committed to `public/work/` and served locally with the site: the portfolio does not depend on third-party services being online at page-view time.

1. Run `npm ci`, then `npm install --no-save --no-package-lock playwright` and `npx playwright install chromium`. On Ubuntu use `npx playwright install --with-deps chromium`.
2. Capture everything with `npm run portfolio:capture -- --all`, or one client with `npm run portfolio:capture -- --project lustra` (also supports `arbworx`).
3. Inspect all generated screenshots before committing. Check for loading placeholders, cookie overlays, broken images and sensitive/private information.
4. Run `npm run lint && npm run build`, review mobile/desktop layout and external links, and commit data + screenshots together.

The GitHub Actions workflow `.github/workflows/portfolio-screenshots.yml` refreshes screenshots on feature-branch edits to the portfolio data/capture script, and can also be started manually on a non-main branch. It commits the generated images to that branch for review. Main is never auto-mutated by this workflow.

To add a client, register its HTTPS origin and desired pages in the capture script, capture the real screens, and add its metadata to `lib/portfolio.ts`. Do not crawl arbitrary domains or capture private/admin screens without permission. Avoid invented metrics, claims and imagery.
