import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The single centered content wrapper for every main section (profile,
 * movies/about, search results, footer). One box, symmetric margins — no
 * per-section nested width, no one-sided padding. See `max-w-content` in
 * tailwind.config.ts for the actual width value.
 */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-content px-4 sm:px-[145px]", className)}>
      {children}
    </div>
  );
}
