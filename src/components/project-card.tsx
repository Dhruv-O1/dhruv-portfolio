import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative grid gap-4 border-b border-border py-8 first:pt-0 sm:grid-cols-[3rem_1fr_auto] sm:gap-6">
      <span className="font-mono text-sm text-muted-foreground" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <p className="mb-2 font-mono text-xs tracking-wide text-muted-foreground uppercase">
          {project.where}
          {project.status ? <span className="ml-2 text-accent">· {project.status}</span> : null}
        </p>
        <h3 className="font-heading text-2xl leading-snug sm:text-[1.75rem]">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            <span className="bg-gradient-to-r from-accent to-accent bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px] motion-reduce:transition-none">
              {project.title}
            </span>
          </Link>
        </h3>
        <p className="mt-3 max-w-2xl text-muted-foreground">{project.summary}</p>
        <p className="mt-4 text-sm text-foreground/80">{project.stack.slice(0, 5).join(" · ")}</p>
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className="hidden size-6 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent sm:block motion-reduce:transition-none"
      />
    </article>
  );
}

/** Compact row for the "More work" list. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group relative border-b border-border py-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-heading text-xl leading-snug">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <span className="shrink-0 font-mono text-xs text-muted-foreground uppercase">
          {project.status ?? project.kind}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{project.summary}</p>
    </li>
  );
}
