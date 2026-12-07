import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  angle: number;
  dist: number;
}

export const InteractiveEyeCanvas: React.FC = () => {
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
      x: width * 0.72,
      y: height * 0.45,
      targetX: width * 0.72,
      targetY: height * 0.45,
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initEyeParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    let particles: Particle[] = [];

    const initEyeParticles = () => {
      particles = [];
      const centerX = width > 1024 ? width * 0.72 : width * 0.5;
      const centerY = height > 768 ? height * 0.5 : height * 0.45;
      const numParticles = width < 768 ? 90 : 180;

      // Outer Almond Eye contour
      for (let i = 0; i < numParticles; i++) {
        const t = (i / numParticles) * Math.PI * 2;
        const eyeW = Math.min(width * 0.36, 260);
        const eyeH = eyeW * 0.52;

        const x = centerX + Math.cos(t) * eyeW;
        const y = centerY + Math.sin(t) * Math.abs(Math.sin(t)) * eyeH * 0.85;

        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 1.8 + 1,
          color: Math.random() > 0.4 ? '#4D4DF9' : '#0B0F12',
          alpha: Math.random() * 0.4 + 0.25,
          angle: t,
          dist: Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)),
        });
      }

      // Inner Iris particles
      const irisCount = width < 768 ? 50 : 100;
      for (let i = 0; i < irisCount; i++) {
        const radius = Math.random() * 50 + 5;
        const angle = Math.random() * Math.PI * 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: 0,
          vy: 0,
          size: Math.random() * 2 + 0.8,
          color: Math.random() > 0.4 ? '#4D4DF9' : '#7777FF',
          alpha: Math.random() * 0.5 + 0.3,
          angle,
          dist: radius,
        });
      }
    };

    initEyeParticles();

    let frame = 0;
    const render = () => {
      frame++;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const centerX = width > 1024 ? width * 0.72 : width * 0.5;
      const centerY = height > 768 ? height * 0.5 : height * 0.45;

      const gazeDx = (mouse.x - centerX) * 0.12;
      const gazeDy = (mouse.y - centerY) * 0.12;

      // Soft architectural concentric guide rings
      ctx.beginPath();
      ctx.arc(centerX + gazeDx * 0.3, centerY + gazeDy * 0.3, 72, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(77, 77, 249, 0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX + gazeDx * 0.6, centerY + gazeDy * 0.6, 22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(77, 77, 249, 0.1)';
      ctx.fill();

      // Connect near particles with delicate hairline filaments
      for (let i = 0; i < particles.length; i += 3) {
        for (let j = i + 1; j < particles.length; j += 6) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 40) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(77, 77, 249, ${0.18 * (1 - dist / 40)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Update & Render Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const isIris = p.dist < 75;
        const targetX = p.originX + (isIris ? gazeDx : gazeDx * 0.3);
        const targetY = p.originY + (isIris ? gazeDy : gazeDy * 0.3);
        const wave = Math.sin(frame * 0.03 + p.angle) * 1.5;

        p.x += (targetX - p.x) * 0.08 + p.vx;
        p.y += (targetY - p.y) * 0.08 + p.vy + wave * 0.04;

        const mouseDx = mouse.x - p.x;
        const mouseDy = mouse.y - p.y;
        const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
        if (mouseDist < 70) {
          const force = (70 - mouseDist) / 70;
          p.x -= (mouseDx / mouseDist) * force * 12;
          p.y -= (mouseDy / mouseDist) * force * 12;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
