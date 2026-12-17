import { createFileRoute } from "@tanstack/react-router";
import { promptSystems, promptSystemGroups, groupForSystem, slugForSystem } from "../data/prompt-systems";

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
  return (
    <main className="collection-page system-index-page">
      <header className="collection-topbar">
        <a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a>
        <nav><a href="/">Software portfolio</a><a href="/families">App families</a><a href="/collections">Books & products</a></nav>
      </header>
      <section className="system-index-hero">
        <p className="collection-eyebrow"><span /> THE PROMPT SYSTEM LIBRARY</p>
        <h1>Systems with<br/><em>their own logic.</em></h1>
        <p className="collection-intro">Each prompt pack has its own page: what it is for, what the source inventory says it contains, and whether a reviewed download is actually available. Browse by the job each system is designed to support.</p>
        <div className="system-index-stats">
          <div><strong>{promptSystems.length}</strong><span>CATALOGED SYSTEMS</span></div>
          <div><strong>{packaged.length}</strong><span>PACKAGED FILES</span></div>
          <div><strong>{promptSystems.length - packaged.length}</strong><span>SOURCE EXPORT PENDING</span></div>
        </div>
      </section>
      {promptSystemGroups.map((group, groupIndex) => {
        const systems = promptSystems.filter((system) => groupForSystem(system) === group);
        return (
          <section className="system-library-section" key={group}>
            <div className="system-library-heading">
              <div><p className="collection-eyebrow">{String(groupIndex + 1).padStart(2, "0")} / PROMPT SYSTEM CATEGORY</p><h2>{group}<span>.</span></h2><p>{systems.length} systems · {systems.filter((system) => system.download).length} packaged downloads · {systems.filter((system) => !system.download).length} awaiting source export</p></div>
            </div>
            <div className="system-card-grid">
              {systems.map((system, index) => (
                <a className={`system-card tone-${system.tone}`} href={`/systems/${slugForSystem(system.title)}`} key={system.title}>
                  <div className="system-card-art"><span>{system.kicker}</span><strong>{system.title}</strong><small>MYCOMIND / {String(index + 1).padStart(2, "0")}</small></div>
                  <div className="system-card-body"><span className="system-card-count">{system.count}</span><p>{system.description}</p><span className={`system-availability ${system.download ? "is-packaged" : "is-pending"}`}>{system.download ? "Download available" : "Source export pending"}</span><span className="system-card-status">{system.status}</span><b>Open system page ↗</b></div>
                </a>
              ))}
            </div>
          </section>
        );
      })}
      <footer className="collection-footer"><a href="/collections">← All books & products</a><a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a><span>{promptSystems.length} PROMPT SYSTEMS · 6 SUBCATEGORIES</span><a href="/">Return to portfolio ↗</a></footer>
    </main>
  );
}
