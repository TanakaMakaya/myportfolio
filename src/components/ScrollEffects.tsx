"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * One scroll listener for the whole site:
 * - an orange progress bar at the top of the screen
 * - [data-fx-x]: moves an element sideways as the hero scrolls away
 * - [data-fx-y]: parallax, moves an image inside its frame
 */
export function ScrollEffects() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const xs = Array.from(document.querySelectorAll<HTMLElement>("[data-fx-x]"));
    const ys = Array.from(document.querySelectorAll<HTMLElement>("[data-fx-y]"));
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (reduce) return;
      const f = Math.min(y / vh, 1.2);
      xs.forEach((el) => {
        el.style.transform = `translate3d(${f * vh * parseFloat(el.dataset.fxX ?? "0")}px,0,0)`;
      });
      ys.forEach((el) => {
        const parent = el.parentElement;
        if (!parent) return;
        const r = parent.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0,${-p * parseFloat(el.dataset.fxY ?? "0")}px,0) scale(1.1)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="fixed left-0 top-0 z-50 h-[3px] w-full bg-accent"
      style={{ transform: "scaleX(0)", transformOrigin: "left" }}
    />
  );
}
