import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Books, Prompt Systems & PDF Products | MycoMind" },
      { name: "description", content: "An editorial catalog of independent books, prompt systems, and downloadable PDF product collections from the MycoMind workshop." },
    ],
  }),
  component: CollectionsPage,
});

type CatalogItem = {
  title: string;
  kicker: string;
  description: string;
  category: "PDF Products" | "Prompt Systems" | "Books & Manuscripts" | "Creative Writing" | "Research & Editorial" | "Engraving Portfolio";
  format: string;
  count: string;
  download?: string;
  downloadLabel?: string;
  sample?: string;
  readUrl?: string;
  status: string;
  tone: string;
  cover?: string;
  runtime?: string;
};

type CatalogAvailability = "Available now" | "Source inventory" | "In preparation";
function availabilityFor(item: CatalogItem): CatalogAvailability {
  if (item.readUrl || item.download || item.runtime) return "Available now";
  if (/Drive inventory|Drive import pending|export pending|source collection|source document/i.test(item.status)) return "Source inventory";
  return "In preparation";
}

const items: CatalogItem[] = [
  { title: "Deal Closer OS", kicker: "NEGOTIATION & DEAL EXECUTION", description: "A structured deal workflow with intake, buyer analysis, objection handling, decision paths, and execution guidance.", category: "PDF Products", format: "PDF toolkit · ZIP bundle", count: "4 PDFs", download: "/catalog/deal-closer-os.zip", downloadLabel: "Download PDF collection", sample: "/catalog/deal-closer-os.zip", status: "Product files assembled", tone: "copper" },
  { title: "Deal Closer OS — Core Kernel & Modules", kicker: "DECISION ENGINEERING SYSTEM", description: "The core decision kernel and seven modular prompt documents for structured deal diagnosis, buyer analysis, objection decoding, and decision paths.", category: "PDF Products", format: "PDF product bundle · ZIP", count: "8 PDFs", download: "/catalog/deal-closer-core-kernel.zip", downloadLabel: "Download PDF collection", status: "Product files assembled", tone: "copper" },
  { title: "Creative Finance OS", kicker: "CREATIVE DEAL STRUCTURING", description: "A practical operating system for deal intake, seller psychology, structure selection, capital planning, risk review, and execution handoff.", category: "PDF Products", format: "PDF toolkit · ZIP bundle", count: "17 PDFs", download: "/catalog/creative-finance-os.zip", downloadLabel: "Download PDF collection", status: "Product files assembled", tone: "violet" },
  { title: "AcquireFlow — Main Street Business Acquisition OS", kicker: "SOURCE · QUALIFY · STRUCTURE · ACQUIRE", description: "A six-stage acquisition workflow covering deal sourcing, owner psychology, financial review, offer design, due diligence, transition, and post-acquisition performance. Includes the system overview and completion guide. Use as an organizing framework alongside independent legal, accounting, and financial diligence.", category: "PDF Products", format: "PDF toolkit · ZIP bundle", count: "8 PDFs", download: "/catalog/acquireflow-main-street-acquisition-os.zip", downloadLabel: "Download PDF collection", status: "Product files assembled", tone: "copper" },
  { title: "Self-Employed Edge OS", kicker: "INDEPENDENT WORK & OPERATIONS", description: "A compact toolkit for organizing the decisions and operating habits that come with working for yourself.", category: "PDF Products", format: "PDF toolkit · ZIP bundle", count: "3 PDFs", download: "/catalog/self-employed-edge-os.zip", downloadLabel: "Download PDF collection", status: "Product files assembled", tone: "sage" },
  { title: "Emotional Edge OS", kicker: "COMMUNICATION & DECISION SYSTEMS", description: "A guided framework covering emotional mapping, perspective-taking, influence, timing, and resolution.", category: "PDF Products", format: "PDF toolkit · ZIP bundle", count: "9 PDFs", download: "/catalog/emotional-edge-os.zip", downloadLabel: "Download PDF collection", status: "Product files assembled", tone: "rose" },
  { title: "Claude Code Prompt Library", kicker: "DEVELOPMENT PROMPTS", description: "A focused set of reusable prompts for document workflows, appeals, records requests, small business, and platform development.", category: "Prompt Systems", format: "Markdown prompt library · ZIP bundle", count: "13 prompt files", download: "/catalog/claude-code-prompt-library.zip", downloadLabel: "Download prompt library", status: "Prompt collection", tone: "blue" },
  { title: "LLM System Prompts Archive", kicker: "MODEL & AGENT REFERENCE", description: "A reference collection of model prompts, agent instructions, tool descriptions, and development-system notes gathered for research and experimentation.", category: "Prompt Systems", format: "Text & Markdown archive · ZIP bundle", count: "24 prompt files", download: "/catalog/llm-system-prompts.zip", downloadLabel: "Download prompt archive", status: "Research archive", tone: "indigo" },
  { title: "Master Edge OS v2", kicker: "PERSONAL EXECUTION & OPERATING SYSTEM", description: "A five-module operating system covering execution, capital, momentum, problem solving, and market reality, with a read-me-first guide, quick start, cheat sheet, and product overview.", category: "Prompt Systems", format: "Prompt system · ZIP bundle", count: "25 prompts · 9 files", download: "/catalog/master-edge-os-v2.zip", downloadLabel: "Download operating system", status: "Packaged product · v2", tone: "gold" },
  { title: "Day Trader Prompt Library", kicker: "MARKET RESEARCH & TRADING WORKFLOWS", description: "A 15-section educational prompt library covering scanning, catalysts, setup selection, risk sizing, execution, trade management, journaling, market structure, and portfolio review. It is a workflow reference, not a validated trading strategy or investment recommendation.", category: "Prompt Systems", format: "PDF prompt library · ZIP bundle", count: "15 PDF sections", download: "/catalog/day-trader-prompt-library.zip", downloadLabel: "Download prompt library", status: "Packaged reference · educational", tone: "blue" },
  { title: "Emergent Edge OS", kicker: "EMERGENCE & STRATEGIC CLARITY SYSTEM", description: "A 40-prompt operating system designed to move from reality assessment and signal reduction through structured exploration, emergence, and deliberate action. The original archive contained one trashed duplicate, excluded from this curated package.", category: "Prompt Systems", format: "PDF prompt system · ZIP bundle", count: "40 PDF prompts", download: "/catalog/emergent-edge-os.zip", downloadLabel: "Download operating system", status: "Packaged reference · 40 prompts", tone: "indigo" },
  { title: "Decision OS", kicker: "STRUCTURED DECISION INTELLIGENCE", description: "A flagship decision framework with business and website-acquisition editions, objection teardown, post-mortem audits, enterprise governance, launch materials, and commercial packaging. The source collection is present in Google Drive; authenticated document export is still required before downloadable files can be published.", category: "Prompt Systems", format: "Google Docs source collection", count: "40 source documents", status: "Drive import pending", tone: "gold" },
  { title: "Prompt Forge", kicker: "PROMPT ENGINEERING & SYSTEM DESIGN", description: "A prompt-architecture system spanning its core kernel, operator onboarding, decision-intelligence layer, product doctrine, constitution, foundry, and usage guidance. Source documents are inventoried in Drive and awaiting authenticated export.", category: "Prompt Systems", format: "Google Docs source collection", count: "14 source documents", status: "Drive import pending", tone: "blue" },
  { title: "DocForge OS", kicker: "SYSTEM-TO-DOCUMENT COMPILER", description: "A document-generation infrastructure concept intended to turn structured systems into consistent, usable documents. The source is currently a Google Docs shortcut and needs export before it can be packaged.", category: "Prompt Systems", format: "Google Docs source document", count: "1 source document", status: "Drive import pending", tone: "indigo" },
  { title: "NovaForge — IP & Attribution System", kicker: "INTELLECTUAL PROPERTY GOVERNANCE", description: "A concept archive for IP attribution, token mechanics, governance, enforcement, and non-retroactive evolution. The original ZIP is preserved as a research package; the mechanics and commercial claims need legal, security, and economic review before any public launch.", category: "Prompt Systems", format: "Research archive · ZIP bundle", count: "21 source documents · archive", download: "/catalog/novaforge-ip-system.zip", downloadLabel: "Download research archive", status: "Packaged · review required", tone: "violet" },
  { title: "Plant Intelligence & Technology Manuscripts", kicker: "PLANT-FOCUSED RESEARCH & CREATIVE EXPLORATION", description: "An archive of eleven working documents covering plant-based technology, plant intelligence, plant-spirit communication concepts, prompts, and a plant gigantism manuscript. These are preserved as exploratory writing—not presented as scientifically established findings.", category: "Books & Manuscripts", format: "DOCX manuscript archive · ZIP", count: "11 source documents", download: "/catalog/plant-research/plant-intelligence-and-technology-manuscript-archive.zip", downloadLabel: "Download manuscript archive", status: "Working archive · fact-check pending", tone: "sage" },
  { title: "Plant Gigantism — Working Manuscript", kicker: "NONFICTION CONCEPT / WORKING DRAFT", description: "A short working manuscript currently focused on aquatic growth conditions and dissolved oxygen. It is preserved as a draft and requires substantial scientific sourcing, expansion, and editorial review before publication.", category: "Books & Manuscripts", format: "DOCX working manuscript", count: "2,971 words · draft", download: "/catalog/books/plant-gigantism-working-manuscript.docx", downloadLabel: "Download working manuscript", status: "Draft · not publication-ready", tone: "teal" },
  { title: "Epitaph Writing Collection", kicker: "CREATIVE WRITING / MEMORIAL WORDS", description: "A collected set of short memorial inscriptions, including traditional, reflective, and humorous examples. Four source documents are bundled together; overlapping variants are retained for reference rather than represented as four separate products.", category: "Creative Writing", format: "DOCX collection · ZIP bundle", count: "4 source documents", download: "/catalog/creative-writing/epitaph-writing-collection.zip", downloadLabel: "Download writing collection", status: "Packaged writing collection", tone: "rose" },
  { title: "BlackFiles Report Series", kicker: "INVESTIGATIVE EDITORIAL / RESEARCH ARCHIVE", description: "A developing report series with thirteen locally available DOCX drafts, supporting PDFs, and additional Google Docs material for later issues. This is an editorial archive—not a verified publication. Claims, sourcing, privacy, and legal exposure must be reviewed before public release.", category: "Research & Editorial", format: "Research and editorial archive", count: "13 DOCX drafts · supporting PDFs", status: "Editorial review pending", tone: "indigo" },
  { title: "CO₂ Laser Engraving — Finished Work Archive", kicker: "PHYSICAL CRAFT / LASER ENGRAVING", description: "A 48-photo archive of completed laser-engraving work, separate from the memorial design study above. The portfolio listing is in place; individual photographs are being held back until customer names, faces, addresses, and other identifying details can be checked before public display.", category: "Engraving Portfolio", format: "Photographic project archive", count: "48 source photographs", status: "Privacy curation pending", tone: "copper" },
  { title: "Geometric Planter Cut File", kicker: "DIGITAL FABRICATION / LASER CUTTING", description: "A preserved geometric planter cut-file PDF from the laser-cutter project archive, presented as a downloadable fabrication asset.", category: "PDF Products", format: "PDF cut-file", count: "1 design file", download: "/catalog/geometric-planter-cut-file.pdf", downloadLabel: "Download cut file", status: "Source file preserved", tone: "sage" },
  { title: "The AI IP Holding Company", cover: "/catalog/books/covers/ai-ip-holding-company.svg", kicker: "BOOK MANUSCRIPT & COMPANION ASSETS", description: "A chapter-based manuscript about building, acquiring, and monetizing intellectual property, with companion templates, workflows, and publishing materials.", category: "Books & Manuscripts", format: "Structured manuscript · Markdown", count: "Chapter-based manuscript", status: "In development", tone: "gold" },
  { title: "The Aetherforge", cover: "/catalog/books/covers/aetherforge.svg", kicker: "FICTION / CREATIVE MANUSCRIPT", description: "A story-led book project with multiple preserved PDF editions. The catalog listing is reserved while the correct edition and cover are reviewed.", category: "Books & Manuscripts", format: "Multiple local PDF editions", count: "4 preserved editions", readUrl: "/read/aetherforge", status: "Available to read", tone: "indigo" },
  { title: "How to Become an Icelandic Warlock in 30 Days", cover: "/catalog/books/covers/warlock.svg", kicker: "ICELANDIC MAGIC / HISTORICAL & PRACTICAL STUDY", description: "A 154-page expanded guide to Icelandic magical traditions, runes, galdr, seiðr, and galdrastafir. This modern, historically informed work distinguishes surviving source material from later interpretation and contemporary practice.", category: "Books & Manuscripts", format: "6 × 9 in PDF · 154 pages · by Jack Camel", count: "154-page ultimate expanded edition", readUrl: "/read/how-to-become-an-icelandic-warlock-in-30-days", download: "/catalog/books/how-to-become-an-icelandic-warlock-expanded-154p.pdf", downloadLabel: "Download PDF edition", status: "Expanded edition · reading and download available", tone: "sage" },
  { title: "Unveiling ESPTech", cover: "/catalog/books/covers/esptech.svg", kicker: "NONFICTION / BOOK", description: "A 202-page book by Shane Churchill, preserved in a standard reading edition and a print-ready edition.", category: "Books & Manuscripts", format: "Two preserved PDF editions", count: "202 pages · 2 editions", readUrl: "/read/unveiling-esptech", status: "Available to read", tone: "blue" },
  { title: "The Threshold of Conscious Evolution", cover: "/catalog/books/covers/threshold.svg", kicker: "REVISED NONFICTION / PUBLICATION EDITION", description: "A revised 112-page edition by Shane Churchill, with a redesigned interior, clearer evidence boundaries, updated research guidance, and practical integration appendices. The earlier 200-page reading edition is preserved in the reading room.", category: "Books & Manuscripts", format: "Revised PDF edition + preserved original", count: "112 pages · 2 preserved editions", download: "/catalog/books/the-threshold-of-conscious-evolution.pdf", downloadLabel: "Download revised PDF", readUrl: "/read/the-threshold-of-conscious-evolution", status: "Revised edition available to read", tone: "teal" },
  { title: "The Chase", cover: "/catalog/books/covers/the-chase.svg", kicker: "FICTION / NOVEL", description: "A preserved Reedsy reading edition by Shane Churchill, now presented with an original editorial cover concept.", category: "Books & Manuscripts", format: "PDF reading edition", count: "Standard edition", download: "/catalog/books/the-chase-standard.pdf", downloadLabel: "Download reading edition", status: "PDF edition available", tone: "copper" },
  { title: "AI Wealth Optimization Engine", kicker: "FINANCIAL WORKFLOW & ADVISOR SUPPORT", description: "A multi-module financial organization and optimization system with intake, financial normalization, analysis modules, professional handoff, and operating documentation. The Drive inventory includes core system documents and a separate module-prompt collection.", category: "Prompt Systems", format: "Google Docs source collection", count: "Core documents + module prompts", status: "Drive inventory · export and compliance review pending", tone: "gold" },
  { title: "OptiTax AI", kicker: "TAX WORKFLOW & RESEARCH SYSTEM", description: "A modular tax-workflow concept with an overview, chained prompt packs, entity and retirement topics, audit-defensibility checks, and packaging guides. This is source material, not validated tax advice or tax-preparation software.", category: "Prompt Systems", format: "Google Docs source collection", count: "Multi-pack source set", status: "Drive inventory · CPA/legal review required", tone: "blue" },
  { title: "Brokers Transaction OS", kicker: "BROKERAGE & BUSINESS TRANSACTION WORKFLOWS", description: "A transaction-support prompt system covering client intake, triage, solution mapping, compliance topics, fee structures, investor relationships, and seller readiness and valuation workflows.", category: "Prompt Systems", format: "Google Docs source collection", count: "Multi-prompt source set", status: "Drive inventory · export pending", tone: "copper" },
  { title: "DSR Prompt Pack — Service Businesses", kicker: "SERVICE BUSINESS OPERATIONS", description: "A service-business prompt collection whose source document advertises 630 premium prompts. The advertised prompt count has not yet been independently audited or packaged for download.", category: "Prompt Systems", format: "Google Docs source document", count: "630 advertised prompts · unverified", status: "Drive inventory · export and count verification pending", tone: "indigo" },
  { title: "Affiliate Kernel OS", kicker: "AFFILIATE SYSTEM DESIGN", description: "A modular affiliate operating-system concept with chained prompt architecture, production-system documentation, a product specification, and a signal-kernel schema.", category: "Prompt Systems", format: "Google Docs source collection", count: "4 core source documents", status: "Drive inventory · export pending", tone: "violet" },
  { title: "Grant Writing & Nonprofit Fundraising OS", kicker: "GRANTS & NONPROFIT DEVELOPMENT", description: "A core system document for a structured grant-writing and nonprofit fundraising workflow. The current inventory shows a single central source document; implementation and grant-outcome claims are not verified.", category: "Prompt Systems", format: "Google Docs source document", count: "1 core source document", status: "Drive inventory · export pending", tone: "sage" },
  { title: "Constraint Forge OS", kicker: "CONSTRAINT-LED PROBLEM SOLVING", description: "A core operating-system document for a constraint-based reasoning and solution-design framework. The source is inventoried in Drive but has not yet been exported or independently evaluated.", category: "Prompt Systems", format: "Google Docs source document", count: "1 core source document", status: "Drive inventory · export pending", tone: "blue" },
  { title: "Multifamily Deal Analyzer", kicker: "REAL ESTATE UNDERWRITING WORKFLOWS", description: "A small source collection for multifamily deal analysis, including a product document and transaction-reconstruction material. It is a research and workflow aid, not verified underwriting or investment advice.", category: "Prompt Systems", format: "Google Docs source collection", count: "2 source documents", status: "Drive inventory · export and validation pending", tone: "copper" },
  { title: "Deathbed Regret Predictor OS", kicker: "LIFE REFLECTION & DECISION FRAMEWORK", description: "A reflective decision-framework concept with a system overview, calculator source, master prompt, and alternate kernel edition. It is not a clinical or psychological assessment tool.", category: "Prompt Systems", format: "Google Docs source collection", count: "4 source documents", status: "Drive inventory · export and scope review pending", tone: "rose" },
  { title: "Light Asset Creation Engine", kicker: "DIGITAL PRODUCT CREATION", description: "A compact prompt set for developing lightweight digital assets, with multiple prompt editions preserved in the Drive source collection.", category: "Prompt Systems", format: "Google Docs source collection", count: "5 source documents", status: "Drive inventory · export pending", tone: "gold" },
  { title: "OptiLife AI — Self-Optimizing Life System", kicker: "PERSONAL SYSTEMS & PLANNING", description: "A two-document concept for a self-optimizing personal operating system. The source material has been inventoried but is not a validated coaching, medical, or wellness product.", category: "Prompt Systems", format: "Google Docs source collection", count: "2 master documents", status: "Drive inventory · export and scope review pending", tone: "sage" },
  { title: "Marketing Edge OS", kicker: "MARKETING STRATEGY & EXECUTION", description: "A research and prompt-system collection for marketing strategy and execution. Its source documents still need authenticated export and a content/readiness review.", category: "Prompt Systems", format: "Google Docs source collection", count: "Research and prompt materials", status: "Drive inventory · export pending", tone: "indigo" },
  { title: "Prompt Pack Infrastructure Suite", kicker: "PROMPT PRODUCT FACTORY", description: "An umbrella architecture for creating, testing, positioning, and packaging prompt-based products. The source set includes a core-promise builder, idea incubator, market-fit synthesis, offer design, product-factory prompt, reality gate, retail compiler editions, system mapper, and value-extraction pack. DocForge OS is cataloged separately.", category: "Prompt Systems", format: "Google Docs source collection", count: "11 infrastructure documents", status: "Drive inventory · export pending", tone: "blue" },
  { title: "Ruthless Problem Solver System", kicker: "PROBLEM DIAGNOSIS & EXECUTION", description: "A four-stage problem-solving prompt system covering intake and root-cause analysis, solution generation and scoring, execution planning, and red-team review.", category: "Prompt Systems", format: "Google Docs source collection", count: "5 source documents", status: "Drive inventory · export pending", tone: "violet", runtime: "/workspaces/ruthless-problem-solver" },
  { title: "Distressed Property Discovery System", kicker: "PROPERTY RESEARCH & OPPORTUNITY DISCOVERY", description: "A collection of property-discovery research and system materials. It requires source validation, fair-housing and privacy review, and independent financial/legal diligence before any customer-facing use.", category: "Prompt Systems", format: "Google Docs source collection", count: "Multiple source editions", status: "Drive inventory · export and compliance review pending", tone: "copper" },
  { title: "AI Roofing & Construction Workflow System", kicker: "CONTRACTOR OPERATIONS & WORKFLOWS", description: "A roofing and construction workflow-system collection intended to organize repeatable business processes. It is distinct from the Alves Roofing website and has not been validated as a deployed contractor product.", category: "Prompt Systems", format: "Google Docs source collection", count: "13 source documents", status: "Drive inventory · export pending", tone: "blue" },

];

