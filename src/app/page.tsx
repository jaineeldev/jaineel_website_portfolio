import ContactEnd from "@/components/ContactEnd";
import Hero from "@/components/Hero";
import { Background, SecurityWork, WhatIWorkWith } from "@/components/HomeSections";
import Preloader from "@/components/Preloader";
import SectionBar from "@/components/SectionBar";
import Work from "@/components/Work";
import { latestBlimoRelease } from "@/lib/blimo";

// Rechecked at most once an hour, so Blimo's version follows new releases on its own.
export const revalidate = 3600;

export default async function Home() {
  const version = (await latestBlimoRelease())?.version;

  return (
    // A plain wrapper on purpose. After a page change, Next.js focuses the page's first element that isn't fixed
    // (the preloader is), and without this that was the skip link, which then showed to everyone coming back from
    // /blimo or /afterred. A div can't take focus, so nothing shows, and Tab still reaches the skip link first.
    <div>
      <Preloader />
      <a
        href="#work"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-3 focus-visible:top-3 focus-visible:z-[90] focus-visible:bg-fg focus-visible:px-3 focus-visible:py-2 focus-visible:text-bg"
      >
        Skip to the work
      </a>
      <SectionBar />
      <main>
        <Hero />
        <div className="lower">
          <Work blimoVersion={version} />
          <SecurityWork />
          <WhatIWorkWith />
          <Background />
          <ContactEnd />
        </div>
      </main>
    </div>
  );
}
