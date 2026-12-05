import { useCallback, useState } from "react";
import { projects } from "./data/projects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import ProjectModal from "./components/ProjectModal";

function App() {
  const [openId, setOpenId] = useState<string | null>(null);
  const project = projects.find((p) => p.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);

  return (
    <div className="min-h-screen bg-page text-main">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection onOpen={setOpenId} paused={project !== null} />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <CommandPalette onOpenProject={setOpenId} />
      <ProjectModal project={project} onClose={close} />
    </div>
  );
}

export default App;