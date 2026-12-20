"use client";

import { useEffect, useRef, useState } from "react";
import { EGG_IDS, EGGS_EVENT, eggSignal, findEgg, foundEggs, reducedMotion } from "@/lib/eggs";
import styles from "./eggs.module.css";

/** "Secrets 3 / 10": shows once the first egg is found. Opens the terminal's list. */
export function SecretsMark() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const sync = () => setN(foundEggs().length);
    sync();
    window.addEventListener(EGGS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EGGS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  if (n === 0) return null;
  return (
    <button
      type="button"
      onClick={() => eggSignal("terminal", "secrets")}
      className="font-mono text-xs tabular-nums hover:text-foreground"
    >
      Secrets {n} / {EGG_IDS.length}
    </button>
  );
}

/** A small horseshoe in the footer. Click it (or type "horse") and a horse gallops along the bottom of the screen. */
export function Horse() {
  const [run, setRun] = useState(0);
  const [note, setNote] = useState(false);
  const horse = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const go = () => setRun((r) => r + 1);
    window.addEventListener("egg:horse", go);
    return () => window.removeEventListener("egg:horse", go);
  }, []);

  useEffect(() => {
    const el = horse.current;
    if (!run || !el) return;
    findEgg("horse");
    setNote(true);
    const still = reducedMotion();
    const a = still
      ? el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], {
          duration: 2600,
        })
      : el.animate([{ transform: "translateX(-100px)" }, { transform: `translateX(${window.innerWidth + 20}px)` }], {
          duration: Math.max(1800, window.innerWidth * 1.8),
          easing: "linear",
        });
    const t = setTimeout(() => setNote(false), 4000);
    return () => {
      a.cancel();
      clearTimeout(t);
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
          ref={horse}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 z-40 text-foreground"
          style={reducedMotion() ? { left: "50%", opacity: 0 } : { transform: "translateX(-100px)" }}
        >
          <svg viewBox="0 0 78 52" width="78" height="52">
            <g className={styles.body} fill="currentColor">
              <path d="M18 18C22 13 34 13 46 14c4 0 7-2 9-5l5-6c1-2 4-3 5-1l1-2 1 3c3 2 6 6 8 9 1 2-1 4-3 3l-6-2c-3 2-5 5-6 9-1 5-4 9-10 9H26c-6 0-10-4-10-8 0-2 1-4 2-5Z" />
              <path d="M18 19c-8-1-12 5-13 14 4-5 8-8 12-9Z" />
              <path d="M56 9c-2 4-4 6-7 7" fill="none" stroke="var(--background)" strokeWidth="1" />
              <circle cx="68" cy="6" r="1" fill="var(--background)" />
            </g>
            <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
              <path className={styles.legA} d="M53 28v20" />
              <path className={styles.legB} d="M48 29v19" />
              <path className={styles.legA} d="M26 29v19" />
              <path className={styles.legB} d="M21 27v21" />
            </g>
          </svg>
        </div>
      ) : null}
    </>
  );
}
