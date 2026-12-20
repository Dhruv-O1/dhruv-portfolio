import Link from "next/link";
import { Container } from "@/components/container";
import { NameCipher } from "@/components/name-cipher";
import { profile } from "@/content/profile";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <Container className="flex h-14 items-center justify-between gap-6">
        <Link href="/" className="font-heading text-lg tracking-tight">
          <NameCipher name={profile.name} />
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-4 text-sm text-muted-foreground sm:gap-6">
            {nav.map((item, i) => (
              <li key={item.href} className={i > 0 && i < nav.length - 1 ? "hidden sm:block" : undefined}>
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
