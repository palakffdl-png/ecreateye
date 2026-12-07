import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Sparkles, Copy, Check } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  initialData?: {
    description?: string;
    services?: string[];
    budget?: string;
  };
}

const SERVICES_LIST = [
  'Social Media Management',
  'Branding & Visual Identity',
  'Graphic Design',
  'Video Editing & Motion Graphics',
  'Digital Marketing',
  'Content Creation',
  'Website Design',
];

const BUDGET_RANGES = [
  '₹25,000 – ₹75,000 ($300 – $900)',
  '₹75,000 – ₹2,00,000 ($900 – $2,400)',
  '₹2,00,000 – ₹5,00,000 ($2,400 – $6,000)',
  '₹5,00,000+ ($6,000+)',
];

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  initialData,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialData?.services && initialData.services.length > 0
      ? initialData.services
      : preselectedService
      ? [preselectedService]
      : ['Branding & Visual Identity']
  );
  const [budget, setBudget] = useState<string>(
    initialData?.budget || BUDGET_RANGES[1]
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    brand: '',
    description: initialData?.description || '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (initialData) {
      if (initialData.services && initialData.services.length > 0) {
        setSelectedServices(initialData.services);
      }
      if (initialData.description) {
        setFormData((prev) => ({ ...prev, description: initialData.description || '' }));
      }
      if (initialData.budget) {
        setBudget(initialData.budget);
      }
    } else if (preselectedService) {
      setSelectedServices([preselectedService]);
    }
  }, [initialData, preselectedService]);

  if (!isOpen) return null;

  const toggleService = (svc: string) => {
    if (selectedServices.includes(svc)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== svc));
      }
    } else {
      setSelectedServices([...selectedServices, svc]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const text = `*New Project Inquiry for ecreateye*%0A%0A*Name:* ${encodeURIComponent(formData.name || 'Client')}%0A*Brand:* ${encodeURIComponent(formData.brand || 'N/A')}%0A*Email:* ${encodeURIComponent(formData.email || 'N/A')}%0A*Phone:* ${encodeURIComponent(formData.phone || 'N/A')}%0A*Services:* ${encodeURIComponent(selectedServices.join(', '))}%0A*Budget:* ${encodeURIComponent(budget)}%0A*Brief:* ${encodeURIComponent(formData.description || 'Let\'s create something iconic!')}`;
    return `https://wa.me/?text=${text}`;
  };

  const handleCopySummary = () => {
    const text = `Project Inquiry for ecreateye\nName: ${formData.name}\nBrand: ${formData.brand}\nEmail: ${formData.email}\nServices: ${selectedServices.join(', ')}\nBudget: ${budget}\nBrief: ${formData.description}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 text-[#0B0F12]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-zinc-200 hover:border-[#4D4DF9] hover:bg-zinc-50 text-zinc-500 hover:text-[#0B0F12] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#4D4DF9] font-mono font-medium flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#4D4DF9]" />
                START A PROJECT
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0F12]">
                Let's make something <span className="text-[#4D4DF9]">iconic</span> together.
              </h3>
              <p className="text-sm text-zinc-600 mt-1 font-sans">
                Tell us about your brand vision, target timeline, and goals.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selectors */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-600 font-medium mb-2.5">
                  1. Which capabilities do you require? (Select all that apply)
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICES_LIST.map((svc) => {
                    const active = selectedServices.includes(svc);
                    return (
                      <button
                        type="button"
                        key={svc}
                        onClick={() => toggleService(svc)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-[#4D4DF9] text-white shadow-xs border border-[#4D4DF9]'
                            : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border border-zinc-200/80'
                        }`}
                      >
                        {svc}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget Range */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-600 font-medium mb-2.5">
                  2. Anticipated Investment Bracket
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BUDGET_RANGES.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setBudget(b)}
                      className={`px-3.5 py-2 rounded-xl text-xs text-left font-mono transition-all duration-200 cursor-pointer ${
                        budget === b
                          ? 'border border-[#4D4DF9] bg-[#4D4DF9]/10 text-[#4D4DF9] font-medium'
                          : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-[#0B0F12] hover:bg-zinc-100'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info Inputs */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-600 font-medium mb-2.5">
                  3. Your Details
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] focus:ring-1 focus:ring-[#4D4DF9] transition-all"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] focus:ring-1 focus:ring-[#4D4DF9] transition-all"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input
                    type="text"
                    placeholder="Brand or Organization Name"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] focus:ring-1 focus:ring-[#4D4DF9] transition-all"
                  />
                  <input
                    type="tel"
                    placeholder="WhatsApp / Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] focus:ring-1 focus:ring-[#4D4DF9] transition-all"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your vision, challenges, or target launch date... *"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[#0B0F12] placeholder-zinc-400 text-sm focus:outline-none focus:border-[#4D4DF9] focus:ring-1 focus:ring-[#4D4DF9] transition-all"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-zinc-200">
                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  Chat via WhatsApp
                </a>

                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white text-xs font-semibold uppercase tracking-wider shadow-[0_4px_16px_rgba(77,77,249,0.35)] transition-all cursor-pointer"
                >
                  Submit Inquiry
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center mx-auto mb-4 text-emerald-600 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-bold text-[#0B0F12] mb-2">
              Inquiry Dispatched Successfully
            </h4>
            <p className="text-sm text-zinc-600 max-w-md mx-auto mb-6 font-sans">
              Thank you, <span className="text-[#4D4DF9] font-semibold">{formData.name || 'Friend'}</span>.
              The ecreateye creative directors review every brief within 24 hours.
            </p>

            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 max-w-md mx-auto text-left text-xs font-mono text-zinc-700 space-y-1.5 mb-6">
              <div className="text-zinc-400 font-medium">// BRIEF RECEIPT</div>
              <div>Brand: {formData.brand || 'Personal Brand'}</div>
              <div>Scope: {selectedServices.join(', ')}</div>
              <div>Budget: {budget}</div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleCopySummary}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200 text-xs font-mono text-zinc-700 hover:text-[#0B0F12] hover:bg-zinc-50 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied Brief' : 'Copy Brief Summary'}
              </button>

              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold tracking-wider transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Send Instant Ping to WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
