"use client";

import { useEffect, useRef, useState } from "react";
import { LEVELS, PacketArt } from "./packet-art";
import { blip, chord } from "./sound";

// Packet: tap to seal a message for Dhruv. Each tap fills it, plays a note and adds to a count
// shared by every visitor. After 6 taps it is delivered. See DESIGN.md ("Packet").

const LEVEL_KEY = "packet:level";
const FLUSH_MS = 600;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Packet() {
  const [level, setLevel] = useState(0);
  const [count, setCount] = useState<number | null>(null);
  const artRef = useRef<HTMLSpanElement>(null);
  const pending = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore this visitor's level and load the global count.
  useEffect(() => {
    const saved = Number(localStorage.getItem(LEVEL_KEY));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
    if (saved > 0) setLevel(Math.min(saved, LEVELS));
    fetch("/api/packet")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number } | null) => {
        if (typeof d?.count === "number") setCount(d.count);
      })
      .catch(() => {});
  }, []);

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

  function animate(kind: "squish" | "wiggle") {
    const el = artRef.current;
    if (!el || reducedMotion()) return;
    const frames =
      kind === "squish"
        ? [{ transform: "scale(1)" }, { transform: "scale(0.88, 0.92)", offset: 0.35 }, { transform: "scale(1)" }]
        : [{ transform: "rotate(0)" }, { transform: "rotate(-7deg)", offset: 0.3 }, { transform: "rotate(5deg)", offset: 0.65 }, { transform: "rotate(0)" }];
    el.animate(frames, { duration: kind === "squish" ? 220 : 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }

  function tap() {
    if (level >= LEVELS) {
      animate("wiggle");
      blip(LEVELS);
      return;
    }
    const next = level + 1;
    setLevel(next);
    localStorage.setItem(LEVEL_KEY, String(next));
    animate("squish");
    if (next === LEVELS) chord();
    else blip(next);
    setCount((c) => (c === null ? c : c + 1));
    pending.current += 1;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, FLUSH_MS);
  }

  const delivered = level >= LEVELS;
  const label = delivered
    ? "Message delivered to Dhruv. Tap to wave again."
    : `Seal a message for Dhruv: ${level} of ${LEVELS}`;

  return (
    <aside
      aria-label="Packet, a small game: tap to seal a message"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 flex flex-col items-center gap-0.5 rounded-xl border border-border bg-background/90 px-2.5 pt-2 pb-1.5 shadow-float backdrop-blur-sm min-[1360px]:top-1/2 min-[1360px]:right-6 min-[1360px]:bottom-auto min-[1360px]:left-auto min-[1360px]:-translate-y-1/2 min-[1360px]:border-0 min-[1360px]:bg-transparent min-[1360px]:p-0 min-[1360px]:shadow-none min-[1360px]:backdrop-blur-none"
    >
      <button
        type="button"
        onClick={tap}
        aria-label={label}
        className="grid size-14 cursor-pointer place-items-center rounded-lg outline-offset-2 select-none [-webkit-tap-highlight-color:transparent] min-[1360px]:size-[4.5rem]"
      >
        <span ref={artRef} className="block w-full">
          <PacketArt level={level} />
        </span>
      </button>
      {count !== null ? (
        <span className="font-mono text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {count.toLocaleString("en-US")} sealed
        </span>
      ) : null}
    </aside>
  );
}
