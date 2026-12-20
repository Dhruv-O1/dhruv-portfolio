import Link from "next/link";
import { LayerScene } from "./layer-scene";
import styles from "./layer-stack.module.css";

// The signature move (DESIGN.md): a phone in a video call with a Picture-in-Picture window.
// Two seconds after it comes on screen, it opens into the layers that make that PiP work: the screen, the JavaScript that asks
// for it, the bridge, and the Swift module that does it. Each layer links to the work that proves it.
const layers = [
  { name: "UI", note: "Split an 11,000-line chat screen into 13–14 parts", slug: "chat-screen-refactor", className: styles.ui },
  { name: "JavaScript", note: "Upgraded 4–5 apps to React Native 0.78", slug: "react-native-upgrades", className: styles.js },
  { name: "Bridge", note: "Native modules that JavaScript can call", slug: "native-swift-ios", className: styles.bridge },
  { name: "Swift", note: "Picture-in-Picture and Bluetooth modules", slug: "native-swift-ios", className: styles.swift },
] as const;

/* Each slab's drawing, in slab space (160 × 236). Under the top slab, only the front band
   (y > ~150) shows once the phone is open, so the lower drawings sit there. */
function SlabArt({ name }: { name: (typeof layers)[number]["name"] }) {
  switch (name) {
    case "UI":
      return (
        <>
          {/* Behind the call: the home screen it goes back to. */}
          <g className={styles.home}>
            <rect x="22" y="40" width="24" height="24" rx="6" /><rect x="56" y="40" width="24" height="24" rx="6" /><rect x="22" y="80" width="24" height="24" rx="6" /><rect x="56" y="80" width="24" height="24" rx="6" /><rect x="90" y="80" width="24" height="24" rx="6" /><rect x="124" y="80" width="24" height="24" rx="6" /><rect x="22" y="120" width="24" height="24" rx="6" /><rect x="56" y="120" width="24" height="24" rx="6" /><rect x="90" y="120" width="24" height="24" rx="6" /><rect x="124" y="120" width="24" height="24" rx="6" /><rect x="22" y="160" width="24" height="24" rx="6" /><rect x="56" y="160" width="24" height="24" rx="6" /><rect x="90" y="160" width="24" height="24" rx="6" /><rect x="124" y="160" width="24" height="24" rx="6" />
          </g>
          {/* The call. Full screen first; when the app goes to the background it shrinks into
              the PiP window in the top corner (see .call in the CSS). */}
          <g className={styles.call}>
            <rect x="7" y="7" width="146" height="222" rx="18" className={styles.video} />
            <circle cx="80" cy="96" r="22" className={styles.person} />
            <path d="M38 170 a42 38 0 0 1 84 0 v12 h-84 Z" className={styles.person} />
            {/* You, small, inside the call; and the call controls. Both go when it is PiP. */}
            <g className={styles.inCall}>
              <rect x="108" y="30" width="34" height="48" rx="6" className={styles.self} />
              <circle cx="56" cy="206" r="9" className={styles.control} />
              <circle cx="80" cy="206" r="9" className={styles.control} />
              <circle cx="104" cy="206" r="9" className={styles.end} />
            </g>
          </g>
          {/* Front camera. */}
          <rect x="62" y="14" width="36" height="9" rx="4.5" className={styles.notch} />
        </>
      );
    case "JavaScript":
      return (
        <g className={styles.code}>
          <text x="14" y="190">{"if (appInBackground)"}</text>
          <text x="14" y="208">
            {"  PiPModule."}
            <tspan className={styles.mark}>start</tspan>
            {"(call)"}
          </text>
        </g>
      );
    case "Bridge":
      return (
        <>
          <g className={styles.stroke}>
            <path d="M16 192 H132 M124 185 l9 7 -9 7" />
          </g>
          <g className={styles.code}>
            <text x="16" y="214">{"start(call) → native"}</text>
          </g>
        </>
      );
    case "Swift":
      return (
        <>
          <g className={styles.code}>
            <text x="14" y="180">{"AVPictureInPicture"}</text>
            <text x="14" y="193">{"Controller.start()"}</text>
          </g>
          <g className={styles.stroke}>
            <rect x="14" y="202" width="44" height="26" rx="4" />
            <rect x="36" y="213" width="18" height="12" rx="2" className={styles.solid} />
          </g>
        </>
      );
  }
}

export function LayerStack() {
  return (
    <div className={`${styles.root} grid gap-6`}>
      <LayerScene>
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.stack}>
            {/* Exploded-view posts at the four corners; they grow as the phone opens. */}
            {["tl", "tr", "br", "bl"].map((c) => (
              <span key={c} className={`${styles.post} ${styles[c]}`} />
            ))}

            {/* Bottom layer first, so the top layer paints last. */}
            {layers.toReversed().map((l) => {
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
            >
              {l.name}
            </Link>
          ))}
        </div>
      </LayerScene>

      <ol role="list" aria-label="What I build, from the screen down to native Swift" className="grid">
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
