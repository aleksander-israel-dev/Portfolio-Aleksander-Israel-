import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        status === "In progress" && "border-amber-500/40 text-amber-700 dark:text-amber-300",
        (status === "Graded" || status === "Completed") && "border-primary/40 text-primary"
      )}
    >
      {status}
    </Badge>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <Card
        className={cn(
          "hover:border-primary/60 h-full gap-4 transition-colors",
          project.featured && "border-primary/40 bg-accent/30"
        )}
      >
        <CardHeader>
          <div className="text-muted-foreground mb-2 flex items-center gap-2 text-xs">
            <StatusBadge status={project.status} />
            <span>{project.year}</span>
            {project.team && <span>· {project.team}</span>}
          </div>
          <CardTitle className="flex items-start justify-between gap-2 text-lg">
            {project.title}
            <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </CardTitle>
          <CardDescription className="leading-relaxed">{project.tagline}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto" />
        <CardFooter className="flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((s) => (
            <Badge key={s} variant="secondary" className="font-mono">
              {s}
            </Badge>
          ))}
          {project.stack.length > 5 && (
            <Badge variant="secondary" className="font-mono">
              +{project.stack.length - 5}
            </Badge>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
