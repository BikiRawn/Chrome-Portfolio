/**
 * Lightweight in-memory search index.
 *
 * Tier 1 (current): builds a flat list of entries from local content and does
 * token-prefix matching with simple ranking. The public API (`buildSearchIndex`,
 * `queryIndex`) is intentionally stable so it can later be backed by a real
 * search service or a `/search` results page without changing callers.
 */
import {
  getExperience,
  getFaq,
  getProjects,
  getSkillGroups,
} from "@/lib/content";

export type SearchGroup = "Sections" | "Projects" | "Skills" | "Questions" | "Pages";

export interface SearchEntry {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle?: string;
  /** In-page anchor (e.g. "#projects") or route (e.g. "/mono"). */
  href: string;
  /** Lowercased keyword haystack. */
  keywords: string;
}

const STATIC_SECTIONS: Omit<SearchEntry, "keywords">[] = [
  { id: "sec-about", group: "Sections", title: "About", subtitle: "Professional overview", href: "#about" },
  { id: "sec-projects", group: "Sections", title: "Projects", subtitle: "Selected work", href: "#projects" },
  { id: "sec-experience", group: "Sections", title: "Experience", subtitle: "Professional history", href: "#experience" },
  { id: "sec-skills", group: "Sections", title: "Skills", subtitle: "Technical capabilities", href: "#skills" },
  { id: "sec-achievements", group: "Sections", title: "Achievements", subtitle: "Milestones and launches", href: "#achievements" },
  { id: "sec-faq", group: "Sections", title: "People also ask", subtitle: "Common questions", href: "#faq" },
  { id: "sec-presence", group: "Sections", title: "Online presence", subtitle: "Profiles and channels", href: "#presence" },
];

const STATIC_PAGES: Omit<SearchEntry, "keywords">[] = [
  { id: "page-projects", group: "Pages", title: "All projects", href: "/projects" },
  { id: "page-mono", group: "Pages", title: "mono", subtitle: "The technology venture", href: "/mono" },
  { id: "page-resume", group: "Pages", title: "Résumé", href: "/resume" },
  { id: "page-contact", group: "Pages", title: "Contact", href: "/contact" },
];

function withKeywords(
  entry: Omit<SearchEntry, "keywords">,
  extra: string[] = [],
): SearchEntry {
  return {
    ...entry,
    keywords: [entry.title, entry.subtitle ?? "", ...extra].join(" ").toLowerCase(),
  };
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const s of STATIC_SECTIONS) entries.push(withKeywords(s));
  for (const p of STATIC_PAGES) entries.push(withKeywords(p));

  for (const project of getProjects()) {
    entries.push(
      withKeywords(
        {
          id: `project-${project.id}`,
          group: "Projects",
          title: project.name,
          subtitle: project.summary,
          href: `/projects/${project.slug}`,
        },
        [project.category, project.status, ...project.technologies],
      ),
    );
  }

  for (const group of getSkillGroups()) {
    for (const skill of group.skills) {
      entries.push(
        withKeywords({
          id: `skill-${group.id}-${skill.name}`,
          group: "Skills",
          title: skill.name,
          subtitle: group.label,
          href: "#skills",
        }),
      );
    }
  }

  for (const role of getExperience()) {
    entries.push(
      withKeywords(
        {
          id: `exp-${role.id}`,
          group: "Sections",
          title: `${role.role}, ${role.org}`,
          subtitle: "Experience",
          href: "#experience",
        },
        role.technologies,
      ),
    );
  }

  for (const item of getFaq()) {
    entries.push(
      withKeywords({
        id: `faq-${item.id}`,
        group: "Questions",
        title: item.question,
        subtitle: "People also ask",
        href: "#faq",
      }),
    );
  }

  return entries;
}

const GROUP_ORDER: SearchGroup[] = [
  "Sections",
  "Projects",
  "Skills",
  "Questions",
  "Pages",
];

export interface GroupedResults {
  group: SearchGroup;
  entries: SearchEntry[];
}

export function queryIndex(
  index: SearchEntry[],
  rawQuery: string,
  limit = 8,
): GroupedResults[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/);

  const scored = index
    .map((entry) => {
      let score = 0;
      for (const token of tokens) {
        const at = entry.keywords.indexOf(token);
        if (at === -1) return null;
        score += at === 0 ? 3 : 1;
        if (entry.title.toLowerCase().startsWith(token)) score += 4;
      }
      return { entry, score };
    })
    .filter((x): x is { entry: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.entry);

  return GROUP_ORDER.map((group) => ({
    group,
    entries: scored.filter((e) => e.group === group),
  })).filter((g) => g.entries.length > 0);
}
