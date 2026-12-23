import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, groupFor, slugFor, lifecycleFor, accessFor } from "../data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MycoMind — Independent Software, AI Tools & Digital Products" },
      { name: "description", content: "Explore independent software, AI-assisted tools, document workflows, research systems, books, and digital products built in the MycoMind workshop." },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "MycoMind — Independent Software & Digital Products" },
      { property: "og:description", content: "A living collection of independent software, AI tools, research systems, books, and digital products." },
      { property: "og:url", content: "https://mycomind-portfolio.pages.dev/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mycomind-portfolio.pages.dev/" }],
  }),
  component: PortfolioPage,
});

const sectorNotes: Record<string, string> = {
  "AI & Developer Tools": "Tools for building, connecting, and operating software systems.",
  "Other Experiments": "Unusual ideas, prototypes, and work that does not fit one box.",
  "Creative Tools": "Publishing, image-making, sound, and creative production.",
  "Finance & Research": "Research systems that turn complex information into useful signals.",
  "Civic & Property": "Public information, places, property, permits, and accountability.",
  "Documents & Legal": "Document intelligence, evidence, correspondence, and practical workflows.",
  "Business Websites": "Focused digital storefronts and sites for real-world businesses.",
};

function PortfolioPage() {
  const [activeGroup, setActiveGroup] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteIndex, setPaletteIndex] = useState(0);
  const paletteInput = useRef<HTMLInputElement>(null);

  const groups = useMemo(() => ["All", ...Array.from(new Set(projects.map(groupFor)))], []);
  const featuredNames = ["MycoMind", "QuoteCheck", "FairProcess", "Mail-a-PDF", "PermitSignal", "AccessForge"];
  const featuredProjects = featuredNames
    .map((name) => projects.find((project) => project.name === name))
    .filter((project): project is (typeof projects)[number] => Boolean(project));
  const featuredStories: Record<string, { kicker: string; focus: string[]; note: string }> = {
    MycoMind: {
      kicker: "THE LOCAL-FIRST WORKSPACE",
      focus: ["Persistent project memory", "Owner-approved local file access", "Task-specific agent coordination"],
      note: "A running local application with explicit folder permissions—not an unrestricted hosted agent.",
    },
    QuoteCheck: {
      kicker: "DOCUMENT & QUOTE INTELLIGENCE",
      focus: ["Browser-local PDF analysis", "Arithmetic and scope reconciliation", "Evidence-linked report export"],
      note: "A public deployment is listed; quote documents stay in the browser workflow rather than a quote-analysis backend.",
    },
    FairProcess: {
      kicker: "PROPERTY PROCESS TRANSPARENCY",
      focus: ["GIS and property context", "Public-record ingestion", "Timelines and discrepancy review"],
      note: "A public Worker deployment is listed. Runtime coverage and production validation are not yet documented here.",
    },
    "Mail-a-PDF": {
      kicker: "THE DOCUMENT WORKSPACE",
      focus: ["Local PDF rendering", "Page operations and export", "OCR and form-editing workflows"],
      note: "The application repository is available; the former deployment has not been verified against the current source.",
    },
    PermitSignal: {
      kicker: "PUBLIC-SECTOR OPPORTUNITY RESEARCH",
      focus: ["Authorized public-source ingestion", "Document change detection", "Traceable permit and bid signals"],
      note: "The Accela connector is manually invoked; recurring collection and direct UI triggering are not claimed.",
    },
    AccessForge: {
      kicker: "DOCUMENT ACCESSIBILITY REVIEW",
      focus: ["PDF and Office document audits", "Evidence-linked findings", "Human review and validation"],
      note: "The commercial product layer remains in development; automated findings are diagnostic support, not certification.",
    },
  };
  const liveProjects = projects.filter((project) => lifecycleFor(project) === "Live").length;
  const screenshotProjects = projects.filter((project) => Boolean(project.screenshot)).length;

  const visibleProjects = useMemo(() => projects.filter((project) => {
    const matchesGroup = activeGroup === "All" || groupFor(project) === activeGroup;
    const status = lifecycleFor(project);
    const matchesStatus = statusFilter === "All" || status === statusFilter;
    const query = searchTerm.trim().toLowerCase();
    const searchable = [
      project.name, project.category, project.description, project.details ?? "",
      project.status, project.repo ?? "", project.deployment ?? "",
      ...(project.deployments ?? []).map((deployment) => deployment.label),
    ].join(" ").toLowerCase();
    const matchesSearch = !query || searchable.includes(query);
    return matchesGroup && matchesStatus && matchesSearch;
  }), [activeGroup, searchTerm, statusFilter]);

  const atlasNodes = useMemo(() => groups.slice(1).map((group, index, all) => {
    const angle = (index / all.length) * Math.PI * 2 - Math.PI / 2;
    return {
      group,
      count: projects.filter((project) => groupFor(project) === group).length,
      x: 50 + Math.cos(angle) * 35,
      y: 50 + Math.sin(angle) * 35,
      lineX: 300 + Math.cos(angle) * 210,
      lineY: 300 + Math.sin(angle) * 210,
    };
  }), [groups]);

  const selectedCount = activeGroup === "All" ? projects.length : projects.filter((project) => groupFor(project) === activeGroup).length;
  const selectedDescription = activeGroup === "All"
    ? "Every project, prototype, and working system in the collection."
    : sectorNotes[activeGroup] ?? "A focused collection of independent work.";

  const selectGroup = (group: string) => {
    setActiveGroup(group);
    setStatusFilter("All");
    setSearchTerm("");
  };

  const paletteItems = useMemo(() => {
    const base: { label: string; detail: string; target?: string; href?: string; action?: () => void }[] = [
      { label: "All projects", detail: "Return to the full project atlas", target: "work", action: () => selectGroup("All") },
      { label: "Finished & monetized", detail: "Finished apps, readable books, and downloadable products", href: "/finished" },
      { label: "Books & products", detail: "Browse the complete books and products catalog", href: "/collections" },
      { label: "About the workshop", detail: "The thinking behind the work", target: "about" },
      { label: "Humstatic Soundscapes", detail: "Open the YouTube channel", href: "https://www.youtube.com/@HumstaticSoundscapes" },
      { label: "Get in touch", detail: "GitHub contact profile", target: "contact" },
      ...groups.slice(1).map((group) => ({ label: group, detail: `Explore ${group.toLowerCase()}`, target: "work", action: () => selectGroup(group) })),
      ...projects.map((project) => ({ label: project.name, detail: `${groupFor(project)} · ${project.status}`, target: "work", href: `/projects/${slugFor(project)}` })),
    ];
    const query = paletteQuery.trim().toLowerCase();
    return query ? base.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query)) : base;
  }, [groups, paletteQuery]);

  useEffect(() => {
    if (!paletteOpen) return;
    setPaletteIndex(0);
    const timer = window.setTimeout(() => paletteInput.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [paletteOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = !!target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const openPaletteItem = (item: (typeof paletteItems)[number]) => {
    item.action?.();
    if (item.href) window.location.href = item.href;
    else if (item.target) document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth" });
    setPaletteOpen(false);
    setPaletteQuery("");
  };

  const siteStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "name": "MycoMind", "url": "https://mycomind-portfolio.pages.dev/", "description": "An independent digital workshop creating software, AI-assisted tools, research systems, and digital products." },
      { "@type": "WebSite", "name": "MycoMind Portfolio", "url": "https://mycomind-portfolio.pages.dev/", "publisher": { "@type": "Organization", "name": "MycoMind" }, "inLanguage": "en-US" },
    ],
  };

  return (
    <main className="portfolio portfolio-atlas">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c") }} />
      <header className="topbar atlas-topbar">
        <a className="brand" href="#top" aria-label="MycoMind home">
          <span className="brand-mark">M</span>
          <span>MYCO<span className="brand-light">MIND</span></span>
        </a>
        <div className="atlas-topbar-note"><span className="topbar-pulse" /> INDEPENDENT DIGITAL WORKSHOP <i /> HUMBOLDT COUNTY, CA</div>
        <nav className="topbar-actions" aria-label="Quick navigation">
          <a href="#work">The work</a>
          <a href="/finished">Finished & monetized</a>
          <a href="/collections">Books & products</a>
          <a href="/os">OS Systems</a>
          <button className="palette-trigger" type="button" onClick={() => setPaletteOpen(true)}><span>⌕</span> Find anything <kbd>⌘ K</kbd></button>
        </nav>
      </header>

      <nav className="nav-rail" aria-label="Portfolio sections">
        <a href="#top" aria-label="Home"><span>✳</span><b>Overview</b></a>
        <a href="#atlas" aria-label="Project atlas"><span>◎</span><b>Project atlas</b></a>
        <a href="#work" aria-label="Projects"><span>▦</span><b>All projects</b></a>
        <a href="/finished" aria-label="Finished and monetized work"><span>✦</span><b>Finished & monetized</b></a>
        <a href="/collections" aria-label="Books and products"><span>▤</span><b>Books & products</b></a>
        <a href="/os" aria-label="OS Systems"><span>⌘</span><b>OS Systems</b></a>
        <a href="#capabilities" aria-label="Capabilities"><span>◇</span><b>Capabilities</b></a>
        <a href="#about" aria-label="About"><span>◈</span><b>About</b></a>
        <a href="#youtube" aria-label="Humstatic Soundscapes"><span>♫</span><b>Soundscapes</b></a>
        <a href="#contact" aria-label="Contact"><span>↗</span><b>Contact</b></a>
        <button type="button" onClick={() => setPaletteOpen(true)} aria-label="Open command navigation"><span>⌕</span><b>Search</b></button>
      </nav>

      <section className="hero atlas-hero" id="top">
        <div className="atlas-hero-grid" aria-hidden="true" />
        <div className="hero-copy atlas-hero-copy" data-reveal>
          <p className="eyebrow"><span className="eyebrow-dot" /> AN INDEPENDENT DIGITAL WORKSHOP <span className="eyebrow-year">EST. 2026</span></p>
          <h1>Independent software.<br /><span>Built as systems.</span></h1>
          <p className="hero-intro">Explore the MycoMind workshop: AI workspaces, document intelligence, civic research, publishing tools, and the reusable engines behind them.</p>
          <div className="hero-actions">
            <a className="atlas-primary-link" href="#atlas">Explore the project atlas <span>↘</span></a>
            <a className="hero-secondary-link" href="#work">Browse all {projects.length} projects <span>↗</span></a>
          </div>
          <div className="hero-proof"><span><i /> BUILT INDEPENDENTLY</span><span>SOFTWARE / AI / DIGITAL PRODUCTS</span></div>
        </div>

        <div className="hero-art atlas-art" id="atlas" aria-label="Interactive project atlas">
          <div className="atlas-topline"><span>01 / SYSTEM MAP</span><span>SELECT A SECTOR</span></div>
          <div className="atlas-orbit-stage">
            <svg className="atlas-svg" viewBox="0 0 600 600" aria-hidden="true">
              <defs>
                <radialGradient id="atlasGlow"><stop offset="0%" stopColor="#a98bff" stopOpacity=".26" /><stop offset="100%" stopColor="#a98bff" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="300" cy="300" r="250" fill="none" stroke="rgba(190,174,255,.10)" strokeDasharray="2 10" />
              <circle cx="300" cy="300" r="190" fill="none" stroke="rgba(190,174,255,.13)" />
              <circle cx="300" cy="300" r="125" fill="none" stroke="rgba(115,217,245,.12)" strokeDasharray="3 8" />
              <circle cx="300" cy="300" r="92" fill="url(#atlasGlow)" />
              {atlasNodes.map((node) => <g key={node.group}>
                <line x1="300" y1="300" x2={node.lineX} y2={node.lineY} stroke={activeGroup === node.group ? "rgba(169,139,255,.72)" : "rgba(171,160,207,.22)"} strokeWidth={activeGroup === node.group ? "2" : "1"} />
                <circle cx={node.lineX} cy={node.lineY} r={activeGroup === node.group ? "7" : "4"} fill={activeGroup === node.group ? "#9b7bff" : "#716b91"} />
              </g>)}
              <path d="M300 50V550 M50 300H550" stroke="rgba(190,174,255,.07)" strokeDasharray="2 9" />
            </svg>
            <button className={`atlas-core ${activeGroup === "All" ? "is-active" : ""}`} type="button" onClick={() => selectGroup("All")} aria-label="Show all projects">
              <span className="core-mark">M<span>.</span></span>
              <strong>{projects.length.toString().padStart(2, "0")}</strong>
              <small>PROJECTS IN ORBIT</small>
              <i>ALL SYSTEMS</i>
            </button>
            {atlasNodes.map((node) => (
              <button
                key={node.group}
                type="button"
                className={`atlas-node ${activeGroup === node.group ? "is-active" : ""}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onClick={() => selectGroup(node.group)}
                aria-pressed={activeGroup === node.group}
              >
                <span className="atlas-node-dot" />
                <strong>{node.group}</strong>
                <small>{String(node.count).padStart(2, "0")} PROJECTS</small>
              </button>
            ))}
            <div className="atlas-axis axis-top">MYCOMIND / 001</div>
            <div className="atlas-axis axis-bottom">COORDINATES: INDEPENDENT BY DESIGN</div>
          </div>
          <div className="atlas-readout" aria-live="polite">
            <div className="readout-copy"><span className="readout-label">CURRENT SECTOR</span><strong>{activeGroup === "All" ? "The complete collection" : activeGroup}</strong><p>{selectedDescription}</p></div>
            <div className="readout-count"><strong>{String(selectedCount).padStart(2, "0")}</strong><span>PROJECTS</span></div>
            <a href="#work" className="readout-action" onClick={() => { if (activeGroup !== "All") setSearchTerm(""); }}>Explore sector <span>↘</span></a>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE THE WORK</span><span>MYCOMIND PROJECT ATLAS <i /> 40° 52' N / 124° 05' W</span></div>
      </section>

      <section className="spotlight-band" aria-label="Featured project spotlight">
        <div className="spotlight-copy">
          <p className="eyebrow">PROJECT SPOTLIGHT / 01</p>
          <h2>Inside MycoMind<span>.</span></h2>
          <p>A private, local-first AI workspace that brings project memory, approved file access, and specialist planning into one conversation.</p>
          <a className="atlas-primary-link" href="/projects/mycomind">Explore the workspace <span>↗</span></a>
        </div>
        <a className="spotlight-screen" href="/projects/mycomind" aria-label="Explore MycoMind project">
          <img src="/screenshots/mycomind.png" alt="MycoMind local application screenshot" />
          <span>APPLICATION CAPTURE / MYCOMIND</span>
        </a>
      </section>

      <section className="spotlight-band book-spotlight" aria-label="Featured book spotlight">
        <div className="spotlight-copy">
          <p className="eyebrow">PUBLISHING SPOTLIGHT / 02</p>
          <h2>Unveiling ESPTech<span>.</span></h2>
          <p>Shane Churchill’s 202-page exploration of ESP technology, presented in two preserved editions: a reader-friendly PDF and a print-ready edition.</p>
          <a className="atlas-primary-link" href="/read/unveiling-esptech">Open the book &amp; read online <span>↗</span></a>
        </div>
        <a className="spotlight-screen" href="/read/unveiling-esptech" aria-label="Read Unveiling ESPTech">
          <img src="/catalog/books/covers/esptech.svg" alt="Unveiling ESPTech book cover by Shane Churchill" />
          <span>BOOK COVER / 202 PAGES / TWO PDF EDITIONS</span>
        </a>
      </section>

      <section className="portfolio-signal atlas-signal" aria-label="Portfolio at a glance">
        <div><strong>{String(projects.length).padStart(2, "0")}</strong><span>PROJECTS & EXPERIMENTS</span></div>
        <div><strong>{String(liveProjects).padStart(2, "0")}</strong><span>LISTED WITH LIVE DEPLOYMENTS</span></div>
        <div><strong>{String(screenshotProjects).padStart(2, "0")}</strong><span>REAL PROJECT SCREENSHOTS</span></div>
        <div className="signal-note"><i /> A WORKSHOP THAT KEEPS EVOLVING</div>
      </section>

      <section className="featured-section atlas-featured" id="featured">
        <div className="featured-heading" data-reveal>
          <div><p className="eyebrow">02 / SELECTED COORDINATES</p><h2>Work in<br /><span>motion.</span></h2></div>
          <p>Six substantial projects, shown with their real application captures, current availability, and a direct path into the source or project record.</p>
        </div>
        <div className="featured-grid featured-rows">
          {featuredProjects.map((project, index) => {
            const story = featuredStories[project.name];
            const publicLive = lifecycleFor(project) === "Live" && accessFor(project) === "Public" && Boolean(project.deployment);
            return <article className={`featured-card atlas-featured-card featured-row ${index % 2 ? "is-reversed" : ""}`} key={project.name} data-reveal>
              <a className="featured-image" href={`/projects/${slugFor(project)}`} aria-label={`Open ${project.name} project dossier`}>
                <img src={project.screenshot!} alt={`${project.name} application screenshot`} loading="lazy" />
                <span className="featured-index">0{index + 1} / 06</span><span className="featured-open">↗</span>
              </a>
              <div className="featured-copy">
                <div className="featured-meta"><span>{story.kicker}</span><span>{lifecycleFor(project)} · {accessFor(project)}</span></div>
                <h3>{project.name}<span>.</span></h3>
                <p>{project.description}</p>
                <div className="featured-focus"><span>WHAT IT BRINGS TOGETHER</span><ul>{story.focus.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <p className="featured-note">{story.note}</p>
                <div className="featured-actions">
                  <a className="featured-dossier" href={`/projects/${slugFor(project)}`}>Explore project dossier <span>↗</span></a>
                  {project.repo && <a href={`https://github.com/mycomind4-arch/${project.repo}`} target="_blank" rel="noreferrer">Inspect source ↗</a>}
                  {publicLive && <a href={project.deployment} target="_blank" rel="noreferrer">Open live app ↗</a>}
                </div>
              </div>
            </article>;
          })}
        </div>
      </section>

      <section className="work-section atlas-work" id="work">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow">03 / THE WORKING ARCHIVE</p><h2>Explore the collection<span>.</span></h2></div>
          <p className="section-note">A visual index of every project in the workshop.<br />Filter by sector, search by name, or open a project file.</p>
        </div>
        <div className="project-filters atlas-filters" aria-label="Filter projects">
          <label className="project-search"><span>⌕</span><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Find a project…" aria-label="Search projects" /></label>
          <div className="filter-chips">{groups.map((group) => <button type="button" key={group} className={activeGroup === group ? "active" : ""} onClick={() => selectGroup(group)}>{group === "All" ? "All work" : group}</button>)}</div>
          <div className="status-filters" role="group" aria-label="Filter by project status">
            {["All", "Live", "Private demo", "Local", "Prototype", "Concept", "Disabled", "In development", "Unclassified"].map((status) => <button type="button" key={status} className={statusFilter === status ? "active" : ""} aria-pressed={statusFilter === status} onClick={() => setStatusFilter(status)}>{status}</button>)}
          </div>
          <p className="result-count" aria-live="polite">Showing {visibleProjects.length} of {projects.length} projects <span>·</span> {activeGroup === "All" ? "All sectors" : activeGroup} <span>·</span> {statusFilter === "All" ? "All statuses" : statusFilter}</p>
        </div>

        <div className="atlas-project-grid">
          {visibleProjects.map((project, index) => <article className={`atlas-project-card project-${project.accent}`} key={project.name}>
            <a className="atlas-project-image" href={`/projects/${slugFor(project)}`} aria-label={`Open ${project.name} project page`}>
              {project.screenshot ? <img src={project.screenshot} alt={`${project.name} application screenshot`} loading="lazy" /> : <div className="atlas-image-placeholder"><span>{project.name === "CivicSignal" ? "CS" : "M."}</span></div>}
              <span className="atlas-image-index">{String(index + 1).padStart(2, "0")} / {String(visibleProjects.length).padStart(2, "0")}</span>
              <span className="atlas-image-open">↗</span>
            </a>
            <div className="atlas-project-info">
              <div className="atlas-project-meta"><span>{groupFor(project)}</span><span className={`atlas-status lifecycle-${lifecycleFor(project).toLowerCase().replace(/\s+/g, "-")}`}><i />{lifecycleFor(project)}</span></div>
              <h3><a href={`/projects/${slugFor(project)}`}>{project.name}<span>.</span></a></h3>
              <p>{project.description}</p>
              <div className="atlas-project-actions">
                <a className="atlas-project-open" href={`/projects/${slugFor(project)}`}>Project file <span>↗</span></a>
                {project.deployment ? <a className="atlas-deployment-link" href={project.deployment} target="_blank" rel="noreferrer">{project.deploymentLabel ?? "Live deployment"}</a> : null}
                <details className="atlas-links-menu">
                  <summary>Links & details <span>＋</span></summary>
                  <div className="atlas-links-content">
                    <p>{project.details ?? project.description}</p>
                    {project.repo ? <a href={`https://github.com/mycomind4-arch/${project.repo}`} target="_blank" rel="noreferrer">Source on GitHub ↗</a> : null}
                    {project.deployment ? <a href={project.deployment} target="_blank" rel="noreferrer">{project.deploymentLabel ?? "Live deployment"} ↗</a> : <span>No verified public demo link</span>}
                    {project.deployments?.map((deployment) => <a key={deployment.url} href={deployment.url} target="_blank" rel="noreferrer">{deployment.label} ↗</a>)}
                  </div>
                </details>
              </div>
            </div>
          </article>)}
          {visibleProjects.length === 0 && <p className="empty-results">No projects match that search. Try another term or choose All work.</p>}
        </div>
      </section>

      <section className="capability-band" id="capabilities">
        <div className="capability-heading">
          <p className="eyebrow">SYSTEMS / BEHIND THE WORK</p>
          <h2>Built to be reused<span>.</span></h2>
          <p>Explore the foundations and product collections behind the individual projects.</p>
        </div>
        <div className="capability-links">
          <a href="/foundations"><span>01 / ARCHITECTURE</span><strong>Shared foundations</strong><i>↗</i></a>
          <a href="/collections"><span>02 / PUBLISHING</span><strong>Books &amp; products</strong><i>↗</i></a>
          <a href="/finished"><span>03 / RELEASES</span><strong>Finished work</strong><i>↗</i></a>
        </div>
      </section>

      <section className="about-section atlas-about" id="about" data-reveal>
        <div><p className="eyebrow">04 / THE APPROACH</p><h2>Built with curiosity.<br /><span>Refined with purpose.</span></h2></div>
        <p>This is a living portfolio of independent software projects, spanning AI development tools, document workflows, public-interest research, and creative software. Public repositories are linked directly. Live demo links are shown only for deployments that returned a successful HTTP response during the latest check. Some projects are experimental or works in progress; the status labels are intentional, not claims of completion.</p>
      </section>

      <section className="youtube-section atlas-youtube" id="youtube" data-reveal aria-labelledby="youtube-title">
        <div className="youtube-copy">
          <p className="eyebrow">05 / SOUND & ATMOSPHERE</p>
          <h2 id="youtube-title">Humstatic<br /><span>Soundscapes.</span></h2>
          <p>A separate creative channel alongside the software projects. Visit the channel to explore its soundscape videos.</p>
          <a className="youtube-link" href="https://www.youtube.com/@HumstaticSoundscapes" target="_blank" rel="noreferrer">Visit YouTube channel <span>↗</span></a>
        </div>
        <a className="youtube-art" href="https://www.youtube.com/@HumstaticSoundscapes" target="_blank" rel="noreferrer" aria-label="Open the Humstatic Soundscapes YouTube channel">
          <span className="youtube-play" aria-hidden="true">▶</span><span className="youtube-art-label">HUMSTATIC SOUNDSCAPES</span><span className="youtube-art-subtitle">LISTEN · UNWIND · EXPLORE</span>
        </a>
      </section>

      <section className="contact-section atlas-contact" id="contact" data-reveal>
        <div><p className="eyebrow">06 / START A CONVERSATION</p><h2>Let's make something<br /><span>useful.</span></h2></div>
        <div><p>For questions, collaboration, or a closer look at a project, reach out through the public GitHub profile.</p><a className="contact-link" href="https://github.com/mycomind4-arch" target="_blank" rel="noreferrer">Visit GitHub profile ↗</a></div>
      </section>

      <footer className="footer atlas-footer">
        <a className="brand" href="#top"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a>
        <span>AN INDEPENDENT DIGITAL WORKSHOP · 2026</span>
        <nav><a href="#atlas">Atlas</a><a href="#work">Projects</a><a href="/finished">Finished & monetized</a>
          <a href="/collections">Books & products</a><a href="#about">About</a><a href="#youtube">YouTube</a><a href="#contact">Contact</a></nav>
        <a href="#top">Back to top ↑</a>
      </footer>

      {paletteOpen && <div className="command-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPaletteOpen(false); }}>
        <section className="command-palette" role="dialog" aria-modal="true" aria-labelledby="command-title">
          <div className="command-heading"><span id="command-title">MYCOMIND / QUICK NAVIGATION</span><button type="button" onClick={() => setPaletteOpen(false)} aria-label="Close navigation">Esc</button></div>
          <label className="command-search"><span>⌕</span><input ref={paletteInput} value={paletteQuery} onChange={(event) => { setPaletteQuery(event.target.value); setPaletteIndex(0); }} placeholder="Search projects, sectors, and pages…" aria-label="Search navigation" onKeyDown={(event) => {
            if (event.key === "Escape") setPaletteOpen(false);
            if (event.key === "ArrowDown") { event.preventDefault(); setPaletteIndex((index) => Math.min(index + 1, paletteItems.length - 1)); }
            if (event.key === "ArrowUp") { event.preventDefault(); setPaletteIndex((index) => Math.max(index - 1, 0)); }
            if (event.key === "Enter" && paletteItems[paletteIndex]) { event.preventDefault(); openPaletteItem(paletteItems[paletteIndex]); }
          }} /></label>
          <div className="command-results" role="listbox" aria-label="Navigation results">
            {paletteItems.map((item, index) => <button type="button" role="option" aria-selected={paletteIndex === index} className={paletteIndex === index ? "selected" : ""} key={`${item.label}-${index}`} onMouseEnter={() => setPaletteIndex(index)} onClick={() => openPaletteItem(item)}><span><strong>{item.label}</strong><small>{item.detail}</small></span><i>{item.href?.startsWith("http") ? "↗" : "↵"}</i></button>)}
            {paletteItems.length === 0 && <p className="command-empty">No matches. Try a project name or sector.</p>}
          </div>
          <div className="command-footer"><span>↑ ↓ Navigate</span><span>↵ Open</span><span>Esc Close</span></div>
        </section>
      </div>}
    </main>
  );
}
