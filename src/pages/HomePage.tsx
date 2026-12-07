import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { ImpactCalculator } from '../components/ImpactCalculator';
import { WorkSection } from '../components/WorkSection';
import { WhySection } from '../components/WhySection';
import { ContactSection } from '../components/ContactSection';
import { ProjectData } from '../components/ProjectModal';
import { ArrowRight, Sparkles, MapPin, Eye } from 'lucide-react';

interface HomePageProps {
  onStartProject: () => void;
  onOpenProject: (project: ProjectData) => void;
  onSelectService: (serviceName: string) => void;
  onApplyCalculatorPackage: (pkg: {
    industry: string;
    targetReach: string;
    services: string[];
    estimatedSprint: string;
  }) => void;
  onNavigate: (page: string) => void;
  logoSrc: string;
  instagramUrl: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartProject,
  onOpenProject,
  onSelectService,
  onApplyCalculatorPackage,
  onNavigate,
  logoSrc,
  instagramUrl,
}) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section with Kinetic Fluid Ribbon Canvas */}
      <HeroSection onStartProject={onStartProject} logoSrc={logoSrc} />

      {/* Quick Navigation Quick-Links Strip */}
      <section className="border-b border-zinc-200/80 bg-zinc-50/70 py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
            <span className="w-2 h-2 rounded-full bg-[#4D4DF9]" />
            <span>ECREATEYE CREATIVE SUITE</span>
            <span>·</span>
            <span>UDAIPUR, RAJASTHAN</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <button
              onClick={() => onNavigate('about')}
              className="text-zinc-600 hover:text-[#4D4DF9] transition-colors cursor-pointer"
            >
              About Studio →
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="text-zinc-600 hover:text-[#4D4DF9] transition-colors cursor-pointer"
            >
              All 7 Capabilities →
            </button>
            <button
              onClick={() => onNavigate('work')}
              className="text-zinc-600 hover:text-[#4D4DF9] transition-colors cursor-pointer"
            >
              Previous Work Archive →
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-[#4D4DF9] font-semibold hover:underline cursor-pointer"
            >
              Start a Project →
            </button>
          </div>
        </div>
      </section>

      {/* About Section Snapshot */}
      <AboutSection logoSrc={logoSrc} />

      {/* Services Section */}
      <ServicesSection onSelectService={onSelectService} />

      {/* Interactive Impact Calculator Simulator */}
      <ImpactCalculator onApplyPackage={onApplyCalculatorPackage} />

      {/* Previous Work Showcase */}
      <WorkSection onOpenProject={onOpenProject} instagramUrl={instagramUrl} />

      {/* Why Ecreateye */}
      <WhySection onStartProject={onStartProject} />

      {/* Contact & Minimal Footer */}
      <ContactSection instagramUrl={instagramUrl} logoSrc={logoSrc} />
    </div>
  );
};
