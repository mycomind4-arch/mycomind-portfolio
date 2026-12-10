# MycoMind Portfolio

A responsive portfolio for independent software projects built under the MycoMind workspace. The site uses a screenshot-and-description row for each project, with live deployment links, project details, category filters, and search.

## Features

- Screenshot on one side and project description, status, and links on the other.
- Search and category filters across the project catalog.
- Individual project detail pages.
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
