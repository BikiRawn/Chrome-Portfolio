import Image from "next/image";

/** Compact ~square result thumbnail, aligned to the right of a result. */
export function SearchResultThumbnail({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-[86px] w-[112px] shrink-0 overflow-hidden rounded-lg bg-[#303134]">
      <Image src={src} alt={alt} fill sizes="112px" className="object-cover" />
    </div>
  );
}
