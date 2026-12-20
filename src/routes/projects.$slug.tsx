import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { projects, groupFor, slugFor, lifecycleFor, accessFor } from "../data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => projects.find((project) => slugFor(project) === params.slug) ?? null,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? loaderData.name + " | MycoMind Portfolio" : "Project not found | MycoMind" },
      { name: "description", content: loaderData ? `${loaderData.name}: ${loaderData.description}`.slice(0, 155) : "Project details from the MycoMind portfolio." },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" },
      ...(loaderData ? [{ name: "keywords", content: [loaderData.name, loaderData.category, ...loaderData.description.split(/[.,;:]/).slice(0, 5)].join(", ") }] : []),
      ...(loaderData ? [
        { property: "og:type", content: "website" },
        { property: "og:title", content: `${loaderData.name} | MycoMind` },
        { property: "og:description", content: loaderData.description },
        { property: "og:url", content: `https://mycomind-portfolio.pages.dev/projects/${slugFor(loaderData)}` },
        { property: "og:image", content: loaderData.screenshot ? `https://mycomind-portfolio.pages.dev${loaderData.screenshot}` : "https://mycomind-portfolio.pages.dev/og-image.png" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${loaderData.name} | MycoMind` },
        { name: "twitter:description", content: loaderData.description },
      ] : []),
    ],
    links: loaderData ? [{ rel: "canonical", href: `https://mycomind-portfolio.pages.dev/projects/${slugFor(loaderData)}` }] : [],
  }),
  component: ProjectDetailPage,
});

