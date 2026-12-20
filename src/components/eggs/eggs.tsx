"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { eggSignal, findEgg } from "@/lib/eggs";
import { Terminal } from "./terminal";
import { Shortcuts } from "./shortcuts";
import { Reactor } from "./reactor";

// Mounted once in the layout. Listens for typed words and shortcuts anywhere on the page
// (never while the visitor types in a field), says hello in the console, and holds the
// terminal and the shortcuts panel.

const WORDS: Record<string, () => void> = {
  sudo: () => eggSignal("terminal", "sudo "),
  jarvis: () => eggSignal("jarvis"),
  peaky: () => eggSignal("peaky"),
  horse: () => eggSignal("horse"),
};
const GO: Record<string, string> = { w: "work", e: "experience", s: "skills", a: "about", c: "contact" };

const typingIn = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

export function Eggs() {
  const router = useRouter();
  const [help, setHelp] = useState(false);

  // Console hello, once per page load.
  useEffect(() => {
    const w = window as typeof window & { dhruv?: unknown };
    if (w.dhruv) return;
    const found = () => findEgg("console");
    w.dhruv = {
      help: () => (found(), "dhruv.stack() · dhruv.hire() · dhruv.secrets() · dhruv.terminal()"),
      stack: () => (found(), "React Native, down to Swift. Next.js, Node, Redis, CSS 3D."),
      hire: () => (found(), router.push("/#contact"), "Good choice. Taking you to Contact…"),
      secrets: () => (found(), eggSignal("terminal", "secrets"), "Opened the terminal. Look at the bottom left."),
      terminal: () => (found(), eggSignal("terminal"), "Opened. Or press ` any time."),
    };
    console.log(
      "%c ┌──────┐\n │ ◕  ◕ │  Looking under the hood?\n │  ‿   │  Type dhruv.help()\n └──────┘",
      "font: 12px/1.4 ui-monospace, monospace; color: #886600",
    );
  }, [router]);

  // Typed words and shortcuts.
  useEffect(() => {
    let buf = "";
    let lastG = 0;
    const go = (id: string) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else router.push(`/#${id}`);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || typingIn(e.target)) return;
      const k = e.key;
      if (k === "`") {
        e.preventDefault();
        eggSignal("terminal");
        return;
      }
      if (k === "?") {
        setHelp((h) => !h);
        findEgg("shortcuts");
        return;
      }
      if (k === "Escape") {
        setHelp(false);
        return;
      }
      if (k.length !== 1) return;
      const low = k.toLowerCase();
      buf = (buf + low).slice(-12);
      for (const [word, run] of Object.entries(WORDS)) {
        if (buf.endsWith(word)) {
          buf = "";
          run();
          return;
        }
      }
      const now = performance.now();
      if (now - lastG < 900 && GO[low]) {
        lastG = 0;
        setHelp(false);
        go(GO[low]);
        return;
      }
      if (low === "g") lastG = now;
      else if (low === "t") window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <>
      <Terminal />
      <Reactor />
      {help ? <Shortcuts onClose={() => setHelp(false)} /> : null}
    </>
  );
}
