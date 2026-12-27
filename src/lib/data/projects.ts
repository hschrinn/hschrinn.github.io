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
  {
    slug: "heiler-pim",
    title: "Product Information Management",
    category: "Enterprise Applications",
    challenge:
      "Building a Product Information Management (PIM) system at Heiler Software to centralize and manage product data across enterprise clients.",
    approach:
      "Development of PIM components using Java with Eclipse RCP as the application framework and Oracle as the backend database.",
    architecture:
      "Eclipse RCP-based desktop application backed by Oracle database for product data persistence and management.",
    outcome:
      "Delivered a PIM platform enabling enterprise clients to centralize, enrich, and distribute product information efficiently.",
    impact: [
      "Centralized product data",
      "Enterprise PIM platform",
      "Eclipse RCP application",
      "Oracle integration",
    ],
    technologies: ["Eclipse", "Java", "Oracle"],
  },
  {
    slug: "encorus-mobile-payment",
    title: "Mobile Payment Platform",
    category: "FinTech",
    challenge:
      "Developing a J2EE application for mobile payment processing at Encorus, enabling secure cashless transactions.",
    approach:
      "Built a J2EE-based mobile payment solution with XML messaging, EJB business logic, JMS for asynchronous processing, deployed on WebLogic.",
    architecture:
      "J2EE application on WebLogic with EJB for business logic, JMS for messaging, and XML-based service interfaces.",
    outcome:
      "Delivered a mobile payment platform supporting secure, enterprise-grade cashless transaction processing.",
    impact: [
      "Mobile payment processing",
      "Secure transactions",
      "J2EE enterprise platform",
      "WebLogic deployment",
    ],
    technologies: ["J2EE", "XML", "EJB", "JMS", "WebLogic"],
  },
  {
    slug: "brokat-xchange",
    title: "XChange Integration Server",
    category: "Infrastructure",
    challenge:
      "Developing an integration server platform at Brokat to enable seamless connectivity between heterogeneous enterprise systems.",
    approach:
      "Core development of the XChange integration server using C++, providing reliable message routing and protocol translation between systems.",
    architecture:
      "C++-based integration server enabling protocol translation and message routing across enterprise system boundaries.",
    outcome:
      "Contributed to a production-grade integration platform used in financial services for system interconnection.",
    impact: [
      "Enterprise integration",
      "Protocol translation",
      "Message routing",
      "Financial services deployment",
    ],
    technologies: ["C++"],
  },
  {
    slug: "brokat-pms",
    title: "Portfolio Management System",
    category: "FinTech",
    challenge:
      "Building a portfolio management system at Brokat for tracking and analyzing financial portfolios in banking environments.",
    approach:
      "Development using C++ for high-performance computation and Oracle for reliable financial data persistence.",
    architecture:
      "C++ application with Oracle database backend for financial portfolio data management and analysis.",
    outcome:
      "Delivered a portfolio management platform used by financial institutions for portfolio tracking and analysis over a three-year engagement.",
    impact: [
      "Financial portfolio management",
      "High-performance computation",
      "Banking deployment",
      "3 years of development",
    ],
    technologies: ["C++", "Oracle"],
  },
  {
    slug: "ibm-personaldb",
    title: "PersonalDB",
    category: "Enterprise Applications",
    challenge:
      "Developing a human resource management application at IBM Deutschland for mainframe-based personnel administration.",
    approach:
      "Mainframe development using PL/1 with IMS for transaction management and DB/2 for data persistence.",
    architecture:
      "IBM mainframe application using PL/1, IMS transaction manager, and DB/2 database.",
    outcome:
      "Delivered a human resource management application supporting personnel administration processes at IBM Deutschland.",
    impact: [
      "HR management platform",
      "Mainframe application",
      "IBM Deutschland",
      "PL/1 development",
    ],
    technologies: ["PL/1", "IMS", "DB/2"],
  },
] as const;