const caseStudies: Record<string, {
  challenge: string;
  approach: string;
  capabilities: string[];
  boundaries: string;
  evidence?: { label: string; path: string }[];
}> = {
  mycomind: {
    challenge: "The original, experimental, and XX1 generations each held useful capabilities. The challenge is bringing them into one maintainable workspace that feels like a capable assistant—not another crowded control panel—and that can keep useful context between tasks.",
    approach: "Build one canonical, local-first application around a conversation-first interface. Its own SQLite memory, first-party local filesystem gateway, optional plugins, task-specific agent coordination, and activity-driven Adaptive Workspace form the shared foundation.",
    capabilities: [
      "React/Vite interface, Hono API, and SQLite/Drizzle persistence",
      "Scoped durable memory, searchable continuity, and resumable task handoffs",
      "Owner-approved local folders with read/write controls and audited MCP file operations",
      "Project and conversation agents, specialist planning, Git checkpoints, and guarded rollback",
      "Optional plugin/MCP integrations plus native Book Studio and Marketing Workspace modules",
      "Adaptive Workspace that can respond to specialist, command, and file-change activity",
    ],
    boundaries: "MycoMind is a local application, not a public hosted service. Folder access is limited to roots the owner explicitly approves; unrestricted disk access is not enabled. Native specialist spawning, per-agent cost enforcement, full GUI computer control, and complete end-to-end task journeys still require live certification. The screenshot is a fresh capture of the running local app; it is not a hosted demo.",
    evidence: [
      { label: "Canonical application overview", path: "README.md" },
      { label: "Architecture and system boundaries", path: "docs/ARCHITECTURE.md" },
      { label: "Current build and verification status", path: "docs/BUILD-STATUS.md" },
    ],
  },
  quotecheck: {
    challenge: "Contractor quotes can hide important differences in scope, exclusions, quantities, and arithmetic. A headline total alone is not enough to compare bids responsibly.",
    approach: "Make the document itself the source of truth: extract quote content in the browser, reconcile printed and calculated totals, and keep findings tied to excerpts and page references.",
    capabilities: [
      "Browser-local PDF extraction and OCR",
      "Line-item, category-total, and arithmetic reconciliation",
      "Comparison of up to four same-trade bids with exclusions kept visible",
      "Evidence-linked findings and downloadable PDF reports",
    ],
    boundaries: "Quote documents are not uploaded to a quote-analysis backend. AI review is disabled in the standard workflow. The public deployment is listed above, but real iPhone Safari/WebKit automation remains unverified.",
  },
  fairprocess: {
    challenge: "Property due-process questions can involve information spread across maps, public records, and dated events. Reviewing each source in isolation makes inconsistencies harder to spot.",
    approach: "The portfolio describes an evidence-first workflow that brings GIS, public-record ingestion, AI extraction, timeline generation, and discrepancy detection into one analysis process.",
    capabilities: [
      "GIS and property-context analysis",
      "Public-record ingestion",
      "AI-assisted information extraction",
      "Timeline generation and discrepancy detection",
    ],
    boundaries: "A Cloudflare Worker deployment is listed for exploration. Detailed runtime, data-source coverage, production validation, and operational limitations have not yet been documented in this portfolio, so no claims about those areas are made here.",
  },
  "mail-a-pdf": {
    challenge: "PDF work often gets split across separate tools for viewing, page handling, form completion, annotation, and export. The goal is a focused document workspace that is useful before any physical-mail workflow is connected.",
    approach: "Build around a browser-local PDF workflow and a reusable PDF engine, keeping document operations inside the workspace and treating mailing as a separate capability rather than implying it is already connected.",
    capabilities: [
      "Local PDF rendering and document viewing",
      "Page operations and document export",
      "OCR, form editing, and annotation workflows",
      "A reusable PDF engine shared with the wider document-platform work",
    ],
    boundaries: "The portfolio records this as an active application repository, not a verified live deployment. Some workflows are documented as implemented while others still require completion or browser verification. Physical mailing, payment, and delivery are not claimed as connected capabilities.",
  },
  sentinel: {
    challenge: "Investigative work can involve imported activity records, social-feed material, and signals that need to be reviewed together. The aim is to organize those inputs into a traceable analysis workspace rather than make unsupported claims from isolated indicators.",
    approach: "Separate the local analysis engine from the protected hosted demonstration. Keep findings tied to available evidence and clearly distinguish replayed demonstration output from live analysis.",
    capabilities: [
      "Private dashboard protected by Cloudflare Access",
      "Review of agent-activity records and imported social-feed material",
      "Pattern triage and evidence-backed findings",
      "A Python analysis engine available for local execution",
    ],
    boundaries: "The hosted Worker is a recorded engine-session demo: dashboard actions replay saved results and do not run a live monitoring feed. The Python Workers and D1 staging runtime remains in development and requires runtime, persistence, security, and real-feed validation before production claims are appropriate.",
  },
  mycocommander: {
    challenge: "MycoMind needs a dependable way to inspect a user's local project workspace without relying on a hosted computer service or granting broad, uncontrolled access to the Mac.",
    approach: "Create a separate local service with explicitly approved directory roots, conservative file visibility, and an append-only record of approval decisions. Keep potentially destructive capabilities out of the initial milestone.",
    capabilities: [
      "Self-hosted local service bound to 127.0.0.1",
      "Browsing only within explicitly approved workspace roots",
      "Read-only previews of small text files with hidden and sensitive paths excluded",
      "An append-only JSONL audit trail for proposed operations and approve/deny decisions",
    ],
    boundaries: "The current milestone does not execute shell commands, write or delete workspace files, install packages, push Git, or deploy projects. Approval decisions are recorded for audit; they do not execute the proposed operation. MycoMind-owned remote pairing and controlled command execution remain roadmap items.",
  },
  civicsignal: {
    challenge: "Government activity and public spending information is spread across separate official sources. Researchers need a practical way to discover relevant records while retaining a clear path back to the source.",
    approach: "Bring recent Federal Register documents and federal contract-award activity into one source-linked workspace. Keep API requests server-side and distinguish implemented connectors from those awaiting credentials.",
    capabilities: [
      "Recent Federal Register document discovery",
      "Recent federal contract-award activity from USAspending.gov",
      "Source links retained alongside returned records",
      "Server-side API requests",
      "Congress.gov connector implemented but disabled until its private API key is configured",
    ],
    boundaries: "The current feed is not a persistent archive. Scheduled ingestion, caching, deduplication, authentication, database-backed history, and a comprehensive 50-state/local-government index are not yet implemented. The repository is private and the application has no verified public deployment. Treat the workspace as source discovery and research support, not as an automated investigative conclusion engine.",
    evidence: [
      { label: "Project scope and current implementation", path: "README.md" },
      { label: "Application configuration", path: "src/app-config.ts" },
      { label: "Government data functions", path: "src/data/government-data.functions.ts" },
    ],
  },
  permitsignal: {
    challenge: "Municipal permit, planning, bid, and development information is scattered across portals and documents. Contractors need a way to identify potentially relevant work while retaining the source evidence needed to verify each lead.",
    approach: "Build a repeatable ingestion pipeline that fetches authorized public sources, detects document changes, extracts structured signals, and stores each opportunity with source URLs, excerpts, document hashes, matched terms, and a rule-based relevance score.",
    capabilities: [
      "Host- and redirect-validated public-source crawling with response-size limits",
      "HTML and text-PDF extraction with content hashing and change detection",
      "Deterministic signals for permits, bids, planning, zoning, development, licenses, filings, and transfers",
      "SQLite persistence, API-key-protected production routes, CSV export, run history, and source inventory",
      "A Humboldt County Accela connector with pagination and explicit completeness reporting",
      "Automated tests covering extraction, security boundaries, source manifests, persistence, and change detection",
    ],
    boundaries: "The Accela connector is manually invoked; no recurring scrape schedule is enabled, and the browser UI does not yet trigger that connector directly. The displayed confidence is a heuristic, not a calibrated probability or guarantee of a qualified lead. Scanned-page OCR remains gated pending human-review controls. The documented $0/month configuration is local-only with a persistent Docker volume, not a public hosted service.",
    evidence: [
      { label: "Product and implementation overview", path: "README.md" },
      { label: "Product scope and integrity rules", path: "docs/PRODUCT_VISION.md" },
      { label: "Production release gates", path: "docs/PRODUCTION_READINESS.md" },
      { label: "Accela connector tests", path: "tests/test_accela.py" },
      { label: "Crawler and API security tests", path: "tests/test_security.py" },
    ],
  },
  trusttrace: {
    challenge: "Suspicious links, messages, screenshots, and online offers often need more than a simple reputation lookup. A useful review should show what the browser actually observed and why a warning was raised.",
    approach: "Use an isolated browser inspection flow and combine captured page evidence with domain-age checks, phishing-feed comparison, screenshot OCR, and explainable message and URL analysis. Keep reports private and make the findings inspectable.",
    capabilities: [
      "Isolated Playwright browser inspection with private-network and localhost request blocking",
      "Redirect, page metadata, form, credential-field, and page-text capture",
      "Screenshot and HTML evidence archives",
      "RDAP domain-age checks and optional local phishing-domain feed comparison",
      "Screenshot OCR, urgency and impersonation signal analysis, and explainable risk findings",
      "SQLite/libSQL report records with evidence stored on a persistent filesystem volume",
    ],
    boundaries: "TrustTrace identifies observable warning signs; it cannot guarantee that a site or message is safe or fraudulent. The phishing feed is optional and scans still run without it. The repository does not establish a completed live-service security audit or a verified production deployment. The browser scanner should not be exposed in a shared unrestricted network.",
    evidence: [
      { label: "Product behavior and safety boundaries", path: "README.md" },
      { label: "Risk scoring tests", path: "tests/risk-engine.test.ts" },
      { label: "URL and request-boundary tests", path: "tests/url-security.test.ts" },
      { label: "Message analysis tests", path: "tests/message-analyzer.test.ts" },
    ],
  },
  trusteebridge: {
    challenge: "A successor trustee may suddenly need to organize people, assets, liabilities, documents, professional contacts, and dozens of time-sensitive tasks. Generic folders and checklists do not provide a coherent case record.",
    approach: "Start with one narrow workflow—TrusteeStart for the first 30–90 days—and use a modular monolith so later trust-administration modules can be added without prematurely introducing microservices or a plugin marketplace.",
    capabilities: [
      "Structured records for trustees, beneficiaries, advisors, contacts, assets, and liabilities",
      "Task tracking with owner, status, and user-confirmed due dates",
      "Evidence and document metadata organization plus a portable administration binder direction",
      "Browser-local demo workspace with versioned JSON export and import",
      "A module architecture with explicit ownership of routes, services, permissions, migrations, and tests",
      "Reuse of the existing MycoMind TanStack foundation and PDF engine",
    ],
    boundaries: "This is a local prototype using synthetic demo data and browser-local storage. It has no authentication, encrypted storage, server-side permissions, private file storage, cloud sync, or production database. Document entries are metadata only; no files are uploaded. It must not be used for real trust, beneficiary, financial, or identity records.",
    evidence: [
      { label: "Product scope and current status", path: "README.md" },
      { label: "Modular architecture and contracts", path: "docs/ARCHITECTURE.md" },
      { label: "Foundation implementation status", path: "docs/FOUNDATION-STATUS.md" },
      { label: "Security and privacy boundary", path: "docs/SECURITY-PRIVACY.md" },
    ],
  },
  parcelproof: {
    challenge: "Property due diligence often requires records from multiple agencies and disciplines. A reviewer needs to distinguish verified evidence from requested records, missing information, and unresolved conflicts without turning a partial file into a false conclusion.",
    approach: "Organize a parcel review around ten evidence categories and deterministic completeness rules. A verified item must carry a source citation, responsible source, and record date before the system can call the evidence complete.",
    capabilities: [
      "Parcel review workspace initialized from an address or assessor parcel number",
      "Ten categories spanning identity, ownership, legal description, zoning, permits, code enforcement, taxes, access, utilities, and hazards",
      "Evidence status, agency, source URL, official reference, record date, and reviewer notes",
      "Deterministic completeness and findings from user-entered evidence",
      "Validated JSON import, portable JSON and Markdown exports, and printable evidence reports",
    ],
    boundaries: "ParcelProof does not automatically collect records or certify title, ownership, boundaries, legal access, compliance, buildability, environmental safety, or investment suitability. Browser storage is tied to the current browser profile and origin, so users must export backups. A complete evidence checklist is not a legal, title, survey, engineering, environmental, appraisal, or tax opinion.",
    evidence: [
      { label: "Product behavior and evidence decisions", path: "README.md" },
      { label: "Official Humboldt research starting points", path: "docs/HUMBOLDT_OFFICIAL_SOURCES.md" },
      { label: "Privacy and limitations", path: "docs/PRIVACY_AND_LIMITATIONS.md" },
    ],
  },
  accessforge: {
    challenge: "Organizations publish large collections of PDF and Office documents but may lack the capacity to inspect each file, prioritize defects, and preserve a defensible record of what was checked.",
    approach: "Build a self-hosted audit workflow that combines format-specific analysis, a weighted readiness score, a separate conformance gate, evidence-linked findings, and optional human-reviewed PDF remediation. The two result types are kept distinct so a high score is never mistaken for legal conformance.",
    capabilities: [
      "Auditing of PDF, DOCX, PPTX, and XLSX documents",
      "WCAG-aligned category scoring with a separate machine-checkable conformance verdict",
      "URL-based analysis, bounded batch uploads, fleet auditing, and exportable reports",
      "Evidence-linked findings, prioritized fix guidance, and expiring shareable reports",
      "Optional PDF remediation with regression rejection and lifecycle evidence",
      "A documented API, web, and CLI test suite covering scoring, document parsing, security, exports, and accessibility behavior",
    ],
    boundaries: "Automated results are diagnostic decision support, not a legal opinion, WCAG certification, or guarantee that every defect will be found. Manual review and assistive-technology testing remain necessary. PDF remediation is disabled by default and should be enabled only by a named operator for a bounded, authorized engagement. The commercial product layer, billing, and agency workflow remain in development; the disabled Worker subdomain is not presented as a live service.",
    evidence: [
      { label: "Technical overview and documented test inventory", path: "README.md" },
      { label: "Product promise and launch boundaries", path: "PRODUCT.md" },
      { label: "Scoring and security design", path: "docs/archive/00-master-design.md" },
      { label: "Core scoring and conformance tests", path: "apps/api/src/__tests__/scorer.test.ts" },
      { label: "URL-fetch security tests", path: "apps/api/src/__tests__/urlPolicy.test.ts" },
    ],
  },
};

