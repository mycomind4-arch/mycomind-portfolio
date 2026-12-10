import { createFileRoute, Link } from "@tanstack/react-router";
import { projects, groupFor, slugFor } from "../data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => projects.find((project) => slugFor(project) === params.slug) ?? null,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? loaderData.name + " | MycoMind Portfolio" : "Project not found | MycoMind" },
      { name: "description", content: loaderData?.description ?? "Project details from the MycoMind portfolio." },
    ],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  if (!project) {
    return <main className="detail-page"><p className="eyebrow">PROJECT NOT FOUND</p><h1>This project isn't in the portfolio.</h1><Link to="/">Back to all projects</Link></main>;
  }
  return (
    <main className="detail-page">
      <header className="detail-topbar"><Link to="/" className="brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link><a href="/#work">← All projects</a></header>
      <section className="detail-hero">
        <p className="eyebrow">{project.category}</p>
        <div className="detail-title-row"><h1>{project.name}<span>.</span></h1><span className="status-pill"><i />{project.status}</span></div>
        <p className="detail-lead">{project.description}</p>
        <div className="detail-tags"><span>{groupFor(project)}</span><span>Independent project</span>{project.repo && <span>Source available on GitHub</span>}</div>
      </section>
      <section className="detail-preview">
        {project.screenshot ? <img src={project.screenshot} alt={project.name + " live application screenshot"} /> : <div className="detail-concept"><span>PROJECT CONCEPT PREVIEW</span><strong>{project.name}</strong><small>{project.category}</small></div>}
      </section>
      <section className="detail-information">
        <div><p className="eyebrow">OVERVIEW</p><h2>What it is</h2><p>{project.details ?? project.description + " This project is part of an evolving independent software portfolio. Its current maturity is shown above; the source repository is the best place to inspect implementation progress."}</p></div>
        <aside><p className="eyebrow">PROJECT LINKS</p>{project.repo && <a href={"https://github.com/mycomind4-arch/" + project.repo} target="_blank" rel="noreferrer">View source on GitHub ↗</a>}{project.deployment && <a href={project.deployment} target="_blank" rel="noreferrer">Open live application ↗</a>}{project.deployments?.map((deployment) => <a key={deployment.url} href={deployment.url} target="_blank" rel="noreferrer">{deployment.label} ↗</a>)}<span className="detail-status">Current status: {project.status}</span></aside>
      </section>
      <footer className="detail-footer"><Link to="/">← Return to the portfolio</Link><span>MYCOMIND · INDEPENDENT DIGITAL WORKSHOP</span></footer>
    </main>
  );
}
