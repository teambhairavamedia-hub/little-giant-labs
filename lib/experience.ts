import { resolveRemoteMediaUrl } from "@/lib/media";
import { mediaUrls } from "@/lib/media-paths";
import type { servicePillars } from "@/lib/service-pillars";

export type ServicePillarSlug = (typeof servicePillars)[number]["slug"];

export type BuyerTypeKey =
  | "enterprise-bfsi"
  | "b2b-technology"
  | "consumer-growth"
  | "consumer-entertainment";

export const buyerTypeOrder: readonly BuyerTypeKey[] = [
  "enterprise-bfsi",
  "b2b-technology",
  "consumer-growth",
  "consumer-entertainment",
];

export const buyerTypeLabels: Record<BuyerTypeKey, string> = {
  "enterprise-bfsi": "Enterprise & BFSI",
  "b2b-technology": "B2B & Technology",
  "consumer-growth": "Consumer & Growth Brands",
  "consumer-entertainment": "Consumer & Entertainment",
};

export interface WorkPortfolioItem {
  slug: string;
  client: string;
  buyerType: BuyerTypeKey;
  category: string;
  displayTag: string;
  challenge: string;
  approach?: string;
  image?: string;
  detailImage?: string;
  additionalImages?: string[];
  video?: string;
  mediaType: "video" | "image" | "brand";
  aspectRatio: string;
  featured: boolean;
  serviceSlugs: readonly ServicePillarSlug[];
}

export const experienceConfig = {
  marquee: [
    "Content That Converts",
    "Performance Marketing",
    "Social Growth",
    "Paid Media",
    "Brand Storytelling",
    "Creative Direction",
    "Revenue Systems",
  ],
  story: [
    {
      chapter: "01",
      title: "We decode attention.",
      body: "Every scroll, view, and click is data. We map how your audience moves before we ever launch a campaign.",
    },
    {
      chapter: "02",
      title: "We craft the narrative.",
      body: "From reels to landing pages, every asset is designed to pull people deeper into your brand story.",
    },
    {
      chapter: "03",
      title: "We engineer growth.",
      body: "Paid media, funnels, and content systems working together — not in silos — to compound results.",
    },
  ],
  portfolio: [
    {
      slug: "idfc-first-bank",
      client: "IDFC FIRST Bank",
      category: "Brand Launch",
      displayTag: "Emerging Banker",
      challenge: "A high-impact recruitment and brand showcase for IDFC FIRST Bank’s Emerging Banker Program, intended to attract top financial talent from across India.",
      image: resolveRemoteMediaUrl(mediaUrls.idfcCover),
      video: resolveRemoteMediaUrl(mediaUrls.idfcVideo),
      mediaType: "video" as const,
      aspectRatio: "16/9",
    },
    {
      slug: "quberx-brand-identity",
      client: "Quberx",
      category: "Creative Direction",
      displayTag: "Brand Identity",
      challenge: "Quberx sought a modern, minimalist brand system and asset library to position itself as a forward-looking technology innovator.",
      image: resolveRemoteMediaUrl(mediaUrls.quberxCover),
      detailImage: resolveRemoteMediaUrl(mediaUrls.quberxDetail1),
      additionalImages: [resolveRemoteMediaUrl(mediaUrls.quberxDetail1), resolveRemoteMediaUrl(mediaUrls.quberxDetail2)],
      mediaType: "image" as const,
      aspectRatio: "1/1",
    },
    {
      slug: "adhyaksh-film-shoot",
      client: "Adhyaksh (Bhairava Films)",
      category: "Brand Launch",
      displayTag: "",
      challenge: "Bhairava Films’ official announcement shoot for 'Adhyaksh' called for dynamic promotional posters and high-energy social creative.",
      image: resolveRemoteMediaUrl(mediaUrls.adhyakshCover),
      detailImage: resolveRemoteMediaUrl(mediaUrls.adhyakshCover),
      mediaType: "image" as const,
      aspectRatio: "3/4",
    },
    {
      slug: "danny-pandit-brahmaa",
      client: "Zat Pat Pata Pat Anthem",
      category: "Social Content",
      displayTag: "",
      challenge: "The project aimed to build momentum and explosive viral traction for the official anthem launch featuring Danny Pandit and Brahmaa.",
      image: resolveRemoteMediaUrl(mediaUrls.dannyPanditCover),
      detailImage: resolveRemoteMediaUrl(mediaUrls.dannyPanditCover),
      mediaType: "image" as const,
      aspectRatio: "3/4",
    },
    {
      slug: "erik-vinmayi-96",
      client: "Erik & Vinmayi Music - '96'",
      category: "Cinematic Film",
      displayTag: "",
      challenge: "A nostalgic, emotional visual campaign for the release of the '96' music track.",
      image: resolveRemoteMediaUrl(mediaUrls.erikVinmayiCover),
      detailImage: resolveRemoteMediaUrl(mediaUrls.erikVinmayiCover),
      mediaType: "image" as const,
      aspectRatio: "4/5",
    },
    {
      slug: "commercial-adshoot-series",
      client: "Commercial Youth Series",
      category: "Performance Ads",
      displayTag: "",
      challenge: "A humorous, relatable commercial series designed to capture Gen-Z and millennial attention across social feeds.",
      image: resolveRemoteMediaUrl(mediaUrls.commercialSeriesCover),
      detailImage: resolveRemoteMediaUrl(mediaUrls.commercialSeriesCover),
      mediaType: "image" as const,
      aspectRatio: "4/5",
    },
  ],
  reels: [
    {
      title: "About Little Giant Labs",
      views: "4.8M Views",
      gradient: "from-violet-500 via-fuchsia-500 to-orange-400",
      videoId: "1w4EP_CPVp0",
    },
    {
      title: "How Little Giant Labs Drives Brand Impact",
      views: "6.2M Views",
      gradient: "from-cyan-400 via-blue-500 to-indigo-600",
      videoId: "QbUl8Bfme9A",
    },
  ],
  metrics: [
    {
      label: "Revenue Generated",
      value: 4.5,
      prefix: "₹",
      suffix: "Cr+",
      span: "col-span-2 row-span-2",
    },
    {
      label: "Views Delivered",
      value: 120,
      suffix: "M+",
      span: "col-span-1 row-span-1",
    },
    {
      label: "Average ROAS",
      value: 400,
      suffix: "%",
      span: "col-span-1 row-span-1",
    },
    {
      label: "Brands Scaled",
      value: 100,
      suffix: "+",
      span: "col-span-1 row-span-1",
    },
    {
      label: "Campaigns Launched",
      value: 850,
      suffix: "+",
      span: "col-span-1 row-span-1",
    },
    {
      label: "Client Retention",
      value: 94,
      suffix: "%",
      span: "col-span-2 row-span-1",
    },
  ],
};

