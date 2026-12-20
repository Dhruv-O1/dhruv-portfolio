"use client";

import { useEffect, useState } from "react";
import { eggSignal, reducedMotion } from "@/lib/eggs";
import { jarvisSay } from "@/lib/voice";
import styles from "./reactor.module.css";

// Easter egg: Jarvis. Typing "jarvis" plays a 2.8 s power-up in the middle of the screen: HUD
// rings draw in and turn, ten coils light up one by one around a reactor (our own drawing), the
// core glows, "At your service." types out, then the reactor shrinks into the terminal's corner
// and the terminal opens in jarvis mode. Reduced motion: the terminal opens straight away.

const LINE = "At your service.";
const COILS = Array.from({ length: 10 }, (_, i) => i * 36);
const MS = 2800;

/** onReady: called once its "egg:jarvis" listener is on (it is loaded on first use, see eggs.tsx). */
export function Reactor({ onReady }: { onReady?: () => void } = {}) {
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const go = () => {
      if (reducedMotion()) eggSignal("terminal", "__jarvis_online_speak");
      else setRun((r) => r + 1);
    };
    window.addEventListener("egg:jarvis", go);
    return () => window.removeEventListener("egg:jarvis", go);
  }, []);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => {
    if (!run) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restart the typed line for a new run
    setTyped(0);
    let n = 0;
    let tick: ReturnType<typeof setInterval> | undefined;
    const typeStart = setTimeout(() => {
      jarvisSay(LINE);
      tick = setInterval(() => {
        n += 1;
        setTyped(n);
        if (n >= LINE.length) clearInterval(tick);
      }, 45);
    }, 1150);
    const done = setTimeout(() => {
      setRun(0);
      eggSignal("terminal", "__jarvis_online");
    }, MS);
    return () => {
      clearTimeout(typeStart);
      clearTimeout(done);
      clearInterval(tick);
    };
  }, [run]);

  if (!run) return null;

  return (
    <div key={run} aria-hidden="true" className={styles.overlay}>
      <div className={styles.stage}>
        <svg viewBox="-100 -100 200 200" className={styles.svg}>
          <defs>
            <radialGradient id="reactor-core">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.45" stopColor="#c9f4ff" />
              <stop offset="1" stopColor="#4cc9f0" />
            </radialGradient>
          </defs>
          {/* HUD rings: draw in, then turn. */}
          <circle r="94" className={`${styles.ring} ${styles.spinA}`} pathLength="100" strokeDasharray="22 3 8 3" />
          <circle r="84" className={`${styles.ticks} ${styles.spinB}`} />
          <g className={styles.spinA}>
            <path d="M -74 0 A 74 74 0 0 1 0 -74" className={styles.arc} />
            <path d="M 74 0 A 74 74 0 0 1 0 74" className={styles.arc} />
          </g>
          {/* Housing, coils and core. */}
          <circle r="58" className={styles.housing} />
          <circle r="34" className={styles.housing} />
          {COILS.map((a, i) => (
            <rect
              key={a}
              x="-6"
              y="-55"
              width="12"
              height="19"
              rx="3"
              transform={`rotate(${a})`}
              className={styles.coil}
              style={{ animationDelay: `${600 + i * 85}ms` }}
            />
          ))}
          <circle r="24" fill="url(#reactor-core)" className={styles.core} />
          <circle r="12" fill="#fff" className={styles.core} />
        </svg>
        <p className={styles.voice}>
          {LINE.slice(0, typed)}
          <span className={styles.caret} />
        </p>
        <p className={styles.status}>{typed >= LINE.length ? "jarvis online" : " "}</p>
      </div>
    </div>
  );
}
