"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LEVELS, PacketArt, type PacketEyes } from "./packet-art";
import { Bubble, type Say } from "./bubble";
import { blip, chord } from "./sound";
import styles from "./packet.module.css";

// Packet: tap to say hello to Dhruv. Each tap fills it, plays a note and adds to a count
// shared by every visitor. After 6 taps it is delivered. Around that, it plays along with the
// scroll: it rides down the margin, leans as the page moves, follows the cursor with its eyes,
// collects a stamp per section, cheers at each win, gets dizzy, falls asleep, and wears a night
// cap late at night. See DESIGN.md ("Packet").

const LEVEL_KEY = "packet:level";
const STAMP_KEY = "packet:stamps";
const NIGHT_KEY = "packet:night-said";
const FLUSH_MS = 600;
/** Packet stays hidden until the visitor scrolls this far, then swings in. */
const SHOW_AFTER_PX = 160;
/** While still empty, Packet swings a little this often to invite a tap. */
const NUDGE_MS = 6000;
/** No input for this long and Packet falls asleep (sooner at night). */
const IDLE_MS = 20000;
const IDLE_NIGHT_MS = 12000;
/** Scroll speed (px per ms) that counts as a fast flick, and for how long. */
const DIZZY_SPEED = 4;
const DIZZY_AFTER_MS = 200;

const SECTIONS = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["about", "About"],
] as const;
const SECRET = "Thanks for the hello. I read every one. Dhruv";

type Mood = "normal" | "happy" | "dizzy" | "sleep";

const SWING: Keyframe[] = [
  { transform: "rotate(0)" },
  { transform: "rotate(10deg)", offset: 0.25 },
  { transform: "rotate(-7deg)", offset: 0.55 },
  { transform: "rotate(3deg)", offset: 0.8 },
  { transform: "rotate(0)" },
];
const JUMP: Keyframe[] = [
  { transform: "none" },
  { transform: "translateY(-12px) scale(1.06)", offset: 0.35 },
  { transform: "none", offset: 0.6 },
  { transform: "translateY(-5px)", offset: 0.8 },
  { transform: "none" },
];
const STRETCH: Keyframe[] = [{ transform: "none" }, { transform: "scale(0.94, 1.12)", offset: 0.4 }, { transform: "none" }];

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isNight = () => {
  const h = new Date().getHours();
  return h >= 21 || h < 6;
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
function readStamps(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(STAMP_KEY) || "[]");
  } catch {
    return [];
  }
}

