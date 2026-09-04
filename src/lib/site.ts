/** Static site-wide constants. */
export const SITE = {
  name: "Ethan Carter",
  shortName: "Ethan Carter",
  title: "Ethan Carter | Software Engineer",
  description:
    "Ethan Carter is a software engineer in Austin, Texas building complete software systems — frontend, backend, databases, APIs, cloud, and AI. Founder of Northstar Labs.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ethancarter.dev").replace(/\/$/, ""),
  locale: "en_US",
  authorHandleX: "@ethancarter",
  /** Initial shown in the header mark. */
  monogram: "E",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
