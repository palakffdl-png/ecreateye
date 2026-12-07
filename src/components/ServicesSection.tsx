import React, { useState } from 'react';
import {
  Share2,
  Sparkles,
  Palette,
  Film,
  TrendingUp,
  Camera,
  Layout,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  icon: React.ElementType;
  tagline: string;
  description: string;
  impactMetric: string;
  deliverables: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: 'social-media',
    num: '01',
    title: 'Social Media Management',
    icon: Share2,
    tagline: 'Algorithmic dominance and community culture building',
    description:
      'We orchestrate high-retention feeds, viral short-form strategies, and active community management that transforms passive scrollers into passionate brand advocates.',
    impactMetric: '+280% organic reach surge',
    deliverables: [
      'Content Calendar & Scripting',
      'Community & DM Engagement',
      'Hashtag & Trend Mining',
      'Monthly Analytics Intelligence',
    ],
  },
  {
    id: 'branding',
    num: '02',
    title: 'Branding & Visual Identity',
    icon: Sparkles,
    tagline: 'Distinctive visual DNA that leaves a permanent impression',
    description:
      'From custom typography and iconic eye emblems to comprehensive design guidelines, we sculpt brands that command immediate respect and market authority.',
    impactMetric: '100% bespoke design guidelines',
    deliverables: [
      'Logo Suite & Iconic Marks',
      'Typography & Color Architecture',
      'Packaging & Print Guidelines',
      'Brand Tone-of-Voice Playbook',
    ],
  },
  {
    id: 'graphic-design',
    num: '03',
    title: 'Graphic Design',
    icon: Palette,
    tagline: 'Hyper-curated visual design crafted with precision math',
    description:
      'High-impact billboards, editorial layouts, pitch decks, and digital banners designed with zero-pill discipline and razor-sharp typographic balance.',
    impactMetric: '4.9/5 client visual satisfaction',
    deliverables: [
      'High-Stakes Investor Decks',
      'Editorial Print & OOH Billboards',
      'Merchandise & Apparel Assets',
      'Digital Ad Campaign Creatives',
    ],
  },
  {
    id: 'video-motion',
    num: '04',
    title: 'Video Editing & Motion Graphics',
    icon: Film,
    tagline: 'Cinematic storytelling with kinetic typography & 3D pacing',
    description:
      'Attention-arresting commercial edits, 3D product motion graphics, sound design, and viral short-form reels engineered to hold gaze beyond the 3-second hook.',
    impactMetric: '3.4x average watch duration',
    deliverables: [
      'Viral 9:16 Shorts & Reels',
      '3D Product Motion Renders',
      'Dynamic Typography Sequences',
      'Color Grading & Audio Mastering',
    ],
  },
  {
    id: 'digital-marketing',
    num: '05',
    title: 'Digital Marketing',
    icon: TrendingUp,
    tagline: 'Performance acquisition engineered for conversion velocity',
    description:
      'Data-backed paid campaigns across Meta, Google, and TikTok that turn every rupee spent into verifiable revenue, qualified pipelines, and compounding ROI.',
    impactMetric: '4.2x verified ROAS on ad spend',
    deliverables: [
      'Meta & Google Ads Management',
      'Funnel Architecture & Retargeting',
      'Audience Persona Segmentation',
      'A/B Creative Split Testing',
    ],
  },
  {
    id: 'content-creation',
    num: '06',
    title: 'Content Creation',
    icon: Camera,
    tagline: 'Studio-grade photography, podcast assets & authentic stories',
    description:
      'High-fashion product photography, founder interviews, on-location cinematic reels, and lifestyle visuals that elevate your product into an aspirational standard.',
    impactMetric: '65+ editorial shoots staged',
    deliverables: [
      'Studio Product Photography',
      'On-Location Lifestyle Shoots',
      'Founder Keynotes & Micro-Docs',
      'User-Generated Content Curation',
    ],
  },
  {
    id: 'website-design',
    num: '07',
    title: 'Website Design & Development',
    icon: Layout,
    tagline: 'Award-winning interactive digital flagships that convert',
    description:
      'Futuristic, blazing-fast web experiences built with interactive WebGL, smooth kinetic motion, and conversion architecture that leave competitors obsolete.',
    impactMetric: '99/100 Lighthouse performance',
    deliverables: [
      'Interactive Web Experiences',
      'Mobile-First Responsiveness',
      'CMS & Headless Integrations',
      'Technical SEO Optimization',
    ],
  },
];

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeId, setActiveId] = useState<string>('social-media');

  return (
    <section id="services" className="relative py-28 bg-[#FFFFFF] text-[#0B0F12] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-2">
              OUR CAPABILITIES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0F12]">
              ENGINEERED FOR <span className="text-[#4D4DF9]">ATTENTION.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600 font-sans leading-relaxed">
            Every capability is executed with surgical precision. We eliminate guesswork with proven creative methodologies that make your brand impossible to ignore.
          </p>
        </div>

        {/* Interactive Services List / Accordion */}
        <div className="space-y-4">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            const isOpen = activeId === svc.id;

            return (
              <div
                key={svc.id}
                onMouseEnter={() => setActiveId(svc.id)}
                data-hover-sound="true"
                className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#4D4DF9] shadow-[0_8px_30px_rgba(77,77,249,0.12)]'
                    : 'bg-[#F8F9FC] border-zinc-200/80 hover:border-zinc-300 hover:bg-white'
                }`}
              >
                {/* Dynamic Pop-up line across bottom */}
                <div
                  className={`absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#4D4DF9] via-[#7777FF] to-[#4D4DF9] transition-all duration-500 ease-out z-10 ${
                    isOpen ? 'w-full shadow-[0_0_12px_rgba(77,77,249,0.5)]' : 'w-0 group-hover:w-full'
                  }`}
                />

                {/* Header row */}
                <button
                  onClick={() => setActiveId(isOpen ? '' : svc.id)}
                  data-hover-sound="true"
                  className="w-full text-left p-6 sm:p-8 flex items-center justify-between gap-6 cursor-pointer"
                >
                  <div className="flex items-center gap-6 sm:gap-10">
                    <span className="font-mono text-xs sm:text-sm text-zinc-400 group-hover:text-[#4D4DF9] transition-colors font-medium">
                      {svc.num}
                    </span>
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          isOpen
                            ? 'bg-[#4D4DF9] text-white shadow-sm'
                            : 'bg-white text-zinc-600 group-hover:text-[#0B0F12] border border-zinc-200/80'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0B0F12]">
                          {svc.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-500 hidden sm:block mt-0.5">
                          {svc.tagline}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:inline-block text-xs font-mono text-[#4D4DF9] font-medium">
                      {svc.impactMetric}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-300 ${
                        isOpen
                          ? 'border-[#4D4DF9] bg-[#4D4DF9]/10 rotate-45 text-[#4D4DF9]'
                          : 'border-zinc-300 text-zinc-500 group-hover:text-[#0B0F12]'
                      }`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>

                {/* Expanded Drawer Details */}
                {isOpen && (
                  <div className="px-6 sm:px-8 pb-8 pt-2 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-zinc-100 animate-fade-in">
                    <div className="md:col-span-2">
                      <p className="text-sm text-zinc-600 leading-relaxed mb-6 font-sans">
                        {svc.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {svc.deliverables.map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-zinc-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#4D4DF9] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-start md:items-end p-5 rounded-xl bg-[#F8F9FC] border border-zinc-200/80">
                      <div className="text-left md:text-right mb-4">
                        <span className="text-[11px] font-mono text-zinc-500 uppercase block font-medium">
                          MEASURED BENCHMARK
                        </span>
                        <span className="text-lg font-mono font-bold text-[#0B0F12]">
                          {svc.impactMetric}
                        </span>
                      </div>

                      <button
                        onClick={() => onSelectService(svc.title)}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-[0_4px_16px_rgba(77,77,249,0.3)] cursor-pointer"
                      >
                        Engage This Service
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
