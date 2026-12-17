import { createFileRoute } from "@tanstack/react-router";
import { promptSystems, slugForSystem } from "../data/prompt-systems";

export const Route = createFileRoute("/systems/$slug")({
  loader: ({ params }) => promptSystems.find((system) => slugForSystem(system.title) === params.slug) ?? null,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} | MycoMind Prompt Systems` : "Prompt system not found | MycoMind" },
      { name: "description", content: loaderData ? `${loaderData.title}: ${loaderData.description}`.slice(0, 155) : "Individual prompt system details from the MycoMind library." },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" },
      ...(loaderData ? [{ property: "og:type", content: "website" }, { property: "og:title", content: `${loaderData.title} | MycoMind` }, { property: "og:description", content: loaderData.description }] : []),
    ],
  }),
  component: PromptSystemDetail,
});

function PromptSystemDetail() {
  const system = Route.useLoaderData();
  if (!system) return <main className="system-detail-page"><p className="collection-eyebrow">SYSTEM NOT FOUND</p><h1>This system is not in the catalog.</h1><a href="/systems">Return to prompt systems</a></main>;
  const available = Boolean(system.download);
  return (
    <main className="collection-page system-detail-page">
      <header className="collection-topbar">
        <a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a>
        <nav><a href="/systems">All prompt systems</a><a href="/collections">Books & products</a></nav>
      </header>
      <section className={`system-detail-hero tone-${system.tone}`}>
        <p className="collection-eyebrow"><span /> {system.kicker}</p>
        <p className="system-detail-index">PROMPT SYSTEM / INDIVIDUAL RECORD</p>
        <h1>{system.title}<em>.</em></h1>
        <p className="system-detail-lead">{system.description}</p>
        <div className="system-detail-tags"><span>{system.count}</span><span>{system.format}</span><span>{available ? "Packaged file present" : "Source export pending"}</span></div>
        <div className="system-detail-actions">
          {available ? <a className="system-primary-action" href={system.download} download>{system.downloadLabel ?? "Download system"} ↗</a> : <span className="system-unavailable">Not downloadable yet · source import pending</span>}
          <a className="system-secondary-action" href="/systems">Browse all systems</a>
        </div>
      </section>
      <section className="system-detail-grid">
        <article><span>01 / PURPOSE</span><h2>What this system is for</h2><p>{system.description}</p></article>
        <article><span>02 / FORMAT</span><h2>What is cataloged</h2><p>{system.count} are recorded in the current portfolio inventory. The listed format is {system.format.toLowerCase()}.</p></article>
        <article><span>03 / AVAILABILITY</span><h2>{available ? "Package available" : "Source import pending"}</h2><p>{available ? "A downloadable file is present in the portfolio repository. The catalog does not imply that the framework has been independently validated for every use case." : "The source material is inventoried, but a reviewed export is not present in the public catalog. This page is an informational listing, not a download offer."}</p></article>
      </section>
      <section className="system-detail-notes">
        <p className="collection-eyebrow">TRANSPARENCY / CURRENT RECORD</p>
        <h2>{system.status}</h2>
        <p>Prompt systems are working frameworks and reference materials. Their presence here does not establish professional certification, guaranteed results, or suitability for regulated decisions. Where relevant, obtain independent legal, tax, financial, medical, or other qualified review.</p>
      </section>
      <footer className="collection-footer"><a href="/systems">← All prompt systems</a><a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a><span>MYCOMIND · PROMPT SYSTEM LIBRARY</span><a href="/collections">All collections ↗</a></footer>
    </main>
  );
}
