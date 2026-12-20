"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { EGG_IDS, EGGS, eggSignal, findEgg, foundEggs, reducedMotion, type EggId } from "@/lib/eggs";

// A small terminal. Opens with ` (backtick), by typing "sudo" or "jarvis" anywhere, from
// dhruv.terminal() in the console, or from the footer's secrets mark. The passwords hidden in
// the page source, the response headers and humans.txt are typed here.

type Line = { cmd?: string; out: ReactNode };

const PASSWORDS: Record<string, EggId> = { layers: "source", bridge: "headers", saddle: "humans" };
const SECTIONS = ["work", "experience", "skills", "about", "contact"];
const HELP = "help · whoami · stack · ls · cd <section> · secrets · sudo hire dhruv · clear · exit";

/** Text that types out letter by letter (jarvis mode). Shows at once under reduced motion. */
function Typed({ text, cyan = false }: { text: string; cyan?: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reducedMotion()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- no animation: show the text at once
      setN(text.length);
      return;
    }
    const id = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), 22);
    return () => clearInterval(id);
  }, [text]);
  return (
    <span className={cyan ? "text-[#8fe3ff]" : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, n)}</span>
    </span>
  );
}

export function Terminal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [jarvis, setJarvis] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const back = useRef<Element | null>(null);
  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);

  const close = useCallback(() => {
    setOpen(false);
    (back.current as HTMLElement | null)?.focus?.();
  }, []);

  const go = useCallback(
    (id: string) => {
      close();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else router.push(`/#${id}`);
    },
    [close, router],
  );

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      const low = cmd.toLowerCase().replace(/\s+/g, " ");
      // In jarvis mode, plain replies type out like a voice.
      const say = (out: ReactNode) =>
        setLines((l) => [...l, { cmd, out: jarvis && typeof out === "string" ? <Typed text={out} /> : out }]);
      if (!cmd) return;
      // Sent by the reactor when its power-up ends: jarvis mode on, no command shown.
      if (cmd === "__jarvis_online") {
        setJarvis(true);
        findEgg("jarvis");
        setLines((l) => [...l, { out: <Typed text="At your service. Type help to see what I can do." cyan /> }]);
        return;
      }
      history.current = [cmd, ...history.current].slice(0, 20);
      hIndex.current = -1;

      if (low === "clear") return setLines([]);
      if (low === "exit") return close();
      if (low === "help") return say(HELP);
      if (low === "whoami") return say("Someone who opens terminals on portfolio sites. Respect.");
      if (low === "stack") return say("React Native, down to Swift. Next.js, Node, Redis, CSS 3D.");
      if (low === "ls") return say(`${SECTIONS.join("  ")}  secrets.txt`);
      if (low.startsWith("cd ")) {
        const id = low.slice(3).replace(/^[~/.]+/, "");
        if (SECTIONS.includes(id)) {
          say(`Going to ${id}…`);
          setTimeout(() => go(id), 400);
        } else say(`cd: no such section: ${id}`);
        return;
      }
      if (low === "secrets" || low === "cat secrets.txt") {
        const have = foundEggs();
        return say(
          <>
            <span className="text-[#fde118]">
              Secrets found: {have.length} / {EGG_IDS.length}
            </span>
            {EGG_IDS.map((id) => (
              <span key={id} className="block">
                {have.includes(id) ? `✓ ${EGGS[id].name}` : `· ${EGGS[id].hint || EGGS[id].name}`}
              </span>
            ))}
          </>,
        );
      }
      if (low === "sudo hire dhruv") {
        say(<span className="text-[#7fd18f]">Permission granted. Taking you to Contact…</span>);
        setTimeout(() => go("contact"), 900);
        return;
      }
      if (low === "hire dhruv") return say("Permission denied. Try it with sudo.");
      if (low.startsWith("sudo")) return say("dhruv is not in the sudoers file. This incident will be reported.");
      if (low in PASSWORDS) {
        const id = PASSWORDS[low];
        const first = findEgg(id);
        return say(
          <span className="text-[#7fd18f]">
            {first ? `Password accepted. Found: ${EGGS[id].name}.` : "Already found. Type secrets to see the rest."}
          </span>,
        );
      }
      if (low === "jarvis") {
        say("Powering up…");
        eggSignal("jarvis");
        return;
      }
      if (low === "peaky") {
        eggSignal("peaky");
        return say("By order of the Peaky Blinders. Look at Packet.");
      }
      if (low === "horse") {
        eggSignal("horse");
        return say("Saddling up. Look at the footer.");
      }
      say(`command not found: ${cmd.split(" ")[0]}. Try help`);
    },
    [close, go, jarvis],
  );

  // Open on request. Text that ends in a space is put in the prompt to finish; other text runs.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const text = (e as CustomEvent<string | undefined>).detail;
      if (!open) back.current = document.activeElement;
      setOpen(true);
      findEgg("terminal");
      if (text?.endsWith(" ")) setValue(text);
      else if (text) run(text);
      requestAnimationFrame(() => input.current?.focus());
    };
    window.addEventListener("egg:terminal", onOpen);
    return () => window.removeEventListener("egg:terminal", onOpen);
  }, [open, run]);

  // Focus the prompt each time the terminal opens.
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Terminal"
      className="fixed bottom-3 left-3 z-50 flex max-h-[min(26rem,60vh)] w-[min(30rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121418] font-mono text-[13px] leading-relaxed text-[#d8dde3] shadow-[0_2px_4px_rgb(0_0_0/0.2),0_24px_60px_-16px_rgb(0_0_0/0.55)]"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2">
        {jarvis ? (
          <span
            aria-hidden="true"
            className="grid size-5 place-items-center rounded-full border-2 border-[#7fdcff] shadow-[0_0_10px_#4cc9f0,inset_0_0_6px_#4cc9f0]"
          >
            <span className="size-2 rounded-full bg-[#e8fbff] shadow-[0_0_8px_#7fdcff]" />
          </span>
        ) : null}
        <span className="flex-1 text-xs text-[#8b939c]">{jarvis ? "jarvis mode" : "dhruv@portfolio ~"}</span>
        <button
          type="button"
          onClick={close}
          aria-label="Close terminal"
          className="grid size-8 place-items-center rounded text-[#8b939c] hover:bg-white/10 hover:text-white"
        >
          ✕
        </button>
      </div>
      <div ref={log} className="min-h-24 flex-1 overflow-y-auto px-3 py-2" aria-live="polite">
        {lines.length === 0 ? <p className="text-[#8b939c]">Type help and press Enter.</p> : null}
        {lines.map((l, i) => (
          <div key={i} className="mb-1.5">
            {l.cmd ? (
              <p>
                <span className="text-[#fde118]">$</span> {l.cmd}
              </p>
            ) : null}
            <div className="text-[#b8bfc7]">{l.out}</div>
          </div>
        ))}
      </div>
      <form
        className="flex items-center gap-2 border-t border-white/10 px-3 py-2"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
      >
        <span className="text-[#fde118]" aria-hidden="true">
          $
        </span>
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
            e.preventDefault();
            const h = history.current;
            hIndex.current = Math.max(-1, Math.min(h.length - 1, hIndex.current + (e.key === "ArrowUp" ? 1 : -1)));
            setValue(hIndex.current < 0 ? "" : h[hIndex.current]);
          }}
          aria-label="Command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="flex-1 bg-transparent text-base text-[#d8dde3] outline-none sm:text-[13px]"
        />
      </form>
    </div>
  );
}
