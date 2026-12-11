import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { ProjectGrid } from './components/ProjectGrid';
import { StudySitesMap } from './components/StudySitesMap';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ContactFooter } from './components/ContactFooter';

function PortfolioContent() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleJumpToProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#0F172A] transition-colors duration-200 dark:bg-[#090F1A] dark:text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <FeaturedShowcase />
        <ProjectGrid
          selectedProjectId={selectedProjectId}
          onSelectProjectId={setSelectedProjectId}
        />
        <StudySitesMap onJumpToProject={handleJumpToProject} />
        <ExperienceTimeline />
        <SkillsMatrix />
      </main>
      <ContactFooter />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
