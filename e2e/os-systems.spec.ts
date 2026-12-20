import { expect, test } from "@playwright/test";

test("portfolio exposes the OS Systems section and every registry entry has its own sidebar destination", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Portfolio sections" }).getByRole("link", { name: "OS Systems" })).toHaveAttribute("href", "/os");

  await page.goto("/os");
  await expect(page.getByRole("heading", { name: /Systems console/ })).toBeVisible();
  await expect(page.locator(".os-index-card")).toHaveCount(35);
  await expect(page.getByRole("link", { name: "View system page", exact: false })).toHaveCount(35);

  await expect(page.getByRole("link", { name: "Read register" })).toHaveAttribute("href", "/os-dossiers/OS-SYSTEMS-DOSSIER-INDEX-v2.6.pdf");
  const dossierFiles = [
    "BookForge-AI-Source-and-Build-Handoff-v1.0.pdf",
    "Distressed-Property-Discovery-OS-Source-and-Build-Handoff-v1.0.pdf",
    "OptiLife-AI-Source-and-Build-Handoff-v1.0.pdf",
    "Ruthless-Problem-Solver-OS-Complete-5-Source-Documents-and-Build-Dossier-v1.0.pdf",
    "Deal-Closer-OS-Complete-Prompt-Pack-and-Build-Dossier-v1.0.pdf",
    "Emotional-Edge-OS-Core-Prompt-Pack-and-Build-Dossier-v1.0.pdf",
    "Master-Edge-OS-Complete-Prompt-Pack-and-Build-Dossier-v1.0.pdf",
    "Self-Employed-Edge-OS-Complete-Prompt-Pack-and-Build-Dossier-v1.0.pdf",
    "Day-Trader-Edge-OS-Expanded-Recovered-Source-and-Build-Dossier-v1.2.pdf",
    "Marketing-Edge-OS-Expanded-Recovered-Source-and-Build-Dossier-v1.1.pdf",
    "OS-SYSTEMS-DOSSIER-INDEX-v2.6.pdf",
    "Master-Edge-OS-Expanded-Recovered-Source-and-Build-Dossier-v1.1.pdf",
    "Emergent-Edge-OS-Complete-40-Prompt-and-Build-Dossier-v1.1.pdf",
    "Creative-Financing-Edge-OS-Complete-134-Prompt-and-Production-Build-Dossier-v1.2.pdf",
    "Creative-Finance-OS-Complete-28-Source-Document-and-Build-Dossier-v1.0.pdf",
    "Affiliate-Kernel-OS-Complete-4-Source-Documents-and-Build-Dossier-v1.0.pdf",
    "Decision-OS-Complete-38-Recovered-Documents-and-Build-Dossier-v1.0.pdf",
    "Brokers-Transaction-OS-Complete-11-Source-Documents-and-Build-Dossier-v1.0.pdf",
    "Creative-Finance-OS-Broker-Edition-Complete-7-Prompt-Pack-and-Build-Dossier-v1.0.pdf",
    "Main-Street-Business-Acquisition-OS-AcquireFlow-Complete-9-Source-Documents-and-Build-Dossier-v1.0.pdf",
    "Proof-or-Kill-Constraint-Forge-OS-Complete-5-Source-Documents-and-Build-Dossier-v1.1.pdf",
    "AI-Roofing-Construction-Workflow-Suite-Complete-5-Source-Documents-and-Build-Dossier-v1.0.pdf",
    "Municipal-Building-Department-Code-Enforcement-18-Workflow-Dossier-v1.0.pdf",
    "County-Code-Enforcement-15-Workflow-Source-Dossier-v1.0.pdf",
    "Home-Services-15-Workflow-Prompt-Pack-Dossier-v1.0.pdf",
    "Prompt-Pack-Creator-Seller-Success-12-Workflow-Dossier-v1.0.pdf",
    "Lovable-Advanced-Feature-Prompt-Library-Dossier-v1.0.pdf",
    "Lovable-Workflow-Platform-Prompt-Library-Dossier-v1.0.pdf",
    "Building-Dept---Code-Enforcement-Workflow-Pack-v2-Recovered-Source.pdf",
    "County-Code-Enforcement-Workflow-Pack-v1--copy-1-Recovered-Source.pdf",
    "County-Code-Enforcement-v1-PARTIAL-DUPLICATE-FRAGMENT-Recovered-Source.pdf",
    "Home-Services-Workflow-Prompt-Pack-v1-Recovered-Source.pdf",
    "Lovable-Advanced-Feature-Prompts-Recovered-Source.pdf",
    "Prompt-Pack-Creator---Seller-Success-System-v2-Recovered-Source.pdf",
    "Workflow-1--Roof-Inspection---Estimation-System-Recovered-Source.pdf",
    "Workflow-2--Full-Build-Recovered-Source.pdf",
    "Workflow-2--Intelligent-Lead-Scoring---Routing-Recovered-Source.pdf",
    "Workflow-3--Project-Management---Scheduling-Recovered-Source.pdf",
    "Workflow-4--Smart-Material-Management--Lovable-Recovered-Source.pdf",
    "Workflow-6--Sale-Ready-Lovable-Package-Recovered-Source.pdf",
    "Workflow-Platform-Prompt-Pack-for-Lovable-Recovered-Source.pdf",
    "AI-ROOFING-CONSTRUCTION-OPERATIONS-OS-BUILD-SPEC-v1.1.pdf",
    "MUNICIPAL-BUILDING-DEPARTMENT-OS-BUILD-SPEC-v1.1.pdf",
    "COUNTY-CODE-ENFORCEMENT-OS-BUILD-SPEC-v1.1.pdf",
    "HOME-SERVICES-OPERATIONS-OS-BUILD-SPEC-v1.1.pdf",
    "PROMPT-PACK-CREATOR-SELLER-SUCCESS-OS-BUILD-SPEC-v1.1.pdf",
    "Deathbed-Regret-Predictor-OS-00-System-Overview-Source.pdf",
    "Deathbed-Regret-Predictor-OS-01-Core-Calculator-Raw-Text-Source.pdf",
    "Deathbed-Regret-Predictor-OS-02-Express-Calculator-Master-Prompt-Source.pdf",
    "Deathbed-Regret-Predictor-OS-03-Kernel-v2-Alternate-Source.pdf",
    "Deathbed-Regret-Predictor-OS-Complete-4-Source-Documents-and-Safe-Build-Dossier-v1.0.pdf",
    "LIFE-TRAJECTORY-REFLECTION-OS-SAFE-BUILD-SPEC-v1.0.pdf",
    "FundFlow-Grant-Writing-Nonprofit-Fundraising-OS-Source-Recovery-Dossier-v1.0.pdf",
    "FUNDFLOW-GRANT-WRITING-NONPROFIT-FUNDRAISING-OS-SOURCE-RECOVERY-BUILD-SPEC-v1.0.pdf",
    "Grant-Writing-OS-FundFlow-Core-System-Source.pdf",
    "Constraint-Forge-OS-v2-Core-System-Original-Source.pdf",
    "PROOF-OR-KILL-CONSTRAINT-FORGE-OS-BUILD-SPEC-v1.1.pdf",
  ];
  for (const file of dossierFiles) {
    const response = await page.request.get("/os-dossiers/" + file);
    expect(response.status(), file).toBe(200);
    expect(response.headers()["content-type"], file).toContain("application/pdf");
  }

  await page.goto("/os/deal-closer-os");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Deal-Closer-OS-Complete-Prompt-Pack-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");
  const dossierResponse = await page.request.get("/os-dossiers/Deal-Closer-OS-Complete-Prompt-Pack-and-Build-Dossier-v1.0.pdf");
  expect(dossierResponse.status()).toBe(200);
  expect(dossierResponse.headers()["content-type"]).toContain("application/pdf");

  await page.goto("/os/day-trader-edge");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Day-Trader-Edge-OS-Expanded-Recovered-Source-and-Build-Dossier-v1.2.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/marketing-edge");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Marketing-Edge-OS-Expanded-Recovered-Source-and-Build-Dossier-v1.1.pdf");

  await page.goto("/os/master-edge");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Master-Edge-OS-Expanded-Recovered-Source-and-Build-Dossier-v1.1.pdf");

  await page.goto("/os/emergent-edge");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Emergent-Edge-OS-Complete-40-Prompt-and-Build-Dossier-v1.1.pdf");

  await page.goto("/os/creative-financing-edge");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Creative-Financing-Edge-OS-Complete-134-Prompt-and-Production-Build-Dossier-v1.2.pdf");

  await page.goto("/os/ai-roofing-construction");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/AI-Roofing-Construction-Workflow-Suite-Complete-5-Source-Documents-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/AI-ROOFING-CONSTRUCTION-OPERATIONS-OS-BUILD-SPEC-v1.1.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(5);

  await page.goto("/os/municipal-building-department-code-enforcement");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Municipal-Building-Department-Code-Enforcement-18-Workflow-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/MUNICIPAL-BUILDING-DEPARTMENT-OS-BUILD-SPEC-v1.1.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.goto("/os/county-code-enforcement");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/County-Code-Enforcement-15-Workflow-Source-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/COUNTY-CODE-ENFORCEMENT-OS-BUILD-SPEC-v1.1.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.goto("/os/home-services-workflow-os");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Home-Services-15-Workflow-Prompt-Pack-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/HOME-SERVICES-OPERATIONS-OS-BUILD-SPEC-v1.1.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.goto("/os/prompt-pack-creator-seller-success");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Prompt-Pack-Creator-Seller-Success-12-Workflow-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/PROMPT-PACK-CREATOR-SELLER-SUCCESS-OS-BUILD-SPEC-v1.1.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.goto("/os/lovable-advanced-feature-library");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Lovable-Advanced-Feature-Prompt-Library-Dossier-v1.0.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.goto("/os/lovable-workflow-platform-library");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Lovable-Workflow-Platform-Prompt-Library-Dossier-v1.0.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.goto("/os/proof-or-kill-validation");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Proof-or-Kill-Constraint-Forge-OS-Complete-5-Source-Documents-and-Build-Dossier-v1.1.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/main-street-business-acquisition");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Main-Street-Business-Acquisition-OS-AcquireFlow-Complete-9-Source-Documents-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/brokers-transaction-os");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Brokers-Transaction-OS-Complete-11-Source-Documents-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/creative-finance-broker-edition");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Creative-Finance-OS-Broker-Edition-Complete-7-Prompt-Pack-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/decision-os");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Decision-OS-Complete-38-Recovered-Documents-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/affiliate-kernel");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Affiliate-Kernel-OS-Complete-4-Source-Documents-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");

  await page.goto("/os/creative-finance-os");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Creative-Finance-OS-Complete-28-Source-Document-and-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("download", "");
  await expect(page.getByRole("heading", { name: "Creative Finance OS" })).toBeVisible();
  await expect(page.locator(".os-detail-sidebar").locator('a[href="/os/creative-finance-os"]')).toHaveClass(/active/);
  
  await page.goto("/os/deathbed-regret-predictor");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Deathbed-Regret-Predictor-OS-Complete-4-Source-Documents-and-Safe-Build-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/LIFE-TRAJECTORY-REFLECTION-OS-SAFE-BUILD-SPEC-v1.0.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(4);
  await expect(page.getByText(/not therapy, diagnosis, mental-health screening/i)).toBeVisible();
  const sidebar = page.locator(".os-detail-sidebar");
  await expect(sidebar.locator('a[href="/os/deathbed-regret-predictor"]')).toHaveClass(/active/);
  await expect(sidebar.getByRole("link", { name: /Day Trader Edge OS/ })).toHaveAttribute("href", "/os/day-trader-edge");
  await sidebar.getByRole("link", { name: /Day Trader Edge OS/ }).click();
  await expect(page).toHaveURL(/day-trader-edge$/);
  await expect(page.getByRole("heading", { name: "Day Trader Edge OS" })).toBeVisible();

  await page.goto("/os/grant-writing-nonprofit");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/FundFlow-Grant-Writing-Nonprofit-Fundraising-OS-Source-Recovery-Dossier-v1.0.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/FUNDFLOW-GRANT-WRITING-NONPROFIT-FUNDRAISING-OS-SOURCE-RECOVERY-BUILD-SPEC-v1.0.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);
  await expect(page.getByText(/Prompt 2 and Prompt 3 are referenced in the source but missing/i)).toBeVisible();

  await page.goto("/os/constraint-forge");
  await expect(page.locator(".os-dossier-viewer")).toHaveAttribute("src", "/os-dossiers/Proof-or-Kill-Constraint-Forge-OS-Complete-5-Source-Documents-and-Build-Dossier-v1.1.pdf");
  await expect(page.getByRole("link", { name: "Download spec" })).toHaveAttribute("href", "/os-dossiers/PROOF-OR-KILL-CONSTRAINT-FORGE-OS-BUILD-SPEC-v1.1.pdf");
  await expect(page.locator(".os-dossier-source-files li")).toHaveCount(1);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
