"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { QuestionItem } from "@/data/portfolio";

/**
 * One "Common questions" row. Accessible disclosure: real button, aria-expanded,
 * aria-controls. Answer expands with a restrained grid-rows transition.
 */
export function QuestionAccordion({ item }: { item: QuestionItem }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelId = `${id}-panel`;
  const btnId = `${id}-btn`;

  return (
    <div className="border-b border-[#3c4043]">
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-[14px] text-[#e8eaed]"
        >
          <span>{item.question}</span>
          <span
            className={cn(
              "grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#303134] text-[#9aa0a6] transition-transform",
              open && "rotate-180",
            )}
          >
            <ChevronDown className="h-4 w-4" aria-hidden />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        aria-hidden={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-[13px] leading-relaxed text-[#9aa0a6]">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}
