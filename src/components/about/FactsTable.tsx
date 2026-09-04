import type { KnowledgeFact } from "@/data/portfolio";

/** One connected rounded container of label/value rows (Google knowledge-panel style). */
export function FactsTable({ facts }: { facts: KnowledgeFact[] }) {
  return (
    <dl className="divide-y divide-[#3c4043] overflow-hidden rounded-xl border border-[#3c4043] bg-[#202124]">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="grid grid-cols-[6.5rem_1fr] gap-3 px-3.5 py-3 text-[13px]"
        >
          <dt className="text-[#9aa0a6]">{fact.label}</dt>
          <dd className="leading-snug text-[#e8eaed] [&_a]:underline [&_a]:decoration-dotted [&_a]:underline-offset-2">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
