import React from 'react';
import { ServicesSection } from '../components/ServicesSection';
import { ImpactCalculator } from '../components/ImpactCalculator';
import { ContactSection } from '../components/ContactSection';
import { Sparkles, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesPageProps {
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

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectService,
  onApplyCalculatorPackage,
  onNavigate,
  logoSrc,
  instagramUrl,
}) => {
  const faqs = [
    {
      q: 'How fast does an ecreateye creative sprint turn around?',
      a: 'Depending on scope, brand identity foundations take 7–12 business days, while short-form viral reel suites deploy in 48–72 hours.',
    },
    {
      q: 'Can your team stage on-location video and photoshoots in Udaipur?',
      a: 'Yes. Headquartered in Udaipur, Rajasthan, our production unit stages cinematic on-location shoots at heritage palaces, luxury resorts, and studio sets, as well as on-site client locations globally.',
    },
    {
      q: 'Do you manage performance ad budgets alongside creative?',
      a: 'Absolutely. We pair bespoke creative assets with disciplined Meta, Google, and TikTok paid acquisition to maximize ROAS.',
    },
    {
      q: 'Do you work with international brands outside of India?',
      a: 'Over 40% of our client base is located in North America, Europe, and the UAE. We operate across timezones with async Slack/WhatsApp portals.',
    },
  ];

  return (
    <div className="pt-24 animate-fade-in">
      {/* Page Header Hero */}
      <section className="relative py-20 sm:py-28 bg-[#FFFFFF] border-b border-zinc-200/80 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-[#4D4DF9]/5 rounded-full blur-[120px] pointer-events-none" />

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
            <span className="text-[#4D4DF9] font-medium">OUR CAPABILITIES</span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-3">
              CREATIVE & DIGITAL SERVICES
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0B0F12] uppercase leading-[0.98] mb-8">
              ENGINEERED FOR <span className="text-[#4D4DF9]">ATTENTION.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-display font-light text-zinc-600 leading-relaxed text-balance">
              We deploy full-spectrum creative engineering across 7 distinct disciplines. Each is calibrated to deliver measurable market dominance.
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Services Section */}
      <ServicesSection onSelectService={onSelectService} />

      {/* Interactive Scope & Velocity Calculator */}
      <ImpactCalculator onApplyPackage={onApplyCalculatorPackage} />

      {/* Service FAQs */}
      <section className="py-24 bg-[#F8F9FC] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#4D4DF9] font-medium block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0F12]">
              WORKING WITH <span className="text-[#4D4DF9]">ECREATEYE.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200 shadow-xs space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#4D4DF9]">
                  <HelpCircle className="w-4 h-4" />
                  <span>QUESTION 0{idx + 1}</span>
                </div>
                <h4 className="font-display text-lg font-bold text-[#0B0F12]">
                  {faq.q}
                </h4>
                <p className="text-sm text-zinc-600 font-sans leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <ContactSection instagramUrl={instagramUrl} logoSrc={logoSrc} />
    </div>
  );
};
