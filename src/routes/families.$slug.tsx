import { createFileRoute } from "@tanstack/react-router";
import { families, projectsInFamily } from "../data/families";
import { slugFor } from "../data/projects";

export const Route = createFileRoute("/families/$slug")({
  loader: ({ params }) => families.find((family) => family.slug === params.slug) ?? null,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} | MycoMind Portfolio` : "Product family not found | MycoMind" },
      { name: "description", content: loaderData?.description ?? "Product family from the MycoMind portfolio." },
    ],
  }),
  component: FamilyDetail,
});

function FamilyDetail() {
  const family = Route.useLoaderData();
  if (!family) return <main className="portfolio-family-page"><h1>Family not found</h1><a href="/families">Browse product families</a></main>;
  const familyProjects = projectsInFamily(family);
  return (
    <main className="portfolio-family-page">
      <header className="family-page-topbar"><a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a><nav><a href="/families">All families</a><a href="/">All projects</a></nav></header>
      <section className="family-page-hero"><p className="eyebrow">{family.eyebrow} / PRODUCT FAMILY</p><h1>{family.title}<span>.</span></h1><p>{family.description}</p><div className="family-count">{String(familyProjects.length).padStart(2, "0")} PROJECTS IN THIS FAMILY</div></section>
      <section className="family-project-grid">
        {familyProjects.map((project, index) => <article className="family-project-card" key={project.name}>
          <a className="family-project-image" href={`/projects/${slugFor(project)}`}>{project.screenshot ? <img src={project.screenshot} alt={`${project.name} screenshot`} loading="lazy"/> : <span>M.</span>}<i>{String(index + 1).padStart(2, "0")}</i></a>
          <div className="family-project-body"><span>{project.category}</span><h2><a href={`/projects/${slugFor(project)}`}>{project.name}</a></h2><p>{project.description}</p><small>{project.status}</small><div><a href={`/projects/${slugFor(project)}`}>Project page ↗</a>{project.repo ? <a href={`https://github.com/mycomind4-arch/${project.repo}`} target="_blank" rel="noreferrer">Source ↗</a> : null}{project.deployment ? <a href={project.deployment} target="_blank" rel="noreferrer">Deployment ↗</a> : null}</div></div>
        </article>)}
      </section>
      <footer className="family-page-footer"><a href="/families">← All product families</a><a href="/">Return to portfolio ↗</a></footer>
    </main>
  );
}
