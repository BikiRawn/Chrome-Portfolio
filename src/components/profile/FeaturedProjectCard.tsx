import Image from "next/image";
import { Github } from "lucide-react";
import { featuredProject } from "@/data/portfolio";

/**
 * Vertical featured-work card beside the gallery. Same card geometry as the
 * original video card (thumbnail + source line + title + description + date);
 * the video-only chrome (duration badge, replay icon) is dropped since it has
 * no portfolio equivalent.
 */
export function FeaturedProjectCard() {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-[#303134]">
      <div className="relative aspect-video">
        <Image
          src={featuredProject.thumbnail}
          alt={featuredProject.title}
          fill
          sizes="(max-width: 1024px) 100vw, 240px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="flex items-center gap-1.5 text-[11px] text-[#9aa0a6]">
          <span className="grid h-3.5 w-3.5 place-items-center rounded-[3px] bg-[#24292e] text-white">
            <Github className="h-2.5 w-2.5" aria-hidden />
          </span>
          {featuredProject.source} · {featuredProject.author}
        </p>
        <h3 className="text-[13px] font-medium leading-[18px] text-[#e8eaed]">
          {featuredProject.title}
        </h3>
        <p className="line-clamp-2 text-[12px] leading-snug text-[#9aa0a6]">
          <span className="font-medium text-[#e8eaed]">{featuredProject.author}</span>{" "}
          {featuredProject.description}
        </p>
        <p className="mt-auto pt-1 text-[11px] text-[#9aa0a6]">{featuredProject.date}</p>
      </div>
    </article>
  );
}
