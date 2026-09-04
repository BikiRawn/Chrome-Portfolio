import { MoreVertical } from "lucide-react";

/** Favicon + source name + breadcrumb URL + overflow menu (top line of a result). */
export function SearchSource({ source, url }: { source: string; url: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#3c4043] text-[11px] font-medium text-[#e8eaed]">
        {source.charAt(0)}
      </span>

      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate text-[13px] text-[#e8eaed]">{source}</p>
        <p className="truncate text-[12px] text-[#9aa0a6]">{url}</p>
      </div>

      <button
        type="button"
        aria-label="About this result"
        className="shrink-0 text-[#9aa0a6] hover:text-[#e8eaed]"
      >
        <MoreVertical className="h-4 w-4" />
      </button>
    </div>
  );
}
