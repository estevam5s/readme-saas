'use client';

import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Users, FileText, Zap } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const metrics = [
  { icon: FileText, value: 2400000, suffix: '+', label: 'READMEs gerados', sub: 'no último ano' },
  { icon: Users, value: 48000, suffix: '+', label: 'Desenvolvedores ativos', sub: 'em 142 países' },
  { icon: Zap, value: 28, suffix: 's', label: 'Tempo médio de geração', sub: 'do clone ao README' },
  { icon: TrendingUp, value: 99, suffix: '%', label: 'Precisão da IA', sub: 'em benchmarks internos' },
];

function Counter({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const startTime = performance.now();
    const duration = 2200;
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return (
    <span className="font-tnum">
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting && !start) {
        setStart(true);
        const anime = await getAnime();
        anime({
          targets: '.metric-card',
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          delay: anime.stagger(120),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [start]);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-brand-dark">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(83,58,253,0.5) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 80% 100%, rgba(249,107,238,0.3) 0%, transparent 50%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-white">
            Números que
            <span className="shimmer-text font-medium"> falam por si</span>
          </h2>
          <p className="mt-5 text-lg text-white/60 font-light">
            Adotado por times de produto e open source em todo o mundo.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="metric-card glass-dark rounded-3xl p-8 text-center"
              style={{ opacity: 0 }}
            >
              <m.icon className="mx-auto h-7 w-7 text-[#91bbfd] mb-4" strokeWidth={1.5} />
              <p className="text-4xl lg:text-5xl font-light text-white tracking-tight">
                <Counter value={m.value} suffix={m.suffix} start={start} />
              </p>
              <p className="mt-3 text-sm font-medium text-white/90">{m.label}</p>
              <p className="text-xs text-white/50 mt-1">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
