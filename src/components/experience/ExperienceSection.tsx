import { Section } from "@/components/ui/Section";
import { ExperienceCard } from "./ExperienceCard";
import type { Experience } from "@/types/content";

export function ExperienceSection({ items }: { items: Experience[] }) {
  return (
    <Section
      id="experience"
      kicker="History"
      title="Experience"
      description="Roles and the systems built in each."
    >
      <div className="space-y-4">
        {items.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </Section>
  );
}
