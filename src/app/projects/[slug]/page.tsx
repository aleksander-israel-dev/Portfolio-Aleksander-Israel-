import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { LinkIcon } from "@/components/icons";
import { StatusTag } from "@/components/project-card";
import { Tag } from "@/components/section";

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
    <article className="py-8 sm:py-14">
      <Link
        href="/#projects"
        className="label-mono mb-8 inline-flex items-center gap-1.5 text-xs underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-3.5" /> All projects
      </Link>

      <div className="label-mono text-muted-foreground mb-3 flex flex-wrap items-center gap-2 text-[11px]">
        <StatusTag status={project.status} />
        <span>{project.year}</span>
        {project.team && <span>· {project.team}</span>}
      </div>
      <h1 className="font-display text-3xl leading-tight uppercase sm:text-5xl">{project.title}</h1>
      <p className="hand mt-4 max-w-2xl text-lg">{project.tagline}</p>

      {(project.repoUrl || project.demoUrl) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.repoUrl && (
            <Button variant="pressInk" size="press" asChild>
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <LinkIcon type="github" className="size-4" />
                Source code
              </a>
            </Button>
          )}
          {project.demoUrl && (
            <Button variant="press" size="press" asChild>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" />
                Live demo
              </a>
            </Button>
          )}
        </div>
      )}

      {/* Phone/tablet: one column. Big screens: text left, stack right. */}
      <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,1fr)_220px]">
        <div className="space-y-10">
          {project.overview && (
            <Block title="Overview">
              <p className="leading-relaxed">{project.overview}</p>
            </Block>
          )}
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

        <aside className="box shadow-hard h-fit xl:sticky xl:top-6">
          <h2 className="titlebar !py-1.5">Stack</h2>
          <div className="flex flex-wrap gap-1.5 p-3">
            {project.stack.map((s) => (
              <Tag key={s} className="!text-[11px]">
                {s}
              </Tag>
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
      <h2 className="label-mono mb-4 border-b-2 pb-1.5 text-sm font-bold">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 leading-relaxed">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          <span className="bg-ink mt-2.5 size-1.5 shrink-0" aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
