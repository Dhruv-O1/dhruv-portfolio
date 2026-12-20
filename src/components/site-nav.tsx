"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu } from "iconoir-react";

type NavItem = { href: string; label: string };

const supportsPopover = () => Object.hasOwn(HTMLElement.prototype, "popover");

/**
 * Main navigation. Wide screens: the links in a row. Phones: a "Menu" button that opens the same
 * links in a native popover (Modern Web Guidance: navbar). The browser closes it on Esc or a tap
 * outside; a tap on a link closes it too, because a #section link does not leave the page.
 */
export function SiteNav({ items }: { items: NavItem[] }) {
  const menu = useRef<HTMLUListElement>(null);

  const close = () => {
    const el = menu.current;
    if (!el) return;
    if (!supportsPopover()) el.removeAttribute("data-open");
    else if (el.matches(":popover-open")) el.hidePopover();
  };

  return (
    <nav aria-label="Main">
      <ul className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        type="button"
        popoverTarget="site-menu"
        aria-controls="site-menu"
        // Browsers without the Popover API ignore popoverTarget: open the list from script there.
        onClick={() => {
          if (!supportsPopover()) menu.current?.toggleAttribute("data-open");
        }}
        className="-mr-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground hover:text-foreground sm:hidden"
      >
        <Menu className="size-5" />
        Menu
      </button>
      <ul
        ref={menu}
        id="site-menu"
        popover="auto"
        className="fixed inset-auto top-16 right-4 m-0 w-56 rounded-xl border border-border bg-background p-2 text-foreground shadow-float sm:hidden"
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={close}
              className="flex min-h-11 items-center rounded-md px-3 hover:bg-muted"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
