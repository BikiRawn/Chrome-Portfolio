import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

const SUGGESTIONS = [
  { href: "/", label: "Knowledge profile" },
  { href: "/projects", label: "Projects" },
  { href: "/mono", label: "mono" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <Container className="py-20 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-faint">
        No results
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-fg-muted">
        The address may be outdated. Try one of these instead:
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="rounded-pill border border-border-subtle px-3 py-1.5 text-sm text-fg-muted hover:border-border-strong hover:text-fg"
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <ButtonLink href="/">Back to profile</ButtonLink>
      </div>
    </Container>
  );
}
