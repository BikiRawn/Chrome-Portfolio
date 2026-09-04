import Image from "next/image";
import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { venture } from "@/data/portfolio";

/** Wider venture card under the fact cards: label, name, description, thumbnail, status. */
export function VentureCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-stretch justify-between gap-3 rounded-2xl bg-[#303134] p-3.5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col">
        <p className="flex items-center gap-1.5 text-[12px] text-[#9aa0a6]">
          <Rocket className="h-3.5 w-3.5 text-[#8ab4f8]" aria-hidden />
          {venture.label}
        </p>
        <p className="mt-1 truncate text-[13px] font-medium text-[#e8eaed]">{venture.name}</p>
        <p className="mt-auto pt-3 text-[11px] text-[#9aa0a6]">{venture.date}</p>
      </div>

      <span className="relative h-full w-[92px] shrink-0 overflow-hidden rounded-lg">
        <Image src={venture.image} alt="" fill sizes="92px" className="object-cover" />
      </span>
    </div>
  );
}
