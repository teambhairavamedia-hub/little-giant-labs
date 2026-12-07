"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/ui/Section";
import {
  buyerTypeLabels,
  featuredWorkPortfolio,
  getFeaturedWorkForService,
  type ServicePillarSlug,
} from "@/lib/experience";
import { useI18n } from "@/lib/i18n/context";
import { getLocalizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface ServiceFeaturedWorkProps {
  slug?: ServicePillarSlug;
  background?: string;
}

export function ServiceFeaturedWork({ slug, background = "var(--lgl-section)" }: ServiceFeaturedWorkProps) {
  const { dict, locale } = useI18n();
  const projects = slug ? getFeaturedWorkForService(slug) : featuredWorkPortfolio;
  if (projects.length === 0) return null;

  const workCopy = dict.workPage;
  const enWork = getDictionary("en").workPage;
  const workHref = getLocalizedPath("/work", locale);
  const approachLabel = workCopy.approachLabel ?? enWork.approachLabel ?? "Approach";
  const featuredEyebrow = workCopy.featuredEyebrow ?? enWork.featuredEyebrow ?? "Featured Work";

  return (
    <Section theme="light" className="border-b border-lgl-fg/10 py-12 md:py-18" style={{ background }}>
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="home-eyebrow">{featuredEyebrow}</p>
            <h2
              className="mt-4 text-[clamp(1.6rem,3vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.035em] text-lgl-fg"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              {slug ? "Selected work in this practice" : "Featured client engagements"}
            </h2>
          </div>
          <Link
            href={workHref}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-lgl-gold underline-offset-4 hover:underline"
          >
            Explore all work <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          className={`mt-8 grid gap-6 ${projects.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`}
        >
          {projects.map((project) => {
            const localized = workCopy.projects[project.slug];
            const buyerTypeLabel =
              workCopy.buyerTypes?.[project.buyerType] ??
              localized?.category ??
              buyerTypeLabels[project.buyerType];
            const displayTag = localized?.displayTag ?? project.displayTag;
            const description = localized?.description ?? project.challenge;
            const approach = localized?.approach ?? project.approach;

            return (
              <article
                key={project.slug}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-lgl-fg/12 bg-[var(--lgl-card)] transition-colors duration-300 hover:border-lgl-gold/55"
              >
                {project.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-lgl-gold/25 bg-[var(--lgl-bg-alt)]">
                    <Image
                      src={project.image}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="64px"
                      quality={40}
                      className="scale-110 object-cover opacity-55 blur-2xl"
                    />
                    <Image
                      src={project.image}
                      alt={`${project.client} — ${displayTag}`}
                      fill
                      sizes="(max-width: 1024px) 92vw, 520px"
                      className="relative z-10 object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-lgl-gold/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-lgl-gold">
                      {buyerTypeLabel}
                    </span>
                    {displayTag && (
                      <span className="rounded-full border border-lgl-fg/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-lgl-fg/70">
                        {displayTag}
                      </span>
                    )}
                  </div>

                  <h3
                    className="text-xl font-semibold leading-[1.15] tracking-[-0.03em] text-lgl-fg md:text-2xl"
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  >
                    {project.client}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-lgl-fg/75 md:text-[0.95rem]">
                    {description}
                  </p>

                  {approach && (
                    <p className="mt-3 text-sm leading-[1.7] text-lgl-fg/80">
                      <strong className="font-semibold text-lgl-fg">{approachLabel}: </strong>
                      {approach}
                    </p>
                  )}

                  <Link
                    href={workHref}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-lgl-gold underline-offset-4 hover:underline"
                  >
                    View on Selected Work <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
