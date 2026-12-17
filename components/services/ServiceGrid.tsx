"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckIcon, ChipIcon, DiamondIcon, FilmIcon, HandshakeIcon, TrendIcon } from "@/components/ui/Icons";
import { stripStop } from "@/components/ui/accentTitle";
import { useI18n } from "@/lib/i18n/context";
import { servicePillars } from "@/lib/service-pillars";

const serviceIcons = [DiamondIcon, FilmIcon, TrendIcon, HandshakeIcon, ChipIcon];

export function ServiceGrid() {
  const { dict, locale } = useI18n();
  const { services, capabilitiesLabel, outcomeLabel } = dict.servicesPage.capabilities;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="about-service-grid grid gap-6 md:grid-cols-2"
    >
      {services.map((service, index) => {
        const IconComponent = serviceIcons[index % serviceIcons.length];
        // An odd last card spans both columns so the two-column grid has no gap
        const spanFull = index === services.length - 1 && services.length % 2 === 1;
        return (
          <motion.div
            key={service.title}
            variants={cardVariants}
            className={`${spanFull ? "md:col-span-2 " : ""}group flex h-full flex-col rounded-3xl border border-theme bg-theme-card p-6 md:p-8 transition-all duration-300 hover:border-theme-hover shadow-[0_4px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.05)]`}
            style={{ willChange: "transform, opacity" }}
          >
            <div className="grid content-start">
              <div className="flex items-center justify-between">
                <span className="lgl-icon-badge h-12 w-12 md:h-14 md:w-14">
                  <IconComponent size={24} />
                </span>
                <span className="text-sm font-semibold tracking-[0.08em] text-theme-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className="mt-6 text-xl md:text-2xl font-bold tracking-tight text-[var(--theme-fg)]"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              >
                {locale === "en" && servicePillars[index] ? (
                  <Link
                    href={`/services/${servicePillars[index].slug}`}
                    className="text-inherit no-underline transition-colors hover:text-lgl-gold"
                  >
                    {stripStop(service.title)}
                  </Link>
                ) : (
                  stripStop(service.title)
                )}
              </h3>

              {service.tagline && (
                <p className="mt-2 text-base font-medium italic leading-relaxed text-lgl-gold">
                  {service.tagline}
                </p>
              )}

              <p className="mt-4 text-[0.9375rem] leading-relaxed text-theme-muted">
                {service.description}
              </p>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.1em] text-theme-subtle">
                {capabilitiesLabel}
              </p>
              <ul className={spanFull ? "mt-3 grid gap-2.5 md:grid-cols-2 md:gap-x-8" : "mt-3 space-y-2.5"}>
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-theme-muted/90">
                    <CheckIcon size={14} strokeWidth={2} className="shrink-0 text-lgl-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {service.outcome && (
              <p className="mt-auto border-t border-theme pt-5 text-sm leading-relaxed text-theme-muted">
                <span className="font-semibold text-[var(--theme-fg)]">{outcomeLabel} </span>
                {service.outcome}
              </p>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
