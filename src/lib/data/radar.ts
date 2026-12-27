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
  // Languages & Frameworks — from career projects
  {
    name: "Java / J2EE",
    ring: "adopt",
    quadrant: "languages",
    description:
      "Enterprise backbone for over two decades. Used across Daimler, Mairdumont, Falk, and Brokat projects.",
  },
  {
    name: "C++",
    ring: "adopt",
    quadrant: "languages",
    description:
      "Deep experience from Brokat (PMS, XChange, Twister) through Falk/United Navigation. Still relevant for performance-critical systems.",
  },
  {
    name: "C# / .NET",
    ring: "adopt",
    quadrant: "languages",
    description:
      "Used at Falk/United Navigation for mobile and internet navigation solutions. Strong enterprise ecosystem.",
  },
  {
    name: "PL/1",
    ring: "hold",
    quadrant: "languages",
    description:
      "Mainframe language from IBM Deutschland days (1993–1994). Legacy skill, no new adoption.",
  },
  // Platforms — databases and runtimes
  {
    name: "PostgreSQL",
    ring: "adopt",
    quadrant: "platforms",
    description:
      "Proven open-source relational database. Used at Mairdumont for the Content API with Glassfish.",
  },
  {
    name: "Elasticsearch",
    ring: "adopt",
    quadrant: "platforms",
    description:
      "Full-text search and analytics engine. Core component of the Mairdumont Content API.",
  },
  {
    name: "Oracle Database",
    ring: "adopt",
    quadrant: "platforms",
    description:
      "Enterprise-grade RDBMS used across Daimler, Heiler Software, and Brokat PMS projects.",
  },
  {
    name: "DB2",
    ring: "hold",
    quadrant: "platforms",
    description:
      "IBM mainframe and enterprise database. Used at Daimler and IBM Deutschland. Legacy in most contexts.",
  },
  {
    name: "Apache Tomcat",
    ring: "adopt",
    quadrant: "platforms",
    description:
      "Lightweight Java servlet container. Still widely used for Java web applications.",
  },
  {
    name: "WebSphere",
    ring: "hold",
    quadrant: "platforms",
    description:
      "IBM's enterprise application server used at Daimler. Being replaced by lighter alternatives.",
  },
  {
    name: "JBoss / WildFly",
    ring: "hold",
    quadrant: "platforms",
    description:
      "Open-source Java EE application server used at Daimler. Losing ground to Spring Boot and cloud-native approaches.",
  },
  {
    name: "WebLogic",
    ring: "hold",
    quadrant: "platforms",
    description:
      "Oracle's enterprise Java server used at Encorus for J2EE and mobile payment. Legacy platform.",
  },
  {
    name: "GlassFish",
    ring: "hold",
    quadrant: "platforms",
    description:
      "Java EE reference implementation used at Mairdumont. Largely abandoned in favor of modern alternatives.",
  },
  // Techniques — from career
  {
    name: "CORBA",
    ring: "hold",
    quadrant: "techniques",
    description:
      "Distributed object middleware from Brokat Twister. Superseded by REST, gRPC, and message queues.",
  },
  {
    name: "Enterprise Integration Patterns",
    ring: "adopt",
    quadrant: "techniques",
    description:
      "Messaging (JMS), integration servers (Brokat XChange), and API-driven architectures remain fundamental.",
  },
  // Tools
  {
    name: "Eclipse IDE",
    ring: "hold",
    quadrant: "tools",
    description:
      "Used at Heiler Software for PIM development. IntelliJ and VS Code have largely replaced it.",
  },
  {
    name: "Docker",
    ring: "adopt",
    quadrant: "tools",
    description:
      "Container runtime that revolutionized deployment. Foundation for Kubernetes and modern CI/CD.",
  },
];
