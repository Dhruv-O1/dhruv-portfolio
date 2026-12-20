"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { EGG_IDS, EGGS, eggSignal, findEgg, foundEggs, reducedMotion, type EggId } from "@/lib/eggs";
import { jarvisSay, setVoiceMuted, stopVoice, voiceMuted } from "@/lib/voice";

// A small terminal. Opens with ` (backtick), by typing "sudo" or "jarvis" anywhere, from
// dhruv.terminal() in the console, or from the footer's secrets mark. The password hidden in
// the page source is typed here.

type Line = { cmd?: string; out: ReactNode };

const PASSWORDS: Record<string, EggId> = { layers: "source" };
const SECTIONS = ["work", "experience", "skills", "about", "contact"];
/** What Jarvis suggests when asked "what can you do": every easter egg and how to play it. */
const TOUR: Record<EggId, string> = {
  console: "Open dev tools and type dhruv.help() in the console.",
  source: "View the page source (Ctrl+U). A password waits at the top.",
  terminal: "You are in it. Press ` any time to come back.",
  shortcuts: "Press ? for keyboard shortcuts.",
  horse: "Type horse, or click the horseshoe in the footer.",
  volley: "Find the ball under About and keep it up 3 times.",
  jarvis: "Me. You already found me.",
  peaky: "Type peaky, and mind the cap.",
};
const ASK = /what (can|do|else can) you do|what can you|capabilit|abilities|easter ?eggs?|show me|suggest|hidden|what.?s here/;

/** Jarvis small talk: questions about itself, Dhruv and the site. First match answers. */
const TALK: [RegExp, string | ((found: number) => string)][] = [
  [/who are you|what are you|your name/, "Just A Rather Very Intelligent System. This one runs Dhruv's portfolio."],
  [/who (made|built|created|wrote) (you|this)|who is dhruv|about dhruv|tell me about (him|dhruv)/, "Dhruv Vaishnav: a React Native developer who goes down to the native Swift layer. He built me, and this site, by hand."],
  [/available|hiring|can i hire|open to (work|roles)|looking for/, "Yes. Open to full-time roles from February 2027. Type sudo hire dhruv and I will take you there."],
  [/contact|email|reach (him|dhruv)|get in touch|phone|whatsapp/, "Type sudo hire dhruv and I will take you to Contact."],
  [/stack|skills|tech|what does he (use|know|build)|languages/, "React Native, down to Swift. Next.js, Node, Redis, CSS 3D. Type cd work to see it shipped."],
  [/where (is he|does he live|are you|is dhruv)|location|based/, "Ahmedabad, Gujarat, India. Moving to Pune."],
  [/hobb|free time|off the keyboard|sport|weekend|fun/, "Horse riding and volleyball. Type horse, or find the ball under About."],
  [/favou?rite (show|series|movie|film)|watch|peaky|shelby/, "Peaky Blinders. Type peaky, and mind the cap."],
  [/suit|iron ?man|stark|tony|arc reactor|reactor/, "The suit is in the workshop. Dhruv builds apps instead. Same rule though: go down to the metal."],
  [/status|report|diagnostic|systems?/, (n) => `Status report: all systems running. Secrets found: ${n} of ${EGG_IDS.length}.`],
  [/how are you|how.?s it going|you ok/, "All systems running. Packet is fine too."],
  [/joke|funny|make me laugh/, "I would tell you a UDP joke, but you might not get it."],
  [/thank|thanks|cheers|nice|cool|awesome|great/, "Always a pleasure."],
  [/^(hi|hello|hey|yo|good (morning|evening|afternoon))\b/, "Hello. Ask me: what can you do?"],
  [/^(bye|goodbye|see you|later)\b/, "Goodbye. Close me with Esc. Press ` to call me back."],
];

/** Lines that read as questions or sentences, not commands. */
const SENTENCE = /\s|\?$/;

const HELP = "help · whoami · stack · ls · cd <section> · secrets · sudo hire dhruv · clear · exit · jarvis";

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

/** Opens the native dialog without the top layer (non-modal: the page stays usable). */
const showDialog = (el: HTMLDialogElement | null) => {
  if (el && !el.open) el.show();
};

/** onReady: called once its "egg:terminal" listener is on, so the lazy loader can replay the
 *  signal that loaded it (see eggs.tsx). */
