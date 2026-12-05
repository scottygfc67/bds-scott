# Briggs portfolio maintenance

The homepage and `/work` page are driven by `lib/portfolio.json`, with typed helpers in `lib/portfolio.ts`. The `featuredProject` slug selects the homepage feature; array order controls the archive. Keep client claims, production URLs and management features factual.

## Screenshot locations and privacy

- Public captures are written directly to `public/work/` and may be refreshed in GitHub Actions.
- Authentication states are written to `.portfolio-auth/` and are excluded from Git. Treat these files like credentials: do not copy, share or commit them.
- Admin captures are written to `.portfolio-review/<project>/` first. This folder is also excluded from Git.
- A management screenshot is only copied into `public/work/` after it has been reviewed, approved and its `published` flag is set to `true` in `lib/portfolio.json`.
- Never capture booking applications, patient information, customer records, credentials or confidential business data. Use safe routes and `redactSelectors` for any element that might contain personal information. Captures must not change live data.

All desktop captures use 1440 × 900. Mobile public captures use 390 × 844. The workflow waits for fonts, images, network activity and lazy-loaded content before taking a screenshot, and hides transient status notifications.

## Install Playwright

Run `npm ci`, followed by `npx playwright install chromium`. Playwright is a development dependency, so no additional temporary package installation is required. On Linux CI, use `npx playwright install --with-deps chromium`.

## Public website captures

Public capture remains independent of authentication:

```text
npm run portfolio:capture
npm run portfolio:capture -- lustra
npm run portfolio:capture -- arbworx
npm run portfolio:capture -- dbm
```

The GitHub Actions workflow refreshes only these public images on a non-main branch. It never receives or uses local authentication state.

## Authenticated admin captures

1. Start a headed browser for one client:

   ```text
   npm run portfolio:auth -- lustra
   npm run portfolio:auth -- arbworx
   ```

2. Enter the credentials directly into the client login page. The script never reads or logs them. After the site redirects to an authenticated `/admin` route, Playwright saves the browser state locally and closes.
3. Capture the configured safe management routes into the review folder:

   ```text
   npm run portfolio:capture:admin -- lustra
   npm run portfolio:capture:admin -- arbworx
   ```

   Add `--headed` if visual debugging is useful.

   To recapture one configured view, pass its id after the project, for example `npm run portfolio:capture:admin -- lustra results`.
4. Review every image in `.portfolio-review/<project>/`. Check every visible name, email address, telephone number, customer record, clinical image, notification and business figure. Delete or recapture anything questionable.
5. Set `published: true` only on specifically approved screens in `lib/portfolio.json`, then run:

   ```text
   npm run portfolio:approve -- lustra
   ```

   This copies only approved screens to `public/work/`. Commit the approved image, configuration and UI changes together.

If the session expires, repeat the headed authentication command. To revoke all locally saved sessions, delete the relevant file from `.portfolio-auth/` and sign out of the client system if required.

## Adding another client

Add one project object to `lib/portfolio.json` with:

- public URL, project copy, features and featured-project eligibility;
- `desktopImage` and `mobileImage` paths;
- `publicCapture.desktop` and `publicCapture.mobile` routes and outputs;
- optional `adminCapture.loginUrl`, local `storageState` path and one or more safe admin screens;
- a label, route, output filename, default `published: false`, and any required `redactSelectors` for each admin screen.

Choose representative read-only pages such as an overview, content editor, service/course manager or media library. Do not add destructive URLs or automate form submissions. Inspect the client repository to confirm routes instead of guessing them.

## Release checks

Before requesting approval, run lint, type checks, the production build and Playwright responsive checks at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Tests must inspect each device mockup's bounding box against its viewport, confirm no horizontal overflow, verify all local images load, and exercise desktop/mobile navigation, footer links and project links.

Publishing is a separate approval step. Do not commit, merge to `main`, or deploy authenticated screenshots until the client-safe images and page changes have been approved.

## Case study content

Each project includes a `caseStudy` object with an introduction, functional modules, operational workflow and business benefit. Keep short homepage copy and the detailed Work page in the same JSON catalogue. Verify claims against the current client source, not earlier product plans. Source references: Lustra `docs/client-handover/FEATURES.md` and `docs/PROJECT_CONTEXT.md`; ArbWorx `docs/ADMIN_CONTENT_GUIDE.md`, `docs/CHANGELOG.md` and `docs/qa/ARBWORX_FINAL_ACCEPTANCE_REPORT.md`; DBM admin managers under `src/components/admin/`, `docs/spotify-import.md` and `docs/email-marketing.md` in the respective client repositories. Do not claim live email delivery without verification, or automatic ArbWorx invoicing/payment collection. Do not claim Lustra patient records or checkout. Admin images stay unpublished until locally reviewed and explicitly approved.

## Individual case studies and SEO (2 December 2026)

`caseSlug` is the permanent URL segment; do not change it when refreshing screenshot IDs. Each project also supplies unique SEO title/description, brief, approach, public experience, integrations, practical example, outcome and internal source references. /work is a concise index, with /work/[slug] generated from the same catalogue and included in the sitemap. Sources are maintenance evidence, not public claims of client endorsement. UK Semrush batch research (110 API units): aesthetics website design 110 monthly/KD22; course management software 140/KD9; training management software 720/KD49; musician website design 40 (KD0 returned); custom CMS development 110/KD16. Estimates are not guarantees. Use naturally, never invent business results. Approved admin images only; no auth state or private review images.

## School of Thought NI — December 2026

Registered `schoolofthought` with `/work/school-of-thought-ni`, public desktop/mobile captures, and unpublished admin capture definitions. Source: `scottygfc67/schoolofthought` commit `2fdd857586df342c0dd464247dbe1ca6f9b38e15`, active project context, production integration audit and homepage source. The case study covers the shared CMS, learning taxonomy, timetable, services, gallery, communications and staff management; GoCardless live collections and production email acceptance remain outstanding. Do not present old dated-class checkout as active. Keep Lustra featured until School of Thought's approved admin visuals are available. No authenticated screenshots may be published without reviewing and removing pupil/parent/staff data, contact details, tokens and unapproved images. The existing client footer credit already links to Briggs. Public capture is limited to the homepage, not the child-photo gallery.
