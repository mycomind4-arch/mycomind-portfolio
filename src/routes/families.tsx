import { createFileRoute } from "@tanstack/react-router";
import { families, projectsInFamily } from "../data/families";

export const Route = createFileRoute("/families")({
  head: () => ({
    meta: [
      { title: "Application Families | MycoMind Portfolio" },
      { name: "description", content: "Browse the MycoMind software portfolio by distinct product families and customer workflows." },
    ],
  }),
  component: FamilyIndex,
});

function FamilyIndex() {
  return (
    <main className="portfolio-family-page">
      <header className="family-page-topbar"><a className="brand" href="/"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></a><nav><a href="/">All projects</a><a href="/systems">Prompt systems</a><a href="/collections">Books & products</a></nav></header>
      <section className="family-page-hero"><p className="eyebrow">THE PORTFOLIO / PRODUCT ARCHITECTURE</p><h1>Distinct families.<br/><span>Connected foundations.</span></h1><p>Explore the software by the problem each family is designed to solve. Related applications are grouped together, while each product keeps its own identity, status, and source links.</p></section>
      <section className="family-directory-grid">
        {families.map((family, index) => {
          const count = projectsInFamily(family).length;
          return <a className="family-directory-card" href={`/families/${family.slug}`} key={family.slug}><span>{String(index + 1).padStart(2, "0")} / {family.eyebrow}</span><h2>{family.title}</h2><p>{family.description}</p><strong>{count} projects <i>↗</i></strong></a>;
        })}
      </section>
      <footer className="family-page-footer"><a href="/">← Return to full portfolio</a><a href="/systems">Explore prompt systems ↗</a></footer>
    </main>
  );
}