export function Terminal({ onReady }: { onReady?: () => void } = {}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [jarvis, setJarvis] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const back = useRef<Element | null>(null);
  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);

  const close = useCallback(() => {
    stopVoice();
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
      // In jarvis mode, plain replies type out and are spoken aloud.
      const say = (out: ReactNode, voice?: string) => {
        if (jarvis && (voice || typeof out === "string")) jarvisSay(voice ?? (out as string));
        setLines((l) => [...l, { cmd, out: jarvis && typeof out === "string" ? <Typed text={out} /> : out }]);
      };
      if (!cmd) return;
      // Sent by the reactor when its power-up ends: jarvis mode on, no command shown.
      if (cmd.startsWith("__jarvis_online")) {
        setJarvis(true);
        setMuted(voiceMuted());
        findEgg("jarvis");
        // The reactor has already said "At your service." unless it was skipped.
        jarvisSay(cmd.endsWith("_speak") ? "At your service. Ask me what I can do." : "Ask me what I can do.");
        setLines((l) => [...l, { out: <Typed text="At your service. Ask me: what can you do?" cyan /> }]);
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
      if (ASK.test(low)) {
        if (!jarvis) return say("I only run commands. Ask Jarvis: type jarvis.");
        const have = foundEggs();
        return say(
          <>
            <Typed text={`Here is everything hidden on this site. Found ${have.length} of ${EGG_IDS.length}.`} cyan />
            {EGG_IDS.map((id) => (
              <span key={id} className="block">
                <span className={have.includes(id) ? "text-[#7fd18f]" : "text-[#8b939c]"}>{have.includes(id) ? "✓ " : "· "}</span>
                <Typed text={TOUR[id]} />
              </span>
            ))}
            <span className="block">
              <span className="text-[#8b939c]">· </span>
              <Typed text="And when you are ready: sudo hire dhruv." />
            </span>
          </>,
          `Here is everything hidden on this site. You found ${have.length} of ${EGG_IDS.length}. And when you are ready: sudo hire dhruv.`,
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
      // Commands come first; anything else is small talk in jarvis mode.
      if (jarvis) {
        const hit = TALK.find(([re]) => re.test(low));
        if (hit) return say(typeof hit[1] === "function" ? hit[1](foundEggs().length) : hit[1]);
      }
      if (jarvis && SENTENCE.test(low)) return say("I did not catch that. Ask me: what can you do?");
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

  // After the listener above is on (effects run in order).
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  // Focus the prompt each time the terminal opens.
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines]);

  if (!open) return null;

  return (
    // A native non-modal <dialog> (Modern Web Guidance: dialog, rule 2). Non-modal dialogs do not
    // close on Esc by themselves, so Esc is handled here. Always dark: color-scheme: dark gives it
    // a dark scrollbar and caret (component-specific-light-dark-theme).
    <dialog
      ref={showDialog}
      aria-label="Terminal"
      className="fixed top-auto right-auto bottom-3 left-3 z-50 m-0 max-h-[min(26rem,60vh)] p-0 [color-scheme:dark] open:flex w-[min(30rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121418] font-mono text-[0.8125rem] leading-relaxed text-[#d8dde3] shadow-[0_2px_4px_rgb(0_0_0/0.2),0_24px_60px_-16px_rgb(0_0_0/0.55)]"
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
        {jarvis ? (
          <button
            type="button"
            onClick={() => {
              setVoiceMuted(!muted);
              setMuted(!muted);
            }}
            aria-pressed={!muted}
            aria-label={muted ? "Turn Jarvis's voice on" : "Mute Jarvis's voice"}
            className="grid size-8 place-items-center rounded text-[#8fe3ff] hover:bg-white/10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9h3l5-4v14l-5-4H4Z" />
              {muted ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />}
            </svg>
          </button>
        ) : null}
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
      {/* The input has no outline of its own: the whole prompt row shows the focus ring. */}
      <form
        className="flex items-center gap-2 border-t border-white/10 px-3 py-2 -outline-offset-2 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-[#fde118]/70"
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
          className="flex-1 bg-transparent text-base text-[#d8dde3] outline-none sm:text-[0.8125rem]"
        />
      </form>
    </dialog>
  );
}
