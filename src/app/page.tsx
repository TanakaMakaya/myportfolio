import { Reveal } from "@/components/Reveal";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { SiteNav } from "@/components/SiteNav";
import { WorkSlideshow } from "@/components/WorkSlideshow";
import { About, Contact, Education, MoreWork, Timeline, Toolkit } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <SiteNav dock />
      <main id="main">
        <Hero />
        <Marquee />
        <section id="work" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <Reveal as="h2" variant="mask" className="display mb-10 text-5xl md:text-7xl">Selected work</Reveal>
            <Reveal delay={120}>
              <WorkSlideshow />
            </Reveal>
          </div>
        </section>
        <About />
        <Toolkit />
        <Timeline />
        <MoreWork />
        <Education />
      </main>
      <Contact />
    </>
  );
}
