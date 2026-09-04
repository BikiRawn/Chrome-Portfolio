import type { ReactNode } from "react";

/** Compact knowledge-panel fact card: label, large value, small sub-line. */
export function InfoCard({
  title,
  value,
  sub,
  action,
}: {
  title: string;
  value: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-[#303134] p-3.5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] text-[#9aa0a6]">{title}</p>
        {action}
      </div>
      <p className="mt-2.5 text-[18px] font-medium leading-tight text-[#e8eaed]">{value}</p>
      {sub ? <p className="mt-1 text-[12px] text-[#9aa0a6]">{sub}</p> : null}
    </div>
  );
}
