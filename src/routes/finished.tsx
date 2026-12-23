import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { projects, slugFor, lifecycleFor, accessFor } from "../data/projects";

export const Route = createFileRoute("/finished")({
  head: () => ({ meta: [
    { title: "Finished & Monetized | MycoMind" },
    { name: "description", content: "Finished software, books, and digital products from the MycoMind workshop." },
  ] }),
  component: FinishedPage,
});

type Shelf = "All" | "Apps" | "Books" | "Digital products";

const books = [
  { title: "Unveiling ESPTech", detail: "202-page nonfiction book · two preserved editions", href: "/read/unveiling-esptech", status: "Reading edition available" },
  { title: "The Aetherforge", detail: "Creative manuscript · four preserved editions", href: "/read/aetherforge", status: "Reading edition available" },
  { title: "How to Become an Icelandic Warlock in 30 Days", detail: "154-page expanded guide to Icelandic magic, runes, galdr and seiðr · PDF edition", href: "/read/how-to-become-an-icelandic-warlock-in-30-days", status: "Reading edition available" },
  { title: "The Threshold of Conscious Evolution", detail: "Book · PDF reading edition", href: "/read/the-threshold-of-conscious-evolution", status: "Reading edition available" },
];

const products = [
  { title: "Deal Closer OS", detail: "Negotiation and deal-execution toolkit · 4 PDFs", href: "/catalog/deal-closer-os.zip", status: "Download available" },
  { title: "Creative Finance OS", detail: "Creative deal-structuring toolkit · 17 PDFs", href: "/catalog/creative-finance-os.zip", status: "Download available" },
  { title: "AcquireFlow", detail: "Main Street business acquisition system · 8 PDFs", href: "/catalog/acquireflow-main-street-acquisition-os.zip", status: "Download available" },
  { title: "Master Edge OS v2", detail: "Personal execution operating system · 25 prompts", href: "/catalog/master-edge-os-v2.zip", status: "Download available" },
  { title: "Emergent Edge OS", detail: "Strategic clarity system · 40 prompts", href: "/catalog/emergent-edge-os.zip", status: "Download available" },
  { title: "Emotional Edge OS", detail: "Communication and decision systems · 9 PDFs", href: "/catalog/emotional-edge-os.zip", status: "Download available" },
];

