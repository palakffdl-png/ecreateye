import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../utils/audioEngine';

interface NavbarProps {
  onOpenInquiry: () => void;
  logoSrc: string;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenInquiry,
  logoSrc,
  currentPage,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [freqBars, setFreqBars] = useState<number[]>([4, 8, 12, 6]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update audio visualizer bars when music is playing
  useEffect(() => {
    let animId: number;
    const updateFreq = () => {
      const playing = soundEngine.getIsPlaying();
      setIsAudioPlaying(playing);
      if (playing) {
        const raw = soundEngine.getFrequencyData();
        setFreqBars([
          Math.max(4, Math.floor((raw[1] || 20) / 14)),
          Math.max(6, Math.floor((raw[3] || 45) / 10)),
          Math.max(4, Math.floor((raw[6] || 35) / 12)),
          Math.max(8, Math.floor((raw[9] || 50) / 9)),
        ]);
      } else {
        setFreqBars([3, 3, 3, 3]);
      }
      animId = requestAnimationFrame(updateFreq);
    };
    animId = requestAnimationFrame(updateFreq);
    return () => cancelAnimationFrame(animId);
  }, []);

  const toggleSound = () => {
    const active = soundEngine.toggle();
    setIsAudioPlaying(active);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Previous Work' },
    { id: 'why', label: 'Why Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-zinc-200/80 py-3.5 shadow-sm'
          : 'bg-white/70 backdrop-blur-xs py-4 border-b border-zinc-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single element brand wordmark */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 text-[#0B0F12] font-display text-xl sm:text-2xl font-black tracking-tight whitespace-nowrap shrink-0 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-50 border border-zinc-200 overflow-hidden flex items-center justify-center p-0.5 group-hover:border-[#4D4DF9] transition-colors shadow-sm">
            <img
              src={logoSrc}
              alt="ecreateye icon"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="tracking-tight text-[#0B0F12]">
            ecreateye
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`transition-colors relative py-1 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#4D4DF9] font-bold after:w-full'
                    : 'text-zinc-600 hover:text-[#4D4DF9] font-medium'
                } after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#4D4DF9] hover:after:w-full after:transition-all after:duration-300 ${
                  isActive ? 'after:w-full' : 'after:w-0'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Audio Toggle + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Lo-Fi Ambient Sound Engine Toggle */}
          <button
            onClick={toggleSound}
            aria-label={isAudioPlaying ? 'Mute ambient soundscape' : 'Play lo-fi ambient soundtrack'}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 hover:bg-[#4D4DF9]/10 hover:border-[#4D4DF9]/40 text-xs font-mono text-zinc-700 transition-all duration-200 cursor-pointer shadow-xs"
            title="Toggle lo-fi ambient soundtrack"
          >
            {isAudioPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#4D4DF9]" />
                <div className="flex items-end gap-0.5 h-3.5">
                  {freqBars.map((h, i) => (
                    <span
                      key={i}
                      className="w-[2px] bg-[#4D4DF9] rounded-full transition-all duration-75"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
                <span className="hidden xl:inline text-[11px] text-zinc-500 font-medium">LO-FI ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                <span className="text-[11px] text-zinc-500 font-medium">AUDIO OFF</span>
              </>
            )}
          </button>

          {/* Primary Action Button */}
          <button
            onClick={onOpenInquiry}
            className="hidden sm:flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#4D4DF9] hover:bg-[#3b3be6] rounded-full transition-all duration-300 shadow-[0_4px_16px_rgba(77,77,249,0.3)] hover:shadow-[0_6px_22px_rgba(77,77,249,0.45)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-700 hover:text-[#0B0F12] rounded-lg border border-zinc-200 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200 px-6 py-6 transition-all animate-fade-in shadow-xl">
          <nav className="flex flex-col gap-4 text-base font-medium text-zinc-700 mb-6">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left py-1 flex items-center justify-between cursor-pointer ${
                    isActive ? 'text-[#4D4DF9] font-bold' : 'hover:text-[#4D4DF9]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#4D4DF9] font-mono">0{navLinks.indexOf(link) + 1}</span>
                </button>
              );
            })}
          </nav>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#4D4DF9] text-white font-semibold text-xs uppercase tracking-wider shadow-md cursor-pointer"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
