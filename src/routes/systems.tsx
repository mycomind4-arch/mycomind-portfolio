import { createFileRoute } from "@tanstack/react-router";
import { promptSystems, slugForSystem } from "../data/prompt-systems";

export const Route = createFileRoute("/systems")({
  head: () => ({
    meta: [
      { title: "Prompt Systems & Prompt Packs | MycoMind" },
      { name: "description", content: "Explore individual MycoMind prompt systems, operating frameworks, prompt libraries, and research archives with clear availability and source status." },
    ],
  }),
  component: PromptSystemsIndex,
});

function PromptSystemsIndex() {
  const packaged = promptSystems.filter((system) => Boolean(system.download));
  const pending = promptSystems.filter((system) => !system.download);
  return (
    <main className="collection-page system-index-page">
      <header className="collection-topbar">
        <a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a>
        <nav><a href="/">Software portfolio</a><a href="/collections">Books & products</a></nav>
      </header>
      <section className="system-index-hero">
        <p className="collection-eyebrow"><span /> THE PROMPT SYSTEM LIBRARY</p>
        <h1>Systems with<br/><em>their own logic.</em></h1>
        <p className="collection-intro">Each prompt pack has its own page: what it is for, what the source inventory says it contains, and whether a reviewed download is actually available. Packaged files and source collections awaiting export are kept separate.</p>
        <div className="system-index-stats">
          <div><strong>{promptSystems.length}</strong><span>CATALOGED SYSTEMS</span></div>
          <div><strong>{packaged.length}</strong><span>PACKAGED FILES</span></div>
          <div><strong>{pending.length}</strong><span>SOURCE EXPORT PENDING</span></div>
        </div>
      </section>
      <section className="system-library-section">
        <div className="system-library-heading"><div><p className="collection-eyebrow">01 / READY PACKAGES</p><h2>Packaged systems<span>.</span></h2><p>These entries have a downloadable archive in the portfolio repository.</p></div></div>
        <div className="system-card-grid">
          {packaged.map((system, index) => (
            <a className={`system-card tone-${system.tone}`} href={`/systems/${slugForSystem(system.title)}`} key={system.title}>
              <div className="system-card-art"><span>{system.kicker}</span><strong>{system.title}</strong><small>MYCOMIND / SYSTEM {String(index + 1).padStart(2, "0")}</small></div>
              <div className="system-card-body"><span className="system-card-count">{system.count}</span><p>{system.description}</p><span className="system-card-status"><i/> {system.status}</span><b>Open system page ↗</b></div>
            </a>
          ))}
        </div>
      </section>
      <section className="system-library-section system-pending-section">
        <div className="system-library-heading"><div><p className="collection-eyebrow">02 / SOURCE INVENTORY</p><h2>In development & awaiting export<span>.</span></h2><p>These systems have source-document inventory records, but do not yet have a verified public download in this portfolio.</p></div></div>
        <div className="system-pending-grid">
          {pending.map((system) => (
            <a className="system-pending-card" href={`/systems/${slugForSystem(system.title)}`} key={system.title}>
              <span>{system.kicker}</span><strong>{system.title}</strong><small>{system.count} · {system.format}</small><em>{system.status}</em><b>Open system page ↗</b>
            </a>
          ))}
        </div>
      </section>
      <footer className="collection-footer"><a href="/collections">← All books & products</a><a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a><span>{promptSystems.length} PROMPT SYSTEMS · INDIVIDUAL PAGES</span><a href="/">Return to portfolio ↗</a></footer>
    </main>
  );
}
