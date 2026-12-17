import { projects, type Project } from "./projects.ts";

export type ProjectFamily = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  projectNames: string[];
};

export const families: ProjectFamily[] = [
  {
    slug: "mycomind-platform",
    title: "MycoMind Platform & Developer Tools",
    eyebrow: "BUILDING THE WORKSHOP",
    description: "The local-first development environment, agent tooling, search foundations, and experimental platform components behind the wider portfolio.",
    projectNames: ["MycoMind", "MycoCommander", "Advanced Search", "Agent X"],
  },
  {
    slug: "documents-and-legal-workflows",
    title: "Documents, Legal & Correspondence",
    eyebrow: "DOCUMENT WORKFLOWS",
    description: "Focused applications for preparing, reviewing, organizing, and documenting correspondence, records, evidence, and document-heavy processes.",
    projectNames: ["MailMyPDF", "Mail-a-PDF", "Appeal Mail", "Permit Reply", "Gov Reply", "Debt Defense", "RedactDesk", "Case Evidence", "Appeal Desk", "Private Office", "Tenant Reply", "Claim Proof", "Notice Respond", "Records Requests", "Dispute Mail", "Immigration Mail", "LegalNav", "Proof of Service"],
  },
  {
    slug: "civic-property-intelligence",
    title: "Civic, Property & Public Records",
    eyebrow: "PLACES · RECORDS · PROVENANCE",
    description: "Independent tools for organizing public information, property evidence, permits, civic records, and source-linked changes. These projects do not imply government endorsement.",
    projectNames: ["FairProcess", "ParcelProof", "PermitSignal", "Humboldt Records Watch", "Civic Ledger", "Code Sale Finder", "Humboldt Digital Commons"],
  },
  {
    slug: "trust-privacy-accessibility",
    title: "Trust, Privacy & Accessibility",
    eyebrow: "TRUSTWORTHY DOCUMENTS & WORKFLOWS",
    description: "Tools for trust administration, suspicious-link investigation, document accessibility, and privacy-sensitive review. Prototype status and data-handling limits are disclosed on each project page.",
    projectNames: ["AccessForge", "TrusteeBridge", "TrustTrace"],
  },
  {
    slug: "business-finance-deal-intelligence",
    title: "Business, Finance & Deal Intelligence",
    eyebrow: "DECISIONS · NUMBERS · OPPORTUNITY",
    description: "Research and analysis tools for comparing contractor estimates, examining public financial disclosures, and structuring deal research.",
    projectNames: ["QuoteCheck", "Capital Lens", "Deal Intelligence"],
  },
  {
    slug: "research-and-monitoring",
    title: "Research, Investigation & Monitoring",
    eyebrow: "SOURCE-LED INTELLIGENCE",
    description: "Research and monitoring concepts built around source review, careful attribution, and clearly disclosed evidence limits.",
    projectNames: ["God’s Eye View Sentinel", "Ruthless Investigator", "BLACKFILES Intelligence"],
  },
  {
    slug: "creative-and-publishing-tools",
    title: "Creative & Publishing Tools",
    eyebrow: "MAKE · WRITE · PUBLISH",
    description: "Creative production tools and creator-focused workflows for image work, content, intellectual-property records, and local media.",
    projectNames: ["Image Upscale", "ContentForge AI", "IP Mint", "Beat Slideshow"],
  },
  {
    slug: "business-websites-and-physical-products",
    title: "Business Websites & Physical Products",
    eyebrow: "REAL-WORLD BUSINESSES",
    description: "Client websites, physical-product storefronts, and business concepts. A website or concept listing is not proof of sales, operating capacity, or customer demand.",
    projectNames: ["Alves Roofing", "Dennis Ellis Trellis", "Redwood Trellis"],
  },
];

export function projectsInFamily(family: ProjectFamily): Project[] {
  return projects.filter((project) => family.projectNames.includes(project.name));
}

export function familyForProject(project: Project): ProjectFamily | undefined {
  return families.find((family) => family.projectNames.includes(project.name));
}
