import Link from "next/link";

import type { Project } from "@/data/types";
import { Tag } from "@/components/section";

export function StatusTag({ status }: { status: Project["status"] }) {
  return <Tag filled={status === "Graded" || status === "Completed"}>{status}</Tag>;
}

// Shadow box card. The whole card is a link to /projects/<slug>.
export function ProjectCard({ project }: { project: Project }) {
  const shown = project.stack.slice(0, 4);
  const more = project.stack.length - shown.length;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group box bg-paper shadow-hard flex h-full flex-col p-4 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="label-mono text-muted-foreground text-[11px]">
          {project.year}
          {project.team && ` · ${project.team}`}
        </span>
        <StatusTag status={project.status} />
      </div>

      <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
      <p className="text-muted-foreground mt-1 mb-4 text-sm leading-relaxed">{project.tagline}</p>

      <div className="mt-auto flex flex-wrap gap-1">
        {shown.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
        {more > 0 && <Tag>+{more}</Tag>}
      </div>

      <span className="label-mono mt-4 text-xs underline-offset-4 group-hover:underline">Open →</span>
    </Link>
  );
}
