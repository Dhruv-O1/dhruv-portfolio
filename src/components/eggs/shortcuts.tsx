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

/**
 * The "?" panel: keyboard shortcuts. A non-modal <dialog popover="auto"> (Modern Web Guidance:
 * dialog, rule 2): the browser closes it on Esc or a click outside, and the page shortcuts still
 * work while it is open. Browsers without the Popover API get the same from the script below.
 */
export function Shortcuts({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Object.hasOwn(HTMLElement.prototype, "popover")) {
      const onToggle = (e: Event) => {
        if ((e as ToggleEvent).newState === "closed") onClose();
      };
      el.addEventListener("toggle", onToggle);
      el.showPopover();
      el.querySelector("button")?.focus();
      return () => {
        el.removeEventListener("toggle", onToggle);
        if (el.matches(":popover-open")) el.hidePopover();
      };
    }
    // Fallback without the Popover API: open it as a plain dialog, close on a click outside.
    // (Esc and "?" are handled in eggs.tsx.)
    el.removeAttribute("popover");
    el.show();
    el.querySelector("button")?.focus();
    const out = (e: PointerEvent) => {
      if (!el.contains(e.target as Node)) onClose();
    };
    window.addEventListener("pointerdown", out);
    return () => window.removeEventListener("pointerdown", out);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      popover="auto"
      aria-labelledby="shortcuts-title"
      className="fixed inset-auto top-20 left-1/2 z-50 m-0 w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-border bg-background/90 p-5 text-foreground shadow-[0_1px_2px_rgb(20_20_30/0.08),0_16px_40px_-12px_rgb(20_20_30/0.3)] backdrop-blur-xl"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 id="shortcuts-title" className="font-heading text-base">
          Keyboard shortcuts
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close keyboard shortcuts"
          className="-mr-2 grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </div>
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
    </dialog>
  );
}
