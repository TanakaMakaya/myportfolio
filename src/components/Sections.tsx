import Image from "next/image";
import Link from "next/link";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { aboutStats, alsoWorkedWith, certifications, education, experience, moreWork, profile, skillGroups, timeline } from "@/content";

function Title({ children }: { children: React.ReactNode }) {
  return (
    <Reveal as="h2" variant="mask" className="display text-5xl md:text-7xl">
      {children}
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-12 md:gap-12 md:px-8">
        <Reveal className="md:col-span-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
            <div data-fx-y="34" className="absolute inset-0">
              <Image
                src="/tanaka.jpg"
                alt="Tanaka Makaya at his desk, resting his chin on his hand and smiling."
                fill
                sizes="(min-width: 1152px) 360px, (min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
        <div className="md:col-span-8">
          <Title>About</Title>
          <Reveal delay={100} className="mt-8 max-w-[58ch] space-y-5 text-lg">
            <p>
              I&rsquo;m a full-stack developer in South Africa with {profile.yearsExperience} in web development.
              I started in 2022 as a part-time web developer, building front ends and WordPress sites for clients at Juuro, a company I co-founded. Since 2025 I have developed full time, building full-stack apps with Angular, Django and Next.js. I design in Figma before I write the code.
            </p>
            <p>
              Today I lead and mentor junior developers as a Full Stack Team Lead at Shaper, and I&rsquo;m building DriveBase and Autocare.
              I&rsquo;m finishing a BSc in Computer Science and looking for my next role, remote from anywhere.
            </p>
          </Reveal>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {aboutStats.map((s, i) => (
              <Reveal key={s.label} delay={150 + i * 120} className="rounded-2xl border border-line p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent md:p-5">
                <dd className="display text-4xl text-accent-ink md:text-6xl"><CountUp value={s.value} /></dd>
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Toolkit() {
  return (
    <section id="toolkit" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Title>Toolkit</Title>
        <p className="mt-5 max-w-[52ch] text-muted">Where I used a tool on a project or at work, it is named next to it.</p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={(gi % 2) * 120}>
              <h3 className="display text-2xl">{g.title}</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {g.rows.map((r) => (
                  <li key={r.skill} className="flex items-baseline justify-between gap-6 py-3 transition-colors hover:text-accent-ink">
                    <span className="font-semibold">{r.skill}</span>
                    {r.usedIn && <span className="text-right text-sm text-muted">{r.usedIn}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-[64ch] text-muted">Also worked with: {alsoWorkedWith}</p>
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Title>Experience</Title>
        <ol className="mt-12">
          {experience.map((e) => (
            <Reveal as="li" key={e.role + e.period} className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8">
              <p className="text-lg font-bold text-accent-ink md:col-span-3">{e.period}</p>
              <div className="md:col-span-4">
                <h3 className="text-xl font-bold">{e.role}</h3>
                <p className="mt-1 text-sm text-muted">{e.company}</p>
              </div>
              <ul className="list-disc space-y-2 pl-5 md:col-span-5">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal as="h3" variant="mask" className="display mt-20 text-4xl md:text-5xl">Projects, in order</Reveal>
        <ol className="mt-8 border-y border-line">
          {timeline.map((t, ti) => (
            <Reveal as="li" delay={ti * 90} key={t.title} className="grid gap-1 border-b border-line py-5 last:border-b-0 md:grid-cols-12 md:gap-8">
              <p className="font-bold text-accent-ink md:col-span-3">{t.period}</p>
              <p className="font-bold md:col-span-4">
                {t.slug ? (
                  <Link href={`/projects/${t.slug}`} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink">
                    {t.title}
                  </Link>
                ) : (
                  t.title
                )}
              </p>
              <p className="text-muted md:col-span-5">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:px-8">
        <Reveal>
          <Title>Education</Title>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.title} className="py-4">
                <p className="font-bold">{e.title}</p>
                <p className="text-sm text-muted">{e.where} · {e.when}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={140}>
          <Title>Certifications</Title>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {certifications.map((c) => (
              <li key={c.title} className="flex justify-between gap-6 py-4">
                <span className="font-bold">{c.title}</span>
                <span className="text-sm text-muted">{c.when}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function MoreWork() {
  return (
    <section id="more" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Title>More work</Title>
        <div className="mt-12 space-y-14">
          {moreWork.map((g) => (
            <Reveal key={g.title}>
              <h3 className="display text-2xl">{g.title}</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {g.rows.map((r) => (
                  <li key={r.name} className="grid gap-2 py-5 md:grid-cols-12 md:gap-8">
                    <p className="font-bold md:col-span-3">
                      {r.href ? (
                        <a href={r.href} target="_blank" rel="noopener noreferrer" className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink">
                          {r.name}
                        </a>
                      ) : (
                        r.name
                      )}
                    </p>
                    <p className="max-w-[60ch] md:col-span-6">
                      {r.text}
                      {r.note && <span className="mt-1 block text-sm text-muted">{r.note}</span>}
                    </p>
                    <p className="text-sm text-muted md:col-span-3">{r.stack}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="border-t border-line bg-accent py-20 text-[#111] md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal as="h2" variant="mask" className="display text-[clamp(3rem,10vw,8rem)]">Let&rsquo;s talk.</Reveal>
        <p className="mt-6 max-w-[48ch] text-lg">
          I&rsquo;m looking for a remote developer role. Email is the fastest way to reach me.
        </p>
        <Reveal delay={150}>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block break-all rounded-full bg-[#111] px-7 py-4 text-lg font-semibold text-white transition-transform hover:-translate-y-0.5 md:text-2xl"
          >
            {profile.email}
          </a>
        </Reveal>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-semibold">
          <li><a className="underline underline-offset-4" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a className="underline underline-offset-4" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          {profile.cvUrl && <li><a className="underline underline-offset-4" href={profile.cvUrl}>Download my CV</a></li>}
        </ul>
        <p className="mt-14 text-sm">
          {profile.name} · {profile.location} · {profile.timezone}
        </p>
      </div>
    </footer>
  );
}
