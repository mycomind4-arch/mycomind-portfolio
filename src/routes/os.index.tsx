import { createFileRoute, Link } from "@tanstack/react-router";
import { osMaturityLabels, osRegistry } from "../os/registry";

export const Route = createFileRoute("/os/")({
  head: () => ({
    meta: [
      { title: "Operating Systems | MycoMind" },
      { name: "description", content: "Launch and manage the MycoMind prompt-pack operating systems." },
    ],
  }),
  component: OsIndexPage,
});

function OsIndexPage() {
  const ready = osRegistry.filter((item) => item.maturity === "production-ready").length;
  const integrated = osRegistry.filter((item) => item.maturity === "integration-pending").length;
  const pending = osRegistry.filter((item) => item.maturity === "source-pending").length;

  return (
    <main className="os-workspace os-index">
      <header className="os-topbar">
        <Link to="/" className="os-brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link>
        <nav><Link to="/collections">Systems library</Link><Link to="/">Portfolio</Link></nav>
      </header>
      <section className="os-hero">
        <p className="os-eyebrow">MYCOMIND / OPERATING SYSTEMS</p>
        <div className="os-title-row">
          <div><h1>Systems<br/><em>console.</em></h1><p>One runtime for your prompt-pack operating systems. Each system keeps its own source material, workflow, version, permissions, and safety rules while sharing the same execution engine.</p></div>
          <div className="os-version"><span>REGISTERED SYSTEMS</span><strong>{osRegistry.length}</strong><small>Versioned OS registry</small></div>
        </div>
        <div className="os-index-stats">
          <div><strong>{ready}</strong><span>Production ready</span></div>
          <div><strong>{integrated}</strong><span>Existing app integration</span></div>
          <div><strong>{pending}</strong><span>Source import pending</span></div>
        </div>
        <div className="os-source-warning"><strong>Readiness is evidence-based</strong><p>A system is not marked functional just because it has a catalog card or generated prompt. It must have verified source material, executable stages, secure persistence, and tested outputs. The registry deliberately shows unfinished work.</p></div>
        <div className="os-dossier-index-link"><div><span>PRODUCTIZATION TRACKER</span><strong>Source recovery & dossier register</strong><small>35 catalog entries · 28 current PDF dossiers · source gaps and maturity clearly tracked</small></div><a href="/os-dossiers/OS-SYSTEMS-DOSSIER-INDEX-v2.6.pdf" target="_blank" rel="noreferrer">Read register ↗</a><a href="/os-dossiers/OS-SYSTEMS-DOSSIER-INDEX-v2.6.pdf" download>Download PDF ↓</a></div>
      </section>
      <section className="os-index-grid">
        {osRegistry.map((item, index) => (
          <article className="os-index-card" key={item.id}>
            <div className="os-index-card-top"><span>{String(index + 1).padStart(2, "0")} / {item.category.toUpperCase()}</span><span className={item.maturity === "production-ready" ? "os-index-status ready" : "os-index-status"}>{osMaturityLabels[item.maturity]}</span></div>
            <h2>{item.name}</h2>
            {item.capabilities.length > 0 ? <ul>{item.capabilities.slice(0, 4).map((capability) => <li key={capability}>{capability}</li>)}</ul> : <p className="os-index-empty">Original source material has not yet been recovered and validated for this system.</p>}
            <div className="os-index-card-foot">
              <span>{item.source.sourceDocuments ? `${item.source.sourceDocuments} source documents` : item.source.kind === "github" ? "GitHub source" : "Source inventory"}</span>
              <Link to="/os/$slug" params={{ slug: item.id }}>View system page ↗</Link>
            </div>
            {item.blockers.length > 0 && <details className="os-index-blockers"><summary>{item.blockers.length} readiness items</summary><ul>{item.blockers.map((blocker) => <li key={blocker}>{blocker}</li>)}</ul></details>}
            {item.safetyReview && <p className="os-index-safety">{item.safetyReview}</p>}
          </article>
        ))}
      </section>
      <footer className="os-footer"><span>MYCOMIND UNIVERSAL OS RUNTIME</span><span>One engine · independent system packages</span><Link to="/collections">Back to systems library ↗</Link></footer>
    </main>
  );
}
