"use client";

import { useEffect, useRef } from "react";

const NOISE = "#%&*@$ABCDEFGHJKXYZ0123456789";

/**
 * The name in the header. On every page load, random code characters settle into it
 * (about 0.8 s, like Packet's secret message), then it turns into the heading font. The header
 * stays mounted between pages, so moving around the site does not replay it; a reload does.
 * The real name is always in the page (for layout, search and screen readers); the scramble is
 * drawn on top of it, so nothing moves. Reduced motion: just the name.
 */
export function NameCipher({ name }: { name: string }) {
  const real = useRef<HTMLSpanElement>(null);
  const fx = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const r = real.current;
    const f = fx.current;
    if (!r || !f) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...name];
    const draw = (done: number) => {
      f.textContent = letters
        .map((c, k) => (c === " " || k < done ? c : NOISE[Math.floor(Math.random() * NOISE.length)]))
        .join("");
    };
    let done = 0;
    let tick = 0;
    draw(0);
    r.style.visibility = "hidden";
    f.hidden = false;
    const start = window.setTimeout(() => {
      tick = window.setInterval(() => {
        done += 0.5;
        draw(done);
        if (done >= letters.length) {
          window.clearInterval(tick);
          r.style.visibility = "";
          f.hidden = true;
        }
      }, 28);
    }, 200);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(tick);
      r.style.visibility = "";
      f.hidden = true;
    };
  }, [name]);

  return (
    <span className="relative inline-block">
      <span ref={real}>{name}</span>
      <span
        ref={fx}
        hidden
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex items-center font-mono text-base font-semibold whitespace-nowrap [font-stretch:87.5%]"
      />
    </span>
  );
}
