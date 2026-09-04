import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { relatedProfiles } from "@/data/portfolio";

/** Right column: "Related profiles" tiles + a subtle "See more" control. */
export function RelatedProfiles() {
  return (
    <section aria-labelledby="related-heading">
      <h2 id="related-heading" className="text-[16px] text-[#e8eaed]">
        Related profiles
      </h2>

      <ul className="mt-3 grid grid-cols-4 gap-2">
        {relatedProfiles.map((person) => (
          <li key={person.id}>
            <a href="#" className="group block">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-[#303134]">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="88px"
                  className="object-cover"
                />
              </div>
              <p className="mt-1.5 text-[12px] leading-tight text-[#e8eaed] group-hover:underline">
                {person.name}
              </p>
              <p className="text-[11px] text-[#9aa0a6]">{person.role}</p>
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-4 flex w-full items-center justify-center gap-1 rounded-full bg-[#303134] py-2.5 text-[14px] text-[#e8eaed] hover:bg-[#3c4043]"
      >
        See more
        <ChevronRight className="h-4 w-4" aria-hidden />
      </button>
    </section>
  );
}