export function Packet() {
  const pathname = usePathname();
  const [level, setLevel] = useState(0);
  const [count, setCount] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const [mood, setMood] = useState<Mood>("normal");
  const [stamps, setStamps] = useState<string[]>([]);
  const [cap, setCap] = useState(false);
  const [say, setSay] = useState<Say | null>(null);

  const dockRef = useRef<HTMLElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const leanRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLSpanElement>(null);
  const pending = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moodRef = useRef<Mood>("normal");
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sayRef = useRef<Say | null>(null);
  const queue = useRef<Say[]>([]);
  const winEl = useRef<Element | null>(null);

  // ---------- small helpers ----------

  const play = useCallback((frames: Keyframe[], duration: number) => {
    if (reducedMotion()) return;
    artRef.current?.animate(frames, { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }, []);

  const setMoodNow = useCallback((m: Mood, ms?: number) => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
    moodRef.current = m;
    setMood(m);
    if (ms) {
      moodTimer.current = setTimeout(() => {
        moodRef.current = "normal";
        setMood("normal");
      }, ms);
    }
  }, []);

  /** Show a bubble now if it matters at least as much as the current one; otherwise queue it. */
  const speak = useCallback((s: Say) => {
    const now = sayRef.current;
    if (now && now.prio > s.prio) {
      if (s.kind !== "hover") queue.current.push(s);
      return;
    }
    sayRef.current = s;
    setSay(s);
  }, []);

  const cheer = useCallback(() => {
    if (moodRef.current === "dizzy") return;
    setMoodNow("happy", 1400);
    play(JUMP, 700);
  }, [play, setMoodNow]);

  /** Desktop: rest down the margin in step with the page, or sit level with the win being shown. */
  const place = useCallback(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const vh = window.innerHeight;
    let y: number;
    if (winEl.current) {
      const r = winEl.current.getBoundingClientRect();
      y = clamp(r.top + r.height / 2, 140, vh - 120);
    } else {
      const max = document.documentElement.scrollHeight - vh;
      const progress = max > 0 ? window.scrollY / max : 0;
      y = vh * (0.22 + 0.56 * progress);
    }
    dock.style.setProperty("--py", `${Math.round(y)}px`);
  }, []);

  // ---------- load and show ----------

  useEffect(() => {
    const saved = Number(localStorage.getItem(LEVEL_KEY));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser storage and clock only exist on the client
    if (saved > 0) setLevel(Math.min(saved, LEVELS));
    setStamps(readStamps());
    setCap(isNight());
    fetch("/api/packet")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number } | null) => {
        if (typeof d?.count === "number") setCount(d.count);
      })
      .catch(() => {});
  }, []);

  // Swing in after a little scroll. Once shown, it stays.
  useEffect(() => {
    if (shown) return;
    const check = () => {
      if (window.scrollY > SHOW_AFTER_PX) setShown(true);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [shown]);

  // While empty, a small swing every few seconds says "tap me" without words.
  useEffect(() => {
    if (!shown || level > 0 || reducedMotion()) return;
    const id = setInterval(() => {
      if (moodRef.current === "normal") swingRef.current?.animate(SWING, { duration: 900, easing: "ease-out" });
    }, NUDGE_MS);
    return () => clearInterval(id);
  }, [shown, level]);

  // Bubbles: each stays for its time, then the next in the queue takes its place.
  useEffect(() => {
    winEl.current = say?.el ?? null;
    place();
    if (!say) return;
    const id = setTimeout(() => {
      const next = queue.current.shift() ?? null;
      sayRef.current = next;
      setSay(next);
      if (next?.kind === "win") cheer();
    }, say.ms);
    return () => clearTimeout(id);
  }, [say, place, cheer]);

  // Late at night: say so once per visit.
  useEffect(() => {
    if (!shown || !cap) return;
    try {
      if (sessionStorage.getItem(NIGHT_KEY)) return;
      sessionStorage.setItem(NIGHT_KEY, "1");
    } catch {}
    const id = setTimeout(() => speak({ kind: "note", text: "Up late? Me too.", ms: 2600, prio: 1 }), 1400);
    return () => clearTimeout(id);
  }, [shown, cap, speak]);

  // ---------- eyes, lean, dizzy, ride, bottom, sleep ----------

  useEffect(() => {
    if (!shown) return;
    const art = artRef.current;
    const lean = leanRef.current;
    if (!art || !lean) return;
    const canHover = window.matchMedia("(hover: hover)").matches;
    const reduce = reducedMotion();

    let lastY = window.scrollY;
    let lastT = performance.now();
    let fastFor = 0;
    let atBottom = false;
    let leanTimer: ReturnType<typeof setTimeout> | undefined;
    let lookTimer: ReturnType<typeof setTimeout> | undefined;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;

    const look = (x: number, y: number) => {
      art.style.setProperty("--lx", x.toFixed(2));
      art.style.setProperty("--ly", y.toFixed(2));
    };

    const wake = () => {
      clearTimeout(idleTimer);
      if (moodRef.current === "sleep") {
        setMoodNow("normal");
        play(STRETCH, 500);
      }
      idleTimer = setTimeout(() => {
        if (moodRef.current === "normal") setMoodNow("sleep");
      }, isNight() ? IDLE_NIGHT_MS : IDLE_MS);
    };

    const onPointer = (e: PointerEvent) => {
      wake();
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = art.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.max(Math.hypot(dx, dy), 1);
        const pull = Math.min(d / 260, 1);
        look((dx / d) * pull, (dy / d) * pull);
      });
    };

    const onScroll = () => {
      wake();
      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      const dy = window.scrollY - lastY;
      const v = dy / dt;
      lastY = window.scrollY;
      lastT = now;

      // Lean against the scroll, then spring back when it stops.
      if (!reduce) {
        lean.style.setProperty("--lean", `${clamp(-v * 3, -14, 14).toFixed(1)}deg`);
        clearTimeout(leanTimer);
        leanTimer = setTimeout(() => lean.style.setProperty("--lean", "0deg"), 140);
      }

      // On touch screens there is no cursor: look the way the page is going.
      if (!canHover && Math.abs(dy) > 2) {
        look(0, dy > 0 ? 0.9 : -0.9);
        clearTimeout(lookTimer);
        lookTimer = setTimeout(() => look(0, 0), 450);
      }

      // A fast flick makes Packet dizzy.
      fastFor = Math.abs(v) > DIZZY_SPEED ? fastFor + dt : 0;
      if (!reduce && fastFor > DIZZY_AFTER_MS && moodRef.current !== "dizzy") {
        fastFor = 0;
        setMoodNow("dizzy", 1700);
        speak({ kind: "note", text: "Whoa. Slow down!", ms: 1500, prio: 1 });
      }

      // Near the end of the page, offer a ride back up.
      const bottom = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 160;
      if (bottom && !atBottom) speak({ kind: "note", text: "Ride back to the top?", action: "top", ms: 6000, prio: 1 });
      atBottom = bottom;

      place();
    };

    const onKey = () => wake();

    if (canHover) window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", place);
    wake();
    place();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", place);
      clearTimeout(leanTimer);
      clearTimeout(lookTimer);
      clearTimeout(idleTimer);
      cancelAnimationFrame(frame);
    };
  }, [shown, place, play, setMoodNow, speak]);

  // ---------- stamps, wins and tiles on the current page ----------

  useEffect(() => {
    if (!shown) return;

    // Stamp passport: one stamp per home-page section reached.
    const stampObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          const have = readStamps();
          if (have.includes(id)) continue;
          const next = [...have, id];
          try {
            sessionStorage.setItem(STAMP_KEY, JSON.stringify(next));
          } catch {}
          setStamps(next);
          play(STRETCH, 420);
          const name = SECTIONS.find(([s]) => s === id)?.[1] ?? id;
          if (next.length === SECTIONS.length) {
            speak({ kind: "stamp", text: "All 4 stamps! Say hi to Dhruv?", action: "contact", ms: 5000, prio: 2 });
            cheer();
          } else {
            speak({ kind: "stamp", text: `${name}: stamped. ${next.length} of ${SECTIONS.length}`, ms: 1800, prio: 2 });
          }
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const [id] of SECTIONS) {
      const el = document.getElementById(id);
      if (el) stampObs.observe(el);
    }

    // Wins: when one reaches the middle of the screen, glide to it, cheer, and say it.
    const cheered = new Set<Element>();
    const winObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || cheered.has(e.target)) continue;
          cheered.add(e.target);
          const text = (e.target as HTMLElement).dataset.win;
          if (!text) continue;
          const wasIdle = !sayRef.current || sayRef.current.prio < 2;
          speak({ kind: "win", text, el: e.target, ms: 2800, prio: 2 });
          if (wasIdle) cheer();
        }
      },
      // A wide middle band, so a quick scroll step cannot jump over a short line.
      { rootMargin: "-28% 0px -32% 0px" },
    );
    document.querySelectorAll("[data-win]").forEach((el) => winObs.observe(el));

    // Hover a project tile: Packet notices it.
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const tile = (e.target as Element).closest?.("[data-packet-say]") as HTMLElement | null;
      if (!tile || tile.contains(e.relatedTarget as Node)) return;
      speak({ kind: "hover", text: `Ooh, ${tile.dataset.packetSay}!`, ms: 1600, prio: 0 });
    };
    document.addEventListener("pointerover", onOver);

    return () => {
      stampObs.disconnect();
      winObs.disconnect();
      document.removeEventListener("pointerover", onOver);
    };
  }, [shown, pathname, speak, cheer, play]);

  // ---------- taps ----------

  // Send taps in one batch after a short pause, and when the page is closed.
  function flush() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const taps = pending.current;
    if (!taps) return;
    pending.current = 0;
    fetch("/api/packet", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taps }), keepalive: true })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number } | null) => {
        if (typeof d?.count === "number") setCount((c) => Math.max(c ?? 0, d.count as number));
      })
      .catch(() => {});
  }

  useEffect(() => {
    const onHide = () => flush();
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, []);

  function tap() {
    if (moodRef.current === "sleep") setMoodNow("normal");
    if (level >= LEVELS) {
      play(
        [{ transform: "rotate(0)" }, { transform: "rotate(-7deg)", offset: 0.3 }, { transform: "rotate(5deg)", offset: 0.65 }, { transform: "rotate(0)" }],
        260,
      );
      blip(LEVELS);
      return;
    }
    const next = level + 1;
    setLevel(next);
    localStorage.setItem(LEVEL_KEY, String(next));
    play([{ transform: "scale(1)" }, { transform: "scale(0.88, 0.92)", offset: 0.35 }, { transform: "scale(1)" }], 220);
    if (next === LEVELS) {
      chord();
      speak({ kind: "secret", text: SECRET, ms: 6500, prio: 3 });
    } else blip(next);
    setCount((c) => (c === null ? c : c + 1));
    pending.current += 1;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, FLUSH_MS);
  }

  function act(action: NonNullable<Say["action"]>) {
    const behavior: ScrollBehavior = reducedMotion() ? "auto" : "smooth";
    if (action === "top") window.scrollTo({ top: 0, behavior });
    else document.getElementById("contact")?.scrollIntoView({ behavior });
    cheer();
    sayRef.current = null;
    setSay(null);
  }

  const delivered = level >= LEVELS;
  const label = delivered
    ? "Hello delivered to Dhruv. Tap to wave again."
    : `Say hello to Dhruv: ${level} of ${LEVELS}`;
  const eyes: PacketEyes = mood === "dizzy" ? "spiral" : mood === "sleep" ? "closed" : mood === "happy" ? "happy" : "auto";

  if (!shown) return null;

  return (
    <aside ref={dockRef} aria-label="Packet, a small game: tap to say hello" className={styles.dock}>
      <div
        ref={swingRef}
        className={`${styles.swingIn} relative flex flex-col items-center gap-0.5 rounded-xl border border-border bg-background/90 px-2.5 pt-2 pb-1.5 shadow-float backdrop-blur-sm min-[1360px]:border-0 min-[1360px]:bg-transparent min-[1360px]:p-0 min-[1360px]:shadow-none min-[1360px]:backdrop-blur-none`}
      >
        <div ref={leanRef} className={cn(styles.lean, mood === "dizzy" && styles.dizzy)}>
          <button
            type="button"
            onClick={tap}
            aria-label={label}
            className="relative grid size-14 cursor-pointer place-items-center rounded-lg outline-offset-2 select-none [-webkit-tap-highlight-color:transparent] min-[1360px]:size-[4.5rem]"
          >
            <span ref={artRef} className="block w-full">
              <PacketArt level={level} eyes={eyes} cap={cap} stamps={stamps.length} id="packet-float" />
            </span>
            {mood === "sleep" ? (
              <span className={styles.zz} aria-hidden="true">
                <span>z</span>
                <span>z</span>
              </span>
            ) : null}
          </button>
        </div>
        {count !== null ? (
          <span className="font-mono text-xs text-muted-foreground tabular-nums" aria-live="polite">
            {count.toLocaleString("en-US")} hellos
          </span>
        ) : null}
        {say ? <Bubble key={`${say.kind}-${say.text}`} say={say} onAction={act} /> : null}
      </div>
    </aside>
  );
}
