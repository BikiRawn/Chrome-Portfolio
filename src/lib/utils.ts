import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names, resolving Tailwind conflicts. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

/** "Mar 2024" from an ISO date string. */
export function formatMonth(iso: string): string {
  return MONTH_FORMAT.format(new Date(iso));
}

/** "Mar 2024 — Present" from a start and optional end. */
export function formatDateRange(start: string, end: string | null): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

const YEAR_FORMAT = new Intl.DateTimeFormat("en-US", { year: "numeric" });

export function formatYear(iso: string): string {
  return YEAR_FORMAT.format(new Date(iso));
}
