"use client";

import { useEffect, useRef } from "react";
import styles from "./layer-stack.module.css";

/**
 * The parts of the hero phone that need script:
 * - it opens once, 1 s after it is on screen ([data-open]; CSS eases --p from 0 to 1 over 1 s);
 *   with reduced motion it opens at once, with no ease.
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

    // Labels are placed on the open position at once (the ghost planes), then fade in as it opens.
    placeLabels();
    window.addEventListener("resize", placeLabels);

    // Open 1 s after the phone is mostly on screen; the 1 s CSS ease makes it open at 2 s.
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => (scene.dataset.open = ""), reduce ? 0 : 1000);
      },
      { threshold: 0.5 },
    );
    io.observe(scene);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      window.removeEventListener("resize", placeLabels);
    };
  }, []);

  return (
    <div ref={ref} className={styles.scene}>
      {children}
    </div>
  );
}
