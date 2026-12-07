import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Play, Sparkles, CheckCircle2, TrendingUp, Layers } from 'lucide-react';
import { ProjectData } from './ProjectModal';
import campaignVisionImg from '../assets/images/project_campaign_vision_1794297597492.jpg';
import cyberBrandImg from '../assets/images/project_cyber_brand_1794297546061.jpg';
import motionCampaignImg from '../assets/images/project_motion_campaign_1794297559225.jpg';
import digitalPlatformImg from '../assets/images/project_digital_platform_1794297582635.jpg';

interface WorkSectionProps {
  onOpenProject: (project: ProjectData) => void;
  instagramUrl: string;
}

const PREVIOUS_WORKS: ProjectData[] = [
  {
    id: 'lakeview-udaipur',
    title: 'The Lakeview Heritage Palace & Dining',
    client: 'The Lakeview Udaipur (Rajasthan)',
    category: 'Creative Campaigns',
    year: '2025–2026',
    image: campaignVisionImg,
    metrics: '+420% Booking Inquiries · 3.4M Reel Views',
    description:
      'End-to-end digital reboot for an iconic Udaipur lakeside luxury heritage destination: cinematic drone cinematography, viral 9:16 reels, bespoke hospitality typography, and influencer stays.',
    challenge:
      'A historic heritage property in Udaipur was losing luxury millennial and international travelers to modern chain hotels due to dated visual content.',
    solution:
      'We directed sunset golden-hour cinematic reels, crafted a royal minimalist menu & typography suite, and seeded authentic viral reels that captured the romantic magic of Lake Pichola.',
    deliverables: [
      'Cinematic Drone & 9:16 Reel Direction',
      'Hospitality Brand Refresh & Menu Design',
      'Meta Performance Ads for Royal Weddings',
      'Influencer Co-Creation Roster',
    ],
  },
  {
    id: 'aether-branding',
    title: 'Aether Minimalist Brand Identity',
    client: 'Aether Technologies',
    category: 'Branding',
    year: '2026',
    image: cyberBrandImg,
    metrics: '+180% Qualified Enterprise Inquiries',
    description:
      'Complete brand identity architecture combining architectural typography, obsidian packaging, and electric blue foil accents for an emerging tech innovator.',
    challenge:
      'Aether struggled with a generic software look that failed to attract enterprise clients and venture backing.',
    solution:
      'We reconstructed their visual language from the ground up: bespoke typography, monolithic black packaging, and precision digital guidelines that positioned them as market leaders.',
    deliverables: [
      'Visual Identity Suite & Logo Marks',
      'Matte Packaging System',
      'Brand Book & Typography Specs',
      'Digital Flagship Design',
    ],
  },
  {
    id: 'lumina-motion',
    title: 'Lumina Iridescent Liquid Motion',
    client: 'Lumina Labs',
    category: 'Motion Graphics',
    year: '2026',
    image: motionCampaignImg,
    metrics: '4.8M Video Impressions · 42k Saves',
    description:
      'A hypnotic 3D motion graphics series featuring chrome ribbons, buoyant glass refractions, and custom sound design for product launch teasers.',
    challenge:
      'Traditional product renders looked static and lacked the kinetic dynamism needed for social engagement.',
    solution:
      'We engineered procedural fluid simulations with chromatic dispersion and pulsating electric blue illumination tuned to viral reel audio tempos.',
    deliverables: [
      '3D Procedural Liquid Simulations',
      'Short-Form Motion Suite (9:16 & 16:9)',
      'Custom Audio & Spatial Sound Effects',
      'Interactive WebGL Banner Assets',
    ],
  },
  {
    id: 'kinetic-streetwear',
    title: 'Kala & Sutra Avant-Garde Streetwear',
    client: 'Kala & Sutra Fashion',
    category: 'Social Media',
    year: '2025–2026',
    image: digitalPlatformImg,
    metrics: '+520% Organic Follower Growth · Sold Out Drop',
    description:
      'Algorithmic content architecture, creator collaborations, and daily micro-content reels delivering multi-million view viral loops for an indie fashion label.',
    challenge:
      'Stagnant engagement and declining reach due to outdated static photo postings.',
    solution:
      'A rapid-turnaround short-form video studio producing high-hook reels, punchy sound syncing, and active comment section culture cultivation.',
    deliverables: [
      '90-Day Viral Content Strategy',
      '60+ Custom Hook Video Edits',
      'Influencer Co-Creation Roster',
      'Real-Time Community Management',
    ],
  },
  {
    id: 'aura-essence',
    title: 'Aura Lumine Volcanic Campaign',
    client: 'Aura Fragrance Atelier',
    category: 'Photography',
    year: '2026',
    image: campaignVisionImg,
    metrics: 'Sold Out in 72 Hours · Vogue Feature',
    description:
      'Avant-garde luxury product photography capturing ambient ultrasonic diffusion over wet black basalt rock with ethereal cyan luminescence.',
    challenge:
      'Conveying scent and sensory luxury through purely digital and social media screens.',
    solution:
      'High-speed macro water photography, moody chiaroscuro lighting, and wet textural contrasts that create immediate sensory craving.',
    deliverables: [
      'Studio Macro Photography',
      'Art Direction & Prop Fabrication',
      'Editorial Lookbook Layout',
      'Social Media Advertising Pack',
    ],
  },
  {
    id: 'quantum-platform',
    title: 'Quantum Interactive Web Flagship',
    client: 'Quantum Systems OS',
    category: 'Website Design',
    year: '2026',
    image: cyberBrandImg,
    metrics: '220k+ Interactive Web Sessions',
    description:
      'Futuristic digital web flagship depicting interactive neural network nodes, high-contrast HUD graphics, and live simulation telemetry.',
    challenge:
      'Explaining complex decentralized cloud infrastructure to both developers and C-suite decision makers.',
    solution:
      'A cinematic, interactive 3D web experience where visitors physically navigate data nodes with real-time feedback and electric blue particle trails.',
    deliverables: [
      'Interactive Product Teaser Site',
      'Multi-Channel Advertising Suite',
      'Technical Infographics & HUD Assets',
      'Live Keynote Motion Sequences',
    ],
  },
];

