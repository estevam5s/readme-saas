'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles, Loader2, Copy, Download, Eye, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function DiagramPage({
  title,
  subtitle,
  icon: Icon,
  sample,
  type,
}: {
  title: string;
  subtitle: string;
  icon: any;
  sample: string;
  type: 'mermaid' | 'flowchart' | 'architecture';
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
          targets: '.dia-reveal',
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
        i += 3;
        setTyped(i);
        setOutput(sample.slice(0, i));
        if (i >= sample.length) clearInterval(interval);
      }, 12);
    }, 1200);
  };

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />

      <div className="dia-reveal bg-white rounded-2xl border border-slate-200/70 p-5 mb-4 flex items-center gap-4" style={{ opacity: 0 }}>
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shrink-0">
          <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-900">Diagrama gerado por IA</p>
          <p className="text-xs text-slate-500">A IA analisa sua arquitetura e gera o diagrama automaticamente.</p>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition disabled:opacity-60"
        >
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {running ? 'Gerando...' : 'Gerar diagrama'}
        </button>
      </div>

      <div className="dia-reveal grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ opacity: 0 }}>
        <div className="bg-[#0d253d] rounded-2xl border border-slate-200/70 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
            <Icon className="h-3.5 w-3.5" /> Código Mermaid
          </div>
          <div className="p-5 h-[400px] overflow-y-auto">
            {running ? (
              <div className="flex flex-col items-center justify-center h-full">
                <Loader2 className="h-8 w-8 text-[#91bbfd] animate-spin mb-3" />
                <p className="text-sm text-white/40">Gerando...</p>
              </div>
            ) : output ? (
              <pre className="whitespace-pre-wrap text-xs text-emerald-400 font-mono leading-relaxed">
                {output}
                {typed < sample.length && <span className="inline-block w-1.5 h-3 bg-white/60 ml-0.5 animate-pulse" />}
              </pre>
            ) : (
              <p className="text-white/30 text-center mt-40 text-sm">Clique em "Gerar diagrama"</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
            <Eye className="h-3.5 w-3.5" /> Preview
          </div>
          <div className="p-5 h-[400px] flex items-center justify-center">
            {output ? (
              <div className="text-center">
                <div className="inline-flex flex-col items-center gap-3">
                  {type === 'flowchart' && (
                    <>
                      <div className="px-4 py-2 rounded-xl bg-[#533afd]/10 text-[#533afd] text-sm font-medium">Client</div>
                      <div className="h-6 w-px bg-slate-300" />
                      <div className="px-4 py-2 rounded-xl bg-pink-50 text-pink-600 text-sm font-medium">API Gateway</div>
                      <div className="h-6 w-px bg-slate-300" />
                      <div className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-600 text-sm font-medium">Neural Core</div>
                      <div className="h-6 w-px bg-slate-300" />
                      <div className="px-4 py-2 rounded-xl bg-amber-50 text-amber-600 text-sm font-medium">Database</div>
                    </>
                  )}
                  {type === 'architecture' && (
                    <div className="grid grid-cols-3 gap-3">
                      {['Client', 'Gateway', 'Auth', 'API', 'Cache', 'DB', 'Queue', 'Worker', 'Storage'].map((n) => (
                        <div key={n} className="px-3 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">{n}</div>
                      ))}
                    </div>
                  )}
                  {type === 'mermaid' && (
                    <div className="space-y-2">
                      <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-sm">A → B → C</div>
                      <div className="flex gap-2 justify-center">
                        <div className="px-3 py-1.5 rounded-lg bg-[#533afd]/10 text-[#533afd] text-xs">Node A</div>
                        <div className="px-3 py-1.5 rounded-lg bg-pink-50 text-pink-600 text-xs">Node B</div>
                        <div className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-xs">Node C</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-300">Preview aparecerá aqui</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
