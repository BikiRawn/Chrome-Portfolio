import { ArrowUpRight, Award, Rocket, GitBranch, Flag, FileText, BadgeCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { formatMonth } from "@/lib/utils";
import type { Achievement, AchievementType } from "@/types/content";

const ICON: Record<AchievementType, LucideIcon> = {
  launch: Rocket,
  certification: BadgeCheck,
  award: Award,
  milestone: Flag,
  publication: FileText,
  "open-source": GitBranch,
};

export function AchievementsSection({ items }: { items: Achievement[] }) {
  return (
    <Section
      id="achievements"
      kicker="Track record"
      title="Achievements"
      description="Launches, milestones, and contributions."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = ICON[item.type];
          return (
            <li key={item.id}>
              <Card as="article" className="flex h-full gap-3 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-surface-3 text-fg-muted">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.title} (external)`}>
                        <ArrowUpRight className="h-3.5 w-3.5 text-fg-faint" />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                    {item.description}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-fg-faint">
                    {formatMonth(item.date)}
                    {item.issuer ? ` · ${item.issuer}` : ""}
                  </p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
