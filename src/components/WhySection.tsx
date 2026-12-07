import React, { useState } from 'react';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';

interface WhySectionProps {
  onStartProject: () => void;
}

export const WhySection: React.FC<WhySectionProps> = ({ onStartProject }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const pillars = [
    {
      num: '01',
      title: 'Strategy meets creativity.',
      tag: 'METHODOLOGY',
      description:
        'Aesthetics without strategy is decoration. Strategy without aesthetics is invisible. We fuse data-driven positioning with world-class art direction.',
    },
    {
      num: '02',
      title: 'Design with intention.',
      tag: 'PURPOSE',
      description:
        'Every pixel, frame, and font pairing is engineered to guide the audience’s emotional state toward clarity, desire, and commercial action.',
    },
    {
      num: '03',
      title: 'Stories that connect.',
      tag: 'NARRATIVE',
      description:
        'People remember feelings, not bullet points. We craft authentic narratives that resonate deeply across cultural divides and demographic silos.',
    },
    {
      num: '04',
      title: 'Digital experiences that matter.',
      tag: 'EXPERIENCE',
      description:
        'We build fluid, interactive interfaces and video assets that refuse to fade into the background. We make your brand culturally permanent.',
    },
  ];

  const comparison = [
    { feature: 'Creative Approach', standard: 'Recycled templates & generic AI copy', ecreateye: 'Bespoke brand DNA & tailor-crafted visual art' },
    { feature: 'Attention Hook', standard: 'Passive stock photos that get skipped', ecreateye: 'Sub-3s kinetic hooks engineered for algorithms' },
    { feature: 'Communication', standard: 'Junior account handlers & slow ticket lag', ecreateye: 'Direct creative director access & real-time sync' },
    { feature: 'Commercial Focus', standard: 'Vanity follower counts with zero sales', ecreateye: 'Tangible pipeline revenue, ROAS & cultural clout' },
  ];

  return (
    <section id="why" className="relative py-28 bg-[#F8F9FC] text-[#0B0F12] border-t border-zinc-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#4D4DF9]" />
            THE ECREATEYE ADVANTAGE
          </span>
          <h2 className="font-display text-3xl sm:text-6xl font-extrabold tracking-tight text-[#0B0F12] mb-6">
            NOT JUST ANOTHER <span className="text-[#4D4DF9]">AGENCY.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 font-sans leading-relaxed">
            We operate at the intersection of avant-garde visual artistry and aggressive digital growth. Four fundamental tenets define every project we accept.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              data-hover-sound="true"
              className={`p-8 rounded-3xl border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                hoveredIdx === idx
                  ? 'bg-white border-[#4D4DF9] shadow-[0_12px_32px_rgba(77,77,249,0.12)]'
                  : 'bg-white border-zinc-200/80 hover:border-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-sm text-[#4D4DF9] font-bold">
                  {pillar.num}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-medium">
                  {pillar.tag}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0F12] mb-4 group-hover:text-[#4D4DF9] transition-colors">
                {pillar.title}
              </h3>

              <p className="text-sm text-zinc-600 font-sans leading-relaxed">
                {pillar.description}
              </p>

              {/* Dynamic bottom electric pop-up line */}
              <div
                className={`absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#4D4DF9] via-[#7777FF] to-[#4D4DF9] transition-all duration-400 ease-out ${
                  hoveredIdx === idx ? 'w-full shadow-[0_0_12px_rgba(77,77,249,0.6)]' : 'w-0'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Honest Comparison Matrix */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white overflow-hidden p-6 sm:p-10 mb-16 shadow-sm">
          <div className="mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-[#4D4DF9] font-medium block mb-1">
              THE HONEST AUDIT
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B0F12]">
              Conventional Agencies vs. ecreateye
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-100 text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  <th className="pb-4 font-normal">Dimension</th>
                  <th className="pb-4 font-normal">Typical Agency</th>
                  <th className="pb-4 font-normal text-[#4D4DF9]">ecreateye Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 font-sans">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="group hover:bg-zinc-50/50 transition-colors">
                    <td className="py-4 font-semibold text-[#0B0F12] pr-4">
                      {row.feature}
                    </td>
                    <td className="py-4 text-zinc-500 pr-4 flex items-center gap-2">
                      <X className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{row.standard}</span>
                    </td>
                    <td className="py-4 text-[#0B0F12] font-medium">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#4D4DF9] shrink-0" />
                        <span className="text-[#0B0F12] font-semibold">{row.ecreateye}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Banner Trigger */}
        <div className="text-center">
          <button
            onClick={onStartProject}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white font-display text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_6px_22px_rgba(77,77,249,0.35)] hover:shadow-[0_10px_30px_rgba(77,77,249,0.5)] cursor-pointer"
          >
            Experience The Difference
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
