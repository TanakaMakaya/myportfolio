"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/content";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#toolkit", label: "Toolkit" },
  { href: "/#contact", label: "Contact" },
];

export function SiteNav({ dock = false }: { dock?: boolean }) {
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    if (!dock) return;
    const onScroll = () => setDocked(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dock]);

  return (
    <header className={`site-nav ${docked ? "is-docked" : ""}`}>
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8 ${
          docked
            ? "m-3 rounded-full border border-line bg-bg/90 backdrop-blur md:mx-auto"
            : "bg-bg/80 backdrop-blur"
        }`}
      >
        <Link href="/" className="display text-xl" aria-label={`${profile.name}, home`}>
          {profile.initials}
          <span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-2.5 py-2 text-sm font-medium text-muted transition-colors hover:text-ink sm:px-3 sm:text-base"
            >
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
