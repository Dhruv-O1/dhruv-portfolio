"use client";

import { useEffect, useRef } from "react";
import styles from "./layer-stack.module.css";

/**
 * The parts of the hero layer stack that need script:
 * - each side label sits level with its slab's right corner, with a line that ends on it;
 * - on desktop the whole stack turns a little toward the cursor, and eases back.
 * The slabs, drawings, posts and signal are plain CSS in layer-stack.tsx.
 */
export function LayerScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const tilt = scene.querySelector<HTMLElement>(`.${styles.tilt}`);
    const labels = [...scene.querySelectorAll<HTMLElement>("[data-label]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Labels: one column right of the stack; each one level with its slab's right corner.
    const placeLabels = () => {
      const box = scene.getBoundingClientRect();
      const corners = labels.map((label) => {
        const a = scene.querySelector<HTMLElement>(`[data-anchor="${label.dataset.label}"]`);
        const r = a?.getBoundingClientRect();
        return r ? { x: r.left - box.left, y: r.top - box.top } : null;
      });
      const right = Math.max(...corners.map((c) => c?.x ?? 0));
      const lx = right + (box.width < 400 ? 22 : 30);
      scene.style.setProperty("--lx", `${lx.toFixed(1)}px`);
      labels.forEach((label, i) => {
        const c = corners[i];
        if (!c) return;
        label.style.setProperty("--y", `${c.y.toFixed(1)}px`);
        label.style.setProperty("--reach", `${(lx - c.x).toFixed(1)}px`);
      });
      scene.dataset.placed = "true";
    };
    placeLabels();

    // Tilt: ease toward the target every frame, and stop when it is there.
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    const step = () => {
      now.x += (target.x - now.x) * 0.12;
      now.y += (target.y - now.y) * 0.12;
      tilt?.style.setProperty("--tx", `${now.x.toFixed(2)}deg`);
      tilt?.style.setProperty("--ty", `${now.y.toFixed(2)}deg`);
      placeLabels();
      frame = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    const aim = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      const dx = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2));
      const dy = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2));
      // The stack's face turns toward the cursor.
      aim(-dx * 7, -dy * 5);
    };
    const onLeave = () => aim(0, 0);

    if (canHover && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("resize", placeLabels);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", placeLabels);
    };
  }, []);

  return (
    <div ref={ref} className={styles.scene}>
      {children}
    </div>
  );
}
