export const projects = [
  {
    slug: "daimler-procurement",
    title: "Global Procurement Systems",
    category: "Enterprise Applications",
    challenge:
      "Managing and evolving a suite of global procurement applications (CERTUS, PACE, GLOBUS, eDOCS and MAPS) serving Daimler's worldwide procurement operations.",
    approach:
      "Application Management and Technical Application ownership across multiple systems, ensuring reliability, performance, and continuous evolution of the procurement platform landscape.",
    architecture:
      "PAI-based architecture with J2EE, running on WebSphere, JBoss and Tomcat application servers, backed by DB/2 and Oracle databases.",
    outcome:
      "Stable operation and continuous improvement of business-critical procurement systems supporting global supply chain operations.",
    impact: [
      "Global procurement platform",
      "Multi-system landscape",
      "Enterprise-scale operations",
      "Continuous delivery",
    ],
    technologies: ["PAI", "J2EE", "DB/2", "Oracle", "WebSphere", "JBoss", "Tomcat"],
  },
  {
    slug: "md-content-api",
    title: "MD Content API",
    category: "Content Platform",
    challenge:
      "MairDumont needed a modern content API to power their core applications and enable efficient content delivery across their publishing portfolio.",
    approach:
      "Designed and developed the content API using Java and C++ with Elasticsearch for full-text search and PostGreSQL for structured data, deployed on Glassfish.",
    architecture:
      "EJB-based application running on Glassfish with PostGreSQL for persistence and Elasticsearch for search capabilities.",
    outcome:
      "Delivered a performant content API serving MairDumont's core application landscape with fast search and retrieval.",
    impact: [
      "Core content platform",
      "Full-text search",
      "Publishing workflow",
      "API-driven architecture",
    ],
    technologies: ["Java", "C++", "EJB", "PostGreSQL", "Glassfish", "Elasticsearch"],
  },
  {
    slug: "navigation-platform",
    title: "Navigation Solutions",
    category: "Mobile & Web",
    challenge:
      "Building navigation solutions for both mobile devices and internet platforms at Falk / United Navigation.",
    approach:
      "Cross-platform development using Java, C++, and C# / .NET to deliver navigation capabilities across mobile and web channels.",
    architecture:
      "Multi-platform navigation stack supporting mobile devices and internet-based navigation services.",
    outcome:
      "Delivered navigation products across multiple platforms and form factors over a six-year engagement.",
    impact: [
      "Mobile navigation",
      "Internet solutions",
      "Cross-platform delivery",
      "6 years of product evolution",
    ],
    technologies: ["Java", "C++", "C#", ".NET"],
  },
  {
    slug: "twister-app-server",
    title: "Twister Application Server",
    category: "Infrastructure",
    challenge:
      "Developing a J2EE-compliant application server platform at Brokat, supporting enterprise-grade transaction processing and messaging.",
    approach:
      "Core development on a full J2EE application server with CORBA integration, EJB container, JTA transactions, JDBC connectivity, and JMS messaging.",
    architecture:
      "J2EE application server with CORBA interoperability, supporting EJB, JTA, JDBC, and JMS specifications.",
    outcome:
      "Contributed to a production-grade application server used in financial services and enterprise environments.",
    impact: [
      "J2EE-compliant platform",
      "CORBA integration",
      "Enterprise transactions",
      "Financial services deployment",
    ],
    technologies: ["J2EE", "CORBA", "EJB", "JTA", "JDBC", "JMS"],
  },
] as const;
