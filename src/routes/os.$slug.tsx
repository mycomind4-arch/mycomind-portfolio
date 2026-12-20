import { createFileRoute, Link } from "@tanstack/react-router";
import { osMaturityLabels, osRegistry } from "../os/registry";

export const Route = createFileRoute("/os/$slug")({
  head: ({ params }) => {
    const system = osRegistry.find((item) => item.id === params.slug);
    return { meta: [
      { title: system ? system.name + " | MycoMind OS Systems" : "OS System | MycoMind" },
      { name: "description", content: system ? system.name + ": source status, capabilities, implementation readiness, and product workspace." : "MycoMind operating system catalog." },
    ] };
  },
  component: OsSystemPage,
});

function OsSystemPage() {
  const { slug } = Route.useParams();
  const system = osRegistry.find((item) => item.id === slug);
  if (!system) return <main className="os-workspace"><section className="os-hero"><h1>System not found.</h1><Link to="/os">Return to OS Systems</Link></section></main>;
  const maturityClass = system.maturity === "production-ready" ? "ready" : "pending";
  return (
    <main className="os-workspace os-detail-page">
      <header className="os-topbar">
        <Link to="/" className="os-brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link>
        <nav><Link to="/">Portfolio</Link><Link to="/os">All OS systems</Link><Link to="/collections">Books & products</Link></nav>
      </header>
      <div className="os-detail-layout">
        <aside className="os-detail-sidebar">
          <div className="os-detail-sidehead"><span>MYCOMIND / LIBRARY</span><strong>OS SYSTEMS</strong><small>{osRegistry.length} registered systems</small></div>
          <Link to="/os" className="os-detail-all">← All systems</Link>
          <div className="os-detail-menu">
            {osRegistry.map((item) => <Link key={item.id} to="/os/$slug" params={{ slug: item.id }} className={item.id === system.id ? "active" : ""}><span>{item.name}</span><i>{item.id === system.id ? "●" : "↗"}</i></Link>)}
          </div>
        </aside>
        <article className="os-detail-content">
          <p className="os-eyebrow">MYCOMIND / OPERATING SYSTEMS / {system.category.toUpperCase()}</p>
          <div className="os-detail-heading"><div><h1>{system.name}</h1><p>{system.capabilities.length ? system.capabilities.slice(0, 2).join(" · ") : "An original MycoMind operating system. Its source material is being cataloged and prepared for productization."}</p></div><span className={"os-detail-status " + maturityClass}>{osMaturityLabels[system.maturity]}</span></div>
          <div className="os-detail-metrics">
            <div><span>MATURITY</span><strong>{osMaturityLabels[system.maturity]}</strong></div><div><span>CATEGORY</span><strong>{system.category}</strong></div><div><span>SOURCE TYPE</span><strong>{system.source.kind.toUpperCase()}</strong></div><div><span>SOURCE DOCUMENTS</span><strong>{system.source.sourceDocuments ?? "Inventory pending"}</strong></div>
          </div>
          <section className="os-detail-section"><p className="os-section-label">01 / SYSTEM OVERVIEW</p><h2>What this system is.</h2><p>{system.capabilities.length ? "The following capabilities are currently documented in the portfolio registry. They are not a claim that the application is already implemented or production-ready." : "This system is registered from the consolidated OS archive. Its original prompts, templates, and supporting assets will be reconciled before implementation claims or launch capabilities are published."}</p>{system.capabilities.length > 0 ? <ul className="os-detail-list">{system.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul> : <p className="os-detail-muted">Detailed capabilities will be added after source recovery and review.</p>}</section>
          <section className="os-detail-section"><p className="os-section-label">02 / SOURCE & PROVENANCE</p><h2>Where it came from.</h2><div className="os-source-card"><span>SOURCE REFERENCE</span><strong>{system.source.reference}</strong>{system.source.repositoryUrl && <a href={system.source.repositoryUrl} target="_blank" rel="noreferrer">Open canonical repository ↗</a>}</div></section>
          <section className="os-detail-section os-dossier-section"><p className="os-section-label">03 / PRODUCT DOSSIER</p><h2>Read the system. Build from the source.</h2>{system.dossierPath ? <><p>{system.dossierDescription ?? "The source-preserving dossier combines the recovered prompt pack with its companion implementation specification. The PDF is available to read here or download for offline use."}</p><div className="os-dossier-actions"><a href={system.dossierPath} target="_blank" rel="noreferrer">Open full PDF ↗</a><a href={system.dossierPath} download>Download PDF ↓</a></div>{system.companionSpecPath && <div className="os-dossier-companion"><span>COMPANION BUILD SPECIFICATION</span><p>{system.companionSpecDescription ?? "Expanded technical implementation handoff."}</p><div className="os-dossier-resource-actions"><a href={system.companionSpecPath} target="_blank" rel="noreferrer">Open build spec ↗</a><a href={system.companionSpecPath} download>Download spec ↓</a></div></div>}{system.sourcePdfFiles?.length ? <div className="os-dossier-source-files"><span>ORIGINAL SOURCE DOCUMENTS</span><ul>{system.sourcePdfFiles.map((file) => <li key={file.path}><strong>{file.label}</strong><div><a href={file.path} target="_blank" rel="noreferrer">Open ↗</a><a href={file.path} download>Download ↓</a></div></li>)}</ul></div> : null}<iframe className="os-dossier-viewer" src={system.dossierPath} title={system.name + " product dossier"} loading="lazy" /></> : <div className="os-dossier-pending"><strong>Source recovery required before publication</strong><p>A complete prompt-pack PDF has not been published for this system yet. Original source material must be recovered and reconciled first; missing prompts will not be reconstructed or invented.</p></div>}</section>
          <section className="os-detail-section"><p className="os-section-label">04 / READINESS & NEXT WORK</p><h2>What remains.</h2>{system.blockers.length ? <ul className="os-detail-list blockers">{system.blockers.map((blocker) => <li key={blocker}>{blocker}</li>)}</ul> : <p className="os-detail-muted">No outstanding readiness items are recorded.</p>}{system.safetyReview && <div className="os-detail-safety"><strong>Scope & safety</strong><p>{system.safetyReview}</p></div>}</section>
          <div className="os-detail-actions">{system.runtimePath ? <Link className="os-detail-primary" to={system.runtimePath}>Open current workspace ↗</Link> : <span className="os-detail-disabled">Dedicated workspace not yet implemented</span>}<Link to="/os">Browse all OS systems</Link></div>
          <footer className="os-footer"><span>MYCOMIND / OS SYSTEM REGISTRY</span><span>Source-first · evidence-based readiness</span></footer>
        </article>
      </div>
    </main>
  );
}
