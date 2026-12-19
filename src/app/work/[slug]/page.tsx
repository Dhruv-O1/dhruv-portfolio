import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "iconoir-react";
import { Container, Eyebrow } from "@/components/container";
import { getProject, projects, type Project } from "@/content/projects";
import { StoryPanel } from "@/components/stories/story-panel";
import { STORY_SLUGS } from "@/components/stories/slugs";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/work/${project.slug}` },
  };
}

// The shell (back link) is shared by every project link; the body reads the
// slug inside Suspense, as Next.js asks for instant navigations.
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <article className="pt-12 pb-24 sm:pt-20">
      <Container>
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> All work
        </Link>
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectBody params={params} />
        </Suspense>
      </Container>
    </article>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden="true" className="mt-10 max-w-4xl animate-pulse">
      <div className="h-3 w-48 rounded bg-muted" />
      <div className="mt-6 h-12 w-full rounded bg-muted" />
      <div className="mt-3 h-12 w-2/3 rounded bg-muted" />
      <div className="mt-8 h-5 w-full rounded bg-muted" />
    </div>
  );
}

async function ProjectBody({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const prev = projects[i - 1];
  const next = projects[i + 1];
  const story = STORY_SLUGS.includes(project.slug);

  return (
    <>
        <header className="mt-10 max-w-4xl">
          {/* Labelled facts instead of one line joined by separator symbols. */}
          <dl className="flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <ProjectFact label="Type">{project.kind}</ProjectFact>
            <ProjectFact label="Where">{project.where}</ProjectFact>
            {project.when ? <ProjectFact label="When">{project.when}</ProjectFact> : null}
            {project.status ? (
              <ProjectFact label="Status">
                <span className="text-link">{project.status}</span>
              </ProjectFact>
            ) : null}
          </dl>
          <h1 className="mt-8 font-heading text-4xl leading-[1.05] tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{project.summary}</p>
        </header>

        {project.metrics?.length ? (
          <dl className="mt-14 grid gap-6 border-y border-foreground py-8 sm:grid-cols-2 lg:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} data-win={`${m.value} ${m.label}`}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-heading text-4xl text-link sm:text-5xl">{m.value}</span>
                  <span className="mt-2 block text-sm text-muted-foreground">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {story ? (
          <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1fr)_24rem]">
            <div className="lg:order-2">
              <div className="lg:sticky lg:top-24">
                <StoryPanel slug={project.slug} />
              </div>
            </div>
          <div className="grid max-w-2xl content-start gap-12 text-lg leading-relaxed">
            {project.problem ? (
              <Block label="The problem">
                <p>{project.problem}</p>
              </Block>
            ) : null}
            <Block label="What I did">
              <ul className="grid list-disc gap-3 pl-5 marker:text-muted-foreground">
                {project.actions.map((a) => (
                  <li key={a}>
                    <Rich text={a} />
                  </li>
                ))}
              </ul>
            </Block>
            {/* The story panel plays its result scene when this reaches the screen. */}
            <div data-story-next aria-hidden="true" />
            {project.result ? (
              <Block label="Result">
                <p className="font-heading text-2xl leading-snug">{project.result}</p>
              </Block>
            ) : null}
                      <ProjectFacts project={project} className="grid gap-8 border-t border-border pt-10 text-sm sm:grid-cols-3" />
          </div>
          </div>
        ) : (
          <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_18rem]">
          <div className="grid max-w-2xl content-start gap-12 text-lg leading-relaxed">
            {project.problem ? (
              <Block label="The problem">
                <p>{project.problem}</p>
              </Block>
            ) : null}
            <Block label="What I did">
              <ul className="grid list-disc gap-3 pl-5 marker:text-muted-foreground">
                {project.actions.map((a) => (
                  <li key={a}>
                    <Rich text={a} />
                  </li>
                ))}
              </ul>
            </Block>
            {/* The story panel plays its result scene when this reaches the screen. */}
            <div data-story-next aria-hidden="true" />
            {project.result ? (
              <Block label="Result">
                <p className="font-heading text-2xl leading-snug">{project.result}</p>
              </Block>
            ) : null}
          </div>

            <ProjectFacts project={project} className="grid content-start gap-8 text-sm" />
          </div>
        )}

        <nav aria-label="More projects" className="mt-24 grid gap-6 border-t border-foreground pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={`/work/${prev.slug}`} className="group">
              <Eyebrow className="flex items-center gap-2">
                <ArrowLeft className="size-3.5" /> Previous
              </Eyebrow>
              <p className="mt-2 font-heading text-xl group-hover:text-link">{prev.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} className="group sm:text-right">
              <Eyebrow className="flex items-center gap-2 sm:justify-end">
                Next <ArrowRight className="size-3.5" />
              </Eyebrow>
              <p className="mt-2 font-heading text-xl group-hover:text-link">{next.title}</p>
            </Link>
          ) : null}
        </nav>
    </>
  );
}

function ProjectFact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <Eyebrow className="mb-4">{label}</Eyebrow>
      {children}
    </section>
  );
}

function ProjectFacts({ project, className }: { project: Project; className: string }) {
  return (
    <aside className={className}>
            <div>
              <Eyebrow className="mb-3">Stack</Eyebrow>
              <ul className="grid gap-1">
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            {project.links?.length ? (
              <div>
                <Eyebrow className="mb-3">Links</Eyebrow>
                <ul className="grid gap-2">
                  {project.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:text-link hover:decoration-link">
                        {l.label} <ArrowUpRight className="size-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div>
              <Eyebrow className="mb-3">Code</Eyebrow>
              <p className="text-muted-foreground">{project.codeNote}</p>
            </div>
    </aside>
  );
}

/** Text with **double stars** around the words that matter: those are set in bold, to skim. */
function Rich({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
