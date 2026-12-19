import styles from "./packet.module.css";

// Packet: a sealed encrypted message with a face. Pure SVG; theme tokens give the colours,
// so it follows light and dark. Level 0 is an empty grey envelope; 6 is sealed and delivered.
// Cute rules: round squat body, big low face, shiny eyes, blush. The lock is a charm on the
// corner, never on the face.

export const LEVELS = 6;

const BLUSH = "#ff8fa3";

export function PacketArt({ level }: { level: number }) {
  const delivered = level >= LEVELS;
  const ink = level > 0 ? "var(--foreground)" : "var(--control)";

  return (
    <svg viewBox="0 0 88 82" className={styles.art} aria-hidden="true">
      <defs>
        <clipPath id="packet-body">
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
      <g clipPath="url(#packet-body)">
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

      {/* Blush: appears with the first tap and grows warmer. */}
      {level > 0 ? (
        <g fill={BLUSH} opacity={0.25 + (level / LEVELS) * 0.5}>
          <ellipse cx="24" cy="64" rx="5" ry="3" />
          <ellipse cx="64" cy="64" rx="5" ry="3" />
        </g>
      ) : null}

      {/* Eyes: big and shiny; happy arcs when delivered. */}
      {delivered ? (
        <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round">
          <path d="M27 57 Q32 51 37 57" />
          <path d="M51 57 Q56 51 61 57" />
        </g>
      ) : (
        <g className={styles.eyes}>
          <circle cx="32" cy="56" r="4.4" fill={ink} />
          <circle cx="56" cy="56" r="4.4" fill={ink} />
          <circle cx="30.6" cy="54.4" r="1.5" fill="var(--background)" />
          <circle cx="54.6" cy="54.4" r="1.5" fill="var(--background)" />
        </g>
      )}

      {/* Mouth. */}
      <path
        d={mouth(level)}
        fill={delivered ? ink : "none"}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Padlock charm on the corner: tilted and open while filling, clicks shut and straightens when delivered. */}
      <g className={styles.lock} data-locked={delivered}>
        <path d="M72 23 V19 a4 4 0 0 1 8 0 V23" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" className={styles.shackle} />
        <rect x="69" y="22.5" width="14" height="11" rx="3.5" fill={ink} />
        <circle cx="76" cy="28" r="1.6" fill={delivered ? "var(--highlight)" : "var(--background)"} />
      </g>
    </svg>
  );
}

/** Small and flat at 0, a growing smile from 1 to 5, an open grin when delivered. */
function mouth(level: number) {
  if (level <= 0) return "M41 65 H47";
  if (level >= LEVELS) return "M38 63 Q44 71 50 63 Z";
  const curve = 1 + level * 0.8;
  return `M40 64 Q44 ${64 + curve} 48 64`;
}
