import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../utils/audioEngine';

interface Wave {
  phase: number;
  speed: number;
  frequency: number;
  amplitude: number;
  color: string;
  lineWidth: number;
  yOffset: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const KineticFluidCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = {
      x: width * 0.65,
      y: height * 0.45,
      targetX: width * 0.65,
      targetY: height * 0.45,
      vx: 0,
      vy: 0,
      prevX: width * 0.65,
      prevY: height * 0.45,
    };

    let ripples: Ripple[] = [];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initWaves();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleClick = (e: MouseEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: Math.max(width, height) * 0.45,
        alpha: 0.6,
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    // Procedural Fluid Waves Configuration
    let waves: Wave[] = [];

    const initWaves = () => {
      waves = [
        {
          phase: 0,
          speed: 0.012,
          frequency: 0.0018,
          amplitude: 90,
          color: 'rgba(77, 77, 249, 0.28)',
          lineWidth: 2.5,
          yOffset: height * 0.48,
        },
        {
          phase: 2.1,
          speed: 0.016,
          frequency: 0.0022,
          amplitude: 110,
          color: 'rgba(119, 119, 255, 0.22)',
          lineWidth: 2.0,
          yOffset: height * 0.52,
        },
        {
          phase: 4.2,
          speed: 0.009,
          frequency: 0.0014,
          amplitude: 130,
          color: 'rgba(77, 77, 249, 0.16)',
          lineWidth: 1.5,
          yOffset: height * 0.56,
        },
        {
          phase: 1.4,
          speed: 0.02,
          frequency: 0.0028,
          amplitude: 70,
          color: 'rgba(11, 15, 18, 0.08)',
          lineWidth: 1.2,
          yOffset: height * 0.5,
        },
      ];
    };

    initWaves();

    // Floating kinetic aesthetic nodes along the ribbons
    const nodesCount = width < 768 ? 20 : 36;
    const nodes = Array.from({ length: nodesCount }, () => ({
      xRatio: Math.random(),
      waveIndex: Math.floor(Math.random() * 3),
      size: Math.random() * 3 + 1.5,
      glow: Math.random() > 0.5,
      pulse: Math.random() * Math.PI,
    }));

    let frame = 0;

    const render = () => {
      frame++;

      // Mouse smoothing
      mouse.vx = mouse.targetX - mouse.x;
      mouse.vy = mouse.targetY - mouse.y;
      mouse.x += mouse.vx * 0.06;
      mouse.y += mouse.vy * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Audio reactive modulation
      let audioBoost = 1;
      if (soundEngine.getIsPlaying()) {
        const freqData = soundEngine.getFrequencyData();
        const avg = freqData.reduce((a, b) => a + b, 0) / freqData.length;
        audioBoost = 1 + (avg / 255) * 0.55;
      }

      // Draw interactive shockwave ripples from clicks
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 5.5;
        rip.alpha *= 0.96;

        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(77, 77, 249, ${rip.alpha * 0.35})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        if (rip.alpha < 0.01 || rip.radius > rip.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // Render Sculptural Kinetic Silk Ribbons
      waves.forEach((wave, wIdx) => {
        wave.phase += wave.speed;

        ctx.beginPath();
        const points: { x: number; y: number }[] = [];

        // Sample points across width with gravitational pull toward mouse
        const step = 20;
        for (let x = -20; x <= width + 20; x += step) {
          // Complex sinusoidal multi-octave harmonic
          const harm1 = Math.sin(x * wave.frequency + wave.phase);
          const harm2 = Math.cos(x * wave.frequency * 1.8 - wave.phase * 0.7) * 0.45;
          const harmonic = harm1 + harm2;

          // Mouse gravitational field distortion
          const dx = x - mouse.x;
          const dy = wave.yOffset - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const gravityDist = 280;
          let gravityOffset = 0;

          if (dist < gravityDist) {
            const pull = (1 - dist / gravityDist) * 75 * (wIdx % 2 === 0 ? 1 : -0.8);
            gravityOffset = Math.sin(dist * 0.02 - frame * 0.05) * pull;
          }

          const y = wave.yOffset + harmonic * (wave.amplitude * audioBoost) + gravityOffset;
          points.push({ x, y });

          if (x === -20) {
            ctx.moveTo(x, y);
          } else {
            // Smooth curve
            const prev = points[points.length - 2];
            const cx = (prev.x + x) / 2;
            const cy = (prev.y + y) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, cx, cy);
          }
        }

        // Stroke line with gradient
        const lineGrad = ctx.createLinearGradient(0, 0, width, height);
        lineGrad.addColorStop(0, 'rgba(77, 77, 249, 0.08)');
        lineGrad.addColorStop(0.4, wave.color);
        lineGrad.addColorStop(0.8, 'rgba(119, 119, 255, 0.35)');
        lineGrad.addColorStop(1, 'rgba(77, 77, 249, 0.05)');

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = wave.lineWidth;
        ctx.stroke();

        // Shaded translucent fluid wash between waves
        if (wIdx === 0) {
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          const fillGrad = ctx.createLinearGradient(0, height * 0.4, 0, height);
          fillGrad.addColorStop(0, 'rgba(77, 77, 249, 0.04)');
          fillGrad.addColorStop(0.5, 'rgba(119, 119, 255, 0.015)');
          fillGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = fillGrad;
          ctx.fill();
        }
      });

      // Render aesthetic magnetic nodes drifting along the ribbons
      nodes.forEach((node) => {
        node.xRatio = (node.xRatio + 0.0004) % 1;
        const x = node.xRatio * width;
        const targetWave = waves[node.waveIndex];
        const harm = Math.sin(x * targetWave.frequency + targetWave.phase);
        const y = targetWave.yOffset + harm * targetWave.amplitude;

        node.pulse += 0.03;
        const pulseSize = node.size + Math.sin(node.pulse) * 0.8;

        ctx.beginPath();
        ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = node.glow ? '#4D4DF9' : '#0B0F12';
        ctx.globalAlpha = node.glow ? 0.6 : 0.25;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Subtle connecting filament to cursor if close
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && node.glow) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(77, 77, 249, ${(1 - dist / 120) * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0 cursor-crosshair opacity-90"
      title="Interactive kinetic fluid canvas (click to create ripples, move cursor to bend waves)"
    />
  );
};
