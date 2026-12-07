import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { Sparkles, MapPin, Mail, MessageSquare, Instagram, Clock, CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: string) => void;
  logoSrc: string;
  instagramUrl: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  logoSrc,
  instagramUrl,
}) => {
  const steps = [
    {
      num: '01',
      title: 'Brief Review',
      desc: 'Our creative directors personally read and audit every inquiry within 24 business hours.',
    },
    {
      num: '02',
      title: 'Strategy & Vision Alignment',
      desc: 'A focused 30-minute discovery call to align on visual direction, deliverables, and commercial objectives.',
    },
    {
      num: '03',
      title: 'Sprint Roadmap',
      desc: 'We present a crystal-clear execution timeline, moodboard sketches, and milestone deliverable commitments.',
    },
    {
      num: '04',
      title: 'Asset Genesis & Launch',
      desc: 'Production commences immediately. You get direct real-time preview links and rapid iterations.',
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
            <span className="text-[#4D4DF9] font-medium">CONTACT STUDIO</span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium block mb-3">
              INITIATE A CONVERSATION
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0B0F12] uppercase leading-[0.98] mb-8">
              LET’S MAKE SOMETHING <span className="text-[#4D4DF9]">ICONIC.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-display font-light text-zinc-600 leading-relaxed text-balance">
              Have a brand to build or a vision to bring to life? Tell us about your project or reach out directly to our Udaipur headquarters.
            </p>
          </div>
        </div>
      </section>

      {/* Onboarding Steps Strip */}
      <section className="py-20 bg-[#F8F9FC] border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#4D4DF9] font-medium block mb-1">
              WHAT HAPPENS NEXT
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0F12]">
              From First Ping to Live Campaign
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-zinc-200 space-y-2 shadow-xs"
              >
                <span className="text-xs font-mono text-[#4D4DF9] font-bold">
                  STEP {s.num}
                </span>
                <h4 className="font-display text-base font-bold text-[#0B0F12]">
                  {s.title}
                </h4>
                <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Contact Section with Form & Direct Channels */}
      <ContactSection instagramUrl={instagramUrl} logoSrc={logoSrc} />
    </div>
  );
};
