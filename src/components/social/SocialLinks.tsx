import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { SocialIcon } from "./SocialIcon";
import type { SocialLink } from "@/types/content";

export function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {links.map((link) => {
        const external = link.url.startsWith("http");
        const Wrapper = external ? "a" : Link;
        return (
          <li key={link.id}>
            <Card interactive className="h-full">
              <Wrapper
                href={link.url}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex items-center gap-3 p-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-surface-3 text-fg-muted">
                  <SocialIcon platform={link.platform} className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-fg">{link.label}</span>
                  {link.handle ? (
                    <span className="block truncate font-mono text-xs text-fg-faint">
                      {link.handle}
                    </span>
                  ) : null}
                </span>
              </Wrapper>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
