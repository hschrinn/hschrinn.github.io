export type RadarRing = "adopt" | "trial" | "assess" | "hold";
export type RadarQuadrant = "techniques" | "platforms" | "tools" | "languages";

export interface RadarItem {
  name: string;
  ring: RadarRing;
  quadrant: RadarQuadrant;
  description: string;
  isNew?: boolean;
}

export const radarRings: Record<RadarRing, { label: string; description: string }> = {
  adopt: {
    label: "Adopt",
    description: "Technologies with strong confidence. Ready for enterprise use.",
  },
  trial: {
    label: "Trial",
    description: "Worth pursuing in projects that can handle the risk.",
  },
  assess: {
    label: "Assess",
    description: "Worth exploring to understand how they will affect your enterprise.",
  },
  hold: {
    label: "Hold",
    description: "Proceed with caution. Evaluate alternatives.",
  },
};

export const radarQuadrants: Record<
  RadarQuadrant,
  { label: string; description: string }
> = {
  techniques: {
    label: "Techniques",
    description: "Approaches and methodologies",
  },
  platforms: {
    label: "Platforms",
    description: "Infrastructure and runtime platforms",
  },
  tools: {
    label: "Tools",
    description: "Software tools and utilities",
  },
  languages: {
    label: "Languages & Frameworks",
    description: "Programming languages and frameworks",
  },
};

export const radarItems: RadarItem[] = [
  {
    name: "Large Language Models",
    ring: "adopt",
    quadrant: "platforms",
    description:
      "LLMs are production-ready for enterprise use cases including code generation, document analysis, and conversational AI.",
    isNew: true,
  },
  {
    name: "RAG Architecture",
    ring: "adopt",
    quadrant: "techniques",
    description:
      "Retrieval-Augmented Generation is the standard pattern for grounding LLMs in enterprise data.",
    isNew: true,
  },
  {
    name: "Platform Engineering",
    ring: "adopt",
    quadrant: "techniques",
    description:
      "Internal developer platforms with self-service capabilities are the modern approach to infrastructure enablement.",
  },
  {
    name: "Infrastructure as Code",
    ring: "adopt",
    quadrant: "techniques",
    description:
      "Terraform, Pulumi, and similar tools are non-negotiable for modern infrastructure management.",
  },
  {
    name: "Kubernetes",
    ring: "adopt",
    quadrant: "platforms",
    description:
      "The standard container orchestration platform for production workloads.",
  },
  {
    name: "Azure OpenAI Service",
    ring: "trial",
    quadrant: "platforms",
    description:
      "Enterprise-grade access to OpenAI models with Azure security and compliance.",
    isNew: true,
  },
  {
    name: "AI Agents",
    ring: "trial",
    quadrant: "techniques",
    description:
      "Autonomous AI agents for complex task execution. Promising but requires careful governance.",
    isNew: true,
  },
  {
    name: "FinOps",
    ring: "adopt",
    quadrant: "techniques",
    description:
      "Cloud financial management is essential as cloud spend becomes a significant portion of IT budgets.",
  },
  {
    name: "GitOps",
    ring: "adopt",
    quadrant: "techniques",
    description:
      "Git as the single source of truth for declarative infrastructure and applications.",
  },
  {
    name: "WebAssembly",
    ring: "assess",
    quadrant: "languages",
    description:
      "Wasm is expanding beyond the browser into server-side and edge computing scenarios.",
  },
  {
    name: "Rust",
    ring: "assess",
    quadrant: "languages",
    description:
      "Growing adoption in systems programming and infrastructure tooling.",
  },
  {
    name: "TypeScript",
    ring: "adopt",
    quadrant: "languages",
    description: "The standard for modern web development and increasingly for backend services.",
  },
  {
    name: "Python",
    ring: "adopt",
    quadrant: "languages",
    description: "Dominant in AI/ML, data engineering, and automation.",
  },
  {
    name: "Terraform",
    ring: "adopt",
    quadrant: "tools",
    description: "Industry-standard infrastructure as code tool.",
  },
  {
    name: "GitHub Copilot",
    ring: "trial",
    quadrant: "tools",
    description:
      "AI-assisted coding is changing developer productivity, but enterprise governance models are still maturing.",
    isNew: true,
  },
  {
    name: "Backstage",
    ring: "trial",
    quadrant: "tools",
    description: "CNCF developer portal platform for building internal developer portals.",
  },
  {
    name: "Confidential Computing",
    ring: "assess",
    quadrant: "platforms",
    description:
      "Hardware-based trusted execution environments for sensitive workload protection.",
  },
  {
    name: "Edge AI",
    ring: "assess",
    quadrant: "techniques",
    description:
      "Running AI inference at the edge for low-latency and data-sovereignty use cases.",
    isNew: true,
  },
  {
    name: "Quantum Computing",
    ring: "assess",
    quadrant: "platforms",
    description:
      "Still early but worth tracking for specific optimization and simulation problems.",
  },
  {
    name: "Monolithic Architectures",
    ring: "hold",
    quadrant: "techniques",
    description:
      "For new projects, prefer modular or microservice architectures. Monoliths still valid for simple domains.",
  },
  {
    name: "Manual Infrastructure",
    ring: "hold",
    quadrant: "techniques",
    description: "Click-ops and manual provisioning cannot scale. Automate everything.",
  },
  {
    name: "On-Prem Only Strategy",
    ring: "hold",
    quadrant: "techniques",
    description:
      "Pure on-premises strategies are increasingly difficult to justify. Hybrid is the pragmatic default.",
  },
];
