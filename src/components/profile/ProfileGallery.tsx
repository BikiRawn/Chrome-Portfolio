import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { gallery } from "@/data/portfolio";

/**
 * Google-image-collage layout: one dominant image (~2/3 width) with two stacked
 * images on the right. Reused as a visual showcase of featured project work.
 *
 * Each cell clips its own overflow so the image can scale up slightly on hover
 * without bleeding into the neighbouring cells. `prefers-reduced-motion` users
 * get no movement (handled globally in globals.css).
 */
export function ProfileGallery() {
  return (
    <div className="grid aspect-[540/313] grid-cols-[58fr_42fr] grid-rows-2 gap-1 overflow-hidden rounded-2xl">
      <div className="group relative row-span-2 overflow-hidden">
        <Image
          src={gallery.main.src}
          alt={gallery.main.alt}
          fill
          priority
          sizes="(max-width: 1024px) 60vw, 320px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
        />
        {/* <span className="absolute bottom-[10px] left-[10px] rounded bg-black/60 px-1.5 py-0.5 text-[11px] leading-none text-white">
          {gallery.main.label}
        </span> */}
      </div>

      <div className="group relative overflow-hidden">
        <Image
          src={gallery.top.src}
          alt={gallery.top.alt}
          fill
          sizes="160px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
        />
      </div>

      <div className="group relative overflow-hidden">
        <Image
          src={gallery.bottom.src}
          alt={gallery.bottom.alt}
          fill
          sizes="160px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
        />
        <span className="absolute bottom-[10px] right-[10px] grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white">
          <ImageIcon className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </div>
  );
}
