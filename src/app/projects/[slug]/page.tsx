import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { JsonLd } from "@/components/ui/JsonLd";
import { getProjectBySlug, getProjectSlugs } from "@/lib/content";
import { pageMetadata, projectJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return pageMetadata({ title: "Project not found", path: `/projects/${slug}` });
  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = projectJsonLd(project.slug);

  return (
    <Container className="py-8 sm:py-12">
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      <PageIntro
        crumbs={[
          { label: SITE.name, href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.name },
        ]}
        title={project.name}
        description={project.summary}
      >
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          <Badge tone="outline">{project.category}</Badge>
          <Badge tone="outline">{project.year}</Badge>
          <Badge tone="outline">{project.role}</Badge>
        </div>
      </PageIntro>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border-subtle bg-surface-2">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-fg-muted">
            {project.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {project.outcomes && project.outcomes.length > 0 ? (
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-fg">Outcomes</h2>
              <ul className="mt-3 space-y-2">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex gap-2 text-sm text-fg-muted">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {o}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="text-sm font-semibold text-fg">Technology</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <li key={t}>
                  <Badge tone="neutral">{t}</Badge>
                </li>
              ))}
            </ul>
          </Card>

          {project.links.length > 0 ? (
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-fg">Links</h2>
              <ul className="mt-3 space-y-2">
                {project.links.map((link) => {
                  const external = link.href.startsWith("http");
                  const Wrapper = external ? "a" : Link;
                  return (
                    <li key={link.href}>
                      <Wrapper
                        href={link.href}
                        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="flex items-center gap-1.5 text-sm text-accent hover:underline"
                      >
                        {link.label}
                        {external ? <ArrowUpRight className="h-3.5 w-3.5" /> : null}
                      </Wrapper>
                    </li>
                  );
                })}
              </ul>
            </Card>
          ) : null}
        </aside>
      </div>

      <div className="mt-10">
        <Link href="/projects" className="text-sm text-accent hover:underline">
          ← All projects
        </Link>
      </div>
    </Container>
  );
}
