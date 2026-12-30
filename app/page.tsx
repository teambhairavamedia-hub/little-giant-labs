import type { Metadata } from "next";
import { preconnect } from "react-dom";
import { HomeExperience } from "@/components/experience/HomeExperience";
import { IntroLogoPreload } from "@/components/experience/IntroLogoPreload";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { jsonLdScript, organizationJsonLd, socialMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

// What a shared link to the homepage shows
const shareTitle = "Little Giant Labs — Digital Marketing, Branding & Growth Agency in Pune";
const shareDescription =
  // Kept near 150 characters so link previews and search engines show it in full
  "Pune-based digital marketing, branding and digital growth agency helping B2B, tech and consumer brands grow across India, the USA and beyond.";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary("en");
  return {
    title: {
      absolute: dict.seo.home.title,
    },
    description: dict.seo.home.description,
    // Link previews (WhatsApp, LinkedIn, X) show the title in bold above the description. Google results keep the
    // keyword title and description above.
    ...socialMetadata(shareTitle, shareDescription, "/"),
    alternates: {
      canonical: "/",
      languages: {
        en: "/",
        hi: "/hi",
        mr: "/mr",
        es: "/es",
        de: "/de",
        "x-default": "/",
      },
    },
  };
}

// The business, website and homepage, as structured data for search engines
const structuredData = [
  organizationJsonLd(),
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/#webpage`,
    url: siteConfig.url,
    name: shareTitle,
    description: shareDescription,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
  },
];

export default function Home() {
  // The first-visit intro (LandingCascade) shows Unsplash photos; connecting from the server HTML lets the browser set
  // up the connection while scripts load, instead of only once the intro starts
  preconnect("https://images.unsplash.com");
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }} />
      <IntroLogoPreload />
      <HomeExperience />
    </main>
  );
}
