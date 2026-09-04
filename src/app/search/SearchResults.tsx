"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { buildSearchIndex, queryIndex } from "@/lib/search";

/** Tier-2 results page. Same index as the header search, rendered as a list. */
export function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const index = useMemo(() => buildSearchIndex(), []);
  const groups = useMemo(() => queryIndex(index, q, 40), [index, q]);

  if (!q.trim()) {
    return <p className="text-sm text-fg-muted">Type a query in the search bar above.</p>;
  }

  const total = groups.reduce((n, g) => n + g.entries.length, 0);

  return (
    <div className="space-y-8">
      <p className="text-sm text-fg-faint">
        {total} result{total === 1 ? "" : "s"} for <span className="text-fg">“{q}”</span>
      </p>
      {groups.map((group) => (
        <section key={group.group}>
          <h2 className="mb-2 text-xs font-medium uppercase tracking-wider text-fg-faint">
            {group.group}
          </h2>
          <ul className="space-y-4">
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <Link href={entry.href} className="text-base text-accent hover:underline">
                  {entry.title}
                </Link>
                {entry.subtitle ? (
                  <p className="text-sm text-fg-muted">{entry.subtitle}</p>
                ) : null}
                <p className="font-mono text-xs text-fg-faint">{entry.href}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
