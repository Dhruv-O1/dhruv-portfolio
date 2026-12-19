"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import s from "./stories.module.css";

// The 4-second story panel on a project page. Scene 1 (how it works) plays once when the page
// opens; scene 2 (the result) plays when the reader scrolls past "What I did" (the element with
// data-story-next). Both can be replayed. Every fact here is from src/content/projects.ts;
// the Lighthouse numbers were measured on the live site (desktop, Dec 2026).

type Scene = { name: string; caps: [string, string, string]; note?: string; body: ReactNode };

const d = (v: string) => ({ "--d": v }) as CSSProperties;
const lines = (n: number) => Array.from({ length: n }, (_, i) => <div key={i} className={s.line} style={{ width: `${62 + ((i * 37) % 33)}%` }} />);
const Lock = () => (
  <svg className={cn(s.ab, s.lock)} width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
    <path d="M4 9V6a5 5 0 0 1 10 0v3" fill="none" stroke="var(--foreground)" strokeWidth="2.4" />
    <rect x="1" y="9" width="16" height="11" rx="3" fill="var(--foreground)" />
  </svg>
);

const STORIES: Record<string, [Scene, Scene]> = {
  "encrypted-chat": [
    {
      name: "Encrypt, send, arrive",
      caps: ["Messages were slow", "Encrypted on the device", "Delivered in under 1 s"],
      body: (
        <div className={cn(s.stage, s.chatA)}>
          <div className={cn(s.phone, s.left)} />
          <div className={cn(s.phone, s.right)} />
          <span className={cn(s.bubble, s.hi1)}>Hi</span>
          <div className={cn(s.ab, s.wire)}>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
          <Lock />
          <span className={cn(s.bubble, s.hi2)}>Hi</span>
          <div className={cn(s.ab, s.times)}>
            <span className={cn(s.chip, s.chipOld)}>2–3 s</span>
            <span className={cn(s.chip, s.chipNew)}>under 1 s</span>
          </div>
        </div>
      ),
    },
    {
      name: "Before vs after",
      caps: ["The same message, twice", "The new way lands first", "Under 1 s, not 2–3 s"],
      body: (
        <div className={cn(s.stage, s.chatB)}>
          <div className={cn(s.lane, s.l1)}>
            <b>Before</b>
            <span className={s.bubble}>Hi</span>
            <span className={s.flag}>2–3 s</span>
          </div>
          <div className={cn(s.lane, s.l2)}>
            <b>After</b>
            <span className={s.bubble}>Hi</span>
            <span className={s.flag}>under 1 s</span>
          </div>
        </div>
      ),
    },
  ],
  "native-swift-ios": [
    {
      name: "Down to Swift",
      caps: ["Android only", "Native modules in Swift", "Live on iOS, with PiP"],
      body: (
        <div className={cn(s.stage, s.swiftA)}>
          <div className={cn(s.phone, s.and)} />
          <div className={cn(s.phone, s.ios)} />
          <span className={cn(s.ab, s.chip, s.tag)}>Android</span>
          <span className={cn(s.ab, s.chip, s.tagIos)}>iOS</span>
          <div className={cn(s.ab, s.shaft)}>
            <b>JS</b>
            <b>Bridge</b>
            <b>Swift</b>
          </div>
          <i className={cn(s.ab, s.dot)} />
          <i className={cn(s.ab, s.pip)} />
        </div>
      ),
    },
    {
      name: "Both apps on iOS",
      caps: ["Two apps, Android only", "Taken to iOS", "Both on the App Store"],
      body: (
        <div className={cn(s.stage, s.swiftB)}>
          {["HiliCare", "Hili PMS"].map((name, i) => (
            <div key={name} className={cn(s.app, i ? s.a2 : s.a1)}>
              <b>{name}</b>
              <span className={cn(s.chip, s.strike)}>Android only</span>
              <span className={s.badge}>App Store</span>
            </div>
          ))}
        </div>
      ),
    },
  ],
  "shree-umiya-timbers": [
    {
      name: "Found, then contacted",
      caps: ["A new manufacturing site", "Shows up in search", "9–10 regular clients"],
      note: "Client numbers are client-reported.",
      body: (
        <div className={cn(s.stage, s.umiyaA)}>
          <div className={cn(s.ab, s.search)}>wooden pallets near me</div>
          {[22, 36, 50, 64].map((t) => (
            <i key={t} className={cn(s.ab, s.res)} style={{ top: `${t}%` }} />
          ))}
          <div className={cn(s.ab, s.me)}>Shree Umiya Timbers</div>
          <div className={cn(s.ab, s.mail)}>
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${i * 0.05}s` }} />
            ))}
          </div>
          <div className={cn(s.ab, s.count)}>
            <b>9–10</b>regular clients
          </div>
        </div>
      ),
    },
    {
      name: "Lighthouse scores",
      caps: ["Built solo, start to finish", "Checked with Lighthouse", "96 speed, 100 SEO"],
      note: "Lighthouse, desktop, measured on the live site in Dec 2026.",
      body: (
        <div className={cn(s.stage, s.umiyaB)}>
          {[
            ["Performance", 96],
            ["Accessibility", 100],
            ["SEO", 100],
          ].map(([label, v], i) => (
            <div key={label}>
              <div className={s.gauge} style={{ left: `${5 + i * 32}%`, "--to": v } as CSSProperties}>
                <b>{v}</b>
              </div>
              <span className={s.glabel} style={{ left: `${5 + i * 32}%` }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      ),
    },
  ],
  "oq-pq-validation": [
    {
      name: "Checklist to report",
      caps: ["Manual, outsourced checks", "Playwright runs every step", "The report writes itself"],
      body: (
        <div className={cn(s.stage, s.oqA)}>
          <div className={cn(s.ab, s.list)}>
            {["Log in", "Sign a document", "Approve", "Audit trail", "Export"].map((x, i) => (
              <div key={x}>
                <i className={s.box} style={d(`${i * 0.12}s`)} />
                {x}
              </div>
            ))}
          </div>
          <span className={cn(s.ab, s.chip, s.who)}>By hand, outsourced</span>
          <span className={cn(s.ab, s.chip, s.chipNew, s.pw)}>Playwright</span>
          <div className={cn(s.ab, s.pdf)}>
            {lines(4)}
            <small>DOCX / PDF</small>
          </div>
        </div>
      ),
    },
    {
      name: "By hand vs one run",
      caps: ["The same checks, two ways", "By hand: one step at a time", "Playwright: all steps, plus the report"],
      body: (
        <div className={cn(s.stage, s.oqB)}>
          <div className={cn(s.row, s.r1)}>
            <b>By hand</b>
            <span className={s.steps}>
              {["0.9s", "1.9s", "2.9s", "3.8s", "99s"].map((t) => (
                <i key={t} className={s.box} style={d(t)} />
              ))}
            </span>
          </div>
          <div className={cn(s.row, s.r2)}>
            <b>Playwright</b>
            <span className={s.steps}>
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className={s.box} style={d(`${i * 0.08}s`)} />
              ))}
            </span>
          </div>
          <div className={cn(s.ab, s.report)}>
            <span className={s.chip}>Screenshots</span>
            <span className={s.chip}>Audit trail</span>
            <span className={cn(s.chip, s.chipNew)}>Report</span>
          </div>
        </div>
      ),
    },
  ],
};

export function StoryPanel({ slug }: { slug: string }) {
  const scenes = STORIES[slug];
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(false);
  const figRef = useRef<HTMLElement>(null);
  const autoNext = useRef(false);
  const startedAt = useRef(0);

  // Scene 1 starts when the panel is on screen, not on page load.
  useEffect(() => {
    const fig = figRef.current;
    if (!fig) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        startedAt.current = performance.now();
        setVisible(true);
        obs.disconnect();
      }
    });
    obs.observe(fig);
    return () => obs.disconnect();
  }, []);

  // Scene 2 plays once the reader gets past "What I did", but never cuts scene 1 short.
  useEffect(() => {
    if (!visible) return;
    const el = document.querySelector("[data-story-next]");
    if (!el) return;
    let wait: ReturnType<typeof setTimeout> | undefined;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || autoNext.current) return;
        autoNext.current = true;
        const left = Math.max(0, 4300 - (performance.now() - startedAt.current));
        wait = setTimeout(() => {
          setI(1);
          setRun((r) => r + 1);
        }, left);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      clearTimeout(wait);
    };
  }, [visible]);

  if (!scenes) return null;
  const scene = scenes[i];
  const show = (n: number) => {
    autoNext.current = true;
    setI(n);
    setRun((r) => r + 1);
  };

  return (
    <figure ref={figRef} aria-label="The story in 4 seconds" className="rounded-xl bg-card p-3 shadow-tile">
      <div key={`${i}-${run}`} aria-hidden="true" className={visible ? undefined : s.waiting}>
        {scene.body}
        <p className={cn(s.caps, "mt-3 px-1 text-base")}>
          {scene.caps.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </p>
      </div>
      <p className="sr-only">{`${scene.name}: ${scene.caps.join(". ")}.`}</p>
      {scene.note ? <p className="mt-1 px-1 text-xs text-muted-foreground">{scene.note}</p> : null}
      <div className="mt-3 flex items-center gap-1 px-1">
        {scenes.map((sc, n) => (
          <button
            key={sc.name}
            type="button"
            onClick={() => show(n)}
            aria-pressed={n === i}
            className={cn(
              "min-h-9 rounded-md px-3 text-sm font-medium",
              n === i ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {sc.name}
          </button>
        ))}
        <button type="button" onClick={() => show(i)} className="ml-auto min-h-9 px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
          Replay
        </button>
      </div>
    </figure>
  );
}
