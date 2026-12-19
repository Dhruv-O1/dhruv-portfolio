"use client";

import { useEffect, useRef } from "react";
import styles from "./layer-stack.module.css";

/**
 * The parts of the hero phone that need script:
 * - --p follows the scroll (0 = closed phone, 1 = open layers). Native scroll, no scroll-jacking;
 *   with reduced motion the phone is simply shown open.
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

    const setP = (p: number) => {
      scene.style.setProperty("--p", p.toFixed(3));
      if (p > 0.6) scene.dataset.open = "";
      else delete scene.dataset.open;
      placeLabels();
    };

    if (reduce) {
      setP(1);
      window.addEventListener("resize", placeLabels);
      return () => window.removeEventListener("resize", placeLabels);
    }

    // Opening starts when the scene is 60% down the screen (at once on desktop, where it is in the
    // first screen) and is done after 160px of scrolling: one or two wheel steps, one short swipe.
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const docTop = scene.getBoundingClientRect().top + window.scrollY;
      const start = Math.max(0, docTop - vh * 0.6);
      setP(Math.min(1, Math.max(0, (window.scrollY - start) / 160)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={styles.scene}>
      {children}
    </div>
  );
}
