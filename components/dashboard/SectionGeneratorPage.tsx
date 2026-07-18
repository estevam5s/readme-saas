'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles, Loader2, Copy, Download, Eye } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function SectionGeneratorPage({
  title,
  subtitle,
  icon: Icon,
  sample,
}: {
  title: string;
  subtitle: string;
  icon: any;
  sample: string;
}) {
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [typed, setTyped] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.sec-reveal',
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
    setOutput('');
    setTyped(0);
    setTimeout(() => {
      setRunning(false);
      let i = 0;
      const interval = setInterval(() => {
        i += 2;
        setTyped(i);
        setOutput(sample.slice(0, i));
        if (i >= sample.length) clearInterval(interval);
      }, 12);
    }, 1200);
  };

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />

      {/* Info card */}
      <div className="sec-reveal bg-white rounded-2xl border border-slate-200/70 p-5 mb-4 flex items-center gap-4" style={{ opacity: 0 }}>
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shrink-0">
          <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-900">Seção gerada por IA</p>
          <p className="text-xs text-slate-500">A IA analisa seu repositório e gera esta seção automaticamente.</p>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition disabled:opacity-60"
        >
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {running ? 'Gerando...' : 'Gerar seção'}
        </button>
      </div>

      {/* Output */}
      <div className="sec-reveal bg-white rounded-2xl border border-slate-200/70 overflow-hidden" style={{ opacity: 0 }}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
            <Eye className="h-3.5 w-3.5" /> Resultado
          </div>
          {output && (
            <div className="flex items-center gap-1">
              <button className="h-7 w-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button className="h-7 w-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <Download className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
        <div className="p-5 h-[400px] overflow-y-auto">
          {running ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-300">
              <Loader2 className="h-8 w-8 text-[#533afd] animate-spin mb-3" />
              <p className="text-sm text-slate-400">IA processando...</p>
            </div>
          ) : output ? (
            <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-mono">
              {output}
              {typed < sample.length && <span className="inline-block w-1.5 h-4 bg-[#533afd] ml-0.5 animate-pulse align-middle" />}
            </pre>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-300">
              <Icon className="h-10 w-10 text-slate-200 mb-3" />
              <p className="text-sm text-slate-400">Clique em "Gerar seção" para começar.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
