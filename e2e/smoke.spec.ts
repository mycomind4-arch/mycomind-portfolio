import { expect, test } from "@playwright/test";

test("portfolio renders its server-rendered home page", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("MycoMind — Independent Software, AI Tools & Digital Products");
  await expect(page.getByRole("heading", { name: "Independent software. Built as systems." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Work in motion." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Explore the collection." })).toBeVisible();
  await expect(page.getByText(/Showing \d+ of \d+ projects/)).toBeVisible();
});

test("featured project experiences alternate real screenshots and show honest access paths", async ({ page }) => {
  await page.goto("/");
  const rows = page.locator(".featured-row");
  await expect(rows).toHaveCount(6);
  await expect(rows.nth(0)).not.toHaveClass(/is-reversed/);
  await expect(rows.nth(1)).toHaveClass(/is-reversed/);
  await expect(rows.nth(2)).not.toHaveClass(/is-reversed/);
  const myco = rows.filter({ has: page.getByRole("heading", { name: "MycoMind." }) });
  await expect(myco.getByRole("img", { name: "MycoMind application screenshot" })).toHaveAttribute("src", "/screenshots/mycomind.png");
  await expect(myco.getByText("Local · Local only")).toBeVisible();
  await expect(myco.getByRole("link", { name: "Explore project dossier" })).toHaveAttribute("href", "/projects/mycomind");
  await expect(myco.getByRole("link", { name: "Open live app" })).toHaveCount(0);
  const quote = rows.filter({ has: page.getByRole("heading", { name: "QuoteCheck." }) });
  await expect(quote.getByRole("link", { name: "Open live app" })).toHaveAttribute("href", "https://quotecheck.mycomind4.workers.dev/");
  const permit = rows.filter({ has: page.getByRole("heading", { name: "PermitSignal." }) });
  await expect(permit.getByRole("link", { name: "Open live app" })).toHaveCount(0);
  await expect(permit).toContainText("Disabled · Not published");
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("portfolio search filters projects and displays the real screenshot", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  const search = page.getByRole("textbox", { name: "Search projects" });
  await search.fill("Tenant Reply");
  await expect(page.getByRole("heading", { name: "Tenant Reply." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Alves Roofing." })).toHaveCount(0);
  const screenshot = page.getByRole("img", { name: "Tenant Reply application screenshot" });
  await expect(screenshot).toHaveAttribute("src", "/screenshots/tenant-reply.png");
  await screenshot.scrollIntoViewIfNeeded();
  await expect.poll(() => screenshot.evaluate((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
  await expect(page.getByRole("link", { name: "Cloudflare Pages" })).toHaveAttribute("href", "https://tenant-reply.pages.dev/");
});

test("the PDF engine reads a local PDF and shared button works", async ({ page }) => {
  await page.goto("/pdf");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  await page.getByTestId("pdf-file").setInputFiles("e2e/fixtures/sample.pdf");
  await expect(page.getByTestId("pdf-result")).toHaveText("sample.pdf: 1 page");

  await page.getByRole("button", { name: "Test shared button" }).click();
  await expect(page.getByTestId("pdf-button-count")).toHaveText("Button clicks: 1");
});

test("unknown routes render the app's not-found page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Return to the home page" }),
  ).toHaveAttribute("href", "/");
});

test("the five foundation engines complete their local integration smoke test", async ({ page }) => {
  await page.goto("/foundations");
  await expect(page.getByRole("heading", { name: "Five reusable engines." })).toBeVisible();
  await page.getByRole("button", { name: "Run all five engines" }).click();
  const results = page.getByTestId("foundation-results");
  await expect(results).toBeVisible();
  await expect(results).toContainText("Tenant authorization and scoped repository passed");
  await expect(results).toContainText("Schema validation passed");
  await expect(results).toContainText("Search returned");
  await expect(results).toContainText("In-app adapter delivered once");
  await expect(results).toContainText("secret redaction passed");
  await expect(results).toContainText("All five foundation engines passed");
});

test("legal workbench connects document, evidence, workflow and legal UI packages", async ({ page }) => {
  await page.goto("/legal-workbench");
  await expect(page.getByRole("heading", { name: "Legal evidence workbench" })).toBeVisible();
  await expect(page.getByText("Document validation", { exact: true })).toBeVisible();
  await expect(page.getByText("Valid shape", { exact: true })).toBeVisible();
  await expect(page.getByText("CP2000 response workflow", { exact: true })).toBeVisible();
  await expect(page.getByText("Appeal SSDI Denial", { exact: true })).toBeVisible();
  await expect(page.getByText("Appeal SSI Denial", { exact: true })).toBeVisible();
  await expect(page.getByText("Fictional demonstration data only.")).toBeVisible();
  await expect(page.getByText("Fictional notice excerpt")).toBeVisible();
  await expect(page.getByText("Python companion", { exact: false })).toBeVisible();
});

test("command navigation opens projects by keyboard and rail remains usable on mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  await page.locator(".palette-trigger").click();
  const search = page.getByRole("textbox", { name: "Search navigation" });
  await expect(search).toBeFocused();
  await search.fill("MycoMind");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/mycomind$/);
  await expect(page.getByRole("heading", { name: "MycoMind." })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Portfolio sections" })).toBeVisible();
  await page.getByRole("button", { name: "Open command navigation" }).click();
  await expect(page.getByRole("dialog", { name: "MYCOMIND / QUICK NAVIGATION" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("project atlas sectors drive the archive filters", async ({ page }) => {
  await page.goto("/");
  await page.locator(".atlas-node").filter({ hasText: "Business Websites" }).click();
  await expect(page.locator(".atlas-readout")).toContainText("Business Websites");
  await expect(page.locator(".readout-count")).toContainText("02");
  await page.locator(".readout-action").click();
  await expect(page.getByText(/Showing 2 of 46 projects/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Alves Roofing." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Dennis Ellis Trellis." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tenant Reply." })).toHaveCount(0);

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});


test("publishing catalog presents books, prompt systems, and downloadable PDF products", async ({ page }) => {
  await page.goto("/collections");
  await expect(page).toHaveTitle("Books, Prompt Systems & PDF Products | MycoMind");
  await expect(page.getByRole("heading", { name: "Ideas made into assets." })).toBeVisible();
  await expect(page.getByText("54", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Browse the catalog." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Creative Finance OS" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Download PDF collection" }).first()).toHaveAttribute("href", "/catalog/deal-closer-os.zip");
  await page.locator(".catalog-filters").getByRole("button", { name: "Prompt Systems" }).click();
  await expect(page.getByRole("heading", { name: "Claude Code Prompt Library" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Creative Finance OS" })).toHaveCount(0);
  await page.locator(".catalog-filters").getByRole("button", { name: "Books & Manuscripts" }).click();
  await expect(page.getByRole("heading", { name: "The AI IP Holding Company" })).toBeVisible();
  await expect(page.getByText(/54 Reedsy manuscripts/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /Read online/i }).first()).toBeVisible();
  await page.locator(".catalog-filters").getByRole("button", { name: "All collections", exact: true }).click();
  await page.getByRole("button", { name: "Available now", exact: true }).click();
  await expect(page.getByRole("heading", { name: "The Aetherforge" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "AI Wealth Optimization Engine" })).toHaveCount(0);
  await page.getByRole("button", { name: "Source inventory", exact: true }).click();
  await expect(page.getByRole("heading", { name: "AI Wealth Optimization Engine" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The Aetherforge" })).toHaveCount(0);
});


test("finished collection separates live apps, readable books, and downloadable products", async ({ page }) => {
  await page.goto("/finished");
  await expect(page).toHaveTitle("Finished & Monetized | MycoMind");
  await expect(page.getByRole("heading", { name: "Finished work. Ready for the world." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Live applications" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Books & reading editions" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Digital products & systems" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Open app ↗" }).first()).toHaveAttribute("href", /https:\/\//);
  await expect(page.getByRole("link", { name: "Read online ↗" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Download product ↗" }).first()).toHaveAttribute("download", "");
  await expect(page.getByRole("heading", { name: "SENTINEL" })).toHaveCount(0);
  await page.getByRole("button", { name: "Books", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Books & reading editions" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Live applications" })).toHaveCount(0);
});


test("app landing pages expose crawlable SEO metadata and structured product facts", async ({ page, request }) => {
  await page.goto("/projects/quotecheck");
  await expect(page).toHaveTitle("QuoteCheck | MycoMind Portfolio");
  await expect(page.getByRole("heading", { name: "QuoteCheck." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Related work." })).toBeVisible();
  await expect(page.getByRole("link", { name: /Capital Lens/ })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://mycomind-portfolio.pages.dev/projects/quotecheck");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "QuoteCheck | MycoMind");
  const structured = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(structured ?? "{}")["@graph"][0].about.name).toBe("QuoteCheck");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("/projects/quotecheck");
  const llms = await request.get("/llms.txt");
  expect(llms.ok()).toBeTruthy();
  expect(await llms.text()).toContain("[QuoteCheck]");
});


test("project archive searches repository details and filters by maturity", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  const search = page.getByRole("textbox", { name: "Search projects" });
  await search.fill("mycomind-unified");
  await expect(page.locator("#work").getByRole("heading", { name: "MycoMind." })).toBeVisible();
  await expect(page.getByText(/Showing 1 of 46 projects/)).toBeVisible();
  await search.fill("");
  await page.getByRole("button", { name: "Live", exact: true }).click();
  await expect(page.locator(".result-count")).toContainText("Live");
  await expect(page.getByRole("button", { name: "Live", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".result-count")).not.toContainText("Showing 46 of 46 projects");
});

test("project screenshots open in an accessible full-size viewer and close with Escape", async ({ page }) => {
  await page.goto("/projects/quotecheck");
  const expand = page.getByRole("button", { name: "Expand QuoteCheck screenshot" });
  await expect(expand).toBeVisible();
  await expand.click();
  const viewer = page.getByRole("dialog", { name: "QuoteCheck screenshot viewer" });
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole("img", { name: "QuoteCheck full-size application screenshot" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expand.click();
  await page.getByRole("button", { name: "Close screenshot viewer" }).click();
  await expect(viewer).toHaveCount(0);
});

test("flagship project workflow guides are interactive and clearly labeled as explanations", async ({ page }) => {
  const slugs = ["mycomind", "quotecheck", "fairprocess", "mail-a-pdf", "permitsignal", "accessforge"];
  for (const slug of slugs) {
    await page.goto("/projects/" + slug);
    const guide = page.getByRole("region", { name: "How the workflow fits together." });
    await expect(guide).toBeVisible();
    await expect(guide).toContainText("not a live interactive demo");
    const steps = guide.getByRole("group", { name: "Workflow steps" });
    await expect(steps.getByRole("button")).toHaveCount(3);
    await steps.getByRole("button").nth(1).click();
    await expect(steps.getByRole("button").nth(1)).toHaveAttribute("aria-pressed", "true");
    await expect(guide.locator(".workflow-step-detail")).toContainText("STEP 02 / 03");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

test("flagship project pages present substantive case studies and honest readiness boundaries", async ({ page }) => {
  const cases = [
    { slug: "mycomind", heading: "Problem, design, and evidence.", capability: "Git checkpoints, and guarded rollback", boundary: "local application, not a public hosted service", evidence: "Architecture and system boundaries" },
    { slug: "quotecheck", heading: "Problem, design, and evidence.", capability: "Browser-local PDF extraction and OCR", boundary: "AI review is disabled in the standard workflow" },
    { slug: "fairprocess", heading: "Problem, design, and evidence.", capability: "Timeline generation and discrepancy detection", boundary: "Detailed runtime, data-source coverage, production validation" },
    { slug: "mail-a-pdf", heading: "Problem, design, and evidence.", capability: "Local PDF rendering and document viewing", boundary: "Physical mailing, payment, and delivery are not claimed" },
    { slug: "sentinel", heading: "Problem, design, and evidence.", capability: "A Python analysis engine available for local execution", boundary: "do not run a live monitoring feed" },
    { slug: "mycocommander", heading: "Problem, design, and evidence.", capability: "An append-only JSONL audit trail", boundary: "they do not execute the proposed operation" },
    { slug: "permitsignal", heading: "Problem, design, and evidence.", capability: "A Humboldt County Accela connector", boundary: "no recurring scrape schedule is enabled", evidence: "Accela connector tests" },
    { slug: "trusttrace", heading: "Problem, design, and evidence.", capability: "Isolated Playwright browser inspection", boundary: "cannot guarantee that a site or message is safe or fraudulent", evidence: "URL and request-boundary tests" },
    { slug: "trusteebridge", heading: "Problem, design, and evidence.", capability: "Versioned JSON export and import", boundary: "must not be used for real trust, beneficiary, financial, or identity records", evidence: "Modular architecture and contracts" },
    { slug: "parcelproof", heading: "Problem, design, and evidence.", capability: "Ten categories spanning identity, ownership, legal description", boundary: "does not automatically collect records", evidence: "Official Humboldt research starting points" },
    { slug: "accessforge", heading: "Problem, design, and evidence.", capability: "Auditing of PDF, DOCX, PPTX, and XLSX documents", boundary: "not a legal opinion, WCAG certification", evidence: "Core scoring and conformance tests" },
  ];
  for (const item of cases) {
    await page.goto("/projects/" + item.slug);
    const section = page.locator(".case-study");
    await expect(section).toBeVisible();
    await expect(section.getByRole("heading", { name: item.heading })).toBeVisible();
    await expect(section.getByText(item.capability, { exact: false })).toBeVisible();
    await expect(section.getByText(item.boundary, { exact: false })).toBeVisible();
    if (item.evidence) {
      await expect(section.getByRole("link", { name: new RegExp(item.evidence) })).toHaveAttribute("href", /github\.com\/mycomind4-arch\/.+\/blob\/main\//);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(mobileWidth, `mobile overflow on ${item.slug}`).toBeLessThanOrEqual(390);
  }
  await page.goto("/projects/sentinel");
  await expect(page.getByText(/Access: Access controlled/)).toBeVisible();
  await expect(page.getByText("Open access-controlled demo", { exact: false }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Open access-controlled demo/ }).first()).toHaveAttribute("href", "https://sentinel-counterintel.mycomind4.workers.dev/");
  await expect(page.getByText("Protected demo listed", { exact: true })).toBeVisible();
  await expect(page.getByText("Explore the live app", { exact: false })).toHaveCount(0);
  await page.goto("/projects/quotecheck");
  const record = page.getByRole("region", { name: "What is available right now." });
  await expect(record).toBeVisible();
  await expect(record).toContainText("Public");
  await expect(record).toContainText("GitHub repository linked");
  await expect(record).toContainText("Public deployment listed");
  await expect(record).toContainText("Application screenshot available");
});
