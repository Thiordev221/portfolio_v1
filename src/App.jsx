import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import CvModal from './components/CvModal.jsx';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0D1117] text-[#F8FAFC]">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563EB] focus:text-[#F8FAFC] focus:text-sm focus:font-semibold"
        >
          Aller au contenu principal
        </a>

        <Navbar onOpenCv={() => setCvModalOpen(true)} />

        <main id="contenu-principal" className="flex-1">
          <HeroSection onOpenCv={() => setCvModalOpen(true)} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />

        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
