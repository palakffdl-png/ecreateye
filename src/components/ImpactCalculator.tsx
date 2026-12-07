import React, { useState } from 'react';
import { Sparkles, ArrowRight, Zap, Target, Clock, BarChart3, Check } from 'lucide-react';

interface ImpactCalculatorProps {
  onApplyPackage: (packageDetails: {
    industry: string;
    targetReach: string;
    services: string[];
    estimatedSprint: string;
  }) => void;
}

const INDUSTRIES = [
  'D2C & E-Commerce',
  'Luxury Fashion & Apparel',
  'Tech & Modern SaaS',
  'Hospitality & Heritage Lifestyle',
  'Creator & Personal Brand',
];

const DELIVERABLE_OPTIONS = [
  { id: 'reels', label: 'Viral 9:16 Short-Form Reels (12/mo)', baseMultiplier: 1.4, days: 5 },
  { id: 'branding', label: 'Bespoke Brand Identity & DNA', baseMultiplier: 1.8, days: 8 },
  { id: 'motion', label: '3D Motion Product Simulation', baseMultiplier: 1.6, days: 6 },
  { id: 'web', label: 'High-Conversion Interactive Web Flagship', baseMultiplier: 2.2, days: 12 },
  { id: 'performance', label: 'Meta & Google Performance Ads Engine', baseMultiplier: 1.5, days: 4 },
];

