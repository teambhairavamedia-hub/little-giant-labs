import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/pages/ServiceDetailView";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { servicePillars } from "@/lib/service-pillars";
import { AREA_SERVED, faqJsonLd, jsonLdScript, socialMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

// One English page per service; other slugs are 404s
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePillars.map(({ slug }) => ({ slug }));
}

function findService(slug: string) {
  const index = servicePillars.findIndex((pillar) => pillar.slug === slug);
  if (index < 0) return null;
  const item = getDictionary("en").servicesPage.items[index];
  // First paragraph of the service description, cut at a word near 155 characters for search results
  const first = item.intro.split("\n\n")[0];
  const description =
    item.seoDescription ?? (first.length > 158 ? `${first.slice(0, 155).replace(/\s+\S*$/, "")}…` : first);
  return { index, item, description };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  // Per-service SEO title (layout template appends "| Little Giant Labs"); technology-product intentionally omits "in Pune"
  const title = service.item.seoTitle ?? (slug === "technology-product" ? `${service.item.label} Services` : `${service.item.label} Services in Pune`);
  return {
    title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
    ...socialMetadata(`${title} | ${siteConfig.name}`, service.description, `/services/${slug}`),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  // The service, its webpage, breadcrumb trail and visible FAQs as structured data for search engines
  const url = `${siteConfig.url}/services/${slug}`;
  const serviceName = service.item.seoTitle ?? service.item.label;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${serviceName} | ${siteConfig.name}`,
      description: service.description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, name: siteConfig.name, url: siteConfig.url },
      mainEntity: { "@id": `${url}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: serviceName,
      serviceType: service.item.label,
      description: service.description,
      url,
      areaServed: AREA_SERVED,
      provider: { "@type": "ProfessionalService", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.item.label} Capabilities`,
        itemListElement: service.item.help.map((capability) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: capability },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
        { "@type": "ListItem", position: 3, name: service.item.label, item: url },
      ],
    },
    ...(service.item.faqs?.length ? [faqJsonLd(service.item.faqs)] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }} />
      <ServiceDetailView index={service.index} />
    </>
  );
}
