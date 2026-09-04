import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  active?: boolean;
  caret?: boolean;
}

const ITEMS: NavItem[] = [
  { label: "AI Mode" },
  { label: "All", active: true },
  { label: "Images" },
  { label: "News" },
  { label: "Videos" },
  { label: "Shopping" },
  { label: "Short videos" },
  { label: "More", caret: true },
  { label: "Tools", caret: true },
];

/** Google-style results sub-navigation (visual reproduction step). */
export function SearchNavigation() {
  return (
    <nav
      aria-label="Search filters"
      // sm:pl-[150px] matches the header's wordmark-column width so the items
      // stay aligned under the search bar above — only at `sm:` and up, since
      // that column collapses to an auto width below the breakpoint.
      className="no-scrollbar -mb-px flex w-full items-stretch gap-4 overflow-x-auto border-b border-[#3c4043] pl-3 text-[13px] font-[500] sm:gap-5 sm:pl-[150px] sm:text-[14px]"
    >
      {ITEMS.map((item) => (
        <button
          key={item.label}
          type="button"
          className={cn(
            "relative flex shrink-0 items-center gap-1 whitespace-nowrap pb-2.5 pt-1 transition-colors",
            item.active
              ? "text-[#e8eaed] after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-t after:bg-[#e8eaed]"
              : "text-[#9aa0a6] hover:text-[#e8eaed]",
          )}
        >
          {item.label}
          {item.caret ? <ChevronDown className="h-3.5 w-3.5" aria-hidden /> : null}
        </button>
      ))}
    </nav>
  );
}
