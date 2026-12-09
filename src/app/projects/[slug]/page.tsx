import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LinkIcon } from "@/components/icons";
import { StatusBadge } from "@/components/project-card";

// Builds one page per project in portfolio.ts at build time.
export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find((p) => p.slug === slug);
  return project
    ? { title: `${project.title} · ${portfolio.name}`, description: project.tagline }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolio.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="py-10 sm:py-16">
      <Button variant="ghost" size="sm" className="-ml-3 mb-6" asChild>
        <Link href="/#projects">
          <ArrowLeft />
          All projects
        </Link>
      </Button>

      <div className="text-muted-foreground mb-3 flex flex-wrap items-center gap-2 text-sm">
        <StatusBadge status={project.status} />
        <span>{project.year}</span>
        {project.team && <span>· {project.team}</span>}
      </div>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{project.title}</h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">{project.tagline}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.repoUrl && (
          <Button asChild>
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <LinkIcon type="github" className="size-4" />
              Source code
            </a>
          </Button>
        )}
        {project.demoUrl && (
          <Button variant="outline" asChild>
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Live demo
            </a>
          </Button>
        )}
      </div>

      <Separator className="my-10" />

      {/* Phone/tablet: one column. Desktop: text left, stack right. */}
      <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
        <div className="space-y-10">
          <Block title="Overview">
            <p className="text-muted-foreground leading-relaxed">{project.overview}</p>
          </Block>
          <Block title="What I built">
            <List items={project.myPart} />
          </Block>
          {project.challenges && project.challenges.length > 0 && (
            <Block title="Hard problems">
              <List items={project.challenges} />
            </Block>
          )}
          {project.learned && project.learned.length > 0 && (
            <Block title="What I learned">
              <List items={project.learned} />
            </Block>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <h2 className="text-muted-foreground mb-3 font-mono text-xs tracking-widest uppercase">Stack</h2>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Badge key={s} variant="secondary" className="font-mono">
                {s}
              </Badge>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="text-muted-foreground space-y-2 leading-relaxed">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          <span className="bg-primary mt-2.5 size-1.5 shrink-0 rounded-full" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
