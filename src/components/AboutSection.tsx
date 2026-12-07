import React from 'react';
import { Eye, Zap } from 'lucide-react';

interface AboutSectionProps {
  logoSrc: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ logoSrc }) => {
  const stats = [
    { value: '+340%', label: 'Average Client Engagement Lift' },
    { value: '85+', label: 'Global Projects Delivered' },
    { value: '4.9/5', label: 'Client Trust & Satisfaction' },
    { value: '14M+', label: 'Organic Video Views Generated' },
  ];

  return (
    <section id="about" className="relative py-28 bg-[#F8F9FC] text-[#0B0F12] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-3">
            ABOUT ECREATEYE
          </span>
          <h2 className="font-display text-3xl sm:text-6xl font-extrabold tracking-tight text-[#0B0F12] max-w-3xl leading-[1.1]">
            CREATIVITY WITH A <span className="text-[#4D4DF9]">PURPOSE.</span>
          </h2>
        </div>

        {/* 2-Column Split: Editorial Manifesto & Visual Lockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xl sm:text-2xl font-display font-normal text-[#1E242B] leading-snug">
              At <span className="text-[#0B0F12] font-bold">ecreateye</span>, we believe every brand has a story worth telling. We combine strategy, creativity and digital innovation to create experiences that make brands stand out.
            </p>

            <p className="text-sm sm:text-base text-zinc-600 font-sans leading-relaxed">
              In a digital landscape flooded with generic templates and uninspired repetition, visibility is no longer accidental. It is engineered. We deconstruct market noise, distill your unique brand truth, and execute high-fidelity creative that turns casual observers into loyal disciples.
            </p>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white border border-zinc-200/80 space-y-2 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-[#4D4DF9]/10 flex items-center justify-center text-[#4D4DF9]">
                  <Eye className="w-4 h-4" />
                </div>
                <h4 className="font-display text-base font-bold text-[#0B0F12]">
                  The Visionary Gaze
                </h4>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  We look where others glaze over. We uncover the emotional catalyst that turns brand identity into cultural currency.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-zinc-200/80 space-y-2 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-[#4D4DF9]/10 flex items-center justify-center text-[#4D4DF9]">
                  <Zap className="w-4 h-4" />
                </div>
                <h4 className="font-display text-base font-bold text-[#0B0F12]">
                  Algorithmic Agility
                </h4>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Creative intuition backed by rigorous distribution mechanics. Content designed to ride social algorithms effortlessly.
                </p>
              </div>
            </div>
          </div>

          {/* Artistic Brand Card with authentic logo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl p-8 bg-white border border-zinc-200/80 shadow-lg flex flex-col items-center text-center overflow-hidden">
              <div className="w-32 h-32 rounded-2xl bg-[#F8F9FC] border border-zinc-200 p-2 mb-6 flex items-center justify-center">
                <img
                  src={logoSrc}
                  alt="ecreateye insignia"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-[#4D4DF9] font-medium mb-2">
                BRAND PHILOSOPHY
              </span>
              <h3 className="font-display text-xl font-bold text-[#0B0F12] mb-3">
                “We don't just create. We make you seen.”
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed max-w-xs mb-6 font-sans">
                Our name fuses the act of genesis (e-create) with the organ of perception (eye). We make you indelible.
              </p>

              <div className="w-full pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>UDAIPUR, RAJASTHAN · GLOBAL</span>
                <span className="text-[#4D4DF9] font-medium">AGENCY OF RECORD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Claim-to-Proof Numbers Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-zinc-200">
          {stats.map((s, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-mono text-3xl sm:text-5xl font-black text-[#0B0F12] tabular-nums">
                <span className="text-[#4D4DF9]">{s.value.slice(0, 1)}</span>
                {s.value.slice(1)}
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 font-sans">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
