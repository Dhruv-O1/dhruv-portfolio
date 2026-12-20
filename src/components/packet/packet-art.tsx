import type { CSSProperties } from "react";
import styles from "./packet.module.css";

// Packet: a sealed encrypted message with a face. Pure SVG; theme tokens give the colours,
// so it follows light and dark. Level 0 is an empty grey envelope; 6 is sealed and delivered.
// Cute rules: round squat body, big low face, shiny eyes, blush. The lock is a charm on the
// corner, never on the face.
//
// The face follows the CSS variables --lx and --ly (-1 to 1), set by the parent, so it can look
// at the cursor without a React render per mouse move.

export const LEVELS = 6;

export type PacketEyes = "auto" | "happy" | "closed" | "spiral" | "menace";

const BLUSH = "#ff8fa3";
/** Stamp colours, in the order the sections are visited. */
export const STAMP_COLOURS = ["#7cc6ff", "#9be08b", "#ff8fa3", "#c4a5ff"];
const STAMP_SPOTS = [
  { x: 1, y: 36, r: -10 },
  { x: 76, y: 44, r: 8 },
  { x: 2, y: 56, r: 6 },
  { x: 75, y: 62, r: -7 },
];

type Props = {
  level: number;
  eyes?: PacketEyes;
  /** Section stamps collected (0–4). */
  stamps?: number;
  /** 404 page: the face looks left and right on its own. */
  lookAround?: boolean;
  /** clipPath ids must be unique on the page. */
  id?: string;
  /** Easter egg (type "peaky"): a flat cap; "off" plays it lifting away. */
  cap?: "on" | "off" | null;
};

