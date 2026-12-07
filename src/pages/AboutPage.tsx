import React from 'react';
import { Sparkles, Eye, Zap, Shield, ArrowRight, MapPin, Compass, Award } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';

interface AboutPageProps {
  onStartProject: () => void;
  onNavigate: (page: string) => void;
  logoSrc: string;
  instagramUrl: string;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onStartProject,
  onNavigate,
  logoSrc,
  instagramUrl,
}) => {
  const pillars = [
    {
      num: '01',
      title: 'The Visionary Gaze',
      icon: Eye,
      description:
        'We look where others glaze over. We uncover the emotional catalyst, unspoken truths, and distinctive characteristics that turn ordinary products into cult-status brands.',
    },
    {
      num: '02',
      title: 'Algorithmic Agility',
      icon: Zap,
      description:
        'Aesthetics must be engineered for distribution. Our creatives are designed to master modern attention algorithms across Meta, Google, and short-form video feeds.',
    },
    {
      num: '03',
      title: 'Precision Craftsmanship',
      icon: Compass,
      description:
        'Inspired by Udaipur’s royal architectural symmetry, every curve, typographic grid, and motion frame is calculated with intention and zero-pill discipline.',
    },
    {
      num: '04',
      title: 'Commercial Velocity',
      icon: Award,
      description:
        'We don’t settle for aesthetic awards that generate zero business. Every deliverable is tied directly to qualified inquiries, follower velocity, and verifiable sales.',
    },
  ];

  const lifecycle = [
    {
      step: 'PHASE 01',
      name: 'Distill The Brand Truth',
      desc: 'We conduct a surgical audit of your market space, audience psyche, and positioning gaps. We throw away clichés.',
    },
    {
      step: 'PHASE 02',
      name: 'Architectural Design',
      desc: 'Crafting bespoke typography, monolithic packaging, motion frameworks, and digital flagships that command immediate authority.',
    },
    {
      step: 'PHASE 03',
      name: 'High-Hook Production',
      desc: 'Directing cinematic short-form reels, 3D simulations, and on-location photography engineered to captivate within the first 3 seconds.',
    },
    {
      step: 'PHASE 04',
      name: 'Scale & Dominate',
      desc: 'Deploying performance ads, real-time community engagement, and algorithmic distribution to convert eyes into loyal customers.',
    },
  ];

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
            <span className="text-[#4D4DF9] font-medium">ABOUT ECREATEYE</span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-3">
              AGENCY MANIFESTO & ORIGIN
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0B0F12] uppercase leading-[0.98] mb-8">
              CREATIVITY WITH A <span className="text-[#4D4DF9]">PURPOSE.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-display font-light text-zinc-600 leading-relaxed text-balance">
              At <strong className="text-[#0B0F12] font-semibold">ecreateye</strong>, we believe every brand has a story worth telling. We combine strategy, creativity and digital innovation to create experiences that make brands stand out.
            </p>
          </div>
        </div>
      </section>

      {/* The Story & Udaipur Roots Section */}
      <section className="py-24 bg-[#F8F9FC] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Story copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4D4DF9] font-medium block">
                THE UDAIPUR CATALYST
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F12]">
                Royal architectural heritage meets avant-garde digital craft.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 font-sans leading-relaxed">
                Headquartered in <strong>Udaipur, Rajasthan (the City of Lakes)</strong>, ecreateye was born out of a rebellion against cookie-cutter agency templates. Udaipur is world-renowned for its marble palaces, centuries-old lakeside architectural symmetry, and uncompromising artistic dignity.
              </p>
              <p className="text-sm sm:text-base text-zinc-600 font-sans leading-relaxed">
                We channel that exact timeless reverence into modern digital culture: whether we are developing a high-conversion 3D web experience, directing viral reels, or sculpting a new global luxury brand identity.
              </p>

              <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#4D4DF9]/10 text-[#4D4DF9] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[#0B0F12]">
                    Studio Headquarters · Udaipur
                  </h4>
                  <p className="text-xs text-zinc-500 font-sans mt-0.5">
                    Operating locally from Rajasthan, serving visionary founders and global enterprises across North America, Europe, UAE, and India.
                  </p>
                </div>
              </div>
            </div>

            {/* Brand Emblem Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-8 sm:p-10 bg-white border border-zinc-200 shadow-lg text-center flex flex-col items-center">
                <div className="w-36 h-36 rounded-2xl bg-[#F8F9FC] border border-zinc-200 p-3 mb-6 flex items-center justify-center">
                  <img
                    src={logoSrc}
                    alt="ecreateye emblem"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B0F12] mb-2">
                  ecreateye
                </h3>
                <p className="text-xs font-mono uppercase tracking-widest text-[#4D4DF9] mb-4">
                  GENESIS × PERCEPTION
                </p>
                <p className="text-xs text-zinc-600 font-sans leading-relaxed max-w-xs">
                  “We don’t just create. We make you seen.” The eye represents uncompromising attention to detail, perception, and market visibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars Grid */}
      <section className="py-24 bg-[#FFFFFF] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#4D4DF9] font-medium block mb-2">
              FOUNDATIONAL ETHOS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B0F12]">
              HOW WE SEE THE <span className="text-[#4D4DF9]">WORLD.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#F8F9FC] border border-zinc-200/90 hover:border-[#4D4DF9] hover:bg-white transition-all shadow-xs group cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-sm text-[#4D4DF9] font-bold">
                      {pillar.num}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-[#4D4DF9]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B0F12] mb-3 group-hover:text-[#4D4DF9] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-600 font-sans leading-relaxed">
                    {pillar.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[2.5px] bg-[#4D4DF9] w-0 group-hover:w-full transition-all duration-400 ease-out" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Creative Lifecycle / Process */}
      <section className="py-24 bg-[#F8F9FC] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#4D4DF9] font-medium block mb-2">
                EXECUTION LIFECYCLE
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B0F12]">
                OUR FOUR-STEP <span className="text-[#4D4DF9]">PROCESS.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600 font-sans leading-relaxed">
              No endless committees. No bureaucratic bloat. Just ruthless creative sprints engineered for tangible impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifecycle.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-zinc-200 space-y-3 shadow-xs"
              >
                <span className="text-xs font-mono text-[#4D4DF9] font-bold">
                  {step.step}
                </span>
                <h4 className="font-display text-lg font-bold text-[#0B0F12]">
                  {step.name}
                </h4>
                <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof by Numbers Strip */}
      <section className="py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <div className="font-mono text-4xl sm:text-5xl font-black text-[#0B0F12]">
                <span className="text-[#4D4DF9]">+</span>340%
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 font-sans">
                Average Client Engagement Lift
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-mono text-4xl sm:text-5xl font-black text-[#0B0F12]">
                85<span className="text-[#4D4DF9]">+</span>
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 font-sans">
                Global Projects Delivered
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-mono text-4xl sm:text-5xl font-black text-[#0B0F12]">
                4.9<span className="text-[#4D4DF9]">/</span>5
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 font-sans">
                Client Trust & Repeat Rate
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-mono text-4xl sm:text-5xl font-black text-[#0B0F12]">
                14M<span className="text-[#4D4DF9]">+</span>
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 font-sans">
                Organic Video Views Generated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <ContactSection instagramUrl={instagramUrl} logoSrc={logoSrc} />
    </div>
  );
};
