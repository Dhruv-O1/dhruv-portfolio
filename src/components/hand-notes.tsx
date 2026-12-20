import { cn } from "@/lib/utils";

// Hand-drawn margin notes: pen sketches and short handwritten lines, like notes in a notebook or
// a code review. One pen style everywhere: Caveat for the words, 1.4px round strokes, ink at
// about 55%, yellow highlighter where it matters. Decoration only, so hidden from screen readers.
// Static, no animation. They sit in margins and gaps, on wide screens (the headline underline
// is the one that also shows on phones). Picked by Dhruv, Dec 2026. See DESIGN.md.

const pen = "pointer-events-none select-none text-foreground/55";
const hand = "font-hand text-[1.35rem] leading-none whitespace-nowrap";

function Pen({ w, h, className, children }: { w: number; h: number; className?: string; children: React.ReactNode }) {
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("block overflow-visible", className)}
    >
      {children}
    </svg>
  );
}

/** A yellow highlighter stroke drawn by hand under a phrase. Wrap the phrase with it. It is a
 * background on an inline span with box-decoration-break: clone, so when the phrase wraps, each
 * line gets its own stroke that ends with the words. Colour is the --highlight token (#fde118). */
const STROKE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 16' preserveAspectRatio='none'%3E%3Cpath d='M3 10 C 70 4, 150 3, 220 6 S 290 10, 297 7' fill='none' stroke='%23fde118' stroke-width='9' stroke-linecap='round'/%3E%3C/svg%3E\")";

export function HandUnderline({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="bg-no-repeat [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
      style={{ backgroundImage: STROKE, backgroundSize: "100% 0.3em", backgroundPosition: "0 92%" }}
    >
      {children}
    </span>
  );
}

/** Hero: under the stack's "Swift" label, a short arrow up to it. */
export function NoteSwift({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(pen, "absolute hidden lg:block", className)}>
      <Pen w={40} h={30} className="ml-3">
        <path d="M30 28 C 14 26, 8 16, 10 3" />
        <path d="M5 9 L10 2 L15 8" />
      </Pen>
      <span className={cn(hand, "mt-0.5 block -rotate-3")}>the part I love</span>
    </span>
  );
}

/** Hero facts: a map pin by "Moving to Pune". */
export function NotePune({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(pen, "absolute hidden items-end gap-1 lg:flex", className)}>
      <Pen w={20} h={24}>
        <path d="M10 22 C 3 14, 2 9, 4 6 C 6 1, 14 1, 16 6 C 18 9, 17 14, 10 22 Z" />
        <circle cx="10" cy="8" r="2.4" />
      </Pen>
      <span className={cn(hand, "text-lg normal-case tracking-normal -rotate-3")}>new city, soon!</span>
    </span>
  );
}

/** Work, label column: "start here", pointing at the first project. */
export function NoteStartHere() {
  return (
    <span aria-hidden="true" className={cn(pen, "mt-8 hidden md:block")}>
      <span className={cn(hand, "block -rotate-2")}>start here</span>
      <Pen w={110} h={46} className="mt-1">
        <path d="M8 4 C 10 26, 40 38, 98 36" />
        <path d="M88 29 L99 36 L89 43" />
      </Pen>
    </span>
  );
}

/** Encrypted chat tile: a padlock and "E2E, ask me how", sitting on the tile's top edge. */
export function NoteE2E({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(pen, "absolute hidden items-center gap-1.5 lg:flex", className)}>
      <Pen w={22} h={26}>
        <rect x="3" y="11" width="16" height="13" rx="3" />
        <path d="M7 11 V7 a4 4 0 0 1 8 0 V11" />
        <circle cx="11" cy="17.5" r="1.2" />
      </Pen>
      <span className={cn(hand, "rotate-2")}>E2E, ask me how</span>
    </span>
  );
}

/** Native Swift tile: a phone with a small floating window (PiP), on the tile's top edge. */
export function NotePip({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(pen, "absolute hidden items-center gap-1.5 lg:flex", className)}>
      <Pen w={18} h={28}>
        <rect x="2" y="1.5" width="14" height="25" rx="3" />
        <rect x="8.5" y="5" width="5.5" height="4.5" rx="1" />
      </Pen>
      <span className={cn(hand, "-rotate-2")}>this one floats</span>
    </span>
  );
}

