import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { SkillGroup, SkillLevel } from "@/types/content";

const LEVEL_STYLE: Record<SkillLevel, string> = {
  core: "bg-accent/15 text-accent",
  working: "bg-surface-3 text-fg",
  familiar: "border border-border-subtle text-fg-faint",
};

const LEVEL_LABEL: Record<SkillLevel, string> = {
  core: "Core",
  working: "Working",
  familiar: "Familiar",
};

export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section
      id="skills"
      kicker="Capabilities"
      title="Skills"
      description="Grouped by layer of the stack. Level reflects depth of hands-on use."
    >
      <div className="mb-4 flex flex-wrap gap-3 text-xs text-fg-faint">
        {(["core", "working", "familiar"] as SkillLevel[]).map((lvl) => (
          <span key={lvl} className="inline-flex items-center gap-1.5">
            <span className={cn("rounded-pill px-1.5 py-0.5 text-[10px]", LEVEL_STYLE[lvl])}>
              {LEVEL_LABEL[lvl]}
            </span>
          </span>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <Card key={group.id} className="p-4">
            <h3 className="text-sm font-semibold text-fg">{group.label}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <span
                    className={cn(
                      "inline-flex rounded-pill px-2.5 py-0.5 text-xs font-medium",
                      LEVEL_STYLE[skill.level],
                    )}
                    title={`${LEVEL_LABEL[skill.level]}${skill.note ? ` — ${skill.note}` : ""}`}
                  >
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
