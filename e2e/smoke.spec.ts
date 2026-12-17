import { expect, test } from "@playwright/test";

test("portfolio renders its server-rendered home page", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("MycoMind — Independent Software, AI Tools & Digital Products");
  await expect(page.getByRole("heading", { name: "Build beyond the obvious." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Work in motion." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Explore the collection." })).toBeVisible();
  await expect(page.getByText(/Showing \d+ of \d+ projects/)).toBeVisible();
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
  await page.keyboard.press("Control+k");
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
  await expect(page.getByText(/Showing 2 of \d+ projects/)).toBeVisible();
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
  await page.getByRole("button", { name: "Books", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Books & reading editions" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Live applications" })).toHaveCount(0);
});


test("app landing pages expose crawlable SEO metadata and structured product facts", async ({ page, request }) => {
  await page.goto("/projects/quotecheck");
  await expect(page).toHaveTitle("QuoteCheck | MycoMind Portfolio");
  await expect(page.getByRole("heading", { name: "QuoteCheck." })).toBeVisible();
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


test("shared collapsible navigation is present on every portfolio route", async ({ page }) => {
  const routes = [
    "/",
    "/finished",
    "/collections",
    "/families",
    "/families/mycomind-platform",
    "/systems",
    "/systems/claude-code-prompt-library",
    "/projects/quotecheck",
    "/read/unveiling-esptech",
    "/foundations",
    "/legal-workbench",
    "/pdf",
    "/this-route-does-not-exist",
  ];

  for (const route of routes) {
    await page.goto(route);
    const navigation = page.getByRole("navigation", { name: "Portfolio sections" });
    await expect(navigation, "shared sidebar on " + route).toBeVisible();
    await expect(navigation.getByRole("link", { name: "App families" })).toHaveAttribute("href", "/families");
    await expect(navigation.getByRole("link", { name: "Prompt systems" })).toHaveAttribute("href", "/systems");
    await expect(navigation.getByRole("button", { name: "Keep sidebar expanded" })).toBeVisible();
  }

  const navigation = page.getByRole("navigation", { name: "Portfolio sections" });
  await navigation.getByRole("button", { name: "Keep sidebar expanded" }).click();
  await expect(navigation.getByRole("button", { name: "Collapse sidebar" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/systems");
  await expect(page.getByRole("navigation", { name: "Portfolio sections" })).toHaveClass(/is-expanded/);
});

test("every prompt pack opens its own detail page and interactive workflow visualizer", async ({ page }) => {
  const systems = [
    ["Claude Code Prompt Library", "claude-code-prompt-library"],
    ["LLM System Prompts Archive", "llm-system-prompts-archive"],
    ["Master Edge OS v2", "master-edge-os-v2"],
    ["Day Trader Prompt Library", "day-trader-prompt-library"],
    ["Emergent Edge OS", "emergent-edge-os"],
    ["Decision OS", "decision-os"],
    ["Prompt Forge", "prompt-forge"],
    ["DocForge OS", "docforge-os"],
    ["NovaForge — IP & Attribution System", "novaforge-ip-attribution-system"],
    ["AI Wealth Optimization Engine", "ai-wealth-optimization-engine"],
    ["OptiTax AI", "optitax-ai"],
    ["Brokers Transaction OS", "brokers-transaction-os"],
    ["DSR Prompt Pack — Service Businesses", "dsr-prompt-pack-service-businesses"],
    ["Affiliate Kernel OS", "affiliate-kernel-os"],
    ["Grant Writing & Nonprofit Fundraising OS", "grant-writing-nonprofit-fundraising-os"],
    ["Constraint Forge OS", "constraint-forge-os"],
    ["Multifamily Deal Analyzer", "multifamily-deal-analyzer"],
    ["Deathbed Regret Predictor OS", "deathbed-regret-predictor-os"],
    ["Light Asset Creation Engine", "light-asset-creation-engine"],
    ["OptiLife AI — Self-Optimizing Life System", "optilife-ai-self-optimizing-life-system"],
    ["Marketing Edge OS", "marketing-edge-os"],
    ["Prompt Pack Infrastructure Suite", "prompt-pack-infrastructure-suite"],
    ["Ruthless Problem Solver System", "ruthless-problem-solver-system"],
    ["Distressed Property Discovery System", "distressed-property-discovery-system"],
    ["AI Roofing & Construction Workflow System", "ai-roofing-construction-workflow-system"],
  ];
  for (const [title, slug] of systems) {
    await page.goto("/systems/" + slug);
    await expect(page.locator("h1").first(), slug).toContainText(title);
    await expect(page.getByRole("heading", { name: "See the system in motion." })).toBeVisible();
    await expect(page.getByRole("tablist", { name: "Workflow stages" }).getByRole("tab")).toHaveCount(4);
  }
});
