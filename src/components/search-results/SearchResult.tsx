"use client";

import { useId, useState } from "react";
import { BadgeCheck } from "lucide-react";
import { SearchSource } from "./SearchSource";
import { SearchResultThumbnail } from "./SearchResultThumbnail";
import type { SearchResultItem } from "@/data/portfolio";

/** A single organic search result: source line, title, description, optional thumbnail. */
export function SearchResult({ result }: { result: SearchResultItem }) {
  const [expanded, setExpanded] = useState(false);
  const descId = useId();
  const canExpand = Boolean(result.expandable && result.expandedDescription);

  return (
    <article className="flex items-start gap-6">
      <div className="min-w-0 flex-1">
        <SearchSource source={result.source} url={result.url} />

        <h3 className="mt-1.5 flex items-center gap-1.5">
          <a
            href="#"
            className="text-[20px] leading-snug text-[#a3c9ff] hover:underline"
          >
            {result.title}
          </a>
          {result.verified ? (
            <BadgeCheck className="h-4 w-4 shrink-0 text-[#8ab4f8]" aria-label="Verified source" />
          ) : null}
        </h3>

        <p id={descId} className="mt-1 text-[14px] leading-normal text-[#bdc1c6]">
          {expanded && canExpand ? result.expandedDescription : result.description}
          {canExpand ? (
            <>
              {" "}
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={descId}
                onClick={() => setExpanded((v) => !v)}
                className="text-[#bdc1c6] underline hover:text-[#e8eaed]"
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            </>
          ) : null}
        </p>
      </div>

      {result.image ? (
        <SearchResultThumbnail src={result.image} alt={`${result.source} result thumbnail`} />
      ) : null}
    </article>
  );
}