/** Experience, the upgrade line: a yellow asterisk with "*mostly calm" next to it. */
export function NoteMostlyCalm() {
  return (
    <span aria-hidden="true" className="pointer-events-none relative select-none">
      <span className="font-hand ml-0.5 text-2xl leading-none text-[#c9a600]">*</span>
      <span className={cn(hand, "ml-2 hidden -rotate-2 text-foreground/55 lg:inline-block")}>mostly calm</span>
    </span>
  );
}

/** Skills: a small bridge drawn over the words from React Native to Swift, with "I live here". */
export function NoteBridge({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(pen, "absolute hidden items-end gap-2 md:flex", className)}>
      <Pen w={210} h={26}>
        <path d="M4 24 C 55 2, 155 2, 206 24" />
        <path d="M2 24 H208" />
        <path d="M54 12 V24 M105 6 V24 M156 12 V24" />
      </Pen>
      <span className={cn(hand, "-rotate-3 pb-2")}>I live here</span>
    </span>
  );
}

/** About, by the hidden volleyball: "keep it up!" with an arrow down to the ball. */
export function NoteKeepItUp({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(pen, "absolute hidden md:block", className)}>
      <span className={cn(hand, "block rotate-2")}>keep it up!</span>
      <Pen w={40} h={40} className="ml-14">
        <path d="M4 4 C 16 8, 26 18, 30 34" />
        <path d="M23 28 L30 35 L35 26" />
      </Pen>
    </span>
  );
}

/** About, label column: a horseshoe, no words. */
export function NoteHorseshoe() {
  return (
    <span aria-hidden="true" className={cn(pen, "mt-10 hidden md:block")}>
      <Pen w={38} h={38} className="-rotate-12">
        <path d="M8 35 C 2 25 2 12 11 6 C 15 3 23 3 27 6 C 36 12 36 25 30 35" />
        <path d="M14 34 C 9 26 9 16 15 11.5 C 17 10 21 10 23 11.5 C 29 16 29 26 24 34" />
        <path d="M8 35 L14 34 M30 35 L24 34" />
        <path d="M6.5 22 l2 0 M7.5 14 l2 .8 M29.5 22 l2 0 M28.5 14.8 l2 -.8" />
      </Pen>
    </span>
  );
}

/** Experience, label column: a flat cap, no words. */
export function NoteFlatCap() {
  return (
    <span aria-hidden="true" className={cn(pen, "mt-10 hidden md:block")}>
      <Pen w={60} h={28} className="-rotate-6">
        <path d="M6 22 C 8 10, 20 4, 32 4 C 44 4, 52 9, 54 18 L58 21 C 60 23, 56 25, 50 24 H10 C 5 24, 4 23, 6 22 Z" />
        <path d="M12 19 C 22 15, 40 15, 50 18" />
        <path d="M40 6 L42 2" />
      </Pen>
    </span>
  );
}

/** Footer: a small reactor sketch and a hint at Jarvis. */
export function NoteReactor() {
  return (
    <span aria-hidden="true" className={cn(pen, "hidden items-center gap-2 sm:inline-flex")}>
      <Pen w={26} h={26}>
        <circle cx="13" cy="13" r="11" />
        <circle cx="13" cy="13" r="4.5" />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d="M13 4 v3" transform={`rotate(${i * 36} 13 13)`} />
        ))}
      </Pen>
      <span className={cn(hand, "text-lg -rotate-2")}>type my assistant&apos;s name</span>
    </span>
  );
}

/** Contact, label column: "kem cho!" and a letter with "say hi, I read every one". */
export function NoteContact() {
  return (
    <span aria-hidden="true" className={cn(pen, "mt-8 hidden md:block")}>
      <span className={cn(hand, "block -rotate-6 text-[1.8rem]")}>kem cho!</span>
      <Pen w={54} h={40} className="mt-6 -rotate-6">
        <path d="M5 9 C 4 20, 5 28, 6 34 C 20 35, 36 34, 49 33 C 50 25, 50 16, 48 7 C 34 7, 18 8, 5 9 Z" />
        <path d="M6 10 C 16 18, 22 22, 27 23 C 33 21, 40 15, 48 8" />
      </Pen>
      <span className={cn(hand, "mt-2 block -rotate-2 text-[1.2rem]")}>say hi, I read every one</span>
    </span>
  );
}
