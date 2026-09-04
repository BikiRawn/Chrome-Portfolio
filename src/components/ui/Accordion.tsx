"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string[];
}

/**
 * Accessible disclosure list. Native <button> toggles, aria-expanded/aria-controls
 * wired, keyboard support comes for free from real buttons.
 */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const base = useId();

  return (
    <div className="divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface-1">
      {items.map((item) => {
        const open = openId === item.id;
        const btnId = `${base}-${item.id}-btn`;
        const panelId = `${base}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium text-fg hover:bg-surface-2 sm:px-5"
              >
                {item.question}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "h-4 w-4 shrink-0 text-fg-faint transition-transform",
                    open && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!open}
              className="space-y-3 px-4 pb-5 text-sm leading-relaxed text-fg-muted sm:px-5"
            >
              {item.answer.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
