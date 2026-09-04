import { cn } from "@/lib/utils";
import type { GroupedResults, SearchEntry } from "@/lib/search";

interface Props {
  id: string;
  groups: GroupedResults[];
  activeIndex: number;
  onSelect: (entry: SearchEntry) => void;
  onHover: (index: number) => void;
}

export function SearchSuggestions({ id, groups, activeIndex, onSelect, onHover }: Props) {
  let flatIndex = -1;

  return (
    <div
      id={id}
      role="listbox"
      className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-lg border border-border-strong bg-surface-1 py-2 shadow-pop"
    >
      {groups.length === 0 ? (
        <p className="px-4 py-3 text-sm text-fg-faint">No matches on this profile.</p>
      ) : (
        groups.map((group) => (
          <div key={group.group} className="py-1">
            <p className="px-4 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-fg-faint">
              {group.group}
            </p>
            {group.entries.map((entry) => {
              flatIndex += 1;
              const i = flatIndex;
              const active = i === activeIndex;
              return (
                <button
                  key={entry.id}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => onHover(i)}
                  onClick={() => onSelect(entry)}
                  className={cn(
                    "flex w-full flex-col items-start gap-0.5 px-4 py-2 text-left",
                    active ? "bg-surface-3" : "hover:bg-surface-2",
                  )}
                >
                  <span className="text-sm text-fg">{entry.title}</span>
                  {entry.subtitle ? (
                    <span className="line-clamp-1 text-xs text-fg-faint">
                      {entry.subtitle}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ))
      )}
    </div>
  );
}
