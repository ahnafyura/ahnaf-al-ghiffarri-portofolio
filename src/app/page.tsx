import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Statement } from "@/components/sections/Statement";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { ExperienceSection } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Statement />
        <About />
        <Skills />
        <Projects />
        <ExperienceSection />
        <Achievements />
      </main>
      <Footer />
    </>
  );
}
