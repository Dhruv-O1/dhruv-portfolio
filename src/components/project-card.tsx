import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import { ProjectScreenArt } from "@/components/device-screens";
import type { Project } from "@/content/projects";

/**
 * Project tile: the whole tile is one link. A drawn screen fills most of it, then a short title,
 * one outcome line and 1–3 chips. Layered shadow because it can be clicked (DESIGN.md).
 */
export function ProjectTile({ project }: { project: Project }) {
  const tile = project.tile;
  if (!tile) return null;
  return (
    <article data-packet-say={tile.title} className="group relative flex flex-col rounded-xl bg-card p-3 shadow-tile outline-offset-4 transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-tile-hover has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-muted">
        <ProjectScreenArt screen={tile.screen} shot={tile.shot} />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2 pt-4 pb-2">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-heading text-xl leading-tight">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
              {tile.title}
            </Link>
          </h3>
          <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-[translate,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-link motion-reduce:transition-none" />
        </div>
        <p className="text-sm text-muted-foreground">
          {/* A client project named after its client would repeat the title, so name the kind instead. */}
          {project.where === tile.title ? `${project.kind} project` : project.where}
        </p>
        <p className="font-medium" data-win={tile.outcome}>
          {tile.outcome}
        </p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Main tools">
          {tile.chips.map((c) => (
            <li key={c} className="rounded-sm border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Compact row for the "More work" list. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group relative border-b border-border py-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-heading text-xl leading-snug">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-link">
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
