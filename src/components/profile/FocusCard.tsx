import { Cloud, Code2, Sparkles } from "lucide-react";
import { focusAreas } from "@/data/portfolio";

const FOCUS_ICONS = [Code2, Cloud, Sparkles];

/** Compact "Focus" knowledge card: areas of work + small circular indicators. */
export function FocusCard() {
  return (
    <div className="rounded-2xl bg-[#303134] p-3.5">
      <p className="text-[13px] text-[#9aa0a6]">Focus</p>

      <p className="mt-2 text-[13px] leading-snug text-[#e8eaed]">
        {focusAreas[0]}, {focusAreas[1]},
        <br />
        {focusAreas[2]}
      </p>

      <div className="mt-2.5 flex items-center gap-1.5">
        {focusAreas.map((area, i) => {
          const Icon = FOCUS_ICONS[i] ?? Code2;
          return (
            <span
              key={area}
              className="grid h-9 w-9 place-items-center rounded-full bg-[#3c4043] text-[#9aa0a6]"
              title={area}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </span>
          );
        })}
      </div>
    </div>
  );
}
