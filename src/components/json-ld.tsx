import { site } from "@/lib/site";

/** Organisation details for search engines (schema.org ProfessionalService). */
export function OrganizationJsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: `${site.name} ${site.descriptor}`,
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/undanova-logo-primary.svg`,
    image: `${site.url}/opengraph-image.png`,
    email: site.email,
    areaServed: { "@type": "Country", name: "Kenya" },
    address: { "@type": "PostalAddress", addressCountry: "KE", addressLocality: site.location },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
  return (
    <script
      type="application/ld+json"
      // Static site config, serialised safely.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

type ServiceJsonLdProps = { slug: string; name: string; title: string; description: string };

/** A service page for search engines: the service itself and its breadcrumb trail. */
export function ServiceJsonLd({ slug, name, title, description }: ServiceJsonLdProps) {
  const url = `${site.url}/services/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: title,
        serviceType: name,
        description,
        url,
        areaServed: { "@type": "Country", name: "Kenya" },
        provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
