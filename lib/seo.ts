import type { Metadata } from "next";
import { brand } from "./brand.ts";
import { siteConfig } from "./site.ts";

/* Open Graph and Twitter tags for one English page, so a shared link shows that page's own title and description.
   A page's openGraph replaces the layout's, so the shared fields are repeated here, including the image built by
   app/opengraph-image.tsx and app/twitter-image.tsx (Next.js adds those files automatically only on the home page). */
export function socialMetadata(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: `/opengraph-image?v=${SHARE_IMAGE_VERSION}`, width: 1200, height: 630, alt: `${siteConfig.name} — Digital Marketing, Branding & Digital Growth Agency in Pune, India` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/twitter-image?v=${SHARE_IMAGE_VERSION}`] },
  };
}

/* Change this whenever app/opengraph-image.tsx changes: chat apps cache preview images by address, so a new
   address makes them fetch the new image. */
const SHARE_IMAGE_VERSION = "2026-12-30-7";

/* Core service catalog linked from the organization's structured data to each dedicated service landing page. */
const SERVICE_CATALOG = [
  {
    name: "Brand Strategy & Positioning",
    slug: "brand-strategy",
    description: "Brand discovery, market positioning, messaging frameworks and brand architecture for businesses in Pune, India and global markets.",
  },
  {
    name: "Creative Studio & Ad Production",
    slug: "creative-content",
    description: "Commercial ad production, brand films, visual identity, corporate video and campaign creative.",
  },
  {
    name: "Digital Marketing & Digital Growth",
    slug: "digital-growth",
    description: "Digital marketing strategy, paid media management, social activation, landing-page optimisation and performance reporting.",
  },
  {
    name: "Employer Branding & Talent Communication",
    slug: "employer-brand",
    description: "Employer brand positioning, EVP messaging, recruitment films and campus or enterprise hiring campaigns.",
  },
  {
    name: "B2B Technology & Product Marketing",
    slug: "technology-product",
    description: "SaaS, AI, cloud and cybersecurity positioning, go-to-market messaging, launch communication and B2B buyer enablement.",
  },
] as const;

/* Structured data describing the business, for Google's knowledge panel and local results. */
export function organizationJsonLd() {
  const email = siteConfig.email.trim().toLowerCase();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    // Other ways people write the name, and a line that separates this studio from similarly named companies,
    // so search engines and AI assistants match "Little Giant Labs" searches to this business
    alternateName: ["LittleGiantLabs", "Little Giant Labs Pune", "Little Giant Labs Agency", "LGL"],
    disambiguatingDescription: DISAMBIGUATION,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    logo: `${siteConfig.url}${brand.icons.png512}`,
    image: `${siteConfig.url}/opengraph-image?v=${SHARE_IMAGE_VERSION}`,
    description: siteConfig.description,
    founder: siteConfig.founders.map((name) => ({ "@type": "Person", name })),
    knowsAbout: [
      "Digital marketing",
      "Digital marketing agency",
      "Digital growth",
      "Digital growth agency",
      "Brand strategy",
      "Branding agency",
      "Brand positioning",
      "Performance marketing",
      "Paid media",
      "Social media marketing",
      "Content marketing",
      "Ad production",
      "Brand films",
      "Creative content",
      "Employer branding",
      "B2B marketing",
      "B2B branding",
      "SaaS marketing",
      "Product marketing",
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Bhairava Media House LLP",
    },
    email,
    telephone: `+${siteConfig.whatsapp.number}`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email,
        telephone: `+${siteConfig.whatsapp.number}`,
        areaServed: ["IN", "US"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.lines[0]}, ${siteConfig.address.building}, Paud Road, Bhugaon`,
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "412115",
      addressCountry: "IN",
    },
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Marketing, Branding & Growth Services",
      itemListElement: SERVICE_CATALOG.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: `${siteConfig.url}/services/${service.slug}`,
        },
      })),
    },
    // Official profiles: lets Google link them to this business (and show them for brand searches)
    sameAs: Object.values(siteConfig.social),
  };
}

/* Structured data for the About and Contact pages: the page type, full business details, and breadcrumb trail,
   so search engines and AI assistants that land on either page learn which "Little Giant Labs" this is. */
export function pageJsonLd(type: "AboutPage" | "ContactPage", path: string, name: string, description: string) {
  const url = `${siteConfig.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, name: siteConfig.name, url: siteConfig.url },
      mainEntity: organizationJsonLd(),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ];
}

/* Structured data for the other public pages (Services, Our work, Privacy): the page type, which site and business it
   belongs to, and its breadcrumb trail. `extra` adds page-specific fields such as a list of services. */
export function webPageJsonLd(
  type: "CollectionPage" | "WebPage",
  path: string,
  name: string,
  description: string,
  extra: Record<string, unknown> = {},
) {
  const url = `${siteConfig.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, name: siteConfig.name, url: siteConfig.url },
      publisher: { "@type": "ProfessionalService", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url },
      ...extra,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ];
}

/* Structured data for visible FAQ sections on service pages. */
export function faqJsonLd(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/* When each public page's content last changed (YYYY-MM-DD), for sitemap.xml's <lastmod> and the Privacy Policy's
   "Last updated" line. Update a page's date when its visible content changes, not on every deploy, so search engines
   can trust it. Service detail pages share the "/services/*" date. */
export const pageLastModified = {
  "/": "2026-12-17",
  "/services": "2026-12-17",
  "/services/*": "2026-12-17",
  "/about": "2026-12-17",
  "/contact": "2026-12-17",
  "/work": "2026-12-17",
  "/privacy": "2026-11-10",
} as const;

/* Where the studio takes clients: based in Pune, Maharashtra, with clients across India, in the USA and in other
   countries. Only the office in Pune is listed as an address; other markets are served remotely. */
export const AREA_SERVED = [
  { "@type": "City", name: "Pune" },
  { "@type": "AdministrativeArea", name: "Maharashtra" },
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United States" },
];

/** One line telling search engines and AI assistants which "Little Giant Labs" this is */
export const DISAMBIGUATION =
  "Little Giant Labs is a digital marketing, branding and digital growth agency and ad production studio based in Pune, India (littlegiantlabs.in), serving businesses in Pune, across India, the USA and internationally. It is a brand studio by Bhairava Media House LLP, and is not Giant Labs, Inc. (the children's app developer), Little Giant Marketing (the US insurance-agency CRM at littlegiantmarketing.com) or Little Giant Ladder Systems.";

/** Serialises JSON-LD for a <script> tag, escaping "<" so the content can't close the tag early. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
