# MycoMind Portfolio

A responsive, dark editorial portfolio for independent software projects built under the MycoMind workspace. The home page opens with an interactive sector atlas and a visual project archive, while individual project pages preserve detailed context and verified links.

## Features

- Interactive project atlas with selectable sectors, live project counts, and a category-driven archive.
- Visual project gallery with real screenshots, project details, source links, and live deployment links where verified.
- Search and category filters across the full project catalog; command navigation opens with Cmd/Ctrl+K or `/`.
- Individual project detail pages grouped into dedicated product-family landing pages.\n- A dedicated prompt-system library with an individual page for each cataloged prompt pack, clearly distinguishing packaged downloads from source collections awaiting export.
- Screenshots captured from deployed applications where available.
- Direct links to verified Cloudflare Pages and Worker deployments.
- Responsive layout and accessible navigation.
- React 19, TanStack Start, TanStack Router, Vite, and TypeScript.

## Local development

Requirements: Node.js 22+ and npm 10+.

    npm ci
    npm run dev

Open http://localhost:3000.

## Verification

    npm run verify

This runs a production build, TypeScript checking, and Playwright end-to-end tests. CI installs Chromium before running the suite.

## Deployment

Cloudflare Pages builds with npm run build and publishes dist/client. The build first generates the TanStack Start server bundle, then prerenders the home page, project details, PDF page, foundations page, legal workbench, and a 404 page to static HTML. This portfolio is intentionally static at the edge; browser-side search and category filtering hydrate on the client. wrangler.toml declares the Pages output directory. The GitHub repository is the deployment source of truth; do not commit credentials or local environment files.

## Project catalog

Project metadata lives in src/data/projects.ts. Screenshots are stored in public/screenshots/. The home page and individual project pages read from the same catalog.

Only deployments that were responding successfully during the latest live check are presented as active Pages links. A successful historical deployment record alone is not treated as proof that an application is currently usable.

## Safety and maintenance

- Keep secrets in environment variables; never commit local .env files.
- Keep screenshots and project metadata in source control.
- Verify deployment URLs before labeling a project live.
- Preserve the screenshot-left / description-right project layout.

## Publishing & product catalog

The `/collections` route is the separate editorial catalog for books and manuscripts, prompt systems, and downloadable PDF products. Publicly downloadable assets are intentionally curated under `public/catalog/`; private records, personal forms, test notices, and unreviewed manuscript files are not included.

Source materials for the current catalog are organized under `~/Projects/Publishing Assets/`, with compatibility links left at their former Downloads paths. The 54 Reedsy manuscripts are represented as a collection count only until their titles, covers, descriptions, and approved excerpts can be imported safely. The static catalog must not imply that a manuscript is available for download unless its approved file is present under `public/catalog/`.
