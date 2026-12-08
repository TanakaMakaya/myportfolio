"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { featured } from "@/content";

export function WorkSlideshow() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = featured.length;
  const p = featured[i];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => window.clearInterval(id);
  }, [paused, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <Link
          href={`/projects/${p.slug}`}
          className="group relative block aspect-video overflow-hidden rounded-2xl border border-line bg-surface md:col-span-7"
          aria-label={`Read the ${p.name} case study`}
        >
          {p.image ? (
            <Image
              key={p.slug}
              src={p.image.src}
              alt={p.image.alt}
              fill
              sizes="(min-width: 1152px) 640px, 100vw"
              className="slide-in object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full flex-col justify-end p-6 md:p-8">
              <p className="display text-4xl md:text-6xl">{p.name}</p>
              {p.note && <p className="mt-3 max-w-[40ch] text-muted">{p.note}</p>}
            </div>
          )}
        </Link>

        <div key={p.slug} className="slide-in flex flex-col md:col-span-5" aria-live="polite">
          <p className="label text-accent-ink">
            {[p.year, p.status].filter(Boolean).join(" · ")}
          </p>
          <h3 className="display mt-3 text-5xl md:text-6xl">{p.name}</h3>
          <p className="mt-4 max-w-[46ch] text-muted">{p.summary}</p>
          {p.stack.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.slice(0, 6).map((s) => (
                <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/projects/${p.slug}`} className="rounded-full bg-accent px-5 py-2.5 font-semibold text-[#111]">
              Read the case study
            </Link>
            {p.live && (
              <a href={p.live.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-2.5 font-semibold hover:border-accent">
                {p.live.label}
              </a>
            )}
          </div>

          <div className="mt-auto flex items-center gap-3 pt-8">
            <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent">
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next project" className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent">
              <span aria-hidden="true">›</span>
            </button>
            <div className="ml-2 flex gap-2" role="group" aria-label="Choose a project">
              {featured.map((f, idx) => (
                <button
                  key={f.slug}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Show ${f.name}`}
                  aria-current={idx === i}
                  className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-accent" : "w-2 bg-line hover:bg-muted"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
