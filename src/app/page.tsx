import { About } from '@/components/portfolio/About';
import { AgentDemo } from '@/components/portfolio/AgentDemo';
import { Contact } from '@/components/portfolio/Contact';
import { Experience } from '@/components/portfolio/Experience';
import Header from '@/components/portfolio/Header';
import { Hero } from '@/components/portfolio/Hero';
import { Projects } from '@/components/portfolio/Projects';
import { Skills } from '@/components/portfolio/Skills';

export default function Home() {
  return (
    <>
      <Header home />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <AgentDemo />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
