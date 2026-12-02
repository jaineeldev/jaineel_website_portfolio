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
    <>
      <Preloader />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[90] focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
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
    </>
  );
}