const categories = ["All collections", "Books & Manuscripts", "Prompt Systems", "PDF Products", "Creative Writing", "Research & Editorial", "Engraving Portfolio"] as const;

function CollectionsPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("All collections");
  const [query, setQuery] = useState("");
  const [availability, setAvailability] = useState<"All" | CatalogAvailability>("All");
  const visible = useMemo(() => items.filter((item) => {
    const matchesCategory = active === "All collections" || item.category === active;
    const matchesAvailability = availability === "All" || availabilityFor(item) === availability;
    const term = query.trim().toLowerCase();
    const matchesQuery = !term || [item.title, item.kicker, item.description, item.category, item.status].join(" ").toLowerCase().includes(term);
    return matchesCategory && matchesAvailability && matchesQuery;
  }), [active, availability, query]);
  const availableCount = items.filter((item) => availabilityFor(item) === "Available now").length;
  const sourceCount = items.filter((item) => availabilityFor(item) === "Source inventory").length;

  return (
    <main className="collection-page">
      <header className="collection-topbar">
        <Link to="/" className="brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link>
        <nav><Link to="/">Software portfolio</Link><Link to="/finished">Finished & monetized</Link><a href="#memorial-work">Memorial work</a><a href="#catalog">Explore collections</a></nav>
      </header>

      <section className="collection-hero">
        <div className="collection-hero-copy">
          <p className="collection-eyebrow"><span /> THE PUBLISHING & PRODUCT HOUSE</p>
          <h1>Ideas made<br /><em>into assets.</em></h1>
          <p className="collection-intro">Books, original prompt systems, and carefully assembled PDF products from the MycoMind workshop. A growing catalog of intellectual property—organized to be explored, understood, and eventually acquired.</p>
          <a className="collection-hero-link" href="#catalog">Explore the catalog <span>↘</span></a>
        </div>
        <div className="collection-hero-art" aria-label="Editorial collection artwork">
          <div className="book-stack stack-back"><span>THE WORKING<br/>ARCHIVE</span><small>MYCOMIND / 02</small></div>
          <div className="book-stack stack-mid"><span>IDEAS<br/>IN MOTION</span><small>FIELD NOTES · VOL. 01</small></div>
          <div className="book-stack stack-front"><i>M.</i><span>THE<br/>INTELLECTUAL<br/>PROPERTY<br/>COLLECTION</span><small>BOOKS · SYSTEMS · TOOLS</small></div>
          <div className="hero-art-caption">A PRIVATE WORKSHOP. A GROWING BODY OF WORK.</div>
        </div>
      </section>

      <section className="collection-metrics" aria-label="Collection overview">
        <div><strong>54</strong><span>UNPUBLISHED BOOKS</span><small>Reedsy catalog · individual listings pending import</small></div>
        <div><strong>25</strong><span>PROMPT SYSTEM COLLECTIONS</span><small>Including Decision OS, Prompt Forge, DocForge, NovaForge, and 16 newly inventoried Drive systems</small></div>
        <div><strong>49</strong><span>PRODUCT PDFS</span><small>Across six assembled product collections</small></div>
      </section>

      <section className="collection-intro-band">
        <div><p className="collection-eyebrow">A DIFFERENT KIND OF PORTFOLIO</p><h2>Not just what we've built.<br/><em>What we've created.</em></h2></div>
        <p>The software portfolio shows the tools. This collection shows the underlying creative and commercial work: manuscripts, repeatable systems, practical guides, and downloadable products. Each collection has its own place and its own presentation.</p>
      </section>

      <section className="collection-categories" aria-label="Browse catalog categories">
        <button className="category-feature category-books" type="button" onClick={() => { setActive("Books & Manuscripts"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span className="category-index">01 / THE LIBRARY</span><span className="category-count">54</span><strong>Books &<br/>Manuscripts</strong><small>Long-form ideas, works in progress, and reading editions.</small><i>Explore books ↗</i>
        </button>
        <button className="category-feature category-prompts" type="button" onClick={() => { setActive("Prompt Systems"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span className="category-index">02 / THE SYSTEMS</span><span className="category-count">25</span><strong>Prompt<br/>Systems</strong><small>Reusable prompt packs, agent instructions, and operating frameworks.</small><i>Explore systems ↗</i>
        </button>
        <button className="category-feature category-pdfs" type="button" onClick={() => { setActive("PDF Products"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span className="category-index">03 / THE PRODUCT SHELF</span><span className="category-count">49</span><strong>PDF<br/>Products</strong><small>Polished guides and complete downloadable product bundles.</small><i>Explore products ↗</i>
        </button>
      </section>
      <div className="os-console-cta"><div><span>MYCOMIND / UNIVERSAL OS RUNTIME</span><strong>Launch and manage your operating systems.</strong></div><Link to="/os">Open OS console ↗</Link></div>

      <section className="memorial-showcase" id="memorial-work" aria-labelledby="memorial-title">
        <div className="memorial-copy">
          <p className="collection-eyebrow">CREATIVE WORK / MEMORIAL & STONE ENGRAVING</p>
          <h2 id="memorial-title">A lasting mark.<br/><em>Cut into stone.</em></h2>
          <p>A dedicated showcase for memorial design and photo-engraving work on absolute-black granite. The process combines careful image preparation, tonal inversion, composition, typography, and laser engraving to translate personal stories into a permanent physical piece.</p>
          <dl className="memorial-specs">
            <div><dt>STONE</dt><dd>Absolute black granite</dd></div>
            <div><dt>FORMAT</dt><dd>24 × 19 in memorial slab</dd></div>
            <div><dt>METHOD</dt><dd>Inverted grayscale laser engraving</dd></div>
          </dl>
          <span className="memorial-note">DESIGN STUDY · REDWOOD COAST / SALMON SUNSET</span>
        </div>
        <figure className="memorial-artwork">
          <img src="/creative/headstone/salmon-sunset-granite-design.png" alt="Monochrome memorial engraving artwork with redwoods, mountains, a lighthouse, salmon, and a coastal sunset" loading="lazy"/>
          <figcaption>Coastal landscape engraving study prepared for a black-granite memorial.</figcaption>
        </figure>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="catalog-heading"><div><p className="collection-eyebrow">THE COLLECTION INDEX / 001</p><h2>Browse the catalog<span>.</span></h2><p>Every collection is clearly labeled by format and current status.</p></div><label className="catalog-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles and systems…" aria-label="Search collections"/></label></div>
        <div className="catalog-filters" role="group" aria-label="Filter collections">{categories.map((category) => <button type="button" key={category} onClick={() => setActive(category)} className={active === category ? "active" : ""}>{category}</button>)}</div>
        <div className="catalog-availability" role="group" aria-label="Filter by availability">{(["All", "Available now", "Source inventory", "In preparation"] as const).map((value) => <button type="button" key={value} onClick={() => setAvailability(value)} className={availability === value ? "active" : ""} aria-pressed={availability === value}>{value}</button>)}<span>{visible.length} of {items.length} collections · {availableCount} accessible now · {sourceCount} source inventories</span></div>
        <div className="catalog-grid">
          {visible.map((item, index) => <article className={`catalog-card tone-${item.tone}`} key={item.title}>
            <div className={`catalog-cover${item.cover ? " has-cover" : ""}`}>{item.cover ? <img className="catalog-cover-image" src={item.cover} alt={`Cover of ${item.title}`} loading="lazy"/> : <><div className="cover-orbit"/><span className="cover-kicker">{item.kicker}</span><div className="cover-title">{item.title}</div><div className="cover-bottom"><span>MYCOMIND COLLECTION</span><b>{String(index + 1).padStart(2, "0")}</b></div></>}</div>
            <div className="catalog-card-body"><div className="catalog-card-meta"><span>{item.category}</span><span>{item.count}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="catalog-card-foot"><span className={"catalog-status availability-" + availabilityFor(item).toLowerCase().replace(/\s+/g, "-")}><i/>{availabilityFor(item)} · {item.status}</span><span>{item.format}</span></div>
              {item.runtime && <Link className="catalog-download" to={item.runtime}>Open OS workspace <b>↗</b></Link>}{item.readUrl && <Link className="catalog-download" to={item.readUrl}>Read online <b>↗</b></Link>}{item.download ? <a className="catalog-download" href={item.download} download={item.download.endsWith(".zip") ? true : undefined} target={item.download.endsWith(".pdf") ? "_blank" : undefined} rel="noreferrer">{item.downloadLabel ?? "Open collection"}<b>↗</b></a> : !item.readUrl && <span className="catalog-pending">Catalog listing in preparation <b>↗</b></span>}
            </div>
          </article>)}
          {visible.length === 0 && <p className="catalog-empty">No collection matches those filters. Try another title, category, or availability state.</p>}
        </div>
      </section>

      <section className="manuscript-note">
        <div><p className="collection-eyebrow">THE NEXT ADDITION</p><h2>54 books.<br/><em>One growing library.</em></h2></div>
        <div><p>The 54 unpublished manuscripts are currently held in Reedsy and will be added as their individual files can be imported. Four locally available book projects are already open in the reading room, including four preserved Aetherforge editions and two Unveiling ESPTech editions. The Reedsy titles will appear here once their manuscripts and metadata are safely imported.</p><span className="manuscript-status"><i/> 54 REEDSY MANUSCRIPTS · IMPORT PENDING</span></div>
      </section>

      <footer className="collection-footer"><Link to="/finished">Finished & monetized ↗</Link><Link to="/" className="brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link><span>BOOKS · SYSTEMS · PRODUCTS · 2026</span><Link to="/">Return to software portfolio ↗</Link></footer>
    </main>
  );
}
