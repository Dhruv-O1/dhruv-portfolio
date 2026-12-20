"use client";

import { useEffect, useRef } from "react";
import styles from "./layer-stack.module.css";

/**
 * The parts of the hero phone that need script:
 * - it plays once when on screen: [data-pip] (the call shrinks into PiP), then [data-open]
 *   (CSS eases --open from 0 to 1); with reduced motion both are set at once, with no ease.
 * - Each side label sits level with its slab's right corner, with a line that ends on it.
 */
export function LayerScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const labels = [...scene.querySelectorAll<HTMLElement>("[data-label]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const placeLabels = () => {
      const box = scene.getBoundingClientRect();
      const corners = labels.map((label) => {
        const r = scene.querySelector(`[data-anchor="${label.dataset.label}"]`)?.getBoundingClientRect();
        return r ? { x: r.left - box.left, y: r.top - box.top } : null;
      });
      const lx = Math.max(...corners.map((c) => c?.x ?? 0)) + (box.width < 400 ? 22 : 30);
      scene.style.setProperty("--lx", `${lx.toFixed(1)}px`);
      labels.forEach((label, i) => {
        const c = corners[i];
        if (!c) return;
        label.style.setProperty("--y", `${c.y.toFixed(1)}px`);
        label.style.setProperty("--reach", `${(lx - c.x).toFixed(1)}px`);
      });
    };

    // Start closed every time this runs. Next.js keeps the home page alive (hidden) while another
    // page is open and runs this again when the visitor comes back, so the opening plays again.
    delete scene.dataset.open;
    delete scene.dataset.pip;

    // Labels are placed on the open position at once (the ghost planes), then fade in as it opens.
    placeLabels();
    window.addEventListener("resize", placeLabels);

    // Once the phone is mostly on screen: the call goes PiP at 0.6 s (the app goes to the
    // background), then the layers open at 1.2 s; the CSS eases make it all done by about 2 s.
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const go = (key: "pip" | "open", ms: number) =>
          timers.push(window.setTimeout(() => (scene.dataset[key] = ""), reduce ? 0 : ms));
        go("pip", 600);
        go("open", 1200);
      },
      { threshold: 0.5 },
    );
    io.observe(scene);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", placeLabels);
    };
  }, []);

  return (
    <div ref={ref} className={styles.scene}>
      {children}
    </div>
  );
}
