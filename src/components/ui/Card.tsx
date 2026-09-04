import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Adds hover elevation + accent border; use for linked/interactive cards. */
  interactive?: boolean;
}

/** Base surface: layered background, hairline border, large radius. */
export function Card({ as: Tag = "div", children, className, interactive }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-lg border border-border-subtle bg-surface-1",
        interactive &&
          "transition-colors transition-shadow hover:border-border-strong hover:shadow-pop",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
