import React, { useState, useEffect } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { WhyUsPage } from './pages/WhyUsPage';
import { ContactPage } from './pages/ContactPage';
import { InquiryModal } from './components/InquiryModal';
import { ProjectModal, ProjectData } from './components/ProjectModal';
import { soundEngine } from './utils/audioEngine';

// Logo provided by user in workspace
const LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-11-09_at_1.47.09_PM_939e6060.jpeg';

// Instagram URL provided by user
const INSTAGRAM_URL = 'https://www.instagram.com/ecreateye?xtok=MTBraWR2ZGt3eHl1Mg%3D%3D&utm_source=qr';

export default function App() {
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string | undefined>();
  const [activeProject, setActiveProject] = useState<ProjectData | null>(null);
  const [calculatorPackage, setCalculatorPackage] = useState<{
    description?: string;
    services?: string[];
    budget?: string;
  } | undefined>();

  // Sync with URL hash for browser history & direct links
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').trim();
      const validPages = ['home', 'about', 'services', 'work', 'why', 'contact'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = pageId === 'home' ? '' : pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    soundEngine.playClickPop();
  };

  const handleOpenInquiry = (serviceName?: string) => {
    setSelectedServiceForInquiry(serviceName);
    setCalculatorPackage(undefined);
    setInquiryOpen(true);
  };

  const handleApplyCalculatorPackage = (pkg: {
    industry: string;
    targetReach: string;
    services: string[];
    estimatedSprint: string;
  }) => {
    const mappedServices = pkg.services.map((s) => {
      if (s.includes('Reels')) return 'Video Editing & Motion Graphics';
      if (s.includes('Brand Identity')) return 'Branding & Visual Identity';
      if (s.includes('3D Motion')) return 'Video Editing & Motion Graphics';
      if (s.includes('Web')) return 'Website Design';
      if (s.includes('Ads')) return 'Digital Marketing';
      return 'Branding & Visual Identity';
    });

    setCalculatorPackage({
      services: Array.from(new Set(mappedServices)),
      description: `[Calculated Strategy Scope]\nSector: ${pkg.industry}\nTarget Attention Horizon: ${pkg.targetReach}\nEstimated Velocity: ${pkg.estimatedSprint}\nScope: ${pkg.services.join(', ')}`,
      budget: '₹75,000 – ₹2,00,000 ($900 – $2,400)',
    });
    setInquiryOpen(true);
  };

  const handleOpenProject = (project: ProjectData) => {
    setActiveProject(project);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B0F12] selection:bg-[#4D4DF9] selection:text-white font-sans relative overflow-x-hidden">
      {/* Custom Animated Cursor with Tactile Audio Hover */}
      <CustomCursor />

      {/* Cinematic Logo Reveal Preloader */}
      {!isPreloaded && (
        <Preloader
          onComplete={() => setIsPreloaded(true)}
          logoSrc={LOGO_SRC}
        />
      )}

      {/* Persistent Global Top Navigation */}
      <Navbar
        onOpenInquiry={() => handleOpenInquiry()}
        logoSrc={LOGO_SRC}
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      {/* Dynamic Page Views */}
      <main className={`transition-opacity duration-700 ${isPreloaded ? 'opacity-100' : 'opacity-0'}`}>
        {currentPage === 'home' && (
          <HomePage
            onStartProject={() => handleOpenInquiry()}
            onOpenProject={handleOpenProject}
            onSelectService={(service) => handleOpenInquiry(service)}
            onApplyCalculatorPackage={handleApplyCalculatorPackage}
            onNavigate={navigateTo}
            logoSrc={LOGO_SRC}
            instagramUrl={INSTAGRAM_URL}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onStartProject={() => handleOpenInquiry()}
            onNavigate={navigateTo}
            logoSrc={LOGO_SRC}
            instagramUrl={INSTAGRAM_URL}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onSelectService={(service) => handleOpenInquiry(service)}
            onApplyCalculatorPackage={handleApplyCalculatorPackage}
            onNavigate={navigateTo}
            logoSrc={LOGO_SRC}
            instagramUrl={INSTAGRAM_URL}
          />
        )}

        {currentPage === 'work' && (
          <WorkPage
            onOpenProject={handleOpenProject}
            onNavigate={navigateTo}
            logoSrc={LOGO_SRC}
            instagramUrl={INSTAGRAM_URL}
          />
        )}

        {currentPage === 'why' && (
          <WhyUsPage
            onStartProject={() => handleOpenInquiry()}
            onNavigate={navigateTo}
            logoSrc={LOGO_SRC}
            instagramUrl={INSTAGRAM_URL}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigateTo}
            logoSrc={LOGO_SRC}
            instagramUrl={INSTAGRAM_URL}
          />
        )}
      </main>

      {/* Interactive Project Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        preselectedService={selectedServiceForInquiry}
        initialData={calculatorPackage}
      />

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilar={(category) => handleOpenInquiry(category)}
        instagramUrl={INSTAGRAM_URL}
      />
    </div>
  );
}
