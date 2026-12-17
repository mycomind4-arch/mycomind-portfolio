import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { promptSystems, slugForSystem, groupForSystem } from "../data/prompt-systems";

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
  const [activeStage, setActiveStage] = useState(0);
  const [challenge, setChallenge] = useState("");
  if (!system) return <main className="system-detail-page"><p className="collection-eyebrow">SYSTEM NOT FOUND</p><h1>This system is not in the catalog.</h1><a href="/systems">Return to prompt systems</a></main>;
  const available = Boolean(system.download);
  const group = groupForSystem(system);
  const workflows: Record<string, { name: string; detail: string }[]> = {
    "AI, Agents & Prompt Engineering": [
      { name: "Define the role", detail: "Set the agent's job, boundaries, audience, and expected output." },
      { name: "Shape the context", detail: "Supply the source material, constraints, and relevant examples." },
      { name: "Build the prompt", detail: "Organize instructions into a clear, reusable prompt structure." },
      { name: "Test & refine", detail: "Run a sample, inspect weak points, and improve the instructions." },
    ],
    "Decision & Problem-Solving Systems": [
      { name: "Frame the decision", detail: "Separate the actual problem from assumptions and symptoms." },
      { name: "Map constraints", detail: "Identify resources, risks, dependencies, and non-negotiables." },
      { name: "Compare paths", detail: "Generate options and assess trade-offs against explicit criteria." },
      { name: "Commit & review", detail: "Turn the selected path into actions and a review checkpoint." },
    ],
    "Business & Operating Systems": [
      { name: "Capture the workflow", detail: "Define the customer, trigger, inputs, and desired outcome." },
      { name: "Design the process", detail: "Break the work into repeatable steps, roles, and handoffs." },
      { name: "Run the operation", detail: "Apply the workflow and record decisions and exceptions." },
      { name: "Measure & improve", detail: "Review quality, bottlenecks, and opportunities to simplify." },
    ],
    "Finance, Tax & Transaction Research": [
      { name: "Collect evidence", detail: "Gather source documents and establish what is known versus missing." },
      { name: "Normalize inputs", detail: "Organize figures, dates, assumptions, and source references." },
      { name: "Analyze scenarios", detail: "Compare clearly labeled scenarios and test key assumptions." },
      { name: "Professional review", detail: "Flag uncertainty and route regulated decisions to qualified review." },
    ],
    "Personal Systems & Reflection": [
      { name: "Set the question", detail: "Clarify the personal goal or decision without presuming an answer." },
      { name: "Explore patterns", detail: "Surface relevant experiences, values, and competing priorities." },
      { name: "Choose a practice", detail: "Translate reflection into a small, realistic next step." },
      { name: "Reflect again", detail: "Review what changed and revise the approach with care." },
    ],
    "IP & Governance": [
      { name: "Define the asset", detail: "Identify the work, contributors, scope, and intended use." },
      { name: "Record provenance", detail: "Track sources, versions, permissions, and attribution evidence." },
      { name: "Set governance", detail: "Document controls, review responsibilities, and change rules." },
      { name: "Audit the record", detail: "Check traceability, unresolved risks, and required expert review." },
    ],
  };
  const stages = workflows[group];
  const samplePrompt = `Act as a careful assistant using the ${system.title} framework.\n\nObjective: ${challenge.trim() || "[Describe the task or decision]"}\n\nContext: ${system.description}\n\nWork through this sequence: ${stages.map((stage, index) => `${index + 1}. ${stage.name}`).join("; ")}.\n\nState assumptions, identify missing information, distinguish evidence from inference, and return a practical next step. Do not invent facts or claim professional validation.`;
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
      <section className="system-visualizer" aria-labelledby="system-visualizer-title">
        <div className="system-visualizer-heading">
          <p className="collection-eyebrow">INTERACTIVE BLUEPRINT / {group.toUpperCase()}</p>
          <h2 id="system-visualizer-title">See the system <em>in motion.</em></h2>
          <p>This is an illustrative workflow map for this system category, not a reproduction of private source prompts.</p>
        </div>
        <div className="system-flow" role="tablist" aria-label="Workflow stages">
          {stages.map((stage, index) => <button type="button" role="tab" aria-selected={activeStage === index} className={activeStage === index ? "is-active" : ""} key={stage.name} onClick={() => setActiveStage(index)}>
            <span>0{index + 1}</span><b>{stage.name}</b><i>{index === stages.length - 1 ? "Finish" : "Next →"}</i>
          </button>)}
        </div>
        <div className="system-stage-detail"><span>STAGE 0{activeStage + 1}</span><h3>{stages[activeStage].name}</h3><p>{stages[activeStage].detail}</p></div>
        <div className="system-prompt-playground">
          <div><p className="collection-eyebrow">TRY A SAMPLE / PROMPT BUILDER</p><h3>Give the framework a task.</h3><p>Enter a goal to create an illustrative starter prompt using this system's catalog description and workflow map.</p></div>
          <label>YOUR OBJECTIVE<textarea value={challenge} onChange={(event) => setChallenge(event.target.value)} placeholder="Example: Help me compare three options for improving my workflow." rows={3}/></label>
          <pre>{samplePrompt}</pre>
          <button type="button" className="system-primary-action" onClick={() => navigator.clipboard?.writeText(samplePrompt)}>Copy sample prompt ↗</button>
          <small>Generated preview only. This is not the original pack text or a substitute for the source download.</small>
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
