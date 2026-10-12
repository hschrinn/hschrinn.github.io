import { siteConfig } from "@/lib/data/site";

export function PersonStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    jobTitle: siteConfig.author.role,
    description: siteConfig.description,
    url: siteConfig.url,
    sameAs: [siteConfig.author.linkedin, siteConfig.author.github],
    knowsAbout: [
      "Enterprise Architecture",
      "Artificial Intelligence",
      "Cloud Computing",
      "High Performance Computing",
      "Digital Transformation",
      "Infrastructure",
      "Technology Leadership",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Reutlingen",
      addressRegion: "Baden-Württemberg",
      addressCountry: "DE",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebsiteStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
