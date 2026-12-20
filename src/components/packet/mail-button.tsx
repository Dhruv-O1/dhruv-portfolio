"use client";

import { useState } from "react";
import { PacketArt } from "./packet-art";
import styles from "./packet.module.css";

/**
 * "Email me" as Packet: on click it seals shut, flies off, then the visitor's email app opens.
 * A real mailto link underneath, so it works without JavaScript too.
 */
export function PacketMailButton({ email }: { email: string }) {
  const [sent, setSent] = useState(false);
  const href = `mailto:${email}`;

  function send(e: React.MouseEvent<HTMLAnchorElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      window.location.href = href;
    }, 900);
    setTimeout(() => setSent(false), 2400);
  }

  return (
    <a
      href={href}
      onClick={send}
      className="group inline-flex min-h-11 pointer-fine:hidden items-center gap-2 rounded-lg border border-border bg-background pr-5 pl-2 font-medium transition-colors hover:border-foreground"
    >
      <span className={`block w-9 ${sent ? styles.mailFly : ""}`}>
        <PacketArt level={sent ? 6 : 3} id="packet-mail" />
      </span>
      {sent ? "Sealed. Opening email…" : "Email me"}
    </a>
  );
}
