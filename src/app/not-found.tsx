import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main id="main" className="mx-auto max-w-6xl px-4 pb-24 pt-40 md:px-8">
        <h1 className="display text-6xl md:text-9xl">Page not found</h1>
        <p className="mt-6 max-w-[44ch] text-xl text-muted">
          That address doesn&rsquo;t exist on this site. Go to the home page to see the projects.
        </p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-accent px-7 py-3 text-lg font-semibold text-[#111]">
          Go to the home page
        </Link>
      </main>
    </>
  );
}
