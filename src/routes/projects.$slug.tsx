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

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  if (!project) {
    return <main className="detail-page"><p className="eyebrow">PROJECT NOT FOUND</p><h1>This project isn't in the portfolio.</h1><Link to="/">Back to all projects</Link></main>;
  }
  const live = /LIVE/.test(project.status) && Boolean(project.deployment);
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
        {project.screenshot ? <img src={project.screenshot} alt={project.name + " application screenshot"} /> : <div className="detail-concept"><span>PROJECT CONCEPT PREVIEW</span><strong>{project.name}</strong><small>{project.category}</small></div>}
      </section>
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
      <footer className="detail-footer"><Link to="/">← Return to the portfolio</Link><span>MYCOMIND · INDEPENDENT DIGITAL WORKSHOP</span></footer>
    </main>
  );
}
