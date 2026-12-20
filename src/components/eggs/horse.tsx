"use client";

import { useEffect, useRef, useState } from "react";
import { findEgg, reducedMotion } from "@/lib/eggs";

// Easter egg: horse riding. Click the horseshoe in the footer (or type "horse"): a horse
// gallops in along the bottom of the screen, stops in the middle, rears up on its hind legs,
// then runs off to the right. One timeline in requestAnimationFrame moves the body and every
// leg joint, so the gait and the rear-up bend like a real horse. Reduced motion: it stands in
// the middle in the rear-up pose for a moment, then fades.

type Leg = { x: number; y: number; upper: number; lower: number; far: boolean; front: boolean; offset: number };
/** Hip or shoulder points, segment lengths, and gallop phase offsets (a 4-beat gallop). */
const LEGS: Leg[] = [
  { x: 42, y: 52, upper: 24, lower: 20, far: true, front: false, offset: 0.1 },
  { x: 95, y: 58, upper: 20, lower: 18, far: true, front: true, offset: 0.6 },
  { x: 36, y: 52, upper: 24, lower: 20, far: false, front: false, offset: 0 },
  { x: 89, y: 58, upper: 20, lower: 18, far: false, front: true, offset: 0.5 },
];
const GROUND = 96;
/** The body rears up around the near hind hoof. */
const PIVOT = { x: 36, y: GROUND };
const W = 140;

