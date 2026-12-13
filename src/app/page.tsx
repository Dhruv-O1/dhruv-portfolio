import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/container";
import { ContactBlock } from "@/components/contact-block";
import { ProjectCard, ProjectRow } from "@/components/project-card";
import { buttonVariants } from "@/components/ui/button";
import { education, experience } from "@/content/experience";
import { featuredProjects, moreProjects } from "@/content/projects";
import { profile } from "@/content/profile";
import { coreSkills, skillGroups } from "@/content/skills";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="work" index="01" label="Selected work" title="Work I've shipped">
        <div>
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
        <h3 className="mt-16 mb-2 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">More work</h3>
        <ul>
          {moreProjects.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </ul>
      </Section>
      <ExperienceSection />
      <SkillsSection />
      <AboutSection />
      <Section id="contact" index="05" label="Contact" title="Let's talk">
        <p className="mb-10 max-w-2xl text-lg text-muted-foreground">{profile.availabilityLong}</p>
        <ContactBlock />
      </Section>
    </>
  );
}

function Hero() {
  return (
    <section className="pt-16 pb-12 sm:pt-28 sm:pb-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-3 py-1 text-sm text-accent">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {profile.availability}
          </span>
          <Eyebrow>
            {profile.location} · {profile.locationNote}
          </Eyebrow>
        </div>

        <h1 className="max-w-5xl font-heading text-5xl leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          I build React Native apps, down to the <em className="text-accent">native Swift</em> layer.
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            <span className="text-foreground">{profile.name}.</span> {profile.shortBio}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#work" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
              View work <ArrowDown />
            </Link>
            <Link href="/#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExperienceSection() {
  return (
    <Section id="experience" index="02" label="Experience" title="Where I've worked">
      <ol className="grid gap-12">
        {experience.map((r) => (
          <li key={r.company} className="grid gap-3 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted-foreground">{r.period}</p>
            <div>
              <h3 className="font-heading text-2xl">
                {r.role}{" "}
                <span className="text-muted-foreground">
                  at{" "}
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent">
                      {r.company}
                    </a>
                  ) : (
                    r.company
                  )}
                </span>
              </h3>
              <ul className="mt-4 grid gap-2 text-muted-foreground">
                {r.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="grid gap-3 md:grid-cols-[11rem_1fr] md:gap-8">
          <p className="font-mono text-sm text-muted-foreground">{education.period}</p>
          <h3 className="font-heading text-2xl">
            {education.degree} <span className="text-muted-foreground">at {education.school}</span>
          </h3>
        </li>
      </ol>
    </Section>
  );
}

function SkillsSection() {
  return (
    <Section id="skills" index="03" label="Skills" title="What I work with">
      <p className="mb-12 font-heading text-3xl leading-snug sm:text-4xl">
        {coreSkills.map((s, i) => (
          <span key={s}>
            {s}
            {i < coreSkills.length - 1 ? <span className="mx-3 text-accent">/</span> : null}
          </span>
        ))}
      </p>
      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.group} className="border-t border-border pt-4">
            <dt className="mb-2 font-mono text-xs tracking-wide text-muted-foreground uppercase">{g.group}</dt>
            <dd className="leading-relaxed">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function AboutSection() {
  return (
    <Section id="about" index="04" label="About" title={<em>{profile.positioning}</em>}>
      <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div className="grid max-w-2xl gap-5 text-lg leading-relaxed">
          {profile.longBio.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <aside>
          <Eyebrow className="mb-4">What I&apos;m best at</Eyebrow>
          <ul className="grid gap-4 text-sm text-muted-foreground">
            {profile.strengths.map((s) => (
              <li key={s} className="border-t border-border pt-3">
                {s}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
