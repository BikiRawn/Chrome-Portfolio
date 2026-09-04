import { MoreVertical } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProfileGallery } from "./ProfileGallery";
import { FeaturedProjectCard } from "./FeaturedProjectCard";
import { InfoCard } from "./InfoCard";
import { FocusCard } from "./FocusCard";
import { VentureCard } from "./VentureCard";
import { profile, experienceFact } from "@/data/portfolio";

/**
 * Google Knowledge Panel-style profile header, repurposed for a developer
 * portfolio identity.
 *
 * Composition, left to right on desktop:
 *   1. image collage (dominant)   2. featured project card   3. fact cards + venture card
 *
 * Colours are pinned to the Google dark theme rather than the site tokens on
 * purpose — this is a pixel-match template; only the content is portfolio-specific.
 */
export function ProfileHeader() {
  return (
    <section aria-label="Profile" className="bg-[#1f1f1f]">
      <Container className="pb-6 pt-10">
        {/* Title block */}
        <div>
          <h1 className="text-[26px] font-semibold leading-[1.15] text-[#e8eaed] sm:text-[28px]">
            {profile.name}
          </h1>
          <div className="mt-1 flex items-center gap-1">
            <p className="text-[13px] leading-[18px] text-[#9aa0a6]">{profile.title}</p>
            <button
              type="button"
              aria-label="More options"
              className="-m-1 p-1 text-[#9aa0a6] hover:text-[#e8eaed]"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/*
          Knowledge-content grid. `lg:items-stretch` (the grid default, stated
          explicitly) makes every column match the tallest one — the gallery —
          so the featured card and the fact-card column bottom out at the same
          line instead of stopping short.
        */}
        <div className="mt-5 flex flex-col gap-4 lg:grid lg:grid-cols-[2.09fr_1fr_1.02fr] lg:items-stretch lg:gap-5">
          <ProfileGallery />
          <FeaturedProjectCard />

          <div className="contents lg:flex lg:h-full lg:flex-col lg:gap-[14px]">
            <div className="grid shrink-0 grid-cols-2 gap-3">
              <InfoCard title={experienceFact.title} value={experienceFact.value} sub={experienceFact.sub} />
              <FocusCard />
            </div>
            <VentureCard className="lg:flex-1" />
          </div>
        </div>
      </Container>
    </section>
  );
}
