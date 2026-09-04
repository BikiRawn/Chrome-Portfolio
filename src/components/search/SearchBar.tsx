"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  buildSearchIndex,
  queryIndex,
  type SearchEntry,
} from "@/lib/search";
import { SearchSuggestions } from "./SearchSuggestions";

const SUGGESTED = ["projects", "experience", "skills", "mono", "AI"];

interface SearchBarProps {
  /** "header" is compact; "hero" is the large landing input. */
  variant?: "header" | "hero";
  className?: string;
}

export function SearchBar({ variant = "header", className }: SearchBarProps) {
  const router = useRouter();
  const index = useMemo(() => buildSearchIndex(), []);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const groups = useMemo(() => queryIndex(index, query), [index, query]);
  const flat = useMemo(() => groups.flatMap((g) => g.entries), [groups]);

  // Global shortcut: "/" or Cmd/Ctrl+K focuses search.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const isShortcut =
        e.key === "/" ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k");
      if (!isShortcut) return;
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
      e.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close on outside click.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function go(entry: SearchEntry | undefined) {
    if (!entry) {
      if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      return;
    }
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();

    if (entry.href.startsWith("#")) {
      const el = document.getElementById(entry.href.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("search-flash");
        window.setTimeout(() => el.classList.remove("search-flash"), 1600);
      } else {
        router.push(`/${entry.href}`);
      }
    } else {
      router.push(entry.href);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, flat.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(activeIndex >= 0 ? flat[activeIndex] : flat[0]);
    } else if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  const showPanel = open && query.trim().length > 0;
  const listboxId = "search-suggestions";

  return (
    <div
      ref={rootRef}
      className={cn("relative w-full", variant === "hero" ? "max-w-xl" : "max-w-md", className)}
    >
      <div
        className={cn(
          "flex items-center gap-3 rounded-pill border bg-surface-2 transition-colors",
          "border-border-subtle focus-within:border-border-strong",
          variant === "hero" ? "px-5 py-3" : "px-4 py-2",
        )}
      >
        <Search className="h-4 w-4 shrink-0 text-fg-faint" aria-hidden />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
          }
          placeholder="Search this profile — projects, skills, mono…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-faint"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="text-fg-faint hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <kbd className="hidden rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-faint sm:block">
            /
          </kbd>
        )}
      </div>

      {open && !query.trim() && variant === "hero" ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTED.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setQuery(s);
                inputRef.current?.focus();
              }}
              className="rounded-pill border border-border-subtle px-3 py-1 text-xs text-fg-muted hover:border-border-strong hover:text-fg"
            >
              {s}
            </button>
          ))}
        </div>
      ) : null}

      {showPanel ? (
        <SearchSuggestions
          id={listboxId}
          groups={groups}
          activeIndex={activeIndex}
          onSelect={go}
          onHover={setActiveIndex}
        />
      ) : null}
    </div>
  );
}
