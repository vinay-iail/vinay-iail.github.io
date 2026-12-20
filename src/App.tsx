import { AgentTraceDemo } from './components/AgentTraceDemo';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectShowcase } from './components/ProjectShowcase';

export function App() {
  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#14201E]">
      {/* LIGHT BAND 1: Warm Alabaster Drafting Paper Header + Hero */}
      <div className="bg-drafting-light border-b border-[#14201E]/15">
        <Navbar />
        <Hero />
      </div>

      {/* DARK BAND: Deep Slate-Graphite Drafting Field with Asymmetric Editorial Bento Grid */}
      <main className="bg-drafting-dark text-[#F6F3EC]">
        <div className="mx-auto max-w-[1160px] space-y-20 px-5 py-16 sm:px-8 sm:py-20">
          <ProjectShowcase />
          <AgentTraceDemo />
          <ExperienceSection />
        </div>
      </main>

      {/* LIGHT BAND 2: Warm Alabaster Drafting Paper Footer */}
      <ContactFooter />
    </div>
  );
}

export default App;
