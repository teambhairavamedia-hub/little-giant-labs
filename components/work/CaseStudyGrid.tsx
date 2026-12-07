"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buyerTypeLabels,
  buyerTypeOrder,
  workPortfolio,
  type BuyerTypeKey,
  type ServicePillarSlug,
} from "@/lib/experience";
import { useI18n } from "@/lib/i18n/context";
import { getLocalizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { servicePillars } from "@/lib/service-pillars";
import { accentTitle } from "@/components/ui/accentTitle";

export function CaseStudyGrid() {
  const { dict, locale } = useI18n();
  const copy = dict.workPage;
  const enWork = getDictionary("en").workPage;
  const contactHref = getLocalizedPath("/contact", locale);
  const servicesHref = getLocalizedPath("/services", locale);

  const serviceLabelsBySlug = useMemo(() => {
    const map = new Map<ServicePillarSlug, string>();
    servicePillars.forEach((pillar, index) => {
      const label = dict.servicesPage.items[index]?.label ?? pillar.slug;
      map.set(pillar.slug, label);
    });
    return map;
  }, [dict.servicesPage.items]);

  const localizedProjects = useMemo(
    () =>
      workPortfolio.map((project) => {
        const localized = copy.projects[project.slug];
        const buyerTypeLabel =
          copy.buyerTypes?.[project.buyerType] ??
          localized?.category ??
          buyerTypeLabels[project.buyerType];
        return {
          ...project,
          buyerTypeLabel,
          displayTag: localized?.displayTag ?? project.displayTag,
          description: localized?.description ?? project.challenge,
          approach: localized?.approach ?? project.approach,
        };
      }),
    [copy.buyerTypes, copy.projects],
  );

  const featuredProjects = useMemo(
    () => localizedProjects.filter((project) => project.featured),
    [localizedProjects],
  );

  const [activeFilter, setActiveFilter] = useState<BuyerTypeKey | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<(typeof localizedProjects)[number] | null>(null);

  const buyerTypeFilters = useMemo(
    () => [
      { key: null as BuyerTypeKey | null, label: copy.allCategories },
      ...buyerTypeOrder.map((key) => ({
        key,
        label:
          copy.buyerTypes?.[key] ??
          localizedProjects.find((project) => project.buyerType === key)?.buyerTypeLabel ??
          buyerTypeLabels[key],
      })),
    ],
    [copy.allCategories, copy.buyerTypes, localizedProjects],
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return localizedProjects.filter(
      (project) =>
        (activeFilter === null || project.buyerType === activeFilter) &&
        (!query ||
          project.client.toLowerCase().includes(query) ||
          project.buyerTypeLabel.toLowerCase().includes(query) ||
          project.displayTag.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query)),
    );
  }, [activeFilter, searchQuery, localizedProjects]);

  const serviceHref = (slug: ServicePillarSlug) =>
    locale === "en" ? `/services/${slug}` : `${servicesHref}#${slug}`;

  const muted = "text-[var(--lgl-muted)]";
  const border = "border-[color-mix(in_srgb,var(--lgl-line)_16%,transparent)]";
  const featuredEyebrow = copy.featuredEyebrow ?? enWork.featuredEyebrow ?? "Featured Work";
  const featuredTitle = copy.featuredTitle ?? enWork.featuredTitle ?? "Enterprise & technology *flagship engagements.*";
  const browseEyebrow = copy.browseEyebrow ?? enWork.browseEyebrow ?? "Browse by buyer type";
  const approachLabel = copy.approachLabel ?? enWork.approachLabel ?? "Approach";
  const relevantServicesLabel = copy.relevantServicesLabel ?? enWork.relevantServicesLabel ?? "Relevant services";
  const discussSimilar = copy.discussSimilar ?? enWork.discussSimilar ?? "Discuss a similar project";
  const clientRosterLabel = copy.clientRosterLabel ?? enWork.clientRosterLabel ?? "Selected client engagement";
  const detailsOnRequest = copy.detailsOnRequest ?? enWork.detailsOnRequest ?? "Project portfolio available on request";

  return (
    <div className="space-y-16 text-[var(--lgl-fg)]">
      {/* ── Flagship Showcase: IDFC FIRST Bank & Quberx ── */}
      <section aria-labelledby="featured-work-heading" className="space-y-8">
        <div>
          <p className="home-eyebrow" style={{ marginBottom: "0.75rem" }}>{featuredEyebrow}</p>
          <h2
            id="featured-work-heading"
            className="text-balance text-[clamp(1.6rem,3vw,2.4rem)] font-normal leading-[1.12] tracking-[-0.035em] text-lgl-fg"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            {accentTitle(featuredTitle)}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:border-[var(--lgl-gold)] ${border} bg-[var(--lgl-card)]`}
            >
              {project.image && (
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${copy.exploreProject}: ${project.client}`}
                  className="relative aspect-[16/9] w-full overflow-hidden border-b border-[color-mix(in_srgb,var(--lgl-gold)_25%,transparent)] bg-[var(--lgl-bg-alt)] text-left"
                >
                  <Image
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="64px"
                    quality={40}
                    className="scale-110 object-cover opacity-60 blur-2xl"
                  />
                  <Image
                    src={project.image}
                    alt={`${project.client} — ${project.displayTag}`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 540px"
                    className="relative z-10 object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {project.mediaType === "video" && (
                    <span className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                      <span aria-hidden="true">▶</span> Film
                    </span>
                  )}
                </button>
              )}

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[color-mix(in_srgb,var(--lgl-gold)_40%,transparent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--lgl-gold)]">
                    {project.buyerTypeLabel}
                  </span>
                  {project.displayTag && (
                    <span className={`rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] ${border} ${muted}`}>
                      {project.displayTag}
                    </span>
                  )}
                </div>

                <h3
                  className="text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-lgl-fg md:text-[1.75rem]"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                >
                  {project.client}
                </h3>

                <p className={`mt-4 text-sm leading-[1.7] md:text-[0.95rem] ${muted}`}>
                  {project.description}
                </p>

                {project.approach && (
                  <p className={`mt-3 text-sm leading-[1.7] text-[var(--lgl-soft)]`}>
                    <strong className="font-semibold text-[var(--lgl-fg)]">{approachLabel}: </strong>
                    {project.approach}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {project.serviceSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={serviceHref(slug)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors hover:border-[var(--lgl-gold)] hover:text-[var(--lgl-fg)] ${border} ${muted}`}
                    >
                      {serviceLabelsBySlug.get(slug)}
                    </Link>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lgl-gold)] hover:underline"
                  >
                    {copy.exploreProject} <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Filterable Portfolio by Buyer Type ── */}
      <section aria-labelledby="browse-buyer-type-heading" className="space-y-8">
        <div>
          <p id="browse-buyer-type-heading" className="home-eyebrow">{browseEyebrow}</p>
        </div>

        <div className={`flex flex-col gap-5 border-b ${border} pb-6 lg:flex-row lg:items-center lg:justify-between`}>
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.filterLabel}>
            {buyerTypeFilters.map((filter) => {
              const active = filter.key === activeFilter;
              return (
                <button
                  key={filter.key ?? "all"}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.key);
                    setExpandedIndex(null);
                  }}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${border} ${
                    active
                      ? "border-[var(--lgl-gold)] bg-[var(--lgl-gold)] text-[#0B1B2B]"
                      : `${muted} hover:border-[var(--lgl-gold)]/50 hover:text-[var(--lgl-fg)]`
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="work-search">{copy.searchLabel}</label>
            <input
              id="work-search"
              type="search"
              placeholder={copy.searchPlaceholder}
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setExpandedIndex(null);
              }}
              className={`theme-input w-full rounded-full px-4 py-2 text-sm placeholder:text-[var(--lgl-faint)] sm:w-52 ${border}`}
            />
            <div className={`flex rounded-full border p-1 ${border}`} role="group" aria-label={copy.viewLabel}>
              {(["grid", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={viewMode === mode}
                  onClick={() => {
                    setViewMode(mode);
                    setExpandedIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    viewMode === mode ? "bg-[var(--lgl-fg)] text-[var(--lgl-bg)]" : `${muted} hover:text-[var(--lgl-fg)]`
                  }`}
                >
                  {mode === "grid" ? copy.grid : copy.list}
                </button>
              ))}
            </div>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.button
                  key={project.slug}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  onClick={() => setSelectedProject(project)}
                  className={`group flex h-full cursor-pointer flex-col rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--lgl-gold)] hover:shadow-xl sm:p-5 ${border} bg-[var(--lgl-card)]`}
                >
                  {project.image ? (
                    <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--lgl-line)_16%,transparent)] bg-[var(--lgl-bg-alt)]">
                      <Image
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="64px"
                        quality={40}
                        className="scale-110 object-cover opacity-55 blur-xl"
                      />
                      <Image
                        src={project.image}
                        alt={project.client}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 340px"
                        className="relative z-10 object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {project.mediaType === "video" && (
                        <span className="absolute right-3 top-3 z-20 rounded-full border border-white/25 bg-black/70 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white">
                          ▶ Film
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="lgl-brand-card relative mb-5 flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--lgl-gold)_28%,transparent)] p-4 sm:p-5">
                      <span className="label-eyebrow text-[var(--lgl-gold)]">{clientRosterLabel}</span>
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p
                            className="text-2xl font-semibold tracking-[-0.04em] text-lgl-fg sm:text-3xl"
                            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                          >
                            {project.client}
                          </p>
                          <p className={`mt-1 text-xs ${muted}`}>{detailsOnRequest}</p>
                        </div>
                        <span
                          className="font-display text-3xl font-semibold tracking-[-0.06em] text-[var(--lgl-gold)]/35 sm:text-4xl"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col px-1 pb-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[color-mix(in_srgb,var(--lgl-gold)_35%,transparent)] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[var(--lgl-gold)]">
                        {project.buyerTypeLabel}
                      </span>
                      {project.displayTag && (
                        <span className={`rounded-full border px-3 py-1 text-[9px] font-medium uppercase tracking-wider ${border} ${muted}`}>
                          {project.displayTag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-[1.3rem] font-semibold leading-[1.12] tracking-[-0.03em] transition-colors group-hover:text-[var(--lgl-gold)] md:text-2xl">
                      {project.client}
                    </h3>
                    <p className={`mt-3 text-sm leading-[1.65] ${muted}`}>{project.description}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--lgl-gold)]">
                      {copy.exploreProject} <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className={`divide-y border-y ${border}`}>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const expanded = expandedIndex === index;
                return (
                  <motion.div key={project.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpandedIndex(expanded ? null : index)}
                      className="group flex w-full cursor-pointer flex-col gap-3 py-6 text-left sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <span className="text-xs tabular-nums text-[var(--lgl-gold)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-[var(--lgl-gold)] md:text-3xl">
                          {project.client}
                        </span>
                        {project.displayTag && (
                          <span className={`rounded-full border px-3 py-1 text-[9px] font-medium uppercase tracking-wider ${border} ${muted}`}>
                            {project.displayTag}
                          </span>
                        )}
                      </span>
                      <span className="flex items-center justify-between gap-6 pl-9 sm:justify-end sm:pl-0">
                        <span className={`text-[10px] font-semibold uppercase tracking-widest ${muted}`}>
                          {project.buyerTypeLabel}
                        </span>
                        <span className="text-xl text-[var(--lgl-gold)]" aria-hidden="true">
                          {expanded ? "−" : "+"}
                        </span>
                      </span>
                    </button>
                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className={`mb-6 rounded-xl border p-5 md:ml-12 md:p-6 ${border} bg-[var(--lgl-card)]`}>
                            <p className={`max-w-3xl text-sm leading-relaxed md:text-base ${muted}`}>
                              {project.description}
                            </p>
                            {project.approach && (
                              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--lgl-soft)]">
                                <strong className="font-semibold text-[var(--lgl-fg)]">{approachLabel}: </strong>
                                {project.approach}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="mt-5 cursor-pointer text-xs font-semibold uppercase tracking-widest text-[var(--lgl-gold)] hover:underline"
                            >
                              {copy.readDetails} ↗
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className={`rounded-2xl border border-dashed p-12 text-center ${border}`}>
            <p className="font-display text-xl">{copy.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveFilter(null);
              }}
              className="mt-3 cursor-pointer text-sm text-[var(--lgl-gold)] hover:underline"
            >
              {copy.clearFilters}
            </button>
          </div>
        )}
      </section>

      {/* ── Project Detail Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSelectedProject(null);
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className={`relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border bg-[var(--lgl-bg)] p-6 text-[var(--lgl-fg)] shadow-2xl md:p-9 ${border}`}
            >
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedProject(null)}
                aria-label={copy.closeDetails}
                className={`absolute right-5 top-5 z-20 cursor-pointer rounded-full border bg-[var(--lgl-bg)]/90 px-3 py-1 text-lg ${border} ${muted} hover:text-[var(--lgl-fg)]`}
              >
                ×
              </button>

              {selectedProject.video ? (
                <div className="mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--lgl-line)_16%,transparent)] bg-black">
                  <video
                    src={selectedProject.video}
                    poster={selectedProject.image}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : selectedProject.image ? (
                <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--lgl-line)_16%,transparent)] bg-[var(--lgl-bg-alt)]">
                  <Image
                    src={selectedProject.detailImage ?? selectedProject.image}
                    alt={selectedProject.client}
                    fill
                    sizes="(max-width: 768px) 92vw, 640px"
                    className="object-contain p-2"
                  />
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="label-eyebrow text-[var(--lgl-gold)]">{selectedProject.buyerTypeLabel}</span>
                {selectedProject.displayTag && (
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-wider ${border} ${muted}`}>
                    {selectedProject.displayTag}
                  </span>
                )}
              </div>

              <h2
                id="project-dialog-title"
                className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight md:text-4xl"
              >
                {selectedProject.client}
              </h2>

              <p className={`mt-5 max-w-xl text-base leading-relaxed ${muted}`}>{selectedProject.description}</p>

              {selectedProject.approach && (
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--lgl-soft)] md:text-base">
                  <strong className="font-semibold text-[var(--lgl-fg)]">{approachLabel}: </strong>
                  {selectedProject.approach}
                </p>
              )}

              {selectedProject.serviceSlugs.length > 0 && (
                <div className="mt-6">
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${muted}`}>
                    {relevantServicesLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.serviceSlugs.map((slug) => (
                      <Link
                        key={slug}
                        href={serviceHref(slug)}
                        onClick={() => setSelectedProject(null)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--lgl-gold)] hover:text-[var(--lgl-fg)] ${border} text-[var(--lgl-soft)]`}
                      >
                        {serviceLabelsBySlug.get(slug)} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className={`mt-8 border-t pt-6 ${border}`}>
                <Link
                  href={contactHref}
                  onClick={() => setSelectedProject(null)}
                  className="lgl-gold-cta inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-85"
                >
                  {discussSimilar} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
