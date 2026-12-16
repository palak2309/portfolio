import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { LinkedInModal } from './components/LinkedInModal';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isLinkedInModalOpen, setIsLinkedInModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-pastel-cream text-ink-900 flex flex-col relative selection:bg-pastel-blush/60 selection:text-ink-950">
      {/* Global Ambient Pastel Glow Overlays */}
      <div className="fixed top-0 left-1/4 w-[420px] h-[420px] bg-pastel-blush/40 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="fixed top-1/3 right-10 w-[380px] h-[380px] bg-pastel-lavender/45 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-1/4 left-10 w-[360px] h-[360px] bg-pastel-peach/35 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-10 right-1/4 w-[320px] h-[320px] bg-pastel-blue/35 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      {/* Top Navbar */}
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero 
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onOpenLinkedInModal={() => setIsLinkedInModalOpen(true)}
        />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Education />
        <Contact 
          onOpenLinkedInModal={() => setIsLinkedInModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer 
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        onOpenLinkedInModal={() => setIsLinkedInModalOpen(true)}
      />

      {/* Interactive Modals */}
      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
      <LinkedInModal 
        isOpen={isLinkedInModalOpen} 
        onClose={() => setIsLinkedInModalOpen(false)} 
      />
    </div>
  );
};

export default App;