const T = { stop: 1500, up: 2300, hold: 3000, down: 3450, end: 5000 };

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function Horse() {
  const [run, setRun] = useState(0);
  const [note, setNote] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const body = useRef<SVGGElement>(null);
  const tail = useRef<SVGGElement>(null);
  const legs = useRef<(SVGGElement | null)[]>([]);
  const knees = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const go = () => setRun((r) => r + 1);
    window.addEventListener("egg:horse", go);
    return () => window.removeEventListener("egg:horse", go);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!run || !el) return;
    findEgg("horse");
    setNote(true);
    const noteTimer = setTimeout(() => setNote(false), 5000);

    const vw = window.innerWidth;
    const mid = vw / 2 - W / 2;

    /** Pose: x on screen, body lift and tilt, and each leg's two joint angles. */
    const pose = (x: number, bob: number, tilt: number, angles: [number, number][], tailA: number) => {
      el.style.transform = `translateX(${x.toFixed(1)}px)`;
      body.current?.setAttribute("transform", `translate(0 ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)} ${PIVOT.x} ${PIVOT.y})`);
      tail.current?.setAttribute("transform", `rotate(${tailA.toFixed(1)} 27 42)`);
      LEGS.forEach((l, i) => {
        legs.current[i]?.setAttribute("transform", `translate(${l.x} ${l.y}) rotate(${angles[i][0].toFixed(1)})`);
        knees.current[i]?.setAttribute("transform", `translate(0 ${l.upper}) rotate(${angles[i][1].toFixed(1)})`);
      });
    };

    /** Gallop leg angles at phase p (0–1 per stride), scaled by k (0 = standing). */
    const gallop = (p: number, k: number): [number, number][] =>
      LEGS.map((l) => {
        const s = Math.sin(2 * Math.PI * (p + l.offset));
        const lift = Math.max(0, Math.sin(2 * Math.PI * (p + l.offset + 0.25)));
        const upper = (l.front ? 34 : 30) * s * k;
        const lower = (l.front ? 70 : -45) * lift * k;
        return [upper, lower];
      });

    /** Rear-up pose at r (0–1), with the front legs pawing by paw (0–1). */
    const rear = (r: number, paw: number): [number, number][] =>
      LEGS.map((l) => {
        if (!l.front) return [mix(0, l.far ? 14 : 8, r), mix(0, -18, r)];
        const swing = Math.sin(paw * Math.PI * 4) * 14 * r;
        return [mix(0, l.far ? -70 : -55, r) + swing, mix(0, 105, r)];
      });

    if (reducedMotion()) {
      pose(mid, 0, -34, rear(1, 0), 20);
      const a = el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], {
        duration: 2600,
        fill: "forwards",
      });
      return () => {
        a.cancel();
        clearTimeout(noteTimer);
      };
    }

    el.style.opacity = "1";
    const start = performance.now();
    let stride = 0;
    let last = start;
    let frame = 0;
    const tick = (now: number) => {
      const t = now - start;
      const dt = now - last;
      last = now;

      if (t < T.stop) {
        // Gallop in and slow to a stop in the middle.
        const k = t < T.stop - 400 ? 1 : ease(clamp01((T.stop - t) / 400));
        stride += (dt / 420) * Math.max(k, 0.35);
        const x = mix(-W - 10, mid, 1 - Math.pow(1 - t / T.stop, 2));
        pose(x, -2.5 * Math.abs(Math.sin(Math.PI * 2 * stride)) * k, 0, gallop(stride, k), 8 * k);
      } else if (t < T.hold) {
        // Rear up and paw the air.
        const r = ease(clamp01((t - T.stop) / (T.up - T.stop)));
        const paw = clamp01((t - T.stop) / (T.hold - T.stop));
        pose(mid, 0, -38 * r, rear(r, paw), 22 * r);
      } else if (t < T.down) {
        // Come back down onto the front hooves.
        const r = 1 - ease(clamp01((t - T.hold) / (T.down - T.hold)));
        pose(mid, 0, -38 * r, rear(r, 1), 22 * r);
      } else if (t < T.end) {
        // Gallop off to the right.
        const u = clamp01((t - T.down) / (T.end - T.down));
        const k = ease(clamp01(u * 4));
        stride += (dt / 400) * Math.max(k, 0.35);
        const x = mix(mid, vw + 20, u * u);
        pose(x, -2.5 * Math.abs(Math.sin(Math.PI * 2 * stride)) * k, 0, gallop(stride, k), 8 * k);
      } else {
        el.style.opacity = "0";
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(noteTimer);
      el.style.opacity = "0";
    };
  }, [run]);

  return (
    <>
      <span className="inline-flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          aria-label="Horseshoe"
          title="Giddy up"
          className="grid size-8 place-items-center rounded-md hover:bg-muted hover:text-foreground"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 20C3 14 3 8 7 5c2-1.5 8-1.5 10 0 4 3 4 9 1 15" />
            <path d="M7 20H4.5M19.5 20H17" />
          </svg>
        </button>
        <span aria-live="polite" className={note ? "text-xs" : "sr-only"}>
          {note ? "Off the keyboard, I ride horses." : ""}
        </span>
      </span>
      {run ? (
        <div
          ref={wrap}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-1 left-0 z-40 text-foreground opacity-0"
          style={{ width: W }}
        >
          <svg viewBox={`0 0 ${W} 100`} width={W} height="100" className="overflow-visible">
            <ellipse cx="64" cy={GROUND + 1} rx="46" ry="2.5" fill="currentColor" opacity="0.12" />
            <g ref={body}>
              {/* Far legs first, a little lighter, for depth. */}
              {LEGS.map((l, i) =>
                l.far ? <LegShape key={i} leg={l} far legRef={(n) => (legs.current[i] = n)} kneeRef={(n) => (knees.current[i] = n)} /> : null,
              )}
              <g ref={tail} fill="currentColor">
                <path d="M28 42C16 42 10 54 11 74c3-7 7-14 11-19-2 8-1 15 3 21-1-12 1-23 6-30Z" />
              </g>
              <path
                fill="currentColor"
                d="M30 40C42 34 62 36 80 35c8-3 14-13 20-22 3-4 6-6 8-6l-1-6 4 5c5 2 10 9 15 17 2 3 4 7 3 9-1 2-4 2-7 1-3-1-6-3-9-6-3 1-4 5-6 9-2 6-4 12-6 18-1 6-6 9-14 9-14 2-32 2-42-1-6-2-12-4-16-6-6-2-8-10-6-14 1-2 3-3 6-4Z"
              />
              {/* Mane along the crest, and the eye. */}
              <path d="M80 35c6-5 12-15 19-23 3-4 7-6 9-5l-4 2-2 4-5 4-2 5-5 4-2 5-4 3Z" fill="currentColor" />
              <circle cx="113.5" cy="14.5" r="1" fill="var(--background)" opacity="0.7" />
              {LEGS.map((l, i) =>
                l.far ? null : <LegShape key={i} leg={l} legRef={(n) => (legs.current[i] = n)} kneeRef={(n) => (knees.current[i] = n)} />,
              )}
            </g>
          </svg>
        </div>
      ) : null}
    </>
  );
}

function LegShape({
  leg,
  far = false,
  legRef,
  kneeRef,
}: {
  leg: Leg;
  far?: boolean;
  legRef: (n: SVGGElement | null) => void;
  kneeRef: (n: SVGGElement | null) => void;
}) {
  const u = leg.upper;
  const w = leg.front ? 4.6 : 6.2;
  return (
    <g ref={legRef} transform={`translate(${leg.x} ${leg.y})`} fill="currentColor" opacity={far ? 0.62 : 1}>
      {/* Upper leg: thick at the body, thin at the knee or hock. */}
      <path d={`M${-w} -4 L${w} -4 L2.4 ${u} L-2.4 ${u} Z`} />
      <circle cx="0" cy={u} r="2.6" />
      <g ref={kneeRef} transform={`translate(0 ${u})`}>
        {/* Lower leg (cannon), fetlock and hoof. */}
        <path d={`M-2 0 L2 0 L1.7 ${leg.lower - 5} L2.8 ${leg.lower - 1} L3.4 ${leg.lower} L-2.6 ${leg.lower} L-1.9 ${leg.lower - 5} Z`} />
      </g>
    </g>
  );
}
