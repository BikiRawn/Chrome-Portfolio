import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/social/SocialLinks";
import { getSocialLinks } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${SITE.name} about a project or role.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="py-8 sm:py-12">
      <PageIntro
        crumbs={[{ label: SITE.name, href: "/" }, { label: "Contact" }]}
        title="Contact"
        description="Open to select engagements. A short note about the problem and timeline is the best start."
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <ContactForm />
        <div>
          <h2 className="text-sm font-semibold text-fg">Elsewhere</h2>
          <div className="mt-3">
            <SocialLinks links={getSocialLinks().filter((s) => s.url.startsWith("http"))} />
          </div>
        </div>
      </div>
    </Container>
  );
}
