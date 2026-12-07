import React, { useEffect, useState } from 'react';
import { soundEngine } from '../utils/audioEngine';

interface PreloaderProps {
  onComplete: () => void;
  logoSrc: string;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, logoSrc }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Automatically enter website directly without any sound tags
          setTimeout(() => {
            soundEngine.autoStartDirect();
            setIsExiting(true);
            setTimeout(() => {
              onComplete();
            }, 650);
          }, 200);
          return 100;
        }
        // Swift, smooth natural progression (~1.3s total)
        const step = Math.max(3, Math.floor((100 - prev) * 0.2) + 2);
        return Math.min(100, prev + step);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFFFFF] text-[#0B0F12] transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isExiting ? '-translate-y-full opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle clean background ambience */}
      <div className="absolute inset-0 pointer-events-none bg-dot-pattern-light opacity-60" />

      {/* Center Logo Reveal */}
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Authentic hand-drawn logo preview */}
        <div className="relative w-40 h-40 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#4D4DF9]/20 animate-ping opacity-25" />
          <div className="relative w-32 h-32 rounded-3xl overflow-hidden bg-white p-2 border border-zinc-200/80 shadow-[0_12px_40px_rgba(77,77,249,0.1)] flex items-center justify-center">
            <img
              src={logoSrc}
              alt="ecreateye creative logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Wordmark */}
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F12] mb-1">
          ecreateye
        </h1>

        <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-500 font-mono mb-8">
          We Don't Just Create · We Make You Seen
        </p>

        {/* Minimal Hairline Progress Bar */}
        <div className="w-full max-w-xs">
          <div className="flex justify-between items-center text-[11px] font-mono text-zinc-500 mb-2">
            <span className="text-[#4D4DF9] font-medium">CREATIVE STUDIO</span>
            <span className="tabular-nums font-semibold text-[#0B0F12]">{progress}%</span>
          </div>
          <div className="h-[2px] w-full bg-zinc-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4D4DF9] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quiet bottom label */}
      <div className="absolute bottom-6 text-[11px] font-mono text-zinc-400 tracking-wider">
        © ECREATEYE · EST. 2026
      </div>
    </div>
  );
};
