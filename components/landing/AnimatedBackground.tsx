'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Floating particles
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.5 + 0.1,
      hue: Math.random() > 0.5 ? 247 : Math.random() > 0.5 ? 320 : 210,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 65%, ${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="gradient-mesh absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 noise" />
      {/* Soft floating blobs */}
      <div
        className="absolute -top-32 -left-20 h-72 w-72 rounded-full opacity-40 blur-3xl animate-float"
        style={{
          background:
            'radial-gradient(circle, rgba(83,58,253,0.4) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-20 -right-32 h-96 w-96 rounded-full opacity-30 blur-3xl animate-float-delayed"
        style={{
          background:
            'radial-gradient(circle, rgba(249,107,238,0.4) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full opacity-25 blur-3xl animate-float-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(145,187,251,0.5) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
