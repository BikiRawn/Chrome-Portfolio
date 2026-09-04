import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDateRange } from "@/lib/utils";
import type { Experience } from "@/types/content";

export function ExperienceCard({ item }: { item: Experience }) {
  return (
    <Card as="article" className="p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-base font-semibold text-fg">
          {item.role}
          <span className="text-fg-faint"> · </span>
          {item.orgUrl ? (
            <a href={item.orgUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              {item.org}
            </a>
          ) : (
            <span>{item.org}</span>
          )}
        </h3>
        <p className="font-mono text-xs text-fg-faint">
          {formatDateRange(item.start, item.end)}
        </p>
      </div>
      <p className="mt-0.5 text-xs text-fg-faint">
        {item.location} · {item.employmentType}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{item.summary}</p>

      {item.achievements.length > 0 ? (
        <ul className="mt-3 space-y-1.5">
          {item.achievements.map((a) => (
            <li key={a} className="flex gap-2 text-sm text-fg-muted">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {a}
            </li>
          ))}
        </ul>
      ) : null}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {item.technologies.map((t) => (
          <li key={t}>
            <Badge tone="outline">{t}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
