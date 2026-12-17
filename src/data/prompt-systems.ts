export type PromptSystem = {
  title: string;
  kicker: string;
  description: string;
  category: "Prompt Systems";
  format: string;
  count: string;
  download?: string;
  downloadLabel?: string;
  sample?: string;
  readUrl?: string;
  status: string;
  tone: string;
  cover?: string;
};

export const promptSystems: PromptSystem[] = [
  { title: "Claude Code Prompt Library", kicker: "DEVELOPMENT PROMPTS", description: "A focused set of reusable prompts for document workflows, appeals, records requests, small business, and platform development.", category: "Prompt Systems", format: "Markdown prompt library · ZIP bundle", count: "13 prompt files", download: "/catalog/claude-code-prompt-library.zip", downloadLabel: "Download prompt library", status: "Prompt collection", tone: "blue" },
  { title: "LLM System Prompts Archive", kicker: "MODEL & AGENT REFERENCE", description: "A reference collection of model prompts, agent instructions, tool descriptions, and development-system notes gathered for research and experimentation.", category: "Prompt Systems", format: "Text & Markdown archive · ZIP bundle", count: "24 prompt files", download: "/catalog/llm-system-prompts.zip", downloadLabel: "Download prompt archive", status: "Research archive", tone: "indigo" },
  { title: "Master Edge OS v2", kicker: "PERSONAL EXECUTION & OPERATING SYSTEM", description: "A five-module operating system covering execution, capital, momentum, problem solving, and market reality, with a read-me-first guide, quick start, cheat sheet, and product overview.", category: "Prompt Systems", format: "Prompt system · ZIP bundle", count: "25 prompts · 9 files", download: "/catalog/master-edge-os-v2.zip", downloadLabel: "Download operating system", status: "Packaged product · v2", tone: "gold" },
  { title: "Day Trader Prompt Library", kicker: "MARKET RESEARCH & TRADING WORKFLOWS", description: "A 15-section educational prompt library covering scanning, catalysts, setup selection, risk sizing, execution, trade management, journaling, market structure, and portfolio review. It is a workflow reference, not a validated trading strategy or investment recommendation.", category: "Prompt Systems", format: "PDF prompt library · ZIP bundle", count: "15 PDF sections", download: "/catalog/day-trader-prompt-library.zip", downloadLabel: "Download prompt library", status: "Packaged reference · educational", tone: "blue" },
  { title: "Emergent Edge OS", kicker: "EMERGENCE & STRATEGIC CLARITY SYSTEM", description: "A 40-prompt operating system designed to move from reality assessment and signal reduction through structured exploration, emergence, and deliberate action. The original archive contained one trashed duplicate, excluded from this curated package.", category: "Prompt Systems", format: "PDF prompt system · ZIP bundle", count: "40 PDF prompts", download: "/catalog/emergent-edge-os.zip", downloadLabel: "Download operating system", status: "Packaged reference · 40 prompts", tone: "indigo" },
  { title: "Decision OS", kicker: "STRUCTURED DECISION INTELLIGENCE", description: "A flagship decision framework with business and website-acquisition editions, objection teardown, post-mortem audits, enterprise governance, launch materials, and commercial packaging. The source collection is present in Google Drive; authenticated document export is still required before downloadable files can be published.", category: "Prompt Systems", format: "Google Docs source collection", count: "40 source documents", status: "Drive import pending", tone: "gold" },
  { title: "Prompt Forge", kicker: "PROMPT ENGINEERING & SYSTEM DESIGN", description: "A prompt-architecture system spanning its core kernel, operator onboarding, decision-intelligence layer, product doctrine, constitution, foundry, and usage guidance. Source documents are inventoried in Drive and awaiting authenticated export.", category: "Prompt Systems", format: "Google Docs source collection", count: "14 source documents", status: "Drive import pending", tone: "blue" },
  { title: "DocForge OS", kicker: "SYSTEM-TO-DOCUMENT COMPILER", description: "A document-generation infrastructure concept intended to turn structured systems into consistent, usable documents. The source is currently a Google Docs shortcut and needs export before it can be packaged.", category: "Prompt Systems", format: "Google Docs source document", count: "1 source document", status: "Drive import pending", tone: "indigo" },
  { title: "NovaForge — IP & Attribution System", kicker: "INTELLECTUAL PROPERTY GOVERNANCE", description: "A concept archive for IP attribution, token mechanics, governance, enforcement, and non-retroactive evolution. The original ZIP is preserved as a research package; the mechanics and commercial claims need legal, security, and economic review before any public launch.", category: "Prompt Systems", format: "Research archive · ZIP bundle", count: "21 source documents · archive", download: "/catalog/novaforge-ip-system.zip", downloadLabel: "Download research archive", status: "Packaged · review required", tone: "violet" },
  { title: "AI Wealth Optimization Engine", kicker: "FINANCIAL WORKFLOW & ADVISOR SUPPORT", description: "A multi-module financial organization and optimization system with intake, financial normalization, analysis modules, professional handoff, and operating documentation. The Drive inventory includes core system documents and a separate module-prompt collection.", category: "Prompt Systems", format: "Google Docs source collection", count: "Core documents + module prompts", status: "Drive inventory · export and compliance review pending", tone: "gold" },
  { title: "OptiTax AI", kicker: "TAX WORKFLOW & RESEARCH SYSTEM", description: "A modular tax-workflow concept with an overview, chained prompt packs, entity and retirement topics, audit-defensibility checks, and packaging guides. This is source material, not validated tax advice or tax-preparation software.", category: "Prompt Systems", format: "Google Docs source collection", count: "Multi-pack source set", status: "Drive inventory · CPA/legal review required", tone: "blue" },
  { title: "Brokers Transaction OS", kicker: "BROKERAGE & BUSINESS TRANSACTION WORKFLOWS", description: "A transaction-support prompt system covering client intake, triage, solution mapping, compliance topics, fee structures, investor relationships, and seller readiness and valuation workflows.", category: "Prompt Systems", format: "Google Docs source collection", count: "Multi-prompt source set", status: "Drive inventory · export pending", tone: "copper" },
  { title: "DSR Prompt Pack — Service Businesses", kicker: "SERVICE BUSINESS OPERATIONS", description: "A service-business prompt collection whose source document advertises 630 premium prompts. The advertised prompt count has not yet been independently audited or packaged for download.", category: "Prompt Systems", format: "Google Docs source document", count: "630 advertised prompts · unverified", status: "Drive inventory · export and count verification pending", tone: "indigo" },
  { title: "Affiliate Kernel OS", kicker: "AFFILIATE SYSTEM DESIGN", description: "A modular affiliate operating-system concept with chained prompt architecture, production-system documentation, a product specification, and a signal-kernel schema.", category: "Prompt Systems", format: "Google Docs source collection", count: "4 core source documents", status: "Drive inventory · export pending", tone: "violet" },
  { title: "Grant Writing & Nonprofit Fundraising OS", kicker: "GRANTS & NONPROFIT DEVELOPMENT", description: "A core system document for a structured grant-writing and nonprofit fundraising workflow. The current inventory shows a single central source document; implementation and grant-outcome claims are not verified.", category: "Prompt Systems", format: "Google Docs source document", count: "1 core source document", status: "Drive inventory · export pending", tone: "sage" },
  { title: "Constraint Forge OS", kicker: "CONSTRAINT-LED PROBLEM SOLVING", description: "A core operating-system document for a constraint-based reasoning and solution-design framework. The source is inventoried in Drive but has not yet been exported or independently evaluated.", category: "Prompt Systems", format: "Google Docs source document", count: "1 core source document", status: "Drive inventory · export pending", tone: "blue" },
  { title: "Multifamily Deal Analyzer", kicker: "REAL ESTATE UNDERWRITING WORKFLOWS", description: "A small source collection for multifamily deal analysis, including a product document and transaction-reconstruction material. It is a research and workflow aid, not verified underwriting or investment advice.", category: "Prompt Systems", format: "Google Docs source collection", count: "2 source documents", status: "Drive inventory · export and validation pending", tone: "copper" },
  { title: "Deathbed Regret Predictor OS", kicker: "LIFE REFLECTION & DECISION FRAMEWORK", description: "A reflective decision-framework concept with a system overview, calculator source, master prompt, and alternate kernel edition. It is not a clinical or psychological assessment tool.", category: "Prompt Systems", format: "Google Docs source collection", count: "4 source documents", status: "Drive inventory · export and scope review pending", tone: "rose" },
  { title: "Light Asset Creation Engine", kicker: "DIGITAL PRODUCT CREATION", description: "A compact prompt set for developing lightweight digital assets, with multiple prompt editions preserved in the Drive source collection.", category: "Prompt Systems", format: "Google Docs source collection", count: "5 source documents", status: "Drive inventory · export pending", tone: "gold" },
  { title: "OptiLife AI — Self-Optimizing Life System", kicker: "PERSONAL SYSTEMS & PLANNING", description: "A two-document concept for a self-optimizing personal operating system. The source material has been inventoried but is not a validated coaching, medical, or wellness product.", category: "Prompt Systems", format: "Google Docs source collection", count: "2 master documents", status: "Drive inventory · export and scope review pending", tone: "sage" },
  { title: "Marketing Edge OS", kicker: "MARKETING STRATEGY & EXECUTION", description: "A research and prompt-system collection for marketing strategy and execution. Its source documents still need authenticated export and a content/readiness review.", category: "Prompt Systems", format: "Google Docs source collection", count: "Research and prompt materials", status: "Drive inventory · export pending", tone: "indigo" },
  { title: "Prompt Pack Infrastructure Suite", kicker: "PROMPT PRODUCT FACTORY", description: "An umbrella architecture for creating, testing, positioning, and packaging prompt-based products. The source set includes a core-promise builder, idea incubator, market-fit synthesis, offer design, product-factory prompt, reality gate, retail compiler editions, system mapper, and value-extraction pack. DocForge OS is cataloged separately.", category: "Prompt Systems", format: "Google Docs source collection", count: "11 infrastructure documents", status: "Drive inventory · export pending", tone: "blue" },
  { title: "Ruthless Problem Solver System", kicker: "PROBLEM DIAGNOSIS & EXECUTION", description: "A four-stage problem-solving prompt system covering intake and root-cause analysis, solution generation and scoring, execution planning, and red-team review.", category: "Prompt Systems", format: "Google Docs source collection", count: "5 source documents", status: "Drive inventory · export pending", tone: "violet" },
  { title: "Distressed Property Discovery System", kicker: "PROPERTY RESEARCH & OPPORTUNITY DISCOVERY", description: "A collection of property-discovery research and system materials. It requires source validation, fair-housing and privacy review, and independent financial/legal diligence before any customer-facing use.", category: "Prompt Systems", format: "Google Docs source collection", count: "Multiple source editions", status: "Drive inventory · export and compliance review pending", tone: "copper" },
  { title: "AI Roofing & Construction Workflow System", kicker: "CONTRACTOR OPERATIONS & WORKFLOWS", description: "A roofing and construction workflow-system collection intended to organize repeatable business processes. It is distinct from the Alves Roofing website and has not been validated as a deployed contractor product.", category: "Prompt Systems", format: "Google Docs source collection", count: "13 source documents", status: "Drive inventory · export pending", tone: "blue" },
];

