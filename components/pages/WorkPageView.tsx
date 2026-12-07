import { CaseStudyGrid } from "@/components/work/CaseStudyGrid";
import { Container } from "@/components/layout/Container";
import { accentTitle } from "@/components/ui/accentTitle";
import type { TranslationDictionary } from "@/lib/i18n/types";

export function WorkPageView({ dict }: { dict: TranslationDictionary }) {
  const copy = dict.workPage;
  return (
    <main className="min-h-screen bg-lgl-bg pb-16 pt-28 text-lgl-fg md:pb-24 md:pt-32 xl:pt-40 [&_:is(h1,h2,h3)]:[overflow-wrap:break-word]">
      <Container>
        <header className="mb-12 max-w-3xl md:mb-16">
          <p className="home-eyebrow" style={{ marginBottom: "1.25rem" }}>{copy.eyebrow}</p>
          <h1
            className="text-balance text-[clamp(2rem,4.8vw,3.75rem)] font-normal leading-[1.04] tracking-[-0.04em] text-lgl-fg"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            {accentTitle(copy.title)}
          </h1>
          <p className="mt-6 max-w-2xl border-l-2 border-lgl-gold/55 pl-5 text-base leading-[1.8] text-lgl-fg/75 md:text-lg">
            {copy.attribution}
          </p>
        </header>
        <CaseStudyGrid />
      </Container>
    </main>
  );
}