/* Portfolio organised by buyer type for /work and relevant service pages.
   IDFC FIRST Bank and Quberx lead as flagship case studies; Freshoo and LSF are grouped under
   Consumer & Growth Brands; film, music and viral projects live under Consumer & Entertainment. */
export const workPortfolio: readonly WorkPortfolioItem[] = [
  {
    slug: "idfc-first-bank",
    client: "IDFC FIRST Bank",
    buyerType: "enterprise-bfsi",
    category: buyerTypeLabels["enterprise-bfsi"],
    displayTag: "Emerging Banker Program",
    challenge:
      "IDFC FIRST Bank needed a high-impact recruitment and branding showcase for its Emerging Banker Program to attract top financial talent from across India.",
    approach:
      "Cinematic storytelling around career acceleration, employee culture, and financial leadership, supported by multi-channel video assets and landing-page media.",
    image: resolveRemoteMediaUrl(mediaUrls.idfcCover),
    video: resolveRemoteMediaUrl(mediaUrls.idfcVideo),
    mediaType: "video",
    aspectRatio: "16/9",
    featured: true,
    serviceSlugs: ["employer-brand", "creative-content", "digital-growth"],
  },
  {
    slug: "quberx-brand-identity",
    client: "Quberx",
    buyerType: "b2b-technology",
    category: buyerTypeLabels["b2b-technology"],
    displayTag: "Brand Identity",
    challenge:
      "Quberx needed a modern, minimalist brand system and asset library to position itself as a forward-thinking technology innovator.",
    approach:
      "Custom visual identity guidelines, digital interface concepts, and marketing creative.",
    image: resolveRemoteMediaUrl(mediaUrls.quberxCover),
    detailImage: resolveRemoteMediaUrl(mediaUrls.quberxDetail1),
    additionalImages: [
      resolveRemoteMediaUrl(mediaUrls.quberxDetail1),
      resolveRemoteMediaUrl(mediaUrls.quberxDetail2),
    ],
    mediaType: "image",
    aspectRatio: "1/1",
    featured: true,
    serviceSlugs: ["brand-strategy", "creative-content", "technology-product"],
  },
  {
    slug: "freshoo",
    client: "Freshoo",
    buyerType: "consumer-growth",
    category: buyerTypeLabels["consumer-growth"],
    displayTag: "Brand Identity",
    // From "Little Giant Labs: Selected Work"; images are self-hosted in public/media/work
    challenge:
      "Give a new vegetable retailer an identity that stands out from day one, from the storefront to the packaging to social media.",
    approach:
      "One consistent identity across the store, bags, cups, containers and staff apron, with launch social creatives that tell the brand’s story: “One Month of Freshoo” and “From Scratch to Fresh”.",
    image: "/media/work/freshoo.png",
    mediaType: "image",
    aspectRatio: "16/9",
    featured: false,
    serviceSlugs: ["brand-strategy", "digital-growth"],
  },
  {
    slug: "lsf",
    client: "LSF",
    buyerType: "consumer-growth",
    category: buyerTypeLabels["consumer-growth"],
    displayTag: "Gripstone: Product Branding",
    // LSF (Laxmi Structures & Fixtures LLP) case study "Gripstone: From Patent to Presence"
    challenge:
      "Build a distinct digital identity for Gripstone and make its patented product proposition visible to the right construction and industry audience.",
    approach:
      "Built and launched Gripstone’s dedicated social media presence with a consistent product-focused content strategy, turning technical information into easy-to-understand content about product benefits, applications and use cases.",
    image: "/media/work/gripstone.jpg",
    mediaType: "image",
    aspectRatio: "4/5",
    featured: false,
    serviceSlugs: ["brand-strategy", "creative-content"],
  },
  {
    slug: "adhyaksh-film-shoot",
    client: "Adhyaksh (Bhairava Films)",
    buyerType: "consumer-entertainment",
    category: buyerTypeLabels["consumer-entertainment"],
    displayTag: "Film Campaign",
    challenge:
      "Bhairava Films’ official announcement shoot for ‘Adhyaksh’ called for dynamic promotional posters and high-energy social creative.",
    approach:
      "Creative direction, set design, portrait photography, promotional assets, and digital rollout.",
    image: resolveRemoteMediaUrl(mediaUrls.adhyakshCover),
    detailImage: resolveRemoteMediaUrl(mediaUrls.adhyakshCover),
    mediaType: "image",
    aspectRatio: "3/4",
    featured: false,
    serviceSlugs: ["creative-content"],
  },
  {
    slug: "danny-pandit-brahmaa",
    client: "Zat Pat Pata Pat Anthem",
    buyerType: "consumer-entertainment",
    category: buyerTypeLabels["consumer-entertainment"],
    displayTag: "Music & Viral Campaign",
    challenge:
      "The project aimed to build momentum and explosive viral traction for the official anthem launch featuring Danny Pandit and Brahmaa.",
    approach:
      "Social hooks, creative teasers, and multi-format promotional campaigns across Instagram and YouTube.",
    image: resolveRemoteMediaUrl(mediaUrls.dannyPanditCover),
    detailImage: resolveRemoteMediaUrl(mediaUrls.dannyPanditCover),
    mediaType: "image",
    aspectRatio: "3/4",
    featured: false,
    serviceSlugs: ["creative-content", "digital-growth"],
  },
  {
    slug: "erik-vinmayi-96",
    client: "Erik & Vinmayi Music - '96'",
    buyerType: "consumer-entertainment",
    category: buyerTypeLabels["consumer-entertainment"],
    displayTag: "Music Visual Campaign",
    challenge:
      "A nostalgic, emotional visual campaign for the release of the ‘96’ music track.",
    image: resolveRemoteMediaUrl(mediaUrls.erikVinmayiCover),
    detailImage: resolveRemoteMediaUrl(mediaUrls.erikVinmayiCover),
    mediaType: "image",
    aspectRatio: "4/5",
    featured: false,
    serviceSlugs: ["creative-content"],
  },
  {
    slug: "commercial-adshoot-series",
    client: "Commercial Youth Series",
    buyerType: "consumer-entertainment",
    category: buyerTypeLabels["consumer-entertainment"],
    displayTag: "Viral Commercial Series",
    challenge:
      "A humorous, relatable commercial series designed to capture Gen-Z and millennial attention across social feeds.",
    image: resolveRemoteMediaUrl(mediaUrls.commercialSeriesCover),
    detailImage: resolveRemoteMediaUrl(mediaUrls.commercialSeriesCover),
    mediaType: "image",
    aspectRatio: "4/5",
    featured: false,
    serviceSlugs: ["creative-content", "digital-growth"],
  },
];

export const featuredWorkPortfolio = workPortfolio.filter((project) => project.featured);

export function getFeaturedWorkForService(slug: ServicePillarSlug): WorkPortfolioItem[] {
  return featuredWorkPortfolio.filter((project) => project.serviceSlugs.includes(slug));
}
