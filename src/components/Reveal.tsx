"use client";

import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  /** Delay in milliseconds, for staggering a group. */
  delay?: number;
  /** "up" fades and slides in. "mask" slides text up out of a clip, for headings. */
  variant?: "up" | "mask";
};

export function Reveal({ children, as: Tag = "div", className = "", delay = 0, variant = "up" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { "--d": `${delay}ms` } as React.CSSProperties;

  if (variant === "mask") {
    return (
      <Tag ref={ref} className={`reveal-mask ${className}`} style={style}>
        <span className="reveal-mask-inner">{children}</span>
      </Tag>
    );
  }
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
