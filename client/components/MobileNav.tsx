"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

import type { NavLink } from "@/lib/site";

import { Container } from "./Container";

type MobileNavProps = {
  links: NavLink[];
};

// Opening stagger for the menu links: 75ms apart. Static class names so
// Tailwind can find them.
const STAGGER = ["delay-75", "delay-150", "delay-225", "delay-300"];

/** Menu button + drop-down panel, shown below the lg breakpoint. */
export function MobileNav({ links }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink/10 px-4 font-semibold transition-fade hover:border-ink"
      >
        <MenuIcon open={open} />
        Menu
      </button>

      {/* Always rendered so it can animate out; `invisible` (visibility:
          hidden) removes it from the tab order and accessibility tree. */}
      <nav
        id={panelId}
        aria-label="Main"
        className={`absolute inset-x-0 top-full origin-top border-b-2 border-ink/10 bg-cream transition-reveal duration-200 ${
          open
            ? "visible scale-y-100 opacity-100"
            : "invisible scale-y-95 opacity-0"
        }`}
      >
        <Container as="ul" className="py-4">
          {links.map((link, i) => (
            <li
              key={link.href}
              className={`transition-reveal duration-300 ${
                open
                  ? `translate-y-0 opacity-100 ${STAGGER[Math.min(i, STAGGER.length - 1)]}`
                  : "translate-y-3 opacity-0"
              }`}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-card text-h3 transition-fade hover:text-brand"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </Container>
      </nav>
    </div>
  );
}

/** Two bars that slide together and cross into an X when open. */
function MenuIcon({ open }: { open: boolean }) {
  const bar =
    "absolute inset-x-0.5 top-1/2 -mt-px h-0.5 rounded-full bg-current transition-reveal duration-250";
  return (
    <span aria-hidden="true" className="relative size-5">
      <span className={`${bar} ${open ? "rotate-45" : "-translate-y-1"}`} />
      <span className={`${bar} ${open ? "-rotate-45" : "translate-y-1"}`} />
    </span>
  );
}