const workflowGuides: Record<string, { label: string; title: string; detail: string }[]> = {
  mycomind: [
    { label: "Set the context", title: "Start with the project and the task.", detail: "Bring the relevant project, conversation history, and approved working folders into one local workspace. Persistent memory and scoped context are part of the documented foundation." },
    { label: "Coordinate the work", title: "Plan the work around the task.", detail: "Use a task plan and specialist responsibilities instead of a fixed dashboard of agents. Native specialist spawning and per-agent cost enforcement still require live certification." },
    { label: "Review and preserve", title: "Keep file changes and recovery visible.", detail: "Owner-approved filesystem roots, audited operations, Git checkpoints, and guarded rollback are designed to keep local work inspectable and recoverable." },
  ],
  quotecheck: [
    { label: "Add the quote", title: "Keep the document in the browser workflow.", detail: "Load a PDF or scan for local extraction and OCR. Quote documents are not uploaded to a quote-analysis backend." },
    { label: "Reconcile the numbers", title: "Compare the printed quote with its underlying scope.", detail: "Review line items, category totals, largest charges, arithmetic differences, exclusions, unanswered questions, and comparable same-trade bids." },
    { label: "Export the evidence", title: "Make findings traceable back to the source.", detail: "Generate a PDF report with findings, excerpts, and page references so the reasoning can be checked against the original document." },
  ],
  fairprocess: [
    { label: "Establish context", title: "Start with the property and its surrounding records.", detail: "Use GIS and property context as the organizing frame for the due-process review." },
    { label: "Bring in records", title: "Collect the available public-record material.", detail: "The documented platform approach combines public-record ingestion with AI-assisted extraction; specific source coverage still needs runtime documentation." },
    { label: "Review the sequence", title: "Build a timeline and inspect discrepancies.", detail: "Arrange events and extracted information chronologically, then identify inconsistencies that deserve closer source review." },
  ],
  "mail-a-pdf": [
    { label: "Open a document", title: "Render the PDF in the workspace.", detail: "The application is organized around browser-local document viewing and a reusable PDF engine." },
    { label: "Work with pages", title: "Make focused document changes.", detail: "The repository documents page operations, OCR, form editing, and annotation workflows; some capabilities still require completion or browser verification." },
    { label: "Export a copy", title: "Keep document export separate from physical mailing.", detail: "The PDF workspace is intended to be useful on its own. Payment, postage, and physical delivery are not represented as connected capabilities." },
  ],
  permitsignal: [
    { label: "Choose a source", title: "Start with an authorized public information source.", detail: "The ingestion design validates hosts and redirects, applies response-size limits, and records the source being checked. The Accela connector is manually invoked." },
    { label: "Extract changes", title: "Turn pages and documents into structured signals.", detail: "HTML and text PDFs are extracted, hashed, and checked for changes; deterministic rules identify permit, bid, planning, zoning, and related signals." },
    { label: "Inspect the lead", title: "Keep the evidence beside the opportunity.", detail: "Review source URLs, excerpts, document hashes, matched terms, and the rule-based relevance score. The score is a heuristic, not a probability or guarantee." },
  ],
  accessforge: [
    { label: "Submit documents", title: "Audit supported PDF and Office formats.", detail: "The documented platform analyzes PDF, DOCX, PPTX, and XLSX files using format-specific checks." },
    { label: "Review findings", title: "Separate readiness scoring from conformance.", detail: "A weighted readiness score and a separate machine-checkable conformance gate are kept distinct, with findings linked to evidence." },
    { label: "Validate fixes", title: "Keep a human reviewer in the loop.", detail: "Manual review and assistive-technology testing remain necessary. PDF remediation is disabled by default; automated output is not a legal opinion or WCAG certification." },
  ],
};

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const [screenshotOpen, setScreenshotOpen] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const workflow = project ? workflowGuides[slugFor(project)] : undefined;
  useEffect(() => setActiveWorkflowStep(0), [project?.name]);
  useEffect(() => {
    if (!screenshotOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setScreenshotOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [screenshotOpen]);
  if (!project) {
    return <main className="detail-page"><p className="eyebrow">PROJECT NOT FOUND</p><h1>This project isn't in the portfolio.</h1><Link to="/">Back to all projects</Link></main>;
  }
  const live = lifecycleFor(project) === "Live" && accessFor(project) === "Public" && Boolean(project.deployment);
  const relatedProjects = projects
    .filter((candidate) => candidate.name !== project.name && groupFor(candidate) === groupFor(project))
    .slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": `${project.name} | MycoMind`,
        "description": project.description,
        "url": `https://mycomind-portfolio.pages.dev/projects/${slugFor(project)}`,
        "isPartOf": { "@type": "WebSite", "name": "MycoMind Portfolio", "url": "https://mycomind-portfolio.pages.dev/" },
        "about": {
          "@type": groupFor(project) === "Business Websites" ? "WebSite" : "SoftwareApplication",
          "name": project.name,
          "applicationCategory": project.category,
          "description": project.description,
          ...(project.screenshot ? { "image": `https://mycomind-portfolio.pages.dev${project.screenshot}` } : {}),
          ...(project.deployment && live ? { "installUrl": project.deployment } : {}),
          ...(project.repo ? { "sameAs": [`https://github.com/mycomind4-arch/${project.repo}`] } : {}),
          "additionalProperty": { "@type": "PropertyValue", "name": "Project maturity", "value": project.status },
        },
      },
    ],
  };
  return (
    <main className="detail-page product-landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="detail-topbar"><Link to="/" className="brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link><a href="/#work">← All projects</a></header>
      <section className="detail-hero">
        <p className="eyebrow">{project.category}</p>
        <div className="detail-title-row"><h1>{project.name}<span>.</span></h1><span className="status-pill"><i />{lifecycleFor(project)}</span></div>
        <p className="detail-lead">{project.description}</p>
        <div className="detail-tags"><span>{groupFor(project)}</span><span>Independent project</span>{project.repo && <span>Source available on GitHub</span>}</div>
        <div className="product-hero-actions">
          {live && project.deployment ? <a className="product-primary-cta" href={project.deployment} target="_blank" rel="noreferrer">Explore the live app <span>↗</span></a> : accessFor(project) === "Access controlled" && project.deployment ? <a className="product-primary-cta" href={project.deployment} target="_blank" rel="noreferrer">Open access-controlled demo <span>↗</span></a> : <span className="product-primary-cta product-cta-muted">{lifecycleFor(project) === "Local" ? "Local application · not hosted" : "No public live demo is listed"}</span>}
          {project.repo && <a className="product-secondary-cta" href={`https://github.com/mycomind4-arch/${project.repo}`} target="_blank" rel="noreferrer">Inspect the source <span>↗</span></a>}
        </div>
      </section>
      <section className="detail-preview">
        {project.screenshot ? (
          <button className="detail-image-trigger" type="button" onClick={() => setScreenshotOpen(true)} aria-label={"Expand " + project.name + " screenshot"}>
            <img src={project.screenshot} alt={project.name + " application screenshot"} />
            <span className="image-expand-hint">VIEW FULL SIZE <i>↗</i></span>
          </button>
        ) : <div className="detail-concept"><span>PROJECT CONCEPT PREVIEW</span><strong>{project.name}</strong><small>{project.category}</small></div>}
      </section>
      {screenshotOpen && project.screenshot && (
        <div className="screenshot-lightbox" role="dialog" aria-modal="true" aria-label={project.name + " screenshot viewer"} onClick={() => setScreenshotOpen(false)}>
          <button className="lightbox-close" type="button" aria-label="Close screenshot viewer" onClick={() => setScreenshotOpen(false)}>×</button>
          <img src={project.screenshot} alt={project.name + " full-size application screenshot"} onClick={(event) => event.stopPropagation()} />
          <p>ESC OR CLICK OUTSIDE TO CLOSE</p>
        </div>
      )}
      <section className="project-record" aria-labelledby="project-record-title">
        <div className="project-record-heading">
          <div><p className="eyebrow">PROJECT RECORD</p><h2 id="project-record-title">What is available <span>right now.</span></h2></div>
          <p>Availability is described from the portfolio record—not inferred from a screenshot or an HTTP response.</p>
        </div>
        <dl className="project-record-grid">
          <div><dt>Lifecycle</dt><dd><span className={"record-state state-" + lifecycleFor(project).toLowerCase().replace(/[^a-z]+/g, "-")}>{lifecycleFor(project)}</span></dd></div>
          <div><dt>Access</dt><dd>{accessFor(project)}</dd></div>
          <div><dt>Source code</dt><dd>{project.repo ? "GitHub repository linked" : "No public repository linked"}</dd></div>
          <div><dt>Deployment</dt><dd>{live ? "Public deployment listed" : accessFor(project) === "Access controlled" && project.deployment ? "Protected demo listed" : project.deployment ? "Deployment link listed · not classed as public live" : "No deployment listed"}</dd></div>
          <div><dt>Visual preview</dt><dd>{project.screenshot ? "Application screenshot available" : "No application screenshot"}</dd></div>
          <div><dt>Documentation</dt><dd>{caseStudies[slugFor(project)] ? "Detailed case study" : project.details ? "Project notes available" : "Summary only"}</dd></div>
        </dl>
        <div className="project-record-links">
          {project.repo && <a href={"https://github.com/mycomind4-arch/" + project.repo} target="_blank" rel="noreferrer">Inspect repository ↗</a>}
          {project.deployment && <a href={project.deployment} target="_blank" rel="noreferrer">{accessFor(project) === "Access controlled" ? "Open protected demo ↗" : "Open listed deployment ↗"}</a>}
          {project.deployments?.map((deployment) => <a key={deployment.url} href={deployment.url} target="_blank" rel="noreferrer">{deployment.label} ↗</a>)}
        </div>
      </section>
      {workflow && <section className="workflow-guide" aria-labelledby="workflow-guide-title">
        <div className="workflow-guide-heading">
          <div><p className="eyebrow">A CLOSER LOOK</p><h2 id="workflow-guide-title">How the workflow <span>fits together.</span></h2></div>
          <p>A guided explanation of the documented design—not a live interactive demo.</p>
        </div>
        <div className="workflow-guide-body">
          <div className="workflow-step-list" role="group" aria-label="Workflow steps">
            {workflow.map((step, index) => <button type="button" key={step.label} className={activeWorkflowStep === index ? "is-active" : ""} aria-pressed={activeWorkflowStep === index} onClick={() => setActiveWorkflowStep(index)}>
              <span>0{index + 1}</span><strong>{step.label}</strong><i>↗</i>
            </button>)}
          </div>
          <article className="workflow-step-detail" aria-live="polite">
            <span>STEP 0{activeWorkflowStep + 1} / 03</span>
            <h3>{workflow[activeWorkflowStep].title}</h3>
            <p>{workflow[activeWorkflowStep].detail}</p>
          </article>
        </div>
      </section>}
      {caseStudies[slugFor(project)] && (() => {
        const study = caseStudies[slugFor(project)];
        return <section className="case-study" aria-labelledby="case-study-title">
          <div className="case-study-heading">
            <p className="eyebrow">SELECTED CASE STUDY</p>
            <h2 id="case-study-title">Problem, design, <span>and evidence.</span></h2>
            <p>A repository-grounded account of the problem, implementation choices, documented capabilities, and current limitations.</p>
          </div>
          <div className="case-study-grid">
            <article className="case-study-panel case-study-challenge">
              <span>01 / THE CHALLENGE</span>
              <h3>Why it exists</h3>
              <p>{study.challenge}</p>
            </article>
            <article className="case-study-panel case-study-approach">
              <span>02 / THE APPROACH</span>
              <h3>How it is shaped</h3>
              <p>{study.approach}</p>
            </article>
            <article className="case-study-panel case-study-capabilities">
              <span>03 / CAPABILITIES</span>
              <h3>What it brings together</h3>
              <ul>{study.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
            </article>
            <article className="case-study-panel case-study-boundaries">
              <span>04 / CURRENT BOUNDARIES</span>
              <h3>What is not claimed</h3>
              <p>{study.boundaries}</p>
            </article>
          </div>
          {study.evidence && <div className="case-study-evidence">
            <div><span>05 / SOURCE TRAIL</span><strong>Inspect the underlying project records</strong></div>
            <ul>{study.evidence.map((item) => <li key={item.path}><a href={"https://github.com/mycomind4-arch/" + project.repo + "/blob/main/" + item.path} target="_blank" rel="noreferrer">{item.label} <span>↗</span></a></li>)}</ul>
          </div>}
        </section>;
      })()}
      <section className="detail-information">
        <div><p className="eyebrow">THE PRODUCT</p><h2>What it does</h2><p>{project.details ?? project.description + " This project is part of an evolving independent software portfolio. Its current maturity is shown above; the source repository is the best place to inspect implementation progress."}</p></div>
        <aside><p className="eyebrow">EXPLORE</p>{project.repo && <a href={"https://github.com/mycomind4-arch/" + project.repo} target="_blank" rel="noreferrer">View source on GitHub ↗</a>}{project.deployment && <a href={project.deployment} target="_blank" rel="noreferrer">{accessFor(project) === "Access controlled" ? "Open access-controlled demo ↗" : "Open deployment ↗"}</a>}{project.deployments?.map((deployment) => <a key={deployment.url} href={deployment.url} target="_blank" rel="noreferrer">{deployment.label} ↗</a>)}<span className="detail-status">Lifecycle: {lifecycleFor(project)} · Access: {accessFor(project)} · Current status: {project.status}</span></aside>
      </section>
      <section className="product-faq">
        <p className="eyebrow">GOOD TO KNOW</p><h2>About {project.name}</h2>
        <details><summary>Is {project.name} available to use?</summary><p>{live ? `A public deployment is listed for ${project.name}. Follow the live application link above to explore it.` : `${project.name} is currently marked ${project.status.toLowerCase()}. Check the project source for its current development state.`}</p></details>
        <details><summary>Can I inspect how it is built?</summary><p>{project.repo ? `Yes. The source repository is linked above at github.com/mycomind4-arch/${project.repo}.` : "A public source repository is not currently linked for this project."}</p></details>
        <details><summary>Is this a paid product?</summary><p>Pricing and checkout have not been published on this portfolio page. No purchase or revenue claims are being made.</p></details>
      </section>
      {relatedProjects.length > 0 && <section className="related-projects" aria-label="Related projects">
        <div className="related-heading"><div><p className="eyebrow">MORE FROM THIS SECTOR</p><h2>Related work<span>.</span></h2></div><Link to="/">Explore the full portfolio ↗</Link></div>
        <div className="related-grid">{relatedProjects.map((related) => <Link className="related-card" to="/projects/$slug" params={{ slug: slugFor(related) }} key={related.name}>
          <div className="related-image">{related.screenshot ? <img src={related.screenshot} alt="" loading="lazy" /> : <span>M.</span>}</div>
          <div className="related-copy"><span>{related.category}</span><h3>{related.name}<i>↗</i></h3><p>{related.description}</p><small>{related.status}</small></div>
        </Link>)}</div>
      </section>}
      <footer className="detail-footer"><Link to="/">← Return to the portfolio</Link><span>MYCOMIND · INDEPENDENT DIGITAL WORKSHOP</span></footer>
    </main>
  );
}
