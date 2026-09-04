import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { SearchResults } from "./SearchResults";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Search", path: "/search" }),
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <Container className="py-8 sm:py-12">
      <PageIntro
        crumbs={[{ label: SITE.name, href: "/" }, { label: "Search" }]}
        title="Search"
        description="Results from across this knowledge profile."
      />
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-fg-muted">Loading…</p>}>
          <SearchResults />
        </Suspense>
      </div>
    </Container>
  );
}
