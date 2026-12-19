import Link from "next/link";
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

export function LayerStack() {
  return (
    <div className={`${styles.root} grid gap-6`}>
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.stack}>
          {/* Bottom layer first, so the top layer paints last. */}
          {[...layers].reverse().map((l) => {
            const index = layers.indexOf(l);
            return (
              <div
                key={l.name}
                data-layer={index}
                className={`${styles.layer} ${l.className}`}
                style={{ "--i": layers.length - 1 - index } as React.CSSProperties}
              >
                <span>{l.name}</span>
                {l.name === "UI" ? (
                  <span className={styles.bars}>
                    <span />
                    <span />
                    <span />
                  </span>
                ) : null}
                {l.name === "Hardware" ? <span className={styles.chip} /> : null}
              </div>
            );
          })}
        </div>
      </div>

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
