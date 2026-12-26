import Nav from "@/components/Nav";
import { Hero, Pillars, Expertise, Industries } from "@/components/SectionsTop";
import { Work, Approach, Bridge, Services, About, Contact } from "@/components/SectionsBottom";

export default function Home() {
  return (
    <main>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:text-bg">
        Skip to content
      </a>
      <Nav />
      <Hero />
      <Pillars />
      <Expertise />
      <Industries />
      <Work />
      <Approach />
      <Bridge />
      <Services />
      <About />
      <Contact />
    </main>
  );
}
