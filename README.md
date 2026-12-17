# The Chattel Studio website

Static site built with [Astro](https://astro.build). Content lives in Markdown files under `src/content/`:

- `journal/` blog posts (series: Field notes, The journey, Principles, Studio news)
- `work/` projects, grouped by the four collections (Coral Stone, Jalousie, Gable, Fretwork)
- `highlights/` milestones, launches, press
- `features/` guest work. A feature is only built when both `permissionConfirmed` and `approvedByCreator` are true.

## Editing without code
Use [Pages CMS](https://app.pagescms.org): sign in with GitHub, open this repository, and edit journal posts, work, highlights and guest features. Saving commits to `main`, and the site redeploys in a minute or two. Fields are set in `.pages.yml`.

## Forms
The enquiry and guest-submission forms post to [Formspree](https://formspree.io). Create two forms there and paste their endpoints into `SITE.forms` in `src/lib.ts`. Until then the forms say they are not connected yet.

## Hosting
GitHub Pages, built by `.github/workflows/deploy.yml` on every push to `main`. Live at https://kodihusbands.github.io/the-chattel-studio/.

## Run locally
    npm install
    npm run dev

## Before launch
- Replace the sample projects in `src/content/work/` (marked `sample: true`).
- Add email and phone in `src/lib.ts` (`SITE`).
- For a custom domain: set `site` and `base` in `astro.config.mjs` and add `public/CNAME`.
