"use client";

import { useState } from "react";

export function ThemeToggle() {
  const [sweeping, setSweeping] = useState(false);

  function toggle() {
    if (sweeping) return;
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    if (reduce) {
      apply();
      return;
    }
    setSweeping(true);
    window.setTimeout(apply, 430);
    window.setTimeout(() => setSweeping(false), 950);
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label="Switch between light and dark theme"
        className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent-ink"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </button>
      {sweeping && <div className="theme-sweep" aria-hidden="true" />}
    </>
  );
}
