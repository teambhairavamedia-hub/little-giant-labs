"use client";

import { type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ServiceFeaturedWork } from "@/components/services/ServiceFeaturedWork";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { accentTitle } from "@/components/ui/accentTitle";
import { CheckIcon, CompassIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/context";
import { getLocalizedPath } from "@/lib/i18n/config";
import { servicePillars } from "@/lib/service-pillars";

/* Shared with the About page: gold pill CTA and heading font */
const pillBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.75rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300";
const pillFont: CSSProperties = { fontFamily: "var(--font-dm-sans), sans-serif" };
const headingFont: CSSProperties = { fontFamily: "var(--font-manrope), sans-serif" };
const pillarHeadingClass =
  "text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal tracking-[-0.04em] text-lgl-fg";
// Set inline: the global h1–h6 rule (line-height: 1) would override a utility class
const pillarHeadingStyle: CSSProperties = { ...headingFont, lineHeight: 1.2 };
const headingClass =
  "text-balance text-[clamp(1.875rem,4.4vw,3.25rem)] font-normal leading-[1.04] tracking-[-0.04em] text-lgl-fg";

export function ServicesPageView() {
  const { dict, locale } = useI18n();
  const page = dict.servicesPage;
  const { capabilities } = page;
  const intro = dict.home.whatWeDo;
  const contactHref = getLocalizedPath("/contact", locale);

  return (
    <main className="services-page [&_:is(h1,h2,h3)]:[overflow-wrap:break-word]">
      {/* ── Header: shared "What we do" statement + jump links to each service ── */}
      <Section
        theme="light"
        className="border-b border-lgl-fg/10 pt-28 md:pt-32 xl:pt-40"
        style={{ background: "var(--lgl-bg)" }}
      >
        <Container className="pb-12 md:pb-18">
          {/* Title and pull quote, then the intro on a gold rule (as on the homepage) */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
            <div>
              <p className="home-eyebrow">
                {intro.eyebrow}
              </p>
              <h1 className={`mt-5 ${headingClass}`} style={headingFont}>
                {accentTitle(page.heading)}
              </h1>
              <blockquote className="mt-6">
                <p
                  className="text-lg italic leading-[1.6] text-lgl-fg/85 md:text-xl"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  {page.quote}
                </p>
              </blockquote>
            </div>
            <p className="border-l-2 border-lgl-gold/55 pl-5 text-base leading-[1.8] text-lgl-fg/75 md:text-lg">
              {page.intro}
            </p>
          </div>
          {/* Approach statement, before the jump links to the pillars */}
          <Card className="group relative mt-10 flex flex-col gap-5 overflow-hidden p-6 sm:flex-row sm:items-center md:mt-14 md:gap-7 md:p-8">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-lgl-gold via-lgl-gold/40 to-lgl-gold/0" />
            <span className="lgl-icon-badge h-12 w-12">
              <CompassIcon size={22} />
            </span>
            <p className="text-base leading-[1.8] text-lgl-fg md:text-lg">{page.approach}</p>
          </Card>
          <nav aria-label={page.jumpLabel} className="mt-10 flex flex-wrap gap-3">
            {page.items.map((item, index) => (
              <a
                key={item.label}
                href={`#${servicePillars[index].slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-lgl-fg/15 px-4 py-2 text-sm font-medium text-lgl-fg/80 transition-colors hover:border-lgl-gold/60 hover:text-lgl-fg"
              >
                <span className="font-semibold text-lgl-gold">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      {/* ── One section per service; image side alternates on desktop ── */}
      {page.items.map((item, index) => (
        <ServicePillarSection key={servicePillars[index].slug} index={index} />
      ))}

      {/* ── Featured flagship work (IDFC FIRST Bank & Quberx) ── */}
      <ServiceFeaturedWork background={page.items.length % 2 === 0 ? "var(--lgl-section)" : "var(--lgl-bg)"} />

      {/* ── Capabilities overview (moved from the About page) ── */}
      <Section
        id="capabilities"
        theme="light"
        className="scroll-mt-28 py-12 md:py-18"
        style={{ background: page.items.length % 2 === 0 ? "var(--lgl-bg)" : "var(--lgl-section)" }}
      >
        <Container>
          <div className="max-w-3xl">
            <p className="home-eyebrow">
              {capabilities.eyebrow}
            </p>
            <h2 className={`mt-5 ${pillarHeadingClass}`} style={pillarHeadingStyle}>
              {accentTitle(capabilities.lead)}
            </h2>
          </div>
          <div className="mt-8 space-y-5 text-base leading-[1.8] text-lgl-fg/75">
            {capabilities.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-12 md:mt-16">
            <ServiceGrid />
          </div>
        </Container>
      </Section>

      {page.faqs && page.faqs.length > 0 && (
        <ServiceFaqSection
          eyebrow={page.faqEyebrow ?? "Frequently asked questions"}
          title={page.faqTitle ?? "Common questions about *our services.*"}
          items={page.faqs}
          contactHref={contactHref}
          background={page.items.length % 2 === 0 ? "var(--lgl-section)" : "var(--lgl-bg)"}
        />
      )}
    </main>
  );
}

/* One service: number, heading, image, description, what we help with, outcome and fit, and a contact button.
   Used for each section of the Services page and, as the page heading, on that service's own page. */
export function ServicePillarSection({ index, headingLevel = "h2" }: { index: number; headingLevel?: "h1" | "h2" }) {
  const { dict, locale } = useI18n();
  const page = dict.servicesPage;
  const item = page.items[index];
  const contactHref = getLocalizedPath("/contact", locale);
  const Heading = headingLevel;
  const pillar = servicePillars[index];
  const number = String(index + 1).padStart(2, "0");
  return (
    <Section
      theme="light"
      className="border-b border-lgl-fg/10 py-12 md:py-18"
      style={{ background: index % 2 === 0 ? "var(--lgl-section)" : "var(--lgl-bg)" }}
    >
      <Container>
        {/* Link target: jump links and homepage links land on this heading, just below the fixed header */}
        <div id={pillar.slug} className="scroll-mt-32">
          <p className="home-eyebrow">
            <b className="font-bold">{number}</b>
            {item.label}
          </p>
          <Heading className={`mt-5 ${pillarHeadingClass}`} style={pillarHeadingStyle}>
            {/* On the English Services page the heading links to the service's own page (those exist in English only) */}
            {headingLevel === "h2" && locale === "en" ? (
              <Link href={`/services/${pillar.slug}`} className="text-inherit no-underline transition-colors hover:text-lgl-gold">
                {accentTitle(item.title)}
              </Link>
            ) : headingLevel === "h1" && item.pageHeading ? (
              accentTitle(item.pageHeading)
            ) : (
              accentTitle(item.title)
            )}
          </Heading>
          {headingLevel === "h1" && item.pageHeading && (
            <p className="mt-4 max-w-3xl text-lg leading-[1.55] text-lgl-fg/80 md:text-xl">
              {accentTitle(item.title)}
            </p>
          )}
        </div>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-10 lg:grid-cols-2 lg:gap-16">
          <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
            <figure className="relative m-0 aspect-[4/3] overflow-hidden rounded-3xl border border-lgl-fg/10 bg-lgl-fg/5 lg:sticky lg:top-36">
              <Image
                src={pillar.image}
                alt={dict.home.whatWeDo.items[index]?.alt ?? item.label}
                width={pillar.width}
                height={pillar.height}
                sizes="(max-width: 1024px) 92vw, 540px"
                style={{ objectPosition: pillar.focus }}
                className="h-full w-full object-cover"
              />
            </figure>
          </div>

          <div>
            <div className="space-y-4 text-base leading-[1.8] text-lgl-fg/75 md:text-lg">
              {item.intro.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-10 text-lg font-bold tracking-tight text-lgl-fg" style={headingFont}>
              {page.helpLabel}
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {item.help.map((help) => (
                <li key={help} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-lgl-fg/75">
                  <CheckIcon size={14} strokeWidth={2} className="mt-1 shrink-0 text-lgl-gold" />
                  {help}
                </li>
              ))}
            </ul>

            {(item.outcome || item.fit) && (
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {item.outcome && (
                  <Card className="p-6 md:p-7">
                    <p className="label-eyebrow text-lgl-gold">{page.outcomeLabel}</p>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-lgl-fg/80">{item.outcome}</p>
                  </Card>
                )}
                {item.fit && (
                  <Card className="p-6 md:p-7">
                    <p className="label-eyebrow text-lgl-gold">{page.fitLabel}</p>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-lgl-fg/80">{item.fit}</p>
                  </Card>
                )}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href={contactHref} className={`lgl-gold-cta ${pillBase} hover:opacity-85`} style={pillFont}>
                {item.cta}
                <span aria-hidden="true">→</span>
              </Link>
              {headingLevel === "h2" && locale === "en" && (
                <Link
                  href={`/services/${pillar.slug}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lgl-fg/20 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-lgl-fg/85 transition-colors hover:border-lgl-gold hover:text-lgl-gold"
                  style={pillFont}
                >
                  Explore {item.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
