# RAFAAH.ai support

Bilingual help site for [RAFAAH.ai](https://app.rafaah.ai), the wealth-tracking app (stocks, crypto, real estate, cash and fixed deposits, and precious metals). English pages live under `/en/`. Arabic pages live under `/ar/` and use a right-to-left layout. The site root sends visitors to `/en/`.

The copy follows the in-app walkthrough. It does not describe staff tools, and it does not include customer balances, account numbers, or email addresses. Screenshots in `public/images/` are the public sign-in page and empty add-asset forms.

## Build

Requires Node.js 20 or newer. There are no npm dependencies.

```bash
npm run build
```

Static files are written to `dist/`. Check the build log: it fails if a page is missing in either language, if an internal link or anchor is broken, or if disallowed personal data appears in the HTML.

Preview locally:

```bash
npm run build
npm run preview
```

Then open `http://127.0.0.1:4173/`. The root redirects to `/en/`. Switch language with **EN** / **العربية** in the header. Search needs the static file `dist/search-index.json`, which the preview server serves.

To host the files anywhere else, upload the contents of `dist/` as the site root. Paths are absolute (`/en/`, `/assets/`, `/search-index.json`), so the upload must be the site root, not a subfolder.

## Deploy on Vercel

1. Push this repository to the Git host Vercel will import.
2. In Vercel, choose **Add New… → Project** and import the repository.
3. Set:
   - **Framework Preset:** Other
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** leave the default (`npm install` is fine; there are no packages)
4. Deploy. Vercel runs the build and publishes `dist/`.
5. `vercel.json` redirects `/` to `/en/` and keeps trailing slashes, which matches the folder layout (`/en/dashboard/`).

You can also deploy from the CLI after [installing Vercel CLI](https://vercel.com/docs/cli) and logging in:

```bash
npx vercel
npx vercel --prod
```

Use the same build command and output directory if the CLI asks.

## Host on GitHub Pages

Pushes to `main` run `.github/workflows/pages.yml`. The workflow builds `dist/` and deploys that folder to the `gh-pages` branch with `peaceiris/actions-gh-pages` and `GITHUB_TOKEN`.

GitHub Pages should use the `gh-pages` branch at the site root (`/`). `public/CNAME` contains `support.rafaah.ai` and `public/.nojekyll` is empty; the build copies both into `dist/`, so the published branch serves the files as plain HTML and tells GitHub the custom domain.

At the DNS host for `rafaah.ai`, add:

| Type  | Name / host | Value                  |
|-------|-------------|------------------------|
| CNAME | `support`   | `mhmd-7sn.github.io`   |

After that record is in place, open the repository **Settings → Pages** and tick **Enforce HTTPS**.

Only the `support` host should point at GitHub Pages. Leave the apex (`rafaah.ai`) and `app.rafaah.ai` on their existing DNS.

## Project layout

- `src/content/en.mjs` and `src/content/ar.mjs` — articles. Section ids match across languages so the language switch can keep the same anchor.
- `src/render.mjs` — HTML template, header, sidebar, and on-this-page links.
- `src/site.css` and `src/site.js` — layout, RTL, and client-side search.
- `build.mjs` — writes `dist/`, `search-index.json`, and `sitemap.xml`, then checks links.
- `public/` — favicon, robots.txt, and screenshots copied into `dist/`.
