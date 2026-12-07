import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { KineticFluidCanvas } from './KineticFluidCanvas';

interface HeroSectionProps {
  onStartProject: () => void;
  logoSrc: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject }) => {
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.35;
    const deltaY = (e.clientY - centerY) * 0.35;
    setBtnOffset({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setBtnOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden bg-[#FFFFFF] text-[#0B0F12]"
    >
      {/* Interactive Kinetic Fluid Silk Ribbon Canvas */}
      <KineticFluidCanvas />

      {/* Subtle clean ambient washes for white theme */}
      <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-[#4D4DF9]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-[#7777FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern-light opacity-60 pointer-events-none" />

      {/* Center Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full my-auto py-12">
        <div className="max-w-4xl">
          {/* Top tag with scanning line animation */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tracking-[0.25em] text-[#4D4DF9] font-medium mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#4D4DF9] shadow-[0_0_8px_rgba(77,77,249,0.5)]" />
            <span>ECREATEYE CREATIVE AGENCY</span>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <span className="text-zinc-500">UDAIPUR · GLOBAL</span>
            <div className="relative h-[2px] w-24 bg-zinc-200 rounded-full overflow-hidden ml-2 hidden sm:block">
              <div className="w-12 h-full bg-[#4D4DF9] animate-line-scan" />
            </div>
          </div>

          {/* Main Headline with Split Reveal Animation & Pop-up Line */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.96] mb-8 text-[#0B0F12]">
            <span className="block overflow-hidden">
              <span className="inline-block transition-transform duration-700 ease-out">
                WE DON’T JUST
              </span>
            </span>
            <span className="block overflow-hidden text-[#0B0F12]">
              <span className="inline-block transition-transform duration-700 ease-out delay-100">
                CREATE.
              </span>
            </span>
            <span className="block relative pb-2 overflow-hidden">
              <span className="inline-block text-[#4D4DF9] transition-transform duration-700 ease-out delay-200">
                WE MAKE YOU SEEN.
              </span>
              {/* Dynamic popping accent line */}
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#4D4DF9] via-[#7777FF] to-transparent rounded-full animate-fade-in shadow-[0_2px_12px_rgba(77,77,249,0.4)]" />
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="max-w-2xl text-base sm:text-xl font-sans text-zinc-600 font-normal leading-relaxed mb-10 text-balance">
            We build digital identities, create meaningful experiences and turn brands into unforgettable stories.
          </p>

          {/* Magnetic CTA Group */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <button
              onClick={onStartProject}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              data-magnetic="true"
              style={{
                transform: `translate(${btnOffset.x}px, ${btnOffset.y}px)`,
              }}
              className="group relative inline-flex items-center gap-4 px-8 py-4 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_8px_24px_rgba(77,77,249,0.35)] hover:shadow-[0_12px_32px_rgba(77,77,249,0.5)] cursor-pointer will-change-transform"
            >
              <span>LET’S CREATE SOMETHING.</span>
              <div className="w-7 h-7 rounded-full bg-white text-[#4D4DF9] flex items-center justify-center transition-transform group-hover:rotate-45 shadow-sm">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </button>

            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-600 hover:text-[#4D4DF9] transition-colors py-2 px-3 group"
            >
              <span>Explore Agency Manifesto</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#4D4DF9] transition-transform group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Kinetic Typography Marquee Strip */}
      <div className="relative z-10 w-full overflow-hidden border-y border-zinc-200 bg-zinc-50/80 backdrop-blur-md py-3.5">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 text-xs font-mono uppercase tracking-[0.25em] text-zinc-600">
          <span className="font-semibold text-[#0B0F12]">ECREATEYE</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>WE MAKE YOU SEEN</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>BRANDING & VISUAL IDENTITY</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>VIRAL SOCIAL MEDIA MANAGEMENT</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>3D MOTION GRAPHICS</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>HIGH-CONVERSION WEBSITES</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>PERFORMANCE DIGITAL MARKETING</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>CREATIVE CAMPAIGNS</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span className="font-semibold text-[#0B0F12]">ECREATEYE</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>WE MAKE YOU SEEN</span>
          <span className="text-[#4D4DF9]">✦</span>
          <span>BRANDING & VISUAL IDENTITY</span>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="hidden lg:flex absolute bottom-16 right-8 flex-col items-center gap-2 z-10 text-zinc-400">
        <span className="text-[10px] font-mono tracking-widest rotate-90 origin-right translate-x-2">
          SCROLL
        </span>
        <div className="w-[1px] h-12 bg-zinc-300 relative overflow-hidden">
          <div className="w-full h-1/2 bg-[#4D4DF9] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
