import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import startHandler from "../dist/server/server.js";
import { projects, slugFor } from "../src/data/projects.ts";

const routes = [
  "/",
  "/foundations",
  "/legal-workbench",
  "/pdf",
  "/collections",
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
