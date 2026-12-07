import React from 'react';
import { WhySection } from '../components/WhySection';
import { ContactSection } from '../components/ContactSection';
import { Sparkles, ShieldCheck, Zap, Users, Trophy, ArrowRight } from 'lucide-react';

interface WhyUsPageProps {
  onStartProject: () => void;
  onNavigate: (page: string) => void;
  logoSrc: string;
  instagramUrl: string;
}

export const WhyUsPage: React.FC<WhyUsPageProps> = ({
  onStartProject,
  onNavigate,
  logoSrc,
  instagramUrl,
}) => {
  const commitments = [
    {
      title: 'Direct Creative Director Access',
      desc: 'You deal directly with the senior directors who actually conceive, design, and direct your work. Zero junior account managers or lost-in-translation tickets.',
      icon: Users,
    },
    {
      title: 'Udaipur Heritage × Modern Tech',
      desc: 'Our roots in Rajasthan instill timeless aesthetic patience and architectural elegance, combined with rapid digital agility and algorithmic dominance.',
      icon: Trophy,
    },
    {
      title: 'Anti-Slop Guarantee',
      desc: 'We never copy generic online templates or vomit uncurated AI outputs. Every line, color code, and frame is bespoke crafted for your brand DNA.',
      icon: ShieldCheck,
    },
    {
      title: 'Obsession with Business Outcomes',
      desc: 'Pretty visuals without conversion are meaningless. We optimize for watch retention, qualified enterprise inbound, and high-margin product sales.',
      icon: Zap,
    },
  ];

  return (
    <div className="pt-24 animate-fade-in">
      {/* Page Header Hero */}
      <section className="relative py-20 sm:py-28 bg-[#FFFFFF] border-b border-zinc-200/80 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-[450px] h-[450px] bg-[#4D4DF9]/5 rounded-full blur-[120px] pointer-events-none" />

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
            <span className="text-[#4D4DF9] font-medium">WHY ECREATEYE</span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-3">
              THE ECREATEYE ADVANTAGE
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0B0F12] uppercase leading-[0.98] mb-8">
              NOT JUST ANOTHER <span className="text-[#4D4DF9]">AGENCY.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-display font-light text-zinc-600 leading-relaxed text-balance">
              We operate at the intersection of avant-garde visual artistry and aggressive digital growth. Four fundamental tenets define every project we accept.
            </p>
          </div>
        </div>
      </section>

      {/* Main Why Section (4 Pillars & Comparison Matrix) */}
      <WhySection onStartProject={onStartProject} />

      {/* Our 4 Studio Commitments */}
      <section className="py-24 bg-[#FFFFFF] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#4D4DF9] font-medium block mb-2">
              OUR UNCOMPROMISING STANDARD
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0F12]">
              WHAT SETS OUR STUDIO <span className="text-[#4D4DF9]">APART.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commitments.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-[#F8F9FC] border border-zinc-200 hover:border-[#4D4DF9] hover:bg-white transition-all shadow-xs space-y-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#4D4DF9]/10 text-[#4D4DF9] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B0F12]">
                    {c.title}
                  </h3>
                  <p className="text-sm text-zinc-600 font-sans leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <ContactSection instagramUrl={instagramUrl} logoSrc={logoSrc} />
    </div>
  );
};
