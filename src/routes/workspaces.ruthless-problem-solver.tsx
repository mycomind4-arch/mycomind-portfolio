import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ruthlessProblemSolver } from "../os/systems/ruthless-problem-solver";

export const Route = createFileRoute("/workspaces/ruthless-problem-solver")({
  head: () => ({
    meta: [
      { title: "Ruthless Problem Solver | MycoMind OS Workspace" },
      { name: "description", content: "A guided four-stage problem-solving workspace." },
    ],
  }),
  component: RuthlessProblemSolverPage,
});

type Session = {
  problem: string;
  selectedStage: number;
  responses: Record<string, string>;
  completed: string[];
  updatedAt: string;
};

const STORAGE_KEY = "mycomind-os-session:ruthless-problem-solver";

function readSession(): Session {
  if (typeof window === "undefined") return { problem: "", selectedStage: 0, responses: {}, completed: [], updatedAt: "" };
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as Session;
  } catch { /* Start a clean session if stored data is unreadable. */ }
  return { problem: "", selectedStage: 0, responses: {}, completed: [], updatedAt: "" };
}

function RuthlessProblemSolverPage() {
  const [session, setSession] = useState<Session>(readSession);
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);
  const stage = ruthlessProblemSolver.stages[session.selectedStage] ?? ruthlessProblemSolver.stages[0];
  const prompt = useMemo(
    () => `${stage.prompt}\n\n--- PROBLEM CONTEXT ---\n${session.problem.trim() || "[Add your problem context before running this stage.]"}\n\n--- PRIOR STAGE OUTPUTS ---\n${ruthlessProblemSolver.stages.slice(0, session.selectedStage).map((item) => `### ${item.title}\n${session.responses[item.id] || "[Not completed]"}`).join("\n\n") || "[No prior stage outputs.]"}`,
    [stage, session.problem, session.selectedStage, session.responses],
  );

  useEffect(() => {
    const next = { ...session, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, [session]);

  function updateResponse(value: string) {
    setSession((current) => ({ ...current, responses: { ...current.responses, [stage.id]: value } }));
  }

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function markComplete() {
    if (!session.responses[stage.id]?.trim()) return;
    setSession((current) => ({
      ...current,
      completed: current.completed.includes(stage.id) ? current.completed : [...current.completed, stage.id],
      selectedStage: Math.min(current.selectedStage + 1, ruthlessProblemSolver.stages.length - 1),
    }));
  }

  function exportSession() {
    const markdown = [
      `# ${ruthlessProblemSolver.name}`,
      `Version: ${ruthlessProblemSolver.version}`,
      `Updated: ${session.updatedAt || "Not yet saved"}`,
      "",
      "## Problem context",
      session.problem || "[Not provided]",
      "",
      ...ruthlessProblemSolver.stages.flatMap((item) => [
        `## ${item.title}`,
        `Objective: ${item.objective}`,
        "",
        session.responses[item.id] || "[No response recorded]",
        "",
      ]),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ruthless-problem-solver-session.md";
    anchor.click();
    URL.revokeObjectURL(url);
    setExported(true);
  }

  function resetSession() {
    if (!window.confirm("Start a new session? This clears the saved problem and stage responses from this browser.")) return;
    const clean: Session = { problem: "", selectedStage: 0, responses: {}, completed: [], updatedAt: new Date().toISOString() };
    setSession(clean);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <main className="os-workspace">
      <header className="os-topbar">
        <Link to="/" className="os-brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link>
        <nav><Link to="/collections">Systems library</Link><Link to="/">Portfolio</Link></nav>
      </header>

      <section className="os-hero">
        <p className="os-eyebrow">MYCOMIND / UNIVERSAL OS RUNTIME / PILOT 001</p>
        <div className="os-title-row"><div><h1>Ruthless Problem<br/><em>Solver.</em></h1><p>{ruthlessProblemSolver.description}</p></div><div className="os-version"><span>WORKSPACE VERSION</span><strong>0.1.0</strong><small>Local session storage</small></div></div>
        <div className="os-source-warning"><strong>Source status · integration pending</strong><p>The original Ruthless Problem Solver application already exists in a separate private repository. It includes AI diagnosis, solution scoring, execution planning, monitoring, and coaching. The current app needs authentication and backend security repairs before it can safely be launched as a live service.</p><p><a href="https://github.com/mycomind4-arch/ruth-solv-flow" target="_blank" rel="noreferrer">Inspect canonical Ruthless Problem Solver source ↗</a></p></div><div className="os-source-warning"><strong>What this workspace currently does</strong><p>{ruthlessProblemSolver.sourceStatus}</p></div>
      </section>

      <section className="os-shell">
        <aside className="os-stage-rail">
          <div className="os-rail-heading"><span>WORKFLOW</span><strong>{session.completed.length} / 4 complete</strong></div>
          <div className="os-progress"><i style={{ width: `${session.completed.length / 4 * 100}%` }}/></div>
          {ruthlessProblemSolver.stages.map((item, index) => (
            <button key={item.id} type="button" className={session.selectedStage === index ? "os-stage active" : session.completed.includes(item.id) ? "os-stage complete" : "os-stage"} onClick={() => setSession((current) => ({ ...current, selectedStage: index }))}>
              <span>{session.completed.includes(item.id) ? "✓" : String(index + 1).padStart(2, "0")}</span><strong>{item.title.replace(/^\d+ · /, "")}</strong><small>{item.objective}</small>
            </button>
          ))}
          <button className="os-reset" type="button" onClick={resetSession}>Reset session</button>
        </aside>

        <div className="os-main">
          <section className="os-context-panel">
            <div><span className="os-section-label">01 / START HERE</span><h2>Define the problem.</h2><p>Give the system enough context to reason from. Separate what happened from what you suspect.</p></div>
            <textarea value={session.problem} onChange={(event) => setSession((current) => ({ ...current, problem: event.target.value }))} placeholder="What problem are you trying to solve? Include the situation, desired outcome, constraints, what you have tried, and any evidence you have…" rows={5}/>
          </section>

          <section className="os-active-stage">
            <div className="os-stage-heading"><div><span className="os-section-label">ACTIVE STAGE / {String(session.selectedStage + 1).padStart(2, "0")}</span><h2>{stage.title.replace(/^\d+ · /, "")}</h2><p>{stage.objective}</p></div><span className="os-stage-state">{session.completed.includes(stage.id) ? "COMPLETED" : "IN PROGRESS"}</span></div>
            <div className="os-deliverable"><span>EXPECTED DELIVERABLE</span><p>{stage.deliverable}</p></div>
            <div className="os-prompt-heading"><div><span className="os-section-label">PROMPT WORKBENCH</span><h3>Stage instruction</h3></div><button type="button" onClick={copyPrompt}>{copied ? "Copied" : "Copy prompt ↗"}</button></div>
            <pre className="os-prompt-preview">{prompt}</pre>
            <div className="os-ai-note"><strong>AI handoff</strong><span>Copy the stage prompt into your preferred AI assistant, then paste its complete response below. Automated model execution is not connected yet.</span></div>
            <label className="os-response-label" htmlFor="os-response">Stage output / AI response</label>
            <textarea id="os-response" value={session.responses[stage.id] ?? ""} onChange={(event) => updateResponse(event.target.value)} placeholder="Paste the model's response here. You can edit it before marking this stage complete…" rows={9}/>
            <div className="os-stage-actions"><button type="button" className="os-primary" onClick={markComplete} disabled={!session.responses[stage.id]?.trim()}>{session.selectedStage === 3 ? "Complete workflow" : "Save & continue"} <span>→</span></button><button type="button" className="os-secondary" onClick={exportSession}>Export session ↓</button></div>
            {exported && <p className="os-export-confirm">Session export prepared. Your Markdown file should be in your downloads.</p>}
          </section>
        </div>
      </section>
      <footer className="os-footer"><span>MYCOMIND UNIVERSAL OS RUNTIME</span><span>Session data stays in this browser until exported or cleared.</span><Link to="/collections">Back to systems library ↗</Link></footer>
    </main>
  );
}
