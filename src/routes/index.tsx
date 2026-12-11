import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, groupFor, slugFor } from "../data/projects";

export const Route = createFileRoute("/")({ component: PortfolioPage });


function PortfolioPage() {
  const [activeGroup, setActiveGroup] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteIndex, setPaletteIndex] = useState(0);
  const paletteInput = useRef<HTMLInputElement>(null);
  const groups = useMemo(() => ["All", ...Array.from(new Set(projects.map(groupFor)))], []);
  const featuredProjects = projects.slice(0, 3);
  const liveProjects = projects.filter((project) => /LIVE/.test(project.status)).length;
  const screenshotProjects = projects.filter((project) => Boolean(project.screenshot)).length;
  const visibleProjects = useMemo(() => projects.filter((project) => {
    const matchesGroup = activeGroup === "All" || groupFor(project) === activeGroup;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = !query || [project.name, project.category, project.description].join(" ").toLowerCase().includes(query);
    return matchesGroup && matchesSearch;
  }), [activeGroup, searchTerm]);

  const paletteItems = useMemo(() => {
    const base: { label: string; detail: string; target?: string; href?: string; action?: () => void }[] = [
      { label: "All projects", detail: "Browse the complete portfolio", target: "work", action: () => { setActiveGroup("All"); setSearchTerm(""); } },
      { label: "About the workshop", detail: "How the projects are built", target: "about" },
      { label: "Humstatic Soundscapes", detail: "Open the YouTube channel", href: "https://www.youtube.com/@HumstaticSoundscapes" },
      { label: "Get in touch", detail: "GitHub contact profile", target: "contact" },
      ...groups.slice(1).map((group) => ({ label: group, detail: `Explore ${group.toLowerCase()}`, target: "work", action: () => { setActiveGroup(group); setSearchTerm(""); } })),
      ...projects.map((project) => ({ label: project.name, detail: `${groupFor(project)} · ${project.status}`, target: "work", href: `/projects/${slugFor(project)}` }))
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
        event.preventDefault(); setPaletteOpen((open) => !open); return;
      }
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault(); setPaletteOpen(true);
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

  return (
    <main className="portfolio">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a>
        <nav className="topbar-actions" aria-label="Quick navigation"><a href="#work">Projects</a><button className="palette-trigger" type="button" onClick={() => setPaletteOpen(true)}><span>⌕</span> Jump to… <kbd>⌘ K</kbd></button></nav>
      </header>
      <nav className="nav-rail" aria-label="Portfolio sections">
        <a href="#top" aria-label="Home"><span>✳</span><b>Home</b></a>
        <a href="#work" aria-label="Projects"><span>▦</span><b>Projects</b></a>
        <a href="#about" aria-label="About"><span>◈</span><b>About</b></a>
        <a href="#youtube" aria-label="Humstatic Soundscapes"><span>♫</span><b>Soundscapes</b></a>
        <a href="#contact" aria-label="Contact"><span>↗</span><b>Contact</b></a>
        <button type="button" onClick={() => setPaletteOpen(true)} aria-label="Open command navigation"><span>⌕</span><b>Search</b></button>
      </nav>
      <section className="hero" id="top">
        <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
        <div className="hero-copy" data-reveal>
          <p className="eyebrow"><span className="eyebrow-dot" /> INDEPENDENT BUILDER · DIGITAL PRODUCTS</p>
          <h1>Build beyond<br /><span>the obvious.</span></h1>
          <p className="hero-intro">An independent digital workshop. {projects.length} projects across AI, software, research, documents, and creative technology — connected by curiosity and built to solve real problems.</p>
          <div className="hero-actions"><a className="text-link" href="#featured">Explore the universe <span>↓</span></a><a className="hero-secondary-link" href="#work">View all projects <span>↗</span></a></div>
          <div className="hero-proof"><span><i /> INDEPENDENTLY BUILT</span><span>HUMBOLDT COUNTY · CALIFORNIA</span></div>
        </div>
        <div className="hero-art" aria-label="Explore portfolio categories">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="hero-glass"><div className="glass-top"><span /><span /><span /></div><div className="glass-symbol">M<span>.</span></div><div className="glass-caption">A DIGITAL WORKSHOP</div><div className="glass-coordinate">40° 52' N&nbsp; / &nbsp;124° 05' W</div></div>
          <button className="orbit-node node-one" type="button" onClick={() => { setActiveGroup("AI & Developer Tools"); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>AI & Dev</button>
          <button className="orbit-node node-two" type="button" onClick={() => { setActiveGroup("Documents & Legal"); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>Documents</button>
          <button className="orbit-node node-three" type="button" onClick={() => { setActiveGroup("Finance & Research"); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>Research</button>
          <button className="orbit-node node-four" type="button" onClick={() => { setActiveGroup("Creative Tools"); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>Creative</button>
          <div className="float-chip chip-one"><i className="live-pulse" /> &nbsp; {projects.length} PROJECTS IN ORBIT</div><div className="float-chip chip-two">✳ &nbsp; ONE INDEPENDENT WORKSHOP</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE THE WORK</span><span>EST. IN CURIOSITY · 2026</span></div>
      </section>
      <section className="portfolio-signal" aria-label="Portfolio at a glance">
        <div><strong>{projects.length.toString().padStart(2, "0")}</strong><span>PROJECTS & EXPERIMENTS</span></div>
        <div><strong>{liveProjects.toString().padStart(2, "0")}</strong><span>LISTED WITH LIVE DEPLOYMENTS</span></div>
        <div><strong>{screenshotProjects.toString().padStart(2, "0")}</strong><span>REAL PROJECT SCREENSHOTS</span></div>
        <div className="signal-note"><i /> A WORKSHOP THAT KEEPS EVOLVING</div>
      </section>
      <section className="featured-section" id="featured">
        <div className="featured-heading" data-reveal><div><p className="eyebrow">FIRST LOOK · THE FLAGSHIP WORK</p><h2>Worlds in<br /><span>progress.</span></h2></div><p>Not just concepts. A growing collection of real applications, local systems, and experiments — each with its own story.</p></div>
        <div className="featured-grid">
          {featuredProjects.map((project, index) => <a className={`featured-card featured-card-${index + 1}`} href={`/projects/${slugFor(project)}`} key={project.name} data-reveal>
            <div className="featured-image">{project.screenshot ? <img src={project.screenshot} alt={`${project.name} application`} loading="lazy" /> : null}<span className="featured-index">0{index + 1} / 03</span><span className="featured-open">↗</span></div>
            <div className="featured-meta"><span>{project.category}</span><span>{project.status}</span></div>
            <h3>{project.name}<span>.</span></h3><p>{project.description}</p><span className="featured-explore">EXPLORE PROJECT <b>↗</b></span>
          </a>)}
        </div>
      </section>
      <section className="work-section" id="work">
        <div className="section-heading" data-reveal><div><p className="eyebrow">THE FULL COLLECTION</p><h2>Explore the archive<span>.</span></h2></div><p className="section-note">Every project has a place here — from deployed products to local experiments.<br />Status labels distinguish live work from prototypes.</p></div>
        <div className="project-filters" aria-label="Filter projects">
          <label className="project-search"><span>⌕</span><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search projects" aria-label="Search projects" /></label>
          <div className="filter-chips">{groups.map((group) => <button type="button" key={group} className={activeGroup === group ? "active" : ""} onClick={() => setActiveGroup(group)}>{group}</button>)}</div>
          <p className="result-count">Showing {visibleProjects.length} of {projects.length} projects</p>
        </div>
        <div className="project-list">
          {visibleProjects.map((project, index) => <article className={`project-row project-${project.accent} ${index % 2 === 1 ? "reverse" : ""}`} key={project.name} data-reveal>
            <div className="project-visual" aria-label={`Visual preview for ${project.name}`}>
              {project.screenshot ? <img className="project-real-shot" src={project.screenshot} alt={project.name + " application screenshot"} loading="lazy" /> : <div className="portfolio-shot">
                <div className="shot-toolbar"><span /><span /><span /><small>{project.name}</small></div>
                <div className="shot-screen">
                  <div className="shot-sidebar"><b>{project.name.slice(0,1)}</b><i /><i /><i /><i /></div>
                  <div className="shot-main">
                    <div className="shot-kicker">{project.category}</div>
                    <div className="shot-heading">{project.name}</div>
                    <div className="shot-metrics"><i /><i /><i /></div>
                    <div className="shot-content"><div className="shot-panel"><i /><i /><i /><i /></div><div className="shot-panel shot-panel-chart"><b /><b /><b /><b /><b /><b /></div></div>
                  </div>
                </div>
              </div>}
              <span className="shot-caption">{project.screenshot ? "APPLICATION SCREENSHOT" : "CONCEPT PREVIEW"} · {String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="project-copy">
              <div className="project-card-top"><span className="project-number">0{index + 1}</span><span className="status-pill"><i />{project.status}</span></div>
              <p className="eyebrow">{project.category}</p>
              <h3>{project.name}<span>.</span></h3>
              <p className="project-description">{project.description}</p>
              <details className="project-details"><summary>Project details</summary><p>{project.details ?? (project.description + " This repository is part of an evolving independent software portfolio. Its current maturity is shown above; the source repository is the best place to inspect implementation progress.")}</p><span className="detail-category">{groupFor(project)}</span></details>
              <div className="project-links">
                <a href={"/projects/" + slugFor(project)} className="project-detail-link">Details <span>↗</span></a>
                {project.repo ? <a href={`https://github.com/mycomind4-arch/${project.repo}`} target="_blank" rel="noreferrer">GitHub <span>↗</span></a> : null}
                {project.deployment ? <a href={project.deployment} target="_blank" rel="noreferrer">{project.deploymentLabel ?? "Live deployment"} <span>↗</span></a> : null}
                {project.deployments?.map((deployment) => <a key={deployment.url} href={deployment.url} target="_blank" rel="noreferrer">{deployment.label} <span>↗</span></a>)}
                {!project.deployment && !project.deployments?.length ? <span className="coming-soon">No verified public demo link</span> : null}
              </div>
            </div>
          </article>)}
          {visibleProjects.length === 0 && <p className="empty-results">No projects match that search. Try another term or choose All.</p>}
        </div>
      </section>
      <section className="about-section" id="about" data-reveal><div><p className="eyebrow">THE APPROACH</p><h2>Built with curiosity.<br /><span>Refined with purpose.</span></h2></div><p>This is a living portfolio of independent software projects, spanning AI development tools, document workflows, public-interest research, and creative software. Public repositories are linked directly. Live demo links are shown only for deployments that returned a successful HTTP response during the latest check. Some projects are experimental or works in progress; the status labels are intentional, not claims of completion.</p></section>
      <section className="youtube-section" id="youtube" data-reveal aria-labelledby="youtube-title">
        <div className="youtube-copy">
          <p className="eyebrow">SOUND & ATMOSPHERE</p>
          <h2 id="youtube-title">Humstatic<br /><span>Soundscapes.</span></h2>
          <p>A separate creative channel alongside the software projects. Visit the channel to explore its soundscape videos.</p>
          <a className="youtube-link" href="https://www.youtube.com/@HumstaticSoundscapes" target="_blank" rel="noreferrer">Visit YouTube channel <span>↗</span></a>
        </div>
        <a className="youtube-art" href="https://www.youtube.com/@HumstaticSoundscapes" target="_blank" rel="noreferrer" aria-label="Open the Humstatic Soundscapes YouTube channel">
          <span className="youtube-play" aria-hidden="true">▶</span>
          <span className="youtube-art-label">HUMSTATIC SOUNDSCAPES</span>
          <span className="youtube-art-subtitle">LISTEN · UNWIND · EXPLORE</span>
        </a>
      </section>
      <section className="contact-section" id="contact" data-reveal><div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's make something<br /><span>useful.</span></h2></div><div><p>For questions, collaboration, or a closer look at a project, reach out through the public GitHub profile.</p><a className="contact-link" href="https://github.com/mycomind4-arch" target="_blank" rel="noreferrer">Visit GitHub profile ↗</a></div></section>
      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a><span>AN INDEPENDENT DIGITAL WORKSHOP</span><nav><a href="#work">Projects</a><a href="#about">About</a><a href="#youtube">YouTube</a><a href="#contact">Contact</a></nav><a href="#top">Back to top ↑</a></footer>
      {paletteOpen && <div className="command-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPaletteOpen(false); }}>
        <section className="command-palette" role="dialog" aria-modal="true" aria-labelledby="command-title">
          <div className="command-heading"><span id="command-title">MYCOMIND NAVIGATION</span><button type="button" onClick={() => setPaletteOpen(false)} aria-label="Close navigation">Esc</button></div>
          <label className="command-search"><span>⌕</span><input ref={paletteInput} value={paletteQuery} onChange={(event) => { setPaletteQuery(event.target.value); setPaletteIndex(0); }} placeholder="Search projects, categories, and pages…" aria-label="Search navigation" onKeyDown={(event) => {
            if (event.key === "Escape") { setPaletteOpen(false); }
            if (event.key === "ArrowDown") { event.preventDefault(); setPaletteIndex((index) => Math.min(index + 1, paletteItems.length - 1)); }
            if (event.key === "ArrowUp") { event.preventDefault(); setPaletteIndex((index) => Math.max(index - 1, 0)); }
            if (event.key === "Enter" && paletteItems[paletteIndex]) { event.preventDefault(); const item = paletteItems[paletteIndex]; item.action?.(); if (item.href) window.location.href = item.href; else if (item.target) document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth" }); setPaletteOpen(false); setPaletteQuery(""); }
          }} />
          </label>
          <div className="command-results" role="listbox" aria-label="Navigation results">
            {paletteItems.map((item, index) => <button type="button" role="option" aria-selected={paletteIndex === index} className={paletteIndex === index ? "selected" : ""} key={`${item.label}-${index}`} onMouseEnter={() => setPaletteIndex(index)} onClick={() => { item.action?.(); if (item.href) window.location.href = item.href; else if (item.target) document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth" }); setPaletteOpen(false); setPaletteQuery(""); }}><span><strong>{item.label}</strong><small>{item.detail}</small></span><i>{item.href?.startsWith("http") ? "↗" : "↵"}</i></button>)}
            {paletteItems.length === 0 && <p className="command-empty">No matches. Try a project name or category.</p>}
          </div>
          <div className="command-footer"><span>↑ ↓ Navigate</span><span>↵ Open</span><span>Esc Close</span></div>
        </section>
      </div>}
    </main>
  );
}
