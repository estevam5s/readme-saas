'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function AnalysisPage({
  title,
  subtitle,
  icon: Icon,
  detected,
}: {
  title: string;
  subtitle: string;
  icon: any;
  detected: { label: string; value: string; confidence: number }[];
}) {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.ana-reveal',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
          delay: anime.stagger(80),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const run = () => {
    setRunning(true);
    setProgress(0);
    setDone(false);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setRunning(false);
          setDone(true);
          return 100;
        }
        return p + 5;
      });
    }, 80);
  };

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />

      <div className="ana-reveal bg-white rounded-2xl border border-slate-200/70 p-5 mb-4 flex items-center gap-4" style={{ opacity: 0 }}>
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shrink-0">
          <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-900">Análise automática</p>
          <p className="text-xs text-slate-500">A IA examina seu repositório e detecta informações automaticamente.</p>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition disabled:opacity-60"
        >
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {running ? 'Analisando...' : 'Analisar'}
        </button>
      </div>

      {/* Progress bar */}
      {(running || done) && (
        <div className="ana-reveal bg-white rounded-2xl border border-slate-200/70 p-5 mb-4" style={{ opacity: 0 }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">{done ? 'Análise concluída' : 'Analisando repositório...'}</span>
            <span className="text-xs font-medium text-slate-700">{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#533afd] to-[#665efd] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Results */}
      {done && (
        <div ref={ref} className="ana-reveal grid grid-cols-1 md:grid-cols-2 gap-4" style={{ opacity: 0 }}>
          {detected.map((d, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200/70 p-5 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">{d.label}</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">{d.value}</p>
                </div>
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${d.confidence}%` }}
                  />
                </div>
                <span className="text-xs text-slate-400 font-mono">{d.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
