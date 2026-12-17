import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import startHandler from "../dist/server/server.js";
import { projects, slugFor } from "../src/data/projects.ts";
import { families, projectsInFamily } from "../src/data/families.ts";
import { promptSystems, slugForSystem } from "../src/data/prompt-systems.ts";

const routes = [
  "/",
  "/foundations",
  "/legal-workbench",
  "/pdf",
  "/collections",
  "/families",
  ...families.map((family) => `/families/${family.slug}`),
  "/systems",
  ...promptSystems.map((system) => `/systems/${slugForSystem(system.title)}`),
  "/finished",
  "/read/unveiling-esptech",
  "/read/the-threshold-of-conscious-evolution",
  "/read/how-to-become-an-icelandic-warlock-in-30-days",
  "/read/aetherforge",
  ...projects.map((project) => `/projects/${slugFor(project)}`),
];

for (const route of routes) {
  const response = await startHandler.fetch(
    new Request(new URL(route, "https://mycomind-portfolio.local")),
  );
  if (!response.ok) {
    throw new Error(`Prerender failed for ${route}: HTTP ${response.status}`);
  }
  const html = await response.text();
  const output = route === "/"
    ? resolve("dist/client/index.html")
    : resolve(`dist/client${route}/index.html`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
  console.log(`Prerendered ${route} → ${output}`);
}

const notFound = await startHandler.fetch(
  new Request("https://mycomind-portfolio.local/this-route-does-not-exist"),
);
await writeFile(resolve("dist/client/404.html"), await notFound.text());
console.log("Prerendered 404.html");

// Search and answer-engine discovery: one canonical URL for every public page.
const site = "https://mycomind-portfolio.pages.dev";
const publicRoutes = ["/", "/foundations", "/legal-workbench", "/pdf", "/collections", "/families", ...families.map((family) => `/families/${family.slug}`), "/systems", ...promptSystems.map((system) => `/systems/${slugForSystem(system.title)}`), "/finished", ...projects.map((project) => `/projects/${slugFor(project)}`), "/read/unveiling-esptech", "/read/the-threshold-of-conscious-evolution", "/read/how-to-become-an-icelandic-warlock-in-30-days", "/read/aetherforge"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicRoutes.map((route) => `  <url><loc>${site}${route}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(resolve("dist/client/sitemap.xml"), sitemap);
await writeFile(resolve("dist/client/robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
const llms = [
  "# MycoMind Portfolio",
  "",
  "> Independent software, AI-assisted tools, research systems, document workflows, books, and digital products created in the MycoMind workshop.",
  "",
  "## Browse",
  `- [All projects](${site}/)`,
  `- [Finished work](${site}/finished)`,
  `- [Books and digital products](${site}/collections)`,
  `- [Application families](${site}/families)`,
  `- [Prompt systems](${site}/systems)`,
  `- [Foundations](${site}/foundations)`,
  `- [PDF tools](${site}/pdf)`,
  "",
  "## Application families",
  ...families.map((family) => `- [${family.title}](${site}/families/${family.slug}) — ${family.description} Projects: ${projectsInFamily(family).map((project) => project.name).join(", ")}.`),
  "",
  "## Prompt systems",
  ...promptSystems.map((system) => `- [${system.title}](${site}/systems/${slugForSystem(system.title)}) — ${system.description} Availability: ${system.download ? "packaged file present" : "source export pending"}.`),
  "",
  "## Project pages",
  "Each project page explains its purpose, current maturity, available source links, and verified public deployment links where applicable. Do not infer that a project is production-ready merely because it appears in the catalog.",
  ...projects.map((project) => `- [${project.name}](${site}/projects/${slugFor(project)}) — ${project.description} Current status: ${project.status}.`),
].join("\n") + "\n";
await writeFile(resolve("dist/client/llms.txt"), llms);
console.log(`Generated sitemap.xml (${publicRoutes.length} canonical URLs), robots.txt, llms.txt, ${families.length} family pages, and ${promptSystems.length} prompt system pages`);
