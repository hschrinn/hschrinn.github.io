export const careerTimeline = [
  {
    id: "daimler",
    role: "Application Management & Technical Application",
    company: "Daimler",
    period: "2014 – Present",
    type: "role" as const,
    description:
      "Application Management and Technical Application for Global Procurement Systems including CERTUS, PACE, GLOBUS, eDOCS and MAPS.",
    highlights: [
      "Global Procurement Systems",
      "Enterprise Architecture governance and strategy",
      "AI and cloud transformation leadership",
      "Technology roadmap and investment planning",
    ],
  },
  {
    id: "mairdumont",
    role: "Software Engineer",
    company: "MairDumont",
    period: "2012 – 2014",
    type: "role" as const,
    description:
      "Development of the MD Content API for MairDumont core applications.",
    highlights: [
      "Java & C++ development",
      "EJB, PostGreSQL, Glassfish",
      "Elasticsearch integration",
    ],
  },
  {
    id: "falk-united-navigation",
    role: "Software Engineer",
    company: "Falk / United Navigation",
    period: "2006 – 2012",
    type: "role" as const,
    description:
      "Navigation solutions for mobile devices and internet platforms.",
    highlights: [
      "Java, C++, C# development",
      ".NET platform",
      "Mobile navigation solutions",
    ],
  },
  {
    id: "heiler-software",
    role: "Software Engineer",
    company: "Heiler Software",
    period: "2005 – 2006",
    type: "role" as const,
    description:
      "Product Information Management (PIM) system development.",
    highlights: [
      "Eclipse-based tooling",
      "Java & Oracle",
      "PIM systems",
    ],
  },
  {
    id: "encorus",
    role: "Software Engineer",
    company: "Encorus",
    period: "2004 – 2005",
    type: "role" as const,
    description:
      "CSS — J2EE Application and Mobile Payment platform development.",
    highlights: [
      "J2EE, XML, EJB, JMS",
      "WebLogic application server",
      "Mobile Payment solutions",
    ],
  },
  {
    id: "brokat-twister",
    role: "Software Engineer",
    company: "Brokat",
    period: "2000 – 2004",
    type: "role" as const,
    description:
      "Twister Application Server — a J2EE-based application server platform.",
    highlights: [
      "J2EE, CORBA, EJB",
      "JTA, JDBC, JMS",
      "Application server development",
    ],
  },
  {
    id: "brokat-xchange",
    role: "Software Engineer",
    company: "Brokat",
    period: "1998 – 2000",
    type: "role" as const,
    description:
      "XChange Integration Server — a C++ integration platform.",
    highlights: [
      "C++ development",
      "Integration server architecture",
    ],
  },
  {
    id: "brokat-pms",
    role: "Software Engineer",
    company: "Brokat",
    period: "1995 – 1998",
    type: "role" as const,
    description:
      "PMS — Portfolio Management System development.",
    highlights: [
      "C++ development",
      "Oracle database",
      "Financial software",
    ],
  },
  {
    id: "ibm",
    role: "Software Developer",
    company: "IBM Deutschland",
    period: "1993 – 1994",
    type: "role" as const,
    description:
      "PersonalDB — Application for human resource management on IBM mainframe.",
    highlights: [
      "Mainframe development",
      "PL/1, IMS, DB/2",
      "HR management application",
    ],
  },
] as const;

export const certifications = [
  {
    name: "Certified Information Systems Security Professional (CISSP)",
    issuer: "ISC²",
    url: "https://www.credly.com/badges/fed5fd8d-7673-42f1-92db-56357149f4b3/public_url",
  },
  {
    name: "GIAC Public Cloud Security (GPCS)",
    issuer: "GIAC",
    url: "https://www.credly.com/badges/df5a4074-5e88-46e3-980a-6fca33a29b9f/public_url",
  },
] as const;

export const milestones = [
  {
    year: "2014",
    title: "Daimler — Global Procurement Systems",
    description: "Joined Daimler for Application Management of global procurement platforms.",
  },
  {
    year: "2012",
    title: "MairDumont — Content API",
    description: "Developed core content API with Java, C++, and Elasticsearch.",
  },
  {
    year: "2006",
    title: "Falk / United Navigation",
    description: "Built mobile and internet navigation solutions.",
  },
  {
    year: "2000",
    title: "Brokat — Twister Application Server",
    description: "Contributed to a J2EE application server platform.",
  },
  {
    year: "1995",
    title: "Brokat — Portfolio Management",
    description: "Started professional career with C++ and Oracle financial software.",
  },
  {
    year: "1993",
    title: "IBM Deutschland",
    description: "First role — mainframe HR application development with PL/1 and DB/2.",
  },
] as const;
