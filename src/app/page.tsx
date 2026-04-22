import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Pillars } from "@/components/home/Pillars";
import { Recruitment } from "@/components/home/Recruitment";
import { AlumniTeaser } from "@/components/home/AlumniTeaser";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <About />
        <Pillars />
        <Recruitment />
        <AlumniTeaser />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
