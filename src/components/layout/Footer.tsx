import { Container } from "@/components/ui/Container";
import { profile, footerLinks, footerLocation } from "@/data/portfolio";

/** Google-Search-style dark footer, reused for compact portfolio identity/links. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t py-2 border-[#2a2a2a] bg-[#171717] text-[#9aa0a6]">
      <Container>
        <p className="pt-4 text-[14px]">
          <span className="font-medium text-[#bdc1c6]">{profile.name}</span>
          {" · "}
          {profile.title}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
          <span>{footerLocation.country}</span>
          <span className="w-px self-stretch bg-[#5f6368]" aria-hidden />
          <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-current align-middle"
              aria-hidden
            />
            <span className="font-medium text-[#bdc1c6]">{footerLocation.place}</span>
          </span>
        </div>

        <hr className="mt-3 border-t border-[#3c4043]" />

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 py-3.5 text-[14px]">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-[#e8eaed]">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="pb-4 text-[12px] text-[#9aa0a6]">
          Copyright © {year} {profile.name}
        </p>
      </Container>
    </footer>
  );
}