export const ImpactCalculator: React.FC<ImpactCalculatorProps> = ({ onApplyPackage }) => {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0]);
  const [targetReach, setTargetReach] = useState(250000); // 250k impressions
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([
    'reels',
    'branding',
  ]);

  const toggleDeliverable = (id: string) => {
    if (selectedDeliverables.includes(id)) {
      if (selectedDeliverables.length > 1) {
        setSelectedDeliverables(selectedDeliverables.filter((d) => d !== id));
      }
    } else {
      setSelectedDeliverables([...selectedDeliverables, id]);
    }
  };

  // Dynamic calculations
  const totalMultiplier = selectedDeliverables.reduce((acc, curr) => {
    const item = DELIVERABLE_OPTIONS.find((d) => d.id === curr);
    return acc + (item ? item.baseMultiplier : 1);
  }, 0.8);

  const projectedLift = Math.round(180 + (targetReach / 10000) * 1.8 * (totalMultiplier / 3));
  const estimatedDays = Math.min(
    28,
    selectedDeliverables.reduce((acc, curr) => {
      const item = DELIVERABLE_OPTIONS.find((d) => d.id === curr);
      return acc + (item ? item.days : 4);
    }, 4)
  );

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${Math.round(num / 1000)}K`;
    return num.toString();
  };

  const handleTransfer = () => {
    const chosenTitles = selectedDeliverables.map(
      (id) => DELIVERABLE_OPTIONS.find((d) => d.id === id)?.label || id
    );
    onApplyPackage({
      industry: selectedIndustry,
      targetReach: `${formatNumber(targetReach)} Monthly Impressions`,
      services: chosenTitles,
      estimatedSprint: `${estimatedDays} Business Days`,
    });
  };

  return (
    <section className="relative py-28 bg-[#FFFFFF] text-[#0B0F12] border-t border-zinc-200/80 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#4D4DF9]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium inline-flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#4D4DF9]" />
              INTERACTIVE VELOCITY SIMULATOR
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0F12]">
              CALCULATE YOUR <span className="text-[#4D4DF9]">IMPACT.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600 font-sans leading-relaxed">
            Test custom scopes, calibrate desired reach, and instantly preview the projected attention yield and turnaround time for your brand.
          </p>
        </div>

        {/* 2-Column Interactive Simulator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-7 bg-[#F8F9FC] border border-zinc-200/90 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xs flex flex-col justify-between">
            {/* 1. Industry Segment */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold mb-3">
                01. SELECT YOUR SECTOR
              </label>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => {
                  const active = selectedIndustry === ind;
                  return (
                    <button
                      key={ind}
                      onClick={() => setSelectedIndustry(ind)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-[#4D4DF9] text-white shadow-xs font-medium'
                          : 'bg-white text-zinc-600 hover:text-[#0B0F12] border border-zinc-200'
                      }`}
                    >
                      {ind}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Target Reach Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  02. TARGET ATTENTION HORIZON
                </label>
                <span className="font-mono text-sm font-bold text-[#4D4DF9] bg-white px-3 py-1 rounded-lg border border-zinc-200 shadow-2xs">
                  {formatNumber(targetReach)} Impressions / Mo
                </span>
              </div>
              <input
                type="range"
                min={50000}
                max={2000000}
                step={25000}
                value={targetReach}
                onChange={(e) => setTargetReach(Number(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[#4D4DF9]"
              />
              <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-2">
                <span>50K (Niche Authority)</span>
                <span>500K</span>
                <span>1M</span>
                <span>2M+ (Market Monopoly)</span>
              </div>
            </div>

            {/* 3. Creative Arsenal Selector */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold mb-3">
                03. ASSEMBLE YOUR CREATIVE ARSENAL
              </label>
              <div className="space-y-2">
                {DELIVERABLE_OPTIONS.map((opt) => {
                  const isChecked = selectedDeliverables.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      onClick={() => toggleDeliverable(opt.id)}
                      data-hover-sound="true"
                      className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-white border-[#4D4DF9] shadow-xs'
                          : 'bg-white/60 border-zinc-200/80 hover:bg-white text-zinc-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-[#4D4DF9] border-[#4D4DF9] text-white'
                              : 'border-zinc-300 bg-zinc-50'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className={`text-xs sm:text-sm font-medium ${isChecked ? 'text-[#0B0F12]' : 'text-zinc-600'}`}>
                          {opt.label}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-400">
                        ~{opt.days}d sprint
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Projected Real-Time Intelligence Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#F8F9FC] to-white border border-zinc-200/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200/80 mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#4D4DF9] font-medium">
                  SIMULATION OUTPUT
                </span>
                <span className="text-xs font-mono text-zinc-400">ECREATEYE ENGINE</span>
              </div>

              {/* Dynamic Key Metric */}
              <div className="space-y-1 mb-8">
                <span className="text-xs font-mono text-zinc-500 uppercase block">
                  PROJECTED ATTENTION LIFT
                </span>
                <div className="font-mono text-4xl sm:text-6xl font-black text-[#0B0F12] tracking-tight">
                  <span className="text-[#4D4DF9]">+{projectedLift}%</span>
                </div>
                <p className="text-xs text-zinc-500 font-sans mt-1">
                  Estimated organic engagement multiplier based on {selectedIndustry} algorithms.
                </p>
              </div>

              {/* Dynamic Metrics Matrix */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#4D4DF9]" />
                    <span>SPRINT VELOCITY</span>
                  </div>
                  <div className="font-mono text-xl sm:text-2xl font-bold text-[#0B0F12]">
                    {estimatedDays} Days
                  </div>
                  <div className="text-[11px] text-zinc-400">To First Live Asset</div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                    <Target className="w-3.5 h-3.5 text-[#4D4DF9]" />
                    <span>AVG RETENTION</span>
                  </div>
                  <div className="font-mono text-xl sm:text-2xl font-bold text-[#0B0F12]">
                    86.4%
                  </div>
                  <div className="text-[11px] text-zinc-400">3s Hook Completion</div>
                </div>
              </div>

              {/* Dynamic Visual Trajectory Graph */}
              <div className="p-4 rounded-2xl bg-white border border-zinc-200 mb-8 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>TRAJECTORY CURVE</span>
                  <span className="text-[#4D4DF9] font-medium">EXPONENTIAL</span>
                </div>
                {/* SVG Graph Curve */}
                <div className="h-16 w-full">
                  <svg viewBox="0 0 300 70" className="w-full h-full overflow-visible">
                    <path
                      d="M 0 65 Q 80 60, 150 40 T 300 10"
                      fill="none"
                      stroke="#E2E4EB"
                      strokeWidth="2"
                    />
                    <path
                      d="M 0 65 Q 80 55, 150 25 T 300 5"
                      fill="none"
                      stroke="#4D4DF9"
                      strokeWidth="3.5"
                      strokeDasharray="400"
                      strokeDashoffset="0"
                    />
                    <circle cx="300" cy="5" r="4.5" fill="#4D4DF9" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Direct Action: Transfer into Inquiry Form */}
            <button
              onClick={handleTransfer}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white font-display text-xs font-bold uppercase tracking-wider transition-all shadow-[0_6px_22px_rgba(77,77,249,0.35)] hover:shadow-[0_10px_30px_rgba(77,77,249,0.5)] cursor-pointer"
            >
              <span>Transfer Blueprint to Project Brief</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
