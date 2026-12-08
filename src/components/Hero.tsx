import Image from "next/image";
import { heroTiles, profile } from "@/content";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-10 pt-24 md:pb-14">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <p className="hero-in label text-accent-ink" style={delay(0)}>
          {profile.role} · {profile.location} · Open to remote work
        </p>
        <h1 className="display mt-5 text-[clamp(3.6rem,13.5vw,11.5rem)]">
          <span className="hero-in block" style={delay(100)}>
            <span data-fx-x="-0.22" className="inline-block">{profile.firstName}</span>
          </span>
          <span className="hero-in block" style={delay(220)}>
            <span data-fx-x="0.14" className="inline-block">
              {profile.lastName}
              <span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <div className="hero-in md:col-span-5" style={delay(380)}>
            <p className="max-w-[44ch] text-lg text-muted">{profile.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-full bg-accent px-6 py-3 font-semibold text-[#111] transition-transform hover:-translate-y-0.5"
              >
                See my work
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-line px-6 py-3 font-semibold transition-colors hover:border-accent"
              >
                Email me
              </a>
            </div>
          </div>

          <ul className="hero-in grid grid-cols-3 gap-3 md:col-span-7 md:gap-4" style={delay(520)}>
            {heroTiles.map((t, i) => (
              <li
                key={t.src}
                className={`tile-float relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-surface ${
                  i === 1 ? "md:-translate-y-6" : ""
                }`}
                style={{ animationDelay: `${i * 1.3}s` }}
              >
                <div data-fx-y={22 + i * 8} className="absolute inset-0">
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    priority
                    sizes="(min-width: 1152px) 330px, 30vw"
                    className="object-cover"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
