import { Container } from "@/components/ui/Container";
import { ProjectShowcaseSection } from "@/components/showcase/ProjectShowcaseSection";
import { CommonQuestions } from "@/components/search/CommonQuestions";
import { AboutSection } from "@/components/about/AboutSection";
import { SearchResult } from "@/components/search-results/SearchResult";
import { RelatedProfiles } from "@/components/search-results/RelatedProfiles";
import { searchResults } from "@/data/portfolio";

/**
 * Google-result-style body: a two-column layout under a thin divider.
 *   left  (~65%): Projects row → organic results, interleaved with Common
 *                 questions (GitHub result, then questions, then the
 *                 remaining results) — one continuous flow, all in a single
 *                 grid row
 *   right (~35%): About + facts table + "Related profiles", stacked as one
 *                 continuous sidebar
 *
 * Both columns live in ONE grid so the left column's own content determines
 * where it ends — it previously lived in two stacked grids (this one, then a
 * second "SearchResultsSection" below), and because the sidebar column was
 * taller than the left column, the second grid started at the *sidebar's*
 * bottom, leaving a gap under "Common questions" before the remaining results.
 *
 * No outer card — this reads as continuous search-result content.
 */
export function KnowledgeResultSection() {
  const [featuredResult, ...remainingResults] = searchResults;

  return (
    <section aria-label="Overview" className="bg-[#1f1f1f]">
      <Container className="pb-14">
        {/*
          The divider lives on this plain inner div, not on Container itself —
          a border on Container's own box draws at its *outer* (padded) edge,
          while every child here renders *inset* by that same padding. Putting
          it here keeps the line flush with the actual content edges.
        */}
        <div className="border-t border-[#3c4043] pt-6">
          <div className="grid gap-8 lg:grid-cols-[1.85fr_1fr] lg:gap-10">
            {/*
              Left column — order-1 (normal position) above 768px; pushed to
              order-2 (after About) at 768px and below, per the mobile reading
              order requested for that breakpoint specifically.
            */}
            <div className="order-1 min-w-0 space-y-10 max-[768px]:order-2">
              <ProjectShowcaseSection />
              {featuredResult ? <SearchResult result={featuredResult} /> : null}
              <CommonQuestions />
              <div className="space-y-7">
                {remainingResults.map((result) => (
                  <SearchResult key={result.id} result={result} />
                ))}
              </div>
            </div>

            {/* Right column — mirrors the left column's order swap. */}
            <div className="order-2 min-w-0 space-y-10 max-[768px]:order-1 lg:border-l lg:border-[#3c4043] lg:pl-6">
              <AboutSection />
              <RelatedProfiles />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