export function PacketArt({ level, eyes = "auto", stamps = 0, lookAround = false, id = "packet", cap = null }: Props) {
  const delivered = level >= LEVELS;
  const ink = level > 0 ? "var(--foreground)" : "var(--control)";
  const shownEyes = eyes === "auto" ? (delivered ? "happy" : "dot") : eyes;

  return (
    <svg viewBox="0 0 88 82" className={styles.art} aria-hidden="true">
      <defs>
        <clipPath id={`${id}-body`}>
          <rect x="8" y="28" width="72" height="50" rx="18" />
        </clipPath>
      </defs>

      {/* Burst of ink bars when delivered (the Redact motif). */}
      {delivered ? (
        <g className={styles.burst} stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round">
          <path d="M44 20 V13" />
          <path d="M22 23 L18 18" />
          <path d="M3 50 H0" />
          <path d="M85 56 H88" />
        </g>
      ) : null}

      {/* Open flap: stands up behind the letter, like a real open envelope. */}
      {!delivered ? (
        <path d="M14 31 L44 9 L74 31" fill="var(--background)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      ) : null}

      {/* The letter peeks out of the open envelope and sinks in with each tap. Hidden once sealed. */}
      {!delivered ? (
        <g className={styles.letter} style={{ transform: `translateY(${level * 2.6}px)` }}>
          <rect x="21" y="13" width="46" height="34" rx="4" fill="var(--card)" stroke={ink} strokeWidth="2" />
          <path d="M28 20 H60 M28 26 H50" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : null}

      {/* Body, then the highlighter fill rising from the bottom, clipped to the body. */}
      <rect x="8" y="28" width="72" height="50" rx="18" fill="var(--background)" />
      <g clipPath={`url(#${id}-body)`}>
        <rect
          x="8"
          y="28"
          width="72"
          height="50"
          fill="var(--highlight)"
          className={styles.fill}
          style={{ transform: `scaleY(${level / LEVELS})` }}
        />
      </g>
      <rect x="8" y="28" width="72" height="50" rx="18" fill="none" stroke={ink} strokeWidth="2.5" />

      {/* Closed flap: a soft curve that folds down when sealed, staying above the face. */}
      {delivered ? (
        <path d="M15 31 Q44 50 73 31" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" className={styles.flap} />
      ) : null}

      {/* Face: blush, eyes and mouth move together to look at things. */}
      <g className={lookAround ? `${styles.face} ${styles.lookAround}` : styles.face}>
        {level > 0 ? (
          <g fill={BLUSH} opacity={0.25 + (level / LEVELS) * 0.5}>
            <ellipse cx="24" cy="64" rx="5" ry="3" />
            <ellipse cx="64" cy="64" rx="5" ry="3" />
          </g>
        ) : null}

        <g className={styles.pupils}>
          {shownEyes === "happy" ? (
            <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round">
              <path d="M27 57 Q32 51 37 57" />
              <path d="M51 57 Q56 51 61 57" />
            </g>
          ) : shownEyes === "closed" ? (
            <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round">
              <path d="M27 56 Q32 59.5 37 56" />
              <path d="M51 56 Q56 59.5 61 56" />
            </g>

          ) : shownEyes === "menace" ? (
            // The hard stare (easter egg): thick slanted eyes, inner ends low.
            <g fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round">
              <path d="M27 53 L37 57.5" />
              <path d="M51 57.5 L61 53" />
            </g>
          ) : shownEyes === "spiral" ? (
            <g fill="none" stroke={ink} strokeWidth="1.8" className={styles.spiral}>
              <circle cx="32" cy="56" r="4.6" />
              <path d="M32 56 m-1.6 0 a1.6 1.6 0 1 1 1.6 1.6" />
              <circle cx="56" cy="56" r="4.6" />
              <path d="M56 56 m-1.6 0 a1.6 1.6 0 1 1 1.6 1.6" />
            </g>
          ) : (
            <g className={styles.eyes}>
              <circle cx="32" cy="56" r="4.4" fill={ink} />
              <circle cx="56" cy="56" r="4.4" fill={ink} />
              <circle cx="30.6" cy="54.4" r="1.5" fill="var(--background)" />
              <circle cx="54.6" cy="54.4" r="1.5" fill="var(--background)" />
            </g>
          )}
        </g>

        <path
          d={mouth(level, shownEyes)}
          fill={(delivered && shownEyes === "happy") ? ink : "none"}
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Flat cap (easter egg): our own drawing, a nod to a favourite series. */}
      {cap ? (
        <g className={cap === "off" ? `${styles.cap} ${styles.capOff}` : styles.cap}>
          <path
            d="M18 30C20 16 34 10 46 10s22 5 24 16l4 3c2 2-2 4-8 3H22c-5 0-6-1-4-2Z"
            fill="#3b3f46"
            stroke="var(--foreground)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M24 27c10-5 32-5 42-1M58 14l2-5" fill="none" stroke="#6b717a" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ) : null}

      {/* Stamps: one sticker per section visited, stuck over the edges like a well-travelled letter. */}
      {STAMP_SPOTS.slice(0, stamps).map((s, i) => (
        <g key={i} className={styles.stamp} style={{ "--r": `${s.r}deg` } as CSSProperties}>
          <rect x={s.x} y={s.y} width="11" height="11" rx="1.5" fill={STAMP_COLOURS[i]} stroke="var(--foreground)" strokeWidth="1.4" strokeDasharray="2 1.2" />
          <circle cx={s.x + 5.5} cy={s.y + 5.5} r="2" fill="var(--background)" />
        </g>
      ))}

      {/* Padlock charm on the corner: tilted and open while filling, clicks shut and straightens when delivered. */}
      <g className={styles.lock} data-locked={delivered}>
        <path d="M72 23 V19 a4 4 0 0 1 8 0 V23" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" className={styles.shackle} />
        <rect x="69" y="22.5" width="14" height="11" rx="3.5" fill={ink} />
        <circle cx="76" cy="28" r="1.6" fill={delivered ? "var(--highlight)" : "var(--background)"} />
      </g>

    </svg>
  );
}

/** Small and flat at 0, a growing smile from 1 to 5, an open grin when delivered or cheering. */
function mouth(level: number, eyes: string) {
  if (eyes === "menace") return "M39 63 Q44 67 49 63";
  if (eyes === "spiral") return "M40 65 Q42 63 44 65 Q46 67 48 65";
  if (eyes === "closed") return "M42 65 Q44 66.5 46 65";
  if (eyes === "happy") return "M38 63 Q44 71 50 63 Z";
  if (level <= 0) return "M41 65 H47";
  const curve = 1 + level * 0.8;
  return `M40 64 Q44 ${64 + curve} 48 64`;
}
