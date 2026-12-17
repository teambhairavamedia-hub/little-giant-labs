import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { workPortfolio } from "@/lib/experience";
import { jsonLdScript, socialMetadata, webPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { WorkPageView } from "@/components/pages/WorkPageView";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary("en");
  return {
    title: dict.seo.work.title,
    description: dict.seo.work.description,
    ...socialMetadata(`${dict.seo.work.title} | Little Giant Labs`, dict.seo.work.description, "/work"),
    alternates: {
      canonical: "/work",
      languages: {
        en: "/work",
        hi: "/hi/work",
        mr: "/mr/work",
        es: "/es/work",
        de: "/de/work",
        "x-default": "/work",
      },
    },
  };
}

export default function WorkPage() {
  const dict = getDictionary("en");
  const structuredData = webPageJsonLd("CollectionPage", "/work", `${dict.seo.work.title} | Little Giant Labs`, dict.seo.work.description, {
    mainEntity: {
      "@type": "ItemList",
      itemListElement: workPortfolio.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.displayTag ? `${project.client} — ${project.displayTag}` : project.client,
          description: project.challenge,
          genre: project.category,
          creator: { "@type": "ProfessionalService", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name },
        },
      })),
    },
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }} />
      <WorkPageView dict={dict} />
    </>
  );
}
