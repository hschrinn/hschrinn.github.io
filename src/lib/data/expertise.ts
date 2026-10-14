import {
  Building2,
  Brain,
  Cpu,
  Cloud,
  Server,
  Lightbulb,
  Workflow,
  Bot,
  LineChart,
} from "lucide-react";

export const expertiseAreas = [
  {
    slug: "enterprise-architecture",
    title: "Enterprise Architecture",
    icon: Building2,
    summary:
      "Designing and governing complex enterprise systems with TOGAF-aligned methodologies and pragmatic execution.",
    description:
      "Enterprise Architecture is the discipline of aligning technology investments with business strategy. My approach combines rigorous framework thinking with pragmatic delivery — architecture that works in the real world, not just on paper. From capability mapping to technology roadmaps, I help organizations make informed decisions about their technology landscape.",
    capabilities: [
      "Enterprise Architecture Governance",
      "TOGAF & Architecture Frameworks",
      "Capability & Value Stream Mapping",
      "Technology Roadmapping",
      "Architecture Decision Records",
      "Integration Architecture",
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    icon: Brain,
    summary:
      "Translating AI capabilities into enterprise value — from strategy through architecture to production deployment.",
    description:
      "AI is transforming every industry, but realizing its potential requires more than experimentation. I focus on bridging the gap between AI capabilities and enterprise adoption — building the architectural foundations, governance models, and integration patterns that turn AI pilots into production systems at scale.",
    capabilities: [
      "AI Strategy & Roadmapping",
      "LLM Integration Architecture",
      "MLOps & AI Infrastructure",
      "Responsible AI Governance",
      "Enterprise AI Platforms",
      "Generative AI Applications",
    ],
  },
  {
    slug: "hpc",
    title: "High Performance Computing",
    icon: Cpu,
    summary:
      "Architecting compute-intensive workloads for research, simulation, and large-scale data processing.",
    description:
      "High Performance Computing sits at the intersection of hardware engineering and software architecture. I bring experience in designing HPC environments that balance raw performance with operational efficiency — from cluster design to workload orchestration to storage architecture.",
    capabilities: [
      "HPC Cluster Architecture",
      "Workload Scheduling & Orchestration",
      "Parallel Computing Patterns",
      "High-Performance Storage",
      "GPU & Accelerator Computing",
      "Research Computing Platforms",
    ],
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    icon: Cloud,
    summary:
      "Building resilient, scalable, and cost-effective infrastructure across hybrid and multi-cloud environments.",
    description:
      "Modern infrastructure demands a balance between agility, reliability, and cost control. My approach to cloud and infrastructure architecture emphasizes automation, observability, and well-governed self-service — enabling teams to move fast without creating operational debt.",
    capabilities: [
      "Cloud Architecture (Azure, AWS, GCP)",
      "Hybrid & Multi-Cloud Strategy",
      "Infrastructure as Code",
      "Platform Engineering",
      "Cost Optimization",
      "Disaster Recovery & Resilience",
    ],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    icon: LineChart,
    summary:
      "Leading technology-driven business transformation with structured approaches and measurable outcomes.",
    description:
      "Digital transformation is fundamentally about people and process, enabled by technology. I focus on building transformation programs that deliver measurable value — with clear governance, pragmatic roadmaps, and architectures that support organizational change rather than constrain it.",
    capabilities: [
      "Transformation Strategy",
      "Business Process Modernization",
      "Legacy System Migration",
      "Change Management",
      "Digital Maturity Assessment",
      "Value Realization Frameworks",
    ],
  },
  {
    slug: "innovation",
    title: "Innovation Strategy",
    icon: Lightbulb,
    summary:
      "Building structured innovation capabilities — from emerging technology evaluation to rapid prototyping.",
    description:
      "Innovation at enterprise scale requires structure without bureaucracy. I help organizations build repeatable innovation processes — from technology scouting and evaluation through prototyping to production adoption — ensuring that promising ideas don't die in committee.",
    capabilities: [
      "Technology Scouting & Evaluation",
      "Innovation Governance",
      "Rapid Prototyping",
      "Technology Radar Curation",
      "Proof of Concept Management",
      "Emerging Technology Assessment",
    ],
  },
  {
    slug: "automation",
    title: "Automation & Integration",
    icon: Workflow,
    summary:
      "Designing integration architectures and automation strategies that eliminate friction and accelerate delivery.",
    description:
      "Automation and integration are the connective tissue of modern IT. From API-first architectures to event-driven systems, CI/CD pipelines to infrastructure automation — I design the patterns and platforms that help organizations move faster with fewer manual handoffs.",
    capabilities: [
      "API Architecture & Management",
      "Event-Driven Architecture",
      "CI/CD & DevOps Pipelines",
      "Infrastructure Automation",
      "Process Automation (RPA)",
      "Integration Platform Design",
    ],
  },
  {
    slug: "infrastructure",
    title: "Data Center & Infrastructure",
    icon: Server,
    summary:
      "Designing and operating enterprise-grade physical and virtual infrastructure at scale.",
    description:
      "Despite the cloud-first narrative, many organizations still operate significant on-premises infrastructure. I bring deep experience in data center design, virtualization, storage, and networking — and in designing the hybrid architectures that bridge on-premises and cloud environments.",
    capabilities: [
      "Data Center Design",
      "Virtualization (VMware, Hyper-V)",
      "Storage Architecture (SAN, NAS)",
      "Network Architecture",
      "Capacity Planning",
      "Hybrid Infrastructure Design",
    ],
  },
  {
    slug: "consulting",
    title: "Technology Consulting",
    icon: Bot,
    summary:
      "Providing strategic technology advisory to help organizations navigate complexity and make better decisions.",
    description:
      "Technology consulting at its best is about clarity — helping organizations understand their options, make informed decisions, and execute with confidence. I combine deep technical knowledge with business acumen to deliver advice that's both strategically sound and practically executable.",
    capabilities: [
      "Technology Strategy Advisory",
      "Architecture Assessment & Review",
      "Vendor & Technology Evaluation",
      "Due Diligence",
      "Executive Briefings",
      "Strategic Roadmap Development",
    ],
  },
] as const;
