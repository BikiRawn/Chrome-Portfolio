import { Camera, Mic, X } from "lucide-react";

/** Google-style search pill (visual reproduction step). */
export function SearchBar() {
  return (
    <div className="flex h-11 w-full min-w-0 items-center gap-2 rounded-full bg-[#4d5156] px-3 text-[#e8eaed] sm:h-[50px] sm:gap-3 sm:px-5">
      <input
        type="text"
        aria-label="Search"
        defaultValue="Ethan Carter"
        className="min-w-0 flex-1 rounded-none border-none bg-transparent text-[15px] leading-none outline-none ring-0 placeholder:text-[#9aa0a6] focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
      />

      <div className="flex shrink-0 items-center gap-2 text-[#9aa0a6] sm:gap-3">
        <button type="button" aria-label="Clear" className="hover:text-[#e8eaed]">
          <X className="h-[18px] w-[18px]" />
        </button>
        {/* Voice/image search only get room once the pill isn't this narrow. */}
        <span aria-hidden className="mx-0.5 hidden h-6 w-px bg-[#5f6368] sm:block" />
        <button
          type="button"
          aria-label="Search by voice"
          className="hidden hover:text-[#e8eaed] sm:block"
        >
          <Mic className="h-[18px] w-[18px]" />
        </button>
        <button
          type="button"
          aria-label="Search by image"
          className="hidden hover:text-[#e8eaed] sm:block"
        >
          <Camera className="h-[18px] w-[18px]" />
        </button>
      </div>
    </div>
  );
}
