import Link from "next/link";
import { LayerScene } from "./layer-scene";
import styles from "./layer-stack.module.css";

// The signature move (DESIGN.md): the app as a stack of layers, from the screen down to the chip.
// Each layer links to the work that proves it. Facts come from src/content/projects.ts.
const layers = [
  { name: "UI", note: "Split an 11,000-line chat screen into 13–14 parts", slug: "chat-screen-refactor", className: styles.ui },
  { name: "JavaScript", note: "Upgraded 4–5 apps to React Native 0.78", slug: "react-native-upgrades", className: styles.js },
  { name: "Bridge", note: "Native modules that JavaScript can call", slug: "native-swift-ios", className: styles.bridge },
  { name: "Swift", note: "Picture-in-Picture and Bluetooth modules", slug: "native-swift-ios", className: styles.swift },
  { name: "Hardware", note: "Camera in PiP calls, keys in Android Keystore", slug: "encrypted-chat", className: styles.hardware },
] as const;

/* Each slab's drawing, in slab space (160 × 236). Only the front band (y > ~180) of the lower
   slabs shows from under the slab above, so their drawings sit there. */
function SlabArt({ name }: { name: (typeof layers)[number]["name"] }) {
  switch (name) {
    case "UI":
      return (
        <>
          <rect x="16" y="18" width="52" height="6" rx="3" className={styles.faint} />
          <rect x="16" y="40" width="78" height="20" rx="10" className={styles.faint} />
          <rect x="66" y="70" width="78" height="20" rx="10" className={styles.accent} />
          <rect x="16" y="100" width="60" height="20" rx="10" className={styles.faint} />
          <rect x="82" y="130" width="62" height="20" rx="10" className={styles.accent} />
          <rect x="16" y="196" width="128" height="22" rx="11" className={styles.line} />
        </>
      );
    case "JavaScript":
      return (
        <g className={styles.code}>
          <text x="16" y="198">{"const [msgs] = useState()"}</text>
          <text x="16" y="216">{"export default memo(Chat)"}</text>
        </g>
      );
    case "Bridge":
      return (
        <g className={styles.stroke}>
          <path d="M18 196 H136 M128 189 l9 7 -9 7" />
          <path d="M142 216 H24 M32 209 l-9 7 9 7" />
        </g>
      );
    case "Swift":
      return (
        <g className={styles.stroke}>
          {/* Picture-in-Picture: a call with a small window on top. */}
          <rect x="18" y="184" width="54" height="38" rx="6" />
          <rect x="44" y="202" width="22" height="15" rx="3" className={styles.solid} />
          {/* Bluetooth mark. */}
          <path d="M98 192 l14 12 -7 6 v-26 l7 6 -14 12" />
        </g>
      );
    case "Hardware":
      return (
        <g className={styles.stroke}>
          {/* Chip with pins. */}
          <rect x="22" y="184" width="36" height="36" rx="4" />
          <rect x="31" y="193" width="18" height="18" rx="2" className={styles.solid} />
          <path d="M30 178 v6 M40 178 v6 M50 178 v6 M30 220 v6 M40 220 v6 M50 220 v6 M16 192 h6 M16 202 h6 M16 212 h6 M58 192 h6 M58 202 h6 M58 212 h6" />
          {/* Camera lens. */}
          <circle cx="92" cy="202" r="14" />
          <circle cx="92" cy="202" r="5" className={styles.solid} />
          {/* Key. */}
          <circle cx="122" cy="202" r="7" />
          <path d="M129 202 h18 M141 202 v6 M147 202 v5" />
        </g>
      );
  }
}

export function LayerStack() {
  return (
    <div className={`${styles.root} grid gap-6`}>
      <LayerScene>
        <div className={styles.tilt} aria-hidden="true">
          <div className={styles.stack}>
            {/* Exploded-view posts at the four corners. */}
            {["tl", "tr", "br", "bl"].map((c) => (
              <span key={c} className={`${styles.post} ${styles[c]}`} />
            ))}

            {/* Bottom layer first, so the top layer paints last. */}
            {[...layers].reverse().map((l) => {
              const index = layers.indexOf(l);
              const i = layers.length - 1 - index;
              return (
                <div key={l.name} className={styles.slot} style={{ "--i": i } as React.CSSProperties}>
                  {/* A still copy of the slab's plane: the side labels measure their slab's corner on it. */}
                  <span className={styles.ghost}>
                    <span data-anchor={index} className={styles.anchor} />
                  </span>
                  <div data-layer={index} className={`${styles.layer} ${l.className}`}>
                    <svg viewBox="0 0 160 236" className={styles.art}>
                      <SlabArt name={l.name} />
                    </svg>
                  </div>
                </div>
              );
            })}

            {/* A message drops from the screen down to the chip. */}
            <span className={styles.signal} />
          </div>
        </div>

        {/* Names beside the stack, each on a line to its slab. The list below carries the links for
            keyboard and screen readers, so these stay out of the tab order. */}
        <div className={styles.labels} aria-hidden="true">
          {layers.map((l, index) => (
            <Link
              key={l.name}
              href={`/work/${l.slug}`}
              tabIndex={-1}
              data-layer={index}
              data-label={index}
              className={styles.label}
              style={{ "--i": layers.length - 1 - index } as React.CSSProperties}
            >
              {l.name}
            </Link>
          ))}
        </div>
      </LayerScene>

      <ol aria-label="What I build, from the screen down to the hardware" className="grid">
        {layers.map((l, index) => (
          <li key={l.name} className="border-t border-border last:border-b">
            <Link
              href={`/work/${l.slug}`}
              data-layer={index}
              className="group flex items-baseline gap-4 py-2.5 text-sm outline-offset-2"
            >
              <span className="w-24 shrink-0 font-mono text-xs tracking-wide text-muted-foreground uppercase group-hover:text-link">
                {l.name}
              </span>
              <span className="group-hover:underline group-hover:decoration-link group-hover:underline-offset-4">{l.note}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
