import Link from "next/link";
import { ArrowDown } from "iconoir-react";
import { Container, Eyebrow, Section } from "@/components/container";
import { ContactBlock } from "@/components/contact-block";
import { Volleyball } from "@/components/eggs/volleyball";
import {
  HandUnderline,
  NoteBridge,
  NoteContact,
  NoteE2E,
  NoteFlatCap,
  NoteHorseshoe,
  NoteMostlyCalm,
  NotePip,
  NotePune,
  NoteStartHere,
  NoteSwift,
} from "@/components/hand-notes";
import { LayerStack } from "@/components/layer-stack";
import { ProjectRow, ProjectTile } from "@/components/project-card";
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
      <Section id="work" label="Selected work" title="Work I've shipped" aside={<NoteStartHere />}>
        <div className="grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((p) => (
            <div key={p.slug} className="relative">
              <ProjectTile project={p} />
              {p.slug === "encrypted-chat" ? <NoteE2E className="-top-8 right-3" /> : null}
              {p.slug === "native-swift-ios" ? <NotePip className="-top-9 right-3" /> : null}
            </div>
          ))}
        </div>
        <h3 className="mt-16 mb-2 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">More work</h3>
        <ul role="list">
          {moreProjects.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </ul>
      </Section>
      <ExperienceSection />
      <SkillsSection />
      <AboutSection />
      <Section id="contact" label="Contact" title="Let's talk" aside={<NoteContact />}>
        <p className="mb-10 max-w-2xl text-lg text-muted-foreground">{profile.availabilityLong}</p>
        <ContactBlock />
      </Section>
    </>
  );
}

function Hero() {
  return (
    <section className="pt-12 pb-12 sm:pt-16 sm:pb-20">
      <Container>
        {/* Separate facts, grouped by space instead of a separator symbol. */}
        <ul role="list" className="mb-8 flex flex-wrap gap-x-8 gap-y-1 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          <li>{profile.location}</li>
          <li className="relative">
            {profile.locationNote}
            <NotePune className="top-5 -left-1" />
          </li>
          <li>{profile.availability}</li>
        </ul>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start">
          <div className="lg:pt-10">
            <h1 className="font-heading text-5xl leading-[1.02] tracking-tight sm:text-7xl lg:text-6xl">
              I build React Native apps, down to the <HandUnderline>native Swift layer.</HandUnderline>
            </h1>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              <span className="text-foreground">{profile.name}.</span> {profile.shortBio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#work" className={cn(buttonVariants({ size: "lg" }), "min-h-11 px-5")}>
                View work <ArrowDown />
              </Link>
              <Link href="/#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "min-h-11 px-5")}>
                Contact
              </Link>
            </div>
          </div>
          <div className="relative">
            <LayerStack />
            <NoteSwift className="top-[19.6rem] right-0" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExperienceSection() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked" aside={<NoteFlatCap />}>
      <ol role="list" className="grid gap-12">
        {experience.map((r) => (
          <li key={r.company} className="grid gap-3 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted-foreground">{r.period}</p>
            <div>
              <h3 className="font-heading text-2xl">
                {r.role}{" "}
                <span className="text-muted-foreground">
                  at{" "}
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-link hover:decoration-link">
                      {r.company}
                    </a>
                  ) : (
                    r.company
                  )}
                </span>
              </h3>
              <ul role="list" className="mt-4 grid gap-2 text-muted-foreground">
                {r.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-link" />
                    <span>
                      {h}
                      {h.includes("0.74 to 0.78") ? <NoteMostlyCalm /> : null}
                    </span>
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
    <Section id="skills" label="Skills" title="What I work with">
      <p className="relative mb-16 font-heading text-3xl leading-snug sm:text-4xl">
        <NoteBridge className="bottom-full left-[7.2rem] mb-0" />
        {coreSkills.map((s, i) => (
          <span key={s}>
            {s}
            {/* Spaces around the slash let the line wrap on small screens. */}
            {i < coreSkills.length - 1 ? (
              <>
                {" "}
                <span className="mx-1 text-link">/</span>{" "}
              </>
            ) : null}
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
    <Section id="about" label="About" title={profile.positioning} aside={<NoteHorseshoe />}>
      <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div className="grid max-w-2xl gap-5 text-lg leading-relaxed">
          {profile.longBio.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <aside>
          <Eyebrow as="h3" className="mb-4">What I&apos;m best at</Eyebrow>
          <ul role="list" className="grid gap-4 text-sm text-muted-foreground">
            {profile.strengths.map((s) => (
              <li key={s} className="border-t border-border pt-3">
                {s}
              </li>
            ))}
          </ul>
          <Volleyball />
        </aside>
      </div>
    </Section>
  );
}
