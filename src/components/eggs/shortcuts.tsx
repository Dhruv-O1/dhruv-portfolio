"use client";

import { useEffect, useRef } from "react";

const ROWS: [string[], string][] = [
  [["g", "w"], "Work"],
  [["g", "e"], "Experience"],
  [["g", "s"], "Skills"],
  [["g", "a"], "About"],
  [["g", "c"], "Contact"],
  [["t"], "Back to top"],
  [["`"], "Terminal"],
  [["?"], "This list"],
];

/** The "?" panel: keyboard shortcuts. Esc, ? or a click outside closes it. */
export function Shortcuts({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const out = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose();
    };
    window.addEventListener("pointerdown", out);
    return () => window.removeEventListener("pointerdown", out);
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Keyboard shortcuts"
      tabIndex={-1}
      className="fixed top-20 left-1/2 z-50 w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-border bg-background/90 p-5 shadow-[0_1px_2px_rgb(20_20_30/0.08),0_16px_40px_-12px_rgb(20_20_30/0.3)] backdrop-blur-xl outline-none"
    >
      <p className="mb-3 font-heading text-base">Keyboard shortcuts</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        {ROWS.map(([keys, what]) => (
          <div key={what} className="contents">
            <dt className="flex gap-1">
              {keys.map((k, i) => (
                <kbd
                  key={i}
                  className="min-w-6 rounded border border-b-2 border-border bg-card px-1.5 text-center font-mono text-xs leading-5"
                >
                  {k}
                </kbd>
              ))}
            </dt>
            <dd className="text-muted-foreground">{what}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