const CATEGORIES = [
  'All Completed Work',
  'Creative Campaigns',
  'Branding',
  'Social Media',
  'Motion Graphics',
  'Photography',
  'Website Design',
];

const CLIENT_ROSTER = [
  { name: 'The Lakeview Udaipur', domain: 'Hospitality · Udaipur', tag: '3.4M Views' },
  { name: 'Aether Technologies', domain: 'Tech & AI Software', tag: '+180% Inbound' },
  { name: 'Lumina Labs', domain: 'Acoustic Hardware', tag: '4.8M Impressions' },
  { name: 'Kala & Sutra', domain: 'Avant-Garde Fashion', tag: '+520% Followers' },
  { name: 'Aura Fragrance', domain: 'Luxury Perfumery', tag: 'Sold Out Drop' },
  { name: 'Quantum OS', domain: 'Cloud Infrastructure', tag: '220K Sessions' },
];

export const WorkSection: React.FC<WorkSectionProps> = ({ onOpenProject, instagramUrl }) => {
  const [activeCategory, setActiveCategory] = useState('All Completed Work');
  const [viewMode, setViewMode] = useState<'grid' | 'roster'>('grid');

  const filteredProjects =
    activeCategory === 'All Completed Work'
      ? PREVIOUS_WORKS
      : PREVIOUS_WORKS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="relative py-28 bg-[#FFFFFF] text-[#0B0F12] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium inline-flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#4D4DF9]" />
              PREVIOUS WORK · PROVEN RESULTS
            </span>
            <h2 className="font-display text-3xl sm:text-6xl font-extrabold tracking-tight text-[#0B0F12]">
              WHAT WE’VE <span className="text-[#4D4DF9]">DELIVERED.</span>
            </h2>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-sm text-zinc-600 font-sans leading-relaxed">
              Real projects executed for ambitious founders, luxury hospitality in Udaipur, D2C fashion labels, and global tech brands.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0B0F12] text-white font-medium'
                    : 'bg-zinc-100 text-zinc-600 hover:text-[#0B0F12]'
                }`}
              >
                Case Studies View
              </button>
              <button
                onClick={() => setViewMode('roster')}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === 'roster'
                    ? 'bg-[#0B0F12] text-white font-medium'
                    : 'bg-zinc-100 text-zinc-600 hover:text-[#0B0F12]'
                }`}
              >
                Client Roster & Results
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls (Segmented Tabs) */}
        {viewMode === 'grid' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-zinc-100 border border-zinc-200 shrink-0">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#4D4DF9] text-white shadow-sm font-semibold'
                        : 'text-zinc-600 hover:text-[#0B0F12] hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* View Mode 1: Case Studies Asymmetric Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredProjects.map((project, idx) => {
              const isMarquee = idx === 0;

              return (
                <div
                  key={project.id}
                  onClick={() => onOpenProject(project)}
                  data-hover-sound="true"
                  className={`group relative rounded-3xl overflow-hidden border border-zinc-200/90 bg-white hover:border-[#4D4DF9] hover:shadow-[0_16px_40px_rgba(77,77,249,0.14)] transition-all duration-500 cursor-pointer ${
                    isMarquee && filteredProjects.length > 2 ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Dynamic pop-up line across top of project card */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4D4DF9] via-[#7777FF] to-[#4D4DF9] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left z-20 shadow-[0_0_10px_rgba(77,77,249,0.5)]" />

                  {/* Image Container with Zoom Effect */}
                  <div
                    className={`relative overflow-hidden bg-zinc-100 ${
                      isMarquee && filteredProjects.length > 2
                        ? 'aspect-[16/9] sm:aspect-[21/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />

                    {/* Corner Badges */}
                    <div className="absolute top-5 left-5 flex items-center gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider px-3.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white font-medium">
                        {project.category}
                      </span>
                    </div>

                    {/* Inspect Button */}
                    <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#4D4DF9] group-hover:border-[#4D4DF9] transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Bottom Details Card Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                      <div>
                        <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest block mb-1">
                          CLIENT: {project.client} · {project.year}
                        </span>
                        <h3 className="font-display text-xl sm:text-3xl font-extrabold text-white group-hover:text-[#7777FF] transition-colors">
                          {project.title}
                        </h3>
                      </div>

                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#4D4DF9]/30 backdrop-blur-md border border-[#4D4DF9]/60 text-xs font-mono text-white shrink-0 shadow-sm">
                        <TrendingUp className="w-3.5 h-3.5 text-[#7777FF]" />
                        <span>{project.metrics}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* View Mode 2: Client Roster & Verifiable Results Breakdown */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16 animate-fade-in">
            {CLIENT_ROSTER.map((client, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#F8F9FC] border border-zinc-200 hover:border-[#4D4DF9] hover:bg-white transition-all shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">0{i + 1}</span>
                  <span className="px-2.5 py-1 rounded-full bg-[#4D4DF9]/10 text-[#4D4DF9] text-xs font-mono font-bold">
                    {client.tag}
                  </span>
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold text-[#0B0F12]">
                    {client.name}
                  </h4>
                  <p className="text-xs text-zinc-500 font-sans mt-0.5">
                    {client.domain}
                  </p>
                </div>
                <div className="pt-2 border-t border-zinc-200/60 flex items-center justify-between text-xs font-mono text-zinc-600">
                  <span>Delivered by ecreateye</span>
                  <span className="text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified ROI
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Instagram Production Reel Feed */}
        <div className="relative rounded-3xl p-8 sm:p-12 border border-zinc-200/90 bg-[#F8F9FC] overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-3 text-center md:text-left z-10">
            <span className="text-xs uppercase font-mono tracking-widest text-[#4D4DF9] font-medium flex items-center justify-center md:justify-start gap-2">
              <Instagram className="w-3.5 h-3.5" />
              LIVE PREVIOUS WORK ON INSTAGRAM
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F12]">
              See our real work, client reels & BTS on Instagram.
            </h3>
            <p className="text-sm text-zinc-600 font-sans max-w-lg">
              Check out <span className="text-[#0B0F12] font-semibold font-mono">@ecreateye</span> for live reels, client video transformations, shoot BTS in Udaipur, and creative design reveals.
            </p>
          </div>

          <div className="z-10 shrink-0">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#0B0F12] text-white font-display font-semibold text-xs uppercase tracking-wider hover:bg-[#4D4DF9] transition-all shadow-md cursor-pointer"
            >
              <Instagram className="w-4 h-4 text-white" />
              View @ecreateye Reels & Posts
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
