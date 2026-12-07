import React, { useState } from 'react';
import {
  Mail,
  Instagram,
  MessageSquare,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Sparkles,
  MapPin,
} from 'lucide-react';

interface ContactSectionProps {
  instagramUrl: string;
  logoSrc: string;
  onNavigate?: (page: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ instagramUrl, logoSrc, onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Branding & Visual Identity',
    budget: '₹75k – ₹2L',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
  };

  const whatsappMessageUrl = `https://wa.me/?text=Hi%20ecreateye%20team!%20My%20name%20is%20${encodeURIComponent(
    formData.name || 'Client'
  )},%20interested%20in%20${encodeURIComponent(
    formData.service
  )}.%20Budget:%20${encodeURIComponent(formData.budget)}.%20Message:%20${encodeURIComponent(
    formData.message || 'Let\'s collaborate on a creative project!'
  )}`;

  return (
    <footer id="contact" className="relative bg-[#FFFFFF] text-[#0B0F12] pt-28 pb-12 border-t border-zinc-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#4D4DF9] font-medium inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#4D4DF9]" />
            GET IN TOUCH
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0B0F12] mb-6 uppercase">
            LET’S MAKE SOMETHING <span className="text-[#4D4DF9]">ICONIC.</span>
          </h2>
          <p className="text-base sm:text-xl text-zinc-600 font-sans font-normal leading-relaxed">
            Have a brand to build or a vision to bring to life? Let’s talk.
          </p>
        </div>

        {/* 2-Column Contact Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-[#F8F9FC] border border-zinc-200/90 rounded-3xl p-8 sm:p-10 shadow-xs">
            {!isSent ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-600 font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] transition-colors shadow-2xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-600 font-medium mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. maya@brand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] transition-colors shadow-2xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-600 font-medium mb-2">
                      Primary Capability
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-[#0B0F12] text-sm focus:outline-none focus:border-[#4D4DF9] transition-colors shadow-2xs"
                    >
                      <option value="Social Media Management">Social Media Management</option>
                      <option value="Branding & Visual Identity">Branding & Visual Identity</option>
                      <option value="Graphic Design">Graphic Design</option>
                      <option value="Video Editing & Motion Graphics">Video Editing & Motion Graphics</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Content Creation">Content Creation</option>
                      <option value="Website Design">Website Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-600 font-medium mb-2">
                      Estimated Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-[#0B0F12] text-sm focus:outline-none focus:border-[#4D4DF9] transition-colors shadow-2xs"
                    >
                      <option value="₹25k – ₹75k">₹25,000 – ₹75,000</option>
                      <option value="₹75k – ₹2L">₹75,000 – ₹2,00,000</option>
                      <option value="₹2L – ₹5L">₹2,00,000 – ₹5,00,000</option>
                      <option value="₹5L+">₹5,00,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-zinc-600 font-medium mb-2">
                    Project Vision & Objectives
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what you want to achieve..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] transition-colors shadow-2xs"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <a
                    href={whatsappMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-mono uppercase tracking-wider font-semibold transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    Ping via WhatsApp
                  </a>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white font-display text-xs font-bold uppercase tracking-wider shadow-[0_6px_20px_rgba(77,77,249,0.35)] transition-all cursor-pointer"
                  >
                    START A PROJECT
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-display text-2xl font-bold text-[#0B0F12]">
                  Message Transmitted
                </h4>
                <p className="text-sm text-zinc-600 max-w-md mx-auto">
                  Thank you for reaching out to ecreateye. We typically reply within 24 hours.
                </p>
                <div className="pt-4">
                  <a
                    href={whatsappMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold tracking-wider transition-all shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Also connect on WhatsApp now
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Direct Channels & Social Hub */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-bold text-[#0B0F12]">
                Direct Channels
              </h3>
              <p className="text-sm text-zinc-600 font-sans leading-relaxed">
                Whether you’re a startup launching from scratch or an established brand seeking a cultural reboot, our studio is ready.
              </p>

              {/* Channel list */}
              <div className="space-y-4">
                <a
                  href="mailto:hello@ecreateye.agency"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F9FC] border border-zinc-200/90 hover:border-[#4D4DF9] hover:bg-white transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#4D4DF9]/10 flex items-center justify-center text-[#4D4DF9] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-zinc-400 font-medium block">
                      EMAIL INQUIRIES
                    </span>
                    <span className="text-sm font-mono text-[#0B0F12] group-hover:text-[#4D4DF9]">
                      hello@ecreateye.agency
                    </span>
                  </div>
                </a>

                {/* Instagram Direct Link */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#F8F9FC] border border-zinc-200/90 hover:border-[#4D4DF9] hover:bg-white transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-xs">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-zinc-400 font-medium block">
                        INSTAGRAM
                      </span>
                      <span className="text-sm font-mono text-[#0B0F12] group-hover:text-[#4D4DF9]">
                        @ecreateye
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#0B0F12] transition-colors" />
                </a>

                {/* WhatsApp Direct Chat */}
                <a
                  href="https://wa.me/?text=Hi%20ecreateye%20team,%20I'd%20like%20to%20discuss%20a%20project!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#F8F9FC] border border-zinc-200/90 hover:border-emerald-500 hover:bg-white transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-xs">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-zinc-400 font-medium block">
                        WHATSAPP CHAT
                      </span>
                      <span className="text-sm font-mono text-emerald-700 font-medium group-hover:underline">
                        Start Instant Conversation
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#0B0F12] transition-colors" />
                </a>
              </div>
            </div>

            {/* Studio Badge */}
            <div className="p-6 rounded-2xl bg-[#F8F9FC] border border-zinc-200">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-4 h-4 text-[#4D4DF9]" />
                <span className="text-xs font-mono uppercase tracking-wider text-[#0B0F12] font-semibold">
                  STUDIO HEADQUARTERS · UDAIPUR
                </span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                Operating from Udaipur, Rajasthan (India) — the City of Lakes. Combining royal architectural heritage with avant-garde digital craft for clients globally across North America, Europe, UAE & Asia.
              </p>
            </div>
          </div>
        </div>

        {/* Quiet Minimal Footer Contract */}
        <div className="pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-zinc-50 border border-zinc-200 p-0.5 overflow-hidden">
              <img
                src={logoSrc}
                alt="ecreateye"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[#0B0F12] font-semibold tracking-tight">
              ecreateye
            </span>
            <span aria-hidden="true">·</span>
            <span>Udaipur, Rajasthan</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} ECREATEYE AGENCY.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#4D4DF9] transition-colors cursor-pointer"
            >
              BACK TO TOP ↑
            </button>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#4D4DF9] transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href="mailto:hello@ecreateye.agency"
              className="hover:text-[#4D4DF9] transition-colors"
            >
              EMAIL
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
