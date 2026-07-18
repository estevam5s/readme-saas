'use client';

import { useEffect, useRef, useState } from 'react';
import { Gauge, Lightbulb, CheckCircle2, AlertTriangle, Link2, Search } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function QualityPage({
  title,
  subtitle,
  icon: Icon,
  scores,
  suggestions,
}: {
  title: string;
  subtitle: string;
  icon: any;
  scores?: { label: string; value: number; color: string }[];
  suggestions?: { type: 'good' | 'warning' | 'bad'; text: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.qual-reveal',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
          delay: anime.stagger(80),
          easing: 'easeOutCubic',
        });
        // Animate score bars
        anime({
          targets: '.score-bar',
          width: ['0%', (el: Element) => el.getAttribute('data-width') + '%'],
          duration: 1200,
          delay: anime.stagger(150, { start: 300 }),
          easing: 'easeOutExpo',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />

      {scores && (
        <div className="qual-reveal grid grid-cols-1 md:grid-cols-3 gap-4 mb-6" style={{ opacity: 0 }}>
          {scores.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-slate-200/70 p-6 text-center">
              <div className="relative h-24 w-24 mx-auto mb-3">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="42" fill="none" stroke={s.color}
                    strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${s.value * 2.64} 264`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-semibold text-slate-900 font-tnum">{s.value}</span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-900">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {suggestions && (
        <div className="qual-reveal bg-white rounded-2xl border border-slate-200/70 overflow-hidden" style={{ opacity: 0 }}>
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Sugestões da IA
            </h2>
          </div>
          <div className="divide-y divide-slate-50">
            {suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                {s.type === 'good' && <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />}
                {s.type === 'warning' && <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />}
                {s.type === 'bad' && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />}
                <span className="text-sm text-slate-600">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
