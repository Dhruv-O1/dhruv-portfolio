import Link from "next/link";
import { Container } from "@/components/container";
import { PacketArt } from "@/components/packet/packet-art";

export default function NotFound() {
  return (
    <Container className="grid items-center gap-10 py-24 sm:grid-cols-[auto_1fr] sm:py-32">
      <div className="relative w-40 sm:w-52" aria-hidden="true">
        <PacketArt level={1} lookAround id="packet-lost" />
        {/* A folded map, held at an angle. */}
        <svg viewBox="0 0 40 30" className="absolute -right-6 bottom-0 w-16 rotate-12 sm:w-20">
          <path d="M2 4 L14 1 L26 4 L38 1 V26 L26 29 L14 26 L2 29 Z" fill="var(--card)" stroke="var(--foreground)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 1 V26 M26 4 V29" stroke="var(--foreground)" strokeWidth="1.5" />
          <path d="M5 20 Q10 12 18 16 T33 9" fill="none" stroke="var(--link)" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="33" cy="9" r="2.2" fill="var(--error)" />
        </svg>
      </div>
      <div>
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="mt-3 font-heading text-4xl sm:text-5xl">This message got lost.</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          The page you asked for does not exist. Packet checked the map twice.
        </p>
        <Link href="/" className="mt-8 inline-block underline underline-offset-4 hover:text-link">
          Go to the home page
        </Link>
      </div>
    </Container>
  );
}