function FinishedPage() {
  const [shelf, setShelf] = useState<Shelf>("All");
  const [query, setQuery] = useState("");
  const liveApps = projects.filter((project) => lifecycleFor(project) === "Live" && accessFor(project) === "Public" && project.deployment);
  const counts = { Apps: liveApps.length, Books: books.length, "Digital products": products.length };
  const visibleApps = useMemo(() => liveApps.filter((item) => !query || [item.name, item.description, item.category].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  const visibleBooks = useMemo(() => books.filter((item) => !query || [item.title, item.detail].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  const visibleProducts = useMemo(() => products.filter((item) => !query || [item.title, item.detail].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);

  return <main className="finished-page">
    <header className="finished-topbar">
      <Link to="/" className="brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link>
      <nav><Link to="/">Portfolio</Link><Link to="/collections">Full books & products catalog</Link></nav>
    </header>
    <section className="finished-hero">
      <p className="finished-eyebrow">THE COMMERCIAL COLLECTION / 01</p>
      <h1>Finished work.<br/><em>Ready for the world.</em></h1>
      <p>A focused shelf for publicly accessible live software, readable books, and downloadable digital products. Private demos and unfinished projects stay in the full archive with their status clearly labeled.</p>
      <a href="#finished-shelf" className="finished-cta">Explore finished work <span>↘</span></a>
      <div className="finished-stats">
        <div><strong>{counts.Apps.toString().padStart(2, "0")}</strong><span>LIVE APP DESTINATIONS</span></div>
        <div><strong>{counts.Books.toString().padStart(2, "0")}</strong><span>READABLE BOOKS</span></div>
        <div><strong>{counts["Digital products"].toString().padStart(2, "0")}</strong><span>DOWNLOADABLE PRODUCTS</span></div>
      </div>
    </section>
    <section className="finished-note">
      <span>STATUS, NOT HYPE</span>
      <p>Live or downloadable does not automatically mean revenue-generating. Live demos and downloadable files are not proof of sales. Prices, purchase links, payment processing, and revenue figures will only be shown once configured and verified.</p>
    </section>
    <section className="finished-commercial" aria-label="Commercial readiness">
      <div><span>01 / DELIVERY</span><strong>Live demos &amp; files</strong><small>Public destinations and reading/download editions</small></div>
      <div><span>02 / PRICING</span><strong>Not yet configured</strong><small>No prices have been assumed or published</small></div>
      <div><span>03 / CHECKOUT</span><strong>Not connected</strong><small>No unverified purchase buttons or payment flows</small></div>
      <div><span>04 / REVENUE</span><strong>Not reported</strong><small>Sales figures require actual transaction data</small></div>
    </section>
    <section className="finished-shelf" id="finished-shelf">
      <div className="finished-heading"><div><p className="finished-eyebrow">THE RELEASE SHELF</p><h2>Available work<span>.</span></h2></div><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search finished work…" aria-label="Search finished work"/></label></div>
      <div className="finished-tabs">{(["All", "Apps", "Books", "Digital products"] as Shelf[]).map((item) => <button key={item} className={shelf === item ? "active" : ""} onClick={() => setShelf(item)} type="button">{item === "All" ? "Everything" : item}</button>)}</div>

      {(shelf === "All" || shelf === "Apps") && <section className="finished-group">
        <div className="finished-group-title"><div><span>01 / SOFTWARE</span><h3>Live applications</h3></div><small>{visibleApps.length} listed</small></div>
        <div className="finished-grid finished-app-grid">{visibleApps.map((item) => <article className="finished-card finished-app-card" key={item.name}>
          <div className="finished-card-image">{item.screenshot ? <img src={item.screenshot} alt={item.name + " screenshot"} loading="lazy"/> : <span>M.</span>}<i>LIVE</i></div>
          <div className="finished-card-copy"><span>{item.category}</span><h4>{item.name}</h4><p>{item.description}</p><div className="finished-card-foot"><small>{item.deploymentLabel ?? "Live destination"} · Monetization unverified</small><a href={item.deployment} target="_blank" rel="noreferrer">Open app ↗</a></div><Link className="finished-detail-link" to="/projects/$slug" params={{ slug: slugFor(item) }}>Project details ↗</Link></div>
        </article>)}</div>
      </section>}

      {(shelf === "All" || shelf === "Books") && <section className="finished-group">
        <div className="finished-group-title"><div><span>02 / PUBLISHING</span><h3>Books & reading editions</h3></div><small>{visibleBooks.length} listed</small></div>
        <div className="finished-grid">{visibleBooks.map((item, index) => <article className="finished-card finished-literary-card" key={item.title}><div className={"finished-book-cover cover-" + index}><span>MYCOMIND LIBRARY</span><strong>{item.title}</strong><small>BOOK / READING EDITION</small></div><div className="finished-card-copy"><span>{item.status}</span><h4>{item.title}</h4><p>{item.detail}</p><div className="finished-commerce-meta"><span>PRICE NOT SET</span><span>CHECKOUT NOT CONNECTED</span></div><a className="finished-card-action" href={item.href}>Read online ↗</a></div></article>)}</div>
      </section>}

      {(shelf === "All" || shelf === "Digital products") && <section className="finished-group">
        <div className="finished-group-title"><div><span>03 / DOWNLOADS</span><h3>Digital products & systems</h3></div><small>{visibleProducts.length} listed</small></div>
        <div className="finished-grid">{visibleProducts.map((item, index) => <article className="finished-card finished-product-card" key={item.title}><div className={"finished-product-art product-art-" + index}><span>MYCOMIND / DIGITAL EDITION</span><strong>{item.title}</strong><i>TOOLS · SYSTEMS · PLAYBOOKS</i></div><div className="finished-card-copy"><span>{item.status}</span><h4>{item.title}</h4><p>{item.detail}</p><div className="finished-commerce-meta"><span>PRICE NOT SET</span><span>CHECKOUT NOT CONNECTED</span></div><a className="finished-card-action" href={item.href} download>Download product ↗</a></div></article>)}</div>
      </section>}
      {visibleApps.length + visibleBooks.length + visibleProducts.length === 0 && <p className="finished-empty">No finished work matches that search.</p>}
    </section>
    <footer className="finished-footer"><Link to="/">← Back to the complete portfolio</Link><Link to="/collections">Browse the full catalog ↗</Link><span>MYCOMIND · FINISHED WORK</span></footer>
  </main>;
}
