import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import type { ExploreItem } from "@/types/content";

/** "People also search for" analogue — jump-off points to explore the work. */
export function ExploreSection({ items }: { items: ExploreItem[] }) {
  return (
    <Section
      id="explore"
      kicker="Keep exploring"
      title="Related"
      description="Other ways to explore and verify this work."
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const external = item.kind === "external";
          const Wrapper = external ? "a" : Link;
          return (
            <li key={item.id}>
              <Card interactive className="h-full">
                <Wrapper
                  href={item.href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex h-full flex-col gap-1 p-4"
                >
                  <span className="flex items-center gap-1 text-sm font-semibold text-fg">
                    {item.label}
                    {external ? <ArrowUpRight className="h-3.5 w-3.5 text-fg-faint" /> : null}
                  </span>
                  <span className="text-xs text-fg-muted">{item.description}</span>
                </Wrapper>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
