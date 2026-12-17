export type OsStage = {
  id: string;
  title: string;
  objective: string;
  prompt: string;
  deliverable: string;
};

export const ruthlessProblemSolver = {
  id: "ruthless-problem-solver",
  name: "Ruthless Problem Solver System",
  version: "0.1.0-scaffold",
  maturity: "Workflow scaffold — original source import pending",
  description:
    "A guided four-stage workspace for defining a problem, examining causes, comparing solutions, planning execution, and challenging the result.",
  sourceStatus:
    "The five original Google Drive documents have not yet been exported into this repository. These stage instructions are working scaffolding based on the portfolio inventory, not a transcription of the original prompt pack.",
  stages: [
    {
      id: "diagnose",
      title: "01 · Diagnose the problem",
      objective: "Turn a vague complaint into a precise, evidence-aware problem statement and identify likely root causes.",
      deliverable: "Problem statement, known facts, assumptions, constraints, root-cause hypotheses, and missing evidence.",
      prompt: `Act as a rigorous problem-diagnosis partner. Do not rush to solutions.

Using the context below:
1. Restate the problem in one precise sentence.
2. Separate observed facts from interpretations and assumptions.
3. Identify who is affected and what outcome is currently failing.
4. Map plausible root causes; distinguish symptoms from causes.
5. Identify constraints, dependencies, and missing evidence.
6. Ask only the highest-value unanswered questions.
7. State what evidence would confirm or disconfirm each major hypothesis.

Be candid. Do not invent facts. Mark uncertainty explicitly. End with a concise diagnosis brief.`,
    },
    {
      id: "solutions",
      title: "02 · Generate and score solutions",
      objective: "Create materially different options and compare them against explicit criteria.",
      deliverable: "A ranked options table with benefits, costs, risks, dependencies, reversibility, and confidence.",
      prompt: `Act as a skeptical solution architect. Use the diagnosis and context below.

Generate at least three genuinely different solution paths, including a low-cost / low-complexity option. For each:
1. Explain the mechanism by which it addresses the root cause.
2. Estimate effort, time, direct cost, and operational burden; label estimates.
3. Identify risks, failure modes, dependencies, and unintended consequences.
4. Assess reversibility and the cost of being wrong.
5. Score against the user's stated goals and constraints.
6. Identify the smallest test that could invalidate the option early.

Do not pretend uncertain estimates are facts. Recommend one option only if the evidence supports it; otherwise state what must be learned first.`,
    },
    {
      id: "execution",
      title: "03 · Build the execution plan",
      objective: "Translate the selected option into a sequenced, measurable plan with clear stop conditions.",
      deliverable: "A phased action plan with owners, prerequisites, milestones, success measures, and rollback criteria.",
      prompt: `Act as an execution-focused project operator. Build a practical plan from the selected solution.

Include:
1. The first action that can be completed in under one hour.
2. Ordered phases with prerequisites and dependencies.
3. Concrete tasks and verifiable completion criteria.
4. Required resources, tools, budget assumptions, and decisions.
5. Milestones and leading indicators.
6. Risks, mitigations, and fallback paths.
7. Explicit stop / rollback conditions.
8. A short review cadence.

Keep the plan proportional. Avoid unnecessary infrastructure, subscriptions, or complexity. Do not claim any action has been completed.`,
    },
    {
      id: "red-team",
      title: "04 · Red-team the plan",
      objective: "Challenge the diagnosis, recommendation, and plan before committing resources.",
      deliverable: "A failure analysis, strongest counterargument, unresolved risks, and a go / revise / stop decision.",
      prompt: `Act as an independent red-team reviewer. Your job is to find what the prior analysis missed.

Challenge:
1. Whether the problem is correctly framed.
2. Whether the root cause is supported by evidence.
3. Whether the chosen solution actually addresses that cause.
4. Whether the cost, effort, timeline, and dependencies are realistic.
5. What could fail, be exploited, or create a worse problem.
6. Which assumptions are most dangerous.
7. What a skeptical expert or affected stakeholder would object to.
8. Whether a smaller, safer experiment should come first.

Separate fatal flaws from manageable risks. Finish with one decision: GO, REVISE, or STOP, and explain the evidence required to justify it.`,
    },
  ] satisfies OsStage[],
};
