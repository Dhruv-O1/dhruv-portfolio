"use client";

import { useEffect, useState } from "react";
import { EGG_IDS, EGGS_EVENT, eggSignal, foundEggs } from "@/lib/eggs";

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
