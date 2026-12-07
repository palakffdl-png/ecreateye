import React, { useEffect, useState, useRef } from 'react';
import { soundEngine } from '../utils/audioEngine';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const lastTargetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactiveEl = target.closest<HTMLElement>(
          'a, button, input, textarea, select, [data-magnetic="true"], [role="button"], [data-hover-sound="true"], .cursor-pointer'
        );

        const isInteractive = Boolean(interactiveEl);

        // If newly entered a distinct interactive item, play subtle haptic audio blip!
        if (interactiveEl && interactiveEl !== lastTargetRef.current) {
          lastTargetRef.current = interactiveEl;
          soundEngine.playHoverBlip();
        } else if (!interactiveEl) {
          lastTargetRef.current = null;
        }

        setIsHovered(isInteractive);
      }
    };

    const handleMouseDown = () => {
      setIsClicking(true);
      soundEngine.playClickPop();
    };
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    // Also support touch start feedback for mobile devices
    const handleTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [role="button"], .cursor-pointer')) {
        soundEngine.playHoverBlip(100);
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    let animId: number;
    const lerp = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.22,
        y: prev.y + (pos.y - prev.y) * 0.22,
      }));
      animId = requestAnimationFrame(lerp);
    };
    animId = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(animId);
  }, [pos, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-300">
      {/* Outer Sleek Ring */}
      <div
        className="fixed rounded-full border border-[#4D4DF9] transition-transform duration-150 ease-out will-change-transform"
        style={{
          left: `${trailingPos.x}px`,
          top: `${trailingPos.y}px`,
          width: isHovered ? '48px' : '28px',
          height: isHovered ? '48px' : '28px',
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.8 : 1})`,
          backgroundColor: isHovered ? 'rgba(77, 77, 249, 0.1)' : 'transparent',
          boxShadow: isHovered ? '0 0 16px rgba(77, 77, 249, 0.3)' : 'none',
        }}
      />
      {/* Center Iris Core */}
      <div
        className="fixed rounded-full bg-[#0B0F12] transition-transform duration-75 ease-out will-change-transform"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: isHovered ? '4px' : '5px',
          height: isHovered ? '4px' : '5px',
          transform: `translate(-50%, -50%) scale(${isClicking ? 1.4 : 1})`,
        }}
      />
    </div>
  );
};
