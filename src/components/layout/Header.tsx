import { Outfit } from "next/font/google";
import { LayoutGrid, Share2 } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { SearchNavigation } from "./SearchNavigation";

// Scoped to just the "Google" wordmark — the rest of the site stays on the
// Inter/JetBrains Mono pair set up in the root layout.
const outfit = Outfit({ subsets: ["latin"], weight: ["500"], display: "swap" });

/**
 * Google-Search-style header (visual reproduction step).
 *
 * Two rows:
 *   1. "Google" wordmark · search pill · top-right controls
 *   2. results sub-navigation, left-aligned under the search pill
 *
 * Colours/geometry are pinned to the reference screenshot on desktop (this
 * was built as a pixel-match task); below `sm` the fixed pixel widths that
 * made sense at 1440px (wordmark column, icon cluster, nav indent) no longer
 * fit a phone-width viewport at all, so those specific values collapse to
 * responsive/hidden alternatives instead of forcing horizontal overflow.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#1f1f1f] border-b border-[#3c4043]">
      <div className="mx-auto max-w-[1440px] px-3 pt-4 sm:px-6 sm:pt-7">
        <div className="flex items-start gap-3 sm:gap-12">
          {/* Wordmark — vertically centred against the search row */}
          <div className="flex h-9 shrink-0 items-center sm:h-11">
            <div className="pr-1 sm:w-[85px] sm:pr-5">
              <span
                className={`${outfit.className} text-[20px] font-medium leading-none tracking-[-0.5px] text-[#e8eaed] sm:text-[28px]`}
              >
                Google
              </span>
            </div>
          </div>

          {/* Search row: search bar + top-right controls */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 sm:gap-6">
              <div className="w-full min-w-0 sm:max-w-[860px]">
                <SearchBar />
              </div>

              <div className="ml-auto flex shrink-0 items-center gap-2 text-[#9aa0a6] sm:gap-4">
                {/* Share/apps only have room once the row isn't this cramped. */}
                <button
                  type="button"
                  aria-label="Share"
                  className="hidden hover:text-[#e8eaed] sm:block"
                >
                  <Share2 className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Google apps"
                  className="hidden hover:text-[#e8eaed] sm:block"
                >
                  <LayoutGrid className="h-5 w-5" />
                </button>
                <span
                  aria-label="Account"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e0218a] text-xs font-medium text-white sm:h-8 sm:w-8 sm:text-sm"
                >
                  EC
                </span>
              </div>
            </div>
          </div>
        </div>

        {/*
          The nav row is a full-width sibling of the flex row above, not
          nested inside its indented search column — otherwise its border-b
          could only ever span that column's width, short of both the left
          edge (under "Google") and the true right edge. This wrapper carries
          NO padding of its own: a border always draws at an element's own
          outer edge regardless of its padding, so the visual indent that
          aligns the nav items under the search bar is applied as padding on
          `<nav>` itself in SearchNavigation (and only at `sm:` — the
          wordmark column it's matching doesn't have a fixed width below
          that breakpoint).
        */}
        <div className="mt-3 sm:mt-5">
          <SearchNavigation />
        </div>
      </div>
    </header>
  );
}
