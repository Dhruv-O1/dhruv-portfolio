"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "iconoir-react";
import styles from "./packet.module.css";

export type Say = {
  kind: "win" | "stamp" | "secret" | "note";
  text: string;
  /** How long it stays, in ms. */
  ms: number;
  /** Higher wins: a lower one waits in the queue. */
  prio: number;
  /** A tap on the bubble does this. */
  action?: "top" | "contact";
  /** For a win: the element Packet glides next to. */
  el?: Element;
};

/** Packet's speech bubble. Wins get a label; the secret message decrypts letter by letter. */
export function Bubble({ say, onAction }: { say: Say; onAction: (a: NonNullable<Say["action"]>) => void }) {
  const body = (
    <>
      {say.kind === "win" ? <span className={styles.win}>Win</span> : null}
      {say.kind === "secret" ? <Decrypt text={say.text} /> : say.text}
    </>
  );
  if (say.action) {
    const action = say.action;
    return (
      <button type="button" className={styles.bubble} onClick={() => onAction(action)}>
        {body}{" "}
        {/* Iconoir, like every other arrow on the site. */}
        {action === "top" ? (
          <ArrowUp aria-hidden="true" className="inline size-[1.1em] -translate-y-px align-middle" strokeWidth={2} />
        ) : (
          <ArrowDown aria-hidden="true" className="inline size-[1.1em] -translate-y-px align-middle" strokeWidth={2} />
        )}
      </button>
    );
  }
  return (
    <span className={styles.bubble} role={say.kind === "secret" ? "status" : undefined} aria-hidden={say.kind === "secret" ? undefined : true}>
      {body}
    </span>
  );
}

const NOISE = "#%&*@$ABCDEFGHJKXYZ0123456789";

/** Cipher text that turns into the real message, one letter at a time. */
function Decrypt({ text }: { text: string }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- no animation: show the message at once
      setShown(text.length);
      return;
    }
    const id = setInterval(() => setShown((n) => (n >= text.length ? n : n + 1)), 70);
    return () => clearInterval(id);
  }, [text]);
  const out = [...text].map((ch, i) => (ch === " " || i < shown ? ch : NOISE[(i * 7 + shown * 3) % NOISE.length])).join("");
  return (
    <span className={styles.cipher}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
