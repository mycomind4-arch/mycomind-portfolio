import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { projects, groupFor, slugFor } from "../data/projects";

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
}> = {
  mycomind: {
    challenge: "The original, experimental, and XX1 generations each held useful capabilities. The problem was bringing those capabilities into one maintainable workspace without creating another disconnected version.",
    approach: "Consolidate around one canonical, local-first application. Keep project workspaces, the agent, library, plugins, specialist studios, and reusable components inside a shared product foundation.",
    capabilities: [
      "React/Vite interface with a Hono backend and SQLite/Drizzle data layer",
      "Agent runtime with Git checkpoints and an independent verifier",
      "Local project workspaces, plugin/MCP manager, and reusable UI packages",
      "Native Book Studio incorporating the PerchReedsy editor",
    ],
    boundaries: "MycoMind is a local application, not a public hosted service. Preview and video-studio convergence remain on the integration roadmap. The separate Local-Superagent experiment remains preserved rather than being presented as a second canonical MycoMind.",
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
};

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const [screenshotOpen, setScreenshotOpen] = useState(false);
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
  const live = /LIVE/.test(project.status) && Boolean(project.deployment);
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
        <div className="detail-title-row"><h1>{project.name}<span>.</span></h1><span className="status-pill"><i />{project.status}</span></div>
        <p className="detail-lead">{project.description}</p>
        <div className="detail-tags"><span>{groupFor(project)}</span><span>Independent project</span>{project.repo && <span>Source available on GitHub</span>}</div>
        <div className="product-hero-actions">
          {live && project.deployment ? <a className="product-primary-cta" href={project.deployment} target="_blank" rel="noreferrer">Explore the live app <span>↗</span></a> : <span className="product-primary-cta product-cta-muted">{project.status.includes("LOCAL") ? "Local application · not hosted" : "In development · preview status disclosed"}</span>}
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
      {caseStudies[slugFor(project)] && (() => {
        const study = caseStudies[slugFor(project)];
        return <section className="case-study" aria-labelledby="case-study-title">
          <div className="case-study-heading">
            <p className="eyebrow">SELECTED CASE STUDY</p>
            <h2 id="case-study-title">From problem to <span>working system.</span></h2>
            <p>A concise account of the problem, product approach, capabilities, and current boundaries.</p>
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
        </section>;
      })()}
      <section className="product-value-grid" aria-label="Product highlights">
        <article><span>01 / PURPOSE</span><h2>Built for a clear job.</h2><p>{project.description}</p></article>
        <article><span>02 / APPROACH</span><h2>Practical by design.</h2><p>{project.details ? project.details.split(/[.!?]/).slice(0, 2).join(". ") + "." : "A focused independent project, documented with its current maturity and available source links."}</p></article>
        <article><span>03 / TRANSPARENCY</span><h2>Know what is ready.</h2><p>{live ? "A live application link is listed for this project. Availability and capabilities may change as the project evolves." : `This project is currently marked ${project.status.toLowerCase()}. It is not presented as a verified public production service.`}</p></article>
      </section>
      <section className="detail-information">
        <div><p className="eyebrow">THE PRODUCT</p><h2>What it does</h2><p>{project.details ?? project.description + " This project is part of an evolving independent software portfolio. Its current maturity is shown above; the source repository is the best place to inspect implementation progress."}</p></div>
        <aside><p className="eyebrow">EXPLORE</p>{project.repo && <a href={"https://github.com/mycomind4-arch/" + project.repo} target="_blank" rel="noreferrer">View source on GitHub ↗</a>}{project.deployment && <a href={project.deployment} target="_blank" rel="noreferrer">Open live application ↗</a>}{project.deployments?.map((deployment) => <a key={deployment.url} href={deployment.url} target="_blank" rel="noreferrer">{deployment.label} ↗</a>)}<span className="detail-status">Current status: {project.status}</span></aside>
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
