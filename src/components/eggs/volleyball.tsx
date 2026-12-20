"use client";

import { useEffect, useRef, useState } from "react";
import { findEgg, reducedMotion } from "@/lib/eggs";
import { NoteKeepItUp } from "@/components/hand-notes";
import styles from "./eggs.module.css";

const SIZE = 26;
const GRAVITY = 0.32;
const HIT = 7.2;

/**
 * A small volleyball rests under the About list. Tap it to keep it in the air; it counts the
 * rally and keeps the best one. A rally of 3 finds the egg. Under reduced motion the ball
 * stays still and each tap just counts.
 */
export function Volleyball() {
  const court = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLButtonElement>(null);
  const state = useRef({ x: 0, y: 0, vx: 0, vy: 0, raf: 0, last: 0 });
  const [rally, setRally] = useState(0);
  const [best, setBest] = useState(0);
  const [played, setPlayed] = useState(false);
  const rallyRef = useRef(0);

  useEffect(() => {
    const c = court.current;
    const s = state.current;
    if (!c) return;
    s.x = c.clientWidth - SIZE - 4;
    draw();
    return () => cancelAnimationFrame(s.raf);
  }, []);

  function draw() {
    const s = state.current;
    if (ball.current) ball.current.style.transform = `translate(${s.x}px, ${-s.y}px)`;
  }

  function count(n: number) {
    rallyRef.current = n;
    setRally(n);
    setBest((b) => Math.max(b, n));
    if (n >= 3) findEgg("volley");
  }

  function step(t: number) {
    const s = state.current;
    const c = court.current;
    if (!c) return;
    const k = Math.min((t - s.last) / 16.7, 3);
    s.last = t;
    s.vy -= GRAVITY * k;
    s.y += s.vy * k;
    s.x += s.vx * k;
    const maxX = c.clientWidth - SIZE;
    if (s.x < 0 || s.x > maxX) {
      s.vx = -s.vx;
      s.x = Math.max(0, Math.min(maxX, s.x));
    }
    if (s.y <= 0) {
      s.y = 0;
      s.vy = 0;
      s.vx = 0;
      s.raf = 0;
      draw();
      count(0);
      return;
    }
    draw();
    s.raf = requestAnimationFrame(step);
  }

  function hit() {
    setPlayed(true);
    if (reducedMotion()) return count(rallyRef.current + 1);
    const s = state.current;
    s.vy = HIT;
    s.vx = (Math.random() - 0.5) * 4;
    count(rallyRef.current + 1);
    if (!s.raf) {
      s.last = performance.now();
      s.raf = requestAnimationFrame(step);
    }
  }

  return (
    <div className="mt-8">
      <div ref={court} className="relative h-28 border-b border-border">
        {played ? null : <NoteKeepItUp className="-top-2 right-10" />}
        <button
          ref={ball}
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            hit();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              hit();
            }
          }}
          aria-label="A volleyball. Tap to keep it up."
          className="absolute bottom-0 left-0 cursor-pointer touch-manipulation rounded-full p-2.5 -m-2.5 outline-offset-2"
        >
          <span className="relative block" style={{ width: SIZE, height: SIZE }}>
            <span className={styles.ball} />
          </span>
        </button>
      </div>
      <p className="mt-2 min-h-4 font-mono text-xs text-muted-foreground tabular-nums" aria-live="polite">
        {played ? `Rally ${rally} · best ${best}${best >= 3 ? " · I play volleyball too" : ""}` : ""}
      </p>
    </div>
  );
}
