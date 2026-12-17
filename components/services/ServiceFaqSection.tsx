"use client";

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/ui/Section";
import { accentTitle } from "@/components/ui/accentTitle";

export interface FaqItem {
  question: string;
  answer: string;
}

interface ServiceFaqSectionProps {
  eyebrow: string;
  title: string;
  items: readonly FaqItem[];
  contactHref: string;
  background?: string;
}

export function ServiceFaqSection({
  eyebrow,
  title,
  items,
  contactHref,
  background = "var(--lgl-bg)",
}: ServiceFaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <Section
      theme="light"
      className="border-b border-lgl-fg/10 py-12 md:py-18"
      style={{ background }}
    >
      <Container>
        <div className="max-w-3xl">
          <p className="home-eyebrow">{eyebrow}</p>
          <h2
            className="mt-4 text-[clamp(1.6rem,3vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.035em] text-lgl-fg"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            {accentTitle(title)}
          </h2>
        </div>

        <div className="mt-8 divide-y divide-lgl-fg/12 border-y border-lgl-fg/12">
          {items.map((item, index) => (
            <details key={item.question} open={index === 0} className="group py-5 md:py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold leading-snug text-lgl-fg transition-colors hover:text-lgl-gold md:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-lgl-gold/40 text-sm font-medium text-lgl-gold transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl pr-8 text-[0.95rem] leading-[1.75] text-lgl-fg/75 md:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-sm text-lgl-fg/75">
          Have a specific brief in mind?{" "}
          <Link
            href={contactHref}
            className="font-semibold text-lgl-gold underline decoration-lgl-gold/50 underline-offset-4 hover:decoration-lgl-gold"
          >
            Discuss your business challenge →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
