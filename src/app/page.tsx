import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Offerings } from "@/components/home/Offerings";
import { Approach } from "@/components/home/Approach";
import { Initiatives } from "@/components/home/Initiatives";
import { Leadership } from "@/components/home/Leadership";
import { Testimonials } from "@/components/home/Testimonials";
import { AlumniTeaser } from "@/components/home/AlumniTeaser";
import { News } from "@/components/home/News";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <About />
        <Offerings />
        <Approach />
        <Initiatives />
        <Leadership />
        <Testimonials />
        <AlumniTeaser />
        <News />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
