import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { SkillsSection } from "@/components/skills/SkillsSection";
import {
  getExperience,
  getProfile,
  getSkillGroups,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Résumé",
  description: `Résumé of ${SITE.name} — software engineer building complete systems.`,
  path: "/resume",
});

export default function ResumePage() {
  const profile = getProfile();

  return (
    <Container className="py-8 sm:py-12">
      <PageIntro
        crumbs={[{ label: SITE.name, href: "/" }, { label: "Résumé" }]}
        title="Résumé"
        description={profile.tagline}
      >
        {/* Replace the href with the real PDF placed at /public/resume/. */}
        <ButtonLink
          href="/resume/ethan-carter-resume.pdf"
          target="_blank"
          size="sm"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </ButtonLink>
      </PageIntro>

      <div className="mt-10 space-y-12">
        <section aria-labelledby="exp-heading">
          <h2 id="exp-heading" className="text-xl font-semibold">
            Experience
          </h2>
          <div className="mt-4 space-y-4">
            {getExperience().map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <SkillsSection groups={getSkillGroups()} />
      </div>
    </Container>
  );
}
