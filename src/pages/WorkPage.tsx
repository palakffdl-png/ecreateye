import React from 'react';
import { WorkSection } from '../components/WorkSection';
import { ContactSection } from '../components/ContactSection';
import { ProjectData } from '../components/ProjectModal';
import { Sparkles, ArrowRight, Instagram, Video, Camera, Award } from 'lucide-react';

interface WorkPageProps {
  onOpenProject: (project: ProjectData) => void;
  onNavigate: (page: string) => void;
  logoSrc: string;
  instagramUrl: string;
}

export const WorkPage: React.FC<WorkPageProps> = ({
  onOpenProject,
  onNavigate,
  logoSrc,
  instagramUrl,
}) => {
  return (
    <div className="pt-24 animate-fade-in">
      {/* Page Header Hero */}
      <section className="relative py-20 sm:py-28 bg-[#FFFFFF] border-b border-zinc-200/80 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-[#4D4DF9]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#4D4DF9] transition-colors cursor-pointer"
            >
              HOME
            </button>
            <span>/</span>
            <span className="text-[#4D4DF9] font-medium">PREVIOUS WORK</span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-3">
              COMPLETED CLIENT CASE STUDIES
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0B0F12] uppercase leading-[0.98] mb-8">
              IDEAS INTO <span className="text-[#4D4DF9]">IMPACT.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-display font-light text-zinc-600 leading-relaxed text-balance">
              Explore our proven portfolio of delivered work: from royal Udaipur heritage hospitality transformations to high-fashion viral reels and tech brand identities.
            </p>
          </div>
        </div>
      </section>

      {/* Main Work & Case Studies Grid */}
      <WorkSection onOpenProject={onOpenProject} instagramUrl={instagramUrl} />

      {/* Live Instagram Production Studio Card */}
      <section className="py-20 bg-[#F8F9FC] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="rounded-3xl p-8 sm:p-12 bg-white border border-zinc-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4D4DF9] font-medium flex items-center justify-center md:justify-start gap-2">
                <Video className="w-4 h-4" />
                REAL PRODUCTION FOOTAGE
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0F12]">
                Check out live client reel transformations on Instagram.
              </h3>
              <p className="text-sm text-zinc-600 font-sans max-w-xl">
                See raw camera BTS, drone flying over Lake Pichola, colour grading breakdowns, and viral reels in action at <strong className="font-mono text-[#0B0F12]">@ecreateye</strong>.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#0B0F12] hover:bg-[#4D4DF9] text-white font-display text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
                Open Instagram Feed
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <ContactSection instagramUrl={instagramUrl} logoSrc={logoSrc} />
    </div>
  );
};