export function slugForSystem(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const promptSystemGroups = [
  "AI, Agents & Prompt Engineering",
  "Decision & Problem-Solving Systems",
  "Business & Operating Systems",
  "Finance, Tax & Transaction Research",
  "Personal Systems & Reflection",
  "IP & Governance",
] as const;

const systemGroupByTitle: Record<string, (typeof promptSystemGroups)[number]> = {
  "Claude Code Prompt Library": "AI, Agents & Prompt Engineering",
  "LLM System Prompts Archive": "AI, Agents & Prompt Engineering",
  "Prompt Forge": "AI, Agents & Prompt Engineering",
  "DocForge OS": "AI, Agents & Prompt Engineering",
  "Prompt Pack Infrastructure Suite": "AI, Agents & Prompt Engineering",
  "Master Edge OS v2": "Decision & Problem-Solving Systems",
  "Emergent Edge OS": "Decision & Problem-Solving Systems",
  "Decision OS": "Decision & Problem-Solving Systems",
  "Constraint Forge OS": "Decision & Problem-Solving Systems",
  "Ruthless Problem Solver System": "Decision & Problem-Solving Systems",
  "DSR Prompt Pack — Service Businesses": "Business & Operating Systems",
  "Affiliate Kernel OS": "Business & Operating Systems",
  "Grant Writing & Nonprofit Fundraising OS": "Business & Operating Systems",
  "Light Asset Creation Engine": "Business & Operating Systems",
  "Marketing Edge OS": "Business & Operating Systems",
  "AI Roofing & Construction Workflow System": "Business & Operating Systems",
  "Day Trader Prompt Library": "Finance, Tax & Transaction Research",
  "AI Wealth Optimization Engine": "Finance, Tax & Transaction Research",
  "OptiTax AI": "Finance, Tax & Transaction Research",
  "Brokers Transaction OS": "Finance, Tax & Transaction Research",
  "Multifamily Deal Analyzer": "Finance, Tax & Transaction Research",
  "Distressed Property Discovery System": "Finance, Tax & Transaction Research",
  "Deathbed Regret Predictor OS": "Personal Systems & Reflection",
  "OptiLife AI — Self-Optimizing Life System": "Personal Systems & Reflection",
  "NovaForge — IP & Attribution System": "IP & Governance",
};

export function groupForSystem(system: PromptSystem) {
  return systemGroupByTitle[system.title] ?? "Decision & Problem-Solving Systems";
}
