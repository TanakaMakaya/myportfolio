import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/SiteNav";
import { Contact } from "@/components/Sections";
import { featured } from "@/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = featured.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const idx = featured.findIndex((p) => p.slug === slug);
  if (idx < 0) notFound();
  const project = featured[idx];
  const next = featured[(idx + 1) % featured.length];

  return (
    <>
      <SiteNav />
      <main id="main" className="pt-28 md:pt-36">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <Link href="/#work" className="text-muted hover:text-ink">
            Back to selected work
          </Link>
          <h1 className="display mt-6 text-[clamp(3rem,10vw,8.5rem)]">
            {project.name}
            <span className="text-accent">.</span>
          </h1>
          <dl className="mt-8 grid max-w-3xl gap-6 border-t border-line pt-6 sm:grid-cols-3">
            {project.year && <div><dt className="label text-muted">When</dt><dd className="mt-1 font-semibold">{project.year}</dd></div>}
            {project.status && <div><dt className="label text-muted">Status</dt><dd className="mt-1 font-semibold">{project.status}</dd></div>}
            <div><dt className="label text-muted">Role</dt><dd className="mt-1 font-semibold">{project.role}</dd></div>
          </dl>

          <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-line bg-surface">
            {project.image ? (
              <Image src={project.image.src} alt={project.image.alt} fill priority sizes="(min-width: 1152px) 1088px, 100vw" className="object-cover" />
            ) : (
              <div className="flex h-full items-end p-6 md:p-10">
                <p className="max-w-[44ch] text-lg text-muted">{project.note}</p>
              </div>
            )}
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="display text-4xl">What it is</h2>
              <p className="mt-4 max-w-[60ch] text-lg">{project.overview}</p>
              <h2 className="display mt-14 text-4xl">What I built</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {project.built.map((b) => (
                  <li key={b} className="max-w-[60ch]">{b}</li>
                ))}
              </ul>
            </div>
            <aside className="md:col-span-5">
              {project.stack.length > 0 && (
                <>
                  <h2 className="display text-4xl">Stack</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">{s}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-10 flex flex-wrap gap-3">
                {project.live && (
                  <a href={project.live.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-5 py-2.5 font-semibold text-[#111]">
                    {project.live.label}
                  </a>
                )}
                {project.code && (
                  <a href={project.code.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-2.5 font-semibold hover:border-accent">
                    {project.code.label}
                  </a>
                )}
              </div>
            </aside>
          </div>

          <Link href={`/projects/${next.slug}`} className="group mt-20 block border-t border-line py-10">
            <span className="label text-muted">Next project</span>
            <span className="display mt-2 block text-4xl transition-colors group-hover:text-accent-ink md:text-6xl">{next.name}</span>
          </Link>
        </div>
      </main>
      <Contact />
    </>
  );
}
