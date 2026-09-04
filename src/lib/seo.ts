import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/lib/site";
import {
  getFaq,
  getProfile,
  getProjects,
  getSkillGroups,
  getSocialLinks,
} from "@/lib/content";

interface PageMetaInput {
  title?: string;
  description?: string;
  path?: string;
}

/** Build per-route metadata with consistent OG/Twitter/canonical defaults. */
export function pageMetadata({
  title,
  description = SITE.description,
  path = "/",
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const resolvedTitle = title ? `${title} · ${SITE.name}` : SITE.title;

  return {
    title: title ?? SITE.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: resolvedTitle,
      description,
      url,
      locale: SITE.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      creator: SITE.authorHandleX,
    },
  };
}

type JsonLd = Record<string, unknown>;

export function personJsonLd(): JsonLd {
  const profile = getProfile();
  const social = getSocialLinks();
  const skills = getSkillGroups().flatMap((g) => g.skills.map((s) => s.name));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.tagline,
    url: SITE.url,
    image: absoluteUrl(profile.avatar.src),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Austin",
      addressRegion: "TX",
      addressCountry: "US",
    },
    knowsAbout: skills,
    sameAs: social
      .filter((s) => s.url.startsWith("http"))
      .map((s) => s.url),
    worksFor: {
      "@type": "Organization",
      name: "mono",
      url: absoluteUrl("/mono"),
    },
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getFaq().map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.join(" "),
      },
    })),
  };
}

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "mono",
    url: absoluteUrl("/mono"),
    founder: { "@type": "Person", name: getProfile().name, url: SITE.url },
    foundingDate: "2025",
    description:
      `mono is an early-stage technology venture founded by ${getProfile().name}.`,
  };
}

export function projectJsonLd(slug: string): JsonLd | null {
  const project = getProjects().find((p) => p.slug === slug);
  if (!project) return null;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.summary,
    codeRepository: project.links.find((l) => l.kind === "repo")?.href,
    programmingLanguage: project.technologies,
    author: { "@type": "Person", name: getProfile().name, url: SITE.url },
    dateCreated: String(project.year),
    url: absoluteUrl(`/projects/${project.slug}`),
  };
}
