import { Section } from "@/components/ui/Section";
import { SocialLinks } from "./SocialLinks";
import type { SocialLink } from "@/types/content";

export function PresenceSection({ links }: { links: SocialLink[] }) {
  return (
    <Section
      id="presence"
      kicker="Elsewhere"
      title="Online presence"
      description="Profiles and channels to follow or verify the work."
    >
      <SocialLinks links={links} />
    </Section>
  );
}
