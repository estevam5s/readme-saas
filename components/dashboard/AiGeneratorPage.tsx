'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Sparkles, Wand2, Loader2, CheckCircle2, Copy, Download,
  RefreshCw, FileText, Eye,
} from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function AiGeneratorPage({
  title,
  subtitle,
  icon: Icon,
  inputLabel,
  inputPlaceholder,
  outputLabel,
  outputSample,
  ctaLabel = 'Gerar',
  mode = 'prompt',
}: {
  title: string;
  subtitle: string;
  icon: any;
  inputLabel: string;
  inputPlaceholder: string;
  outputLabel: string;
  outputSample: string;
  ctaLabel?: string;
  mode?: 'prompt' | 'questions' | 'transform';
}) {
  const [input, setInput] = useState('');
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
          targets: '.ai-reveal',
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
      // typing effect
      const text = outputSample;
      let i = 0;
      const interval = setInterval(() => {
        i += 2;
        setTyped(i);
        setOutput(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, 15);
    }, 1500);
  };

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />

      {mode === 'questions' ? (
        <div className="ai-reveal space-y-4 max-w-3xl" style={{ opacity: 0 }}>
          {[
            'Qual o nome do seu projeto?',
            'Qual problema ele resolve?',
            'Quais são as principais tecnologias?',
            'Qual o público-alvo?',
            'Qual o tipo de licença?',
          ].map((q, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200/70 p-5">
              <label className="block text-sm font-medium text-slate-900 mb-2">
                <span className="text-[#533afd] mr-2">{String(i + 1).padStart(2, '0')}</span>
                {q}
              </label>
              <input
                placeholder="Responda aqui..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition"
              />
            </div>
          ))}
          <button
            onClick={run}
            disabled={running}
            className="inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition disabled:opacity-60"
          >
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4" />}
            {running ? 'Gerando...' : ctaLabel}
          </button>
        </div>
      ) : (
        <div className="ai-reveal grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ opacity: 0 }}>
          {/* Input */}
          <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
              <Icon className="h-3.5 w-3.5" /> {inputLabel}
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={inputPlaceholder}
              className="w-full h-[400px] p-5 text-sm text-slate-700 bg-white outline-none resize-none leading-relaxed"
            />
          </div>

          {/* Output */}
          <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
                <Eye className="h-3.5 w-3.5" /> {outputLabel}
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
                  {typed < outputSample.length && <span className="inline-block w-1.5 h-4 bg-[#533afd] ml-0.5 animate-pulse align-middle" />}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-300">
                  <Icon className="h-10 w-10 text-slate-200 mb-3" />
                  <p className="text-sm text-slate-400">O resultado aparecerá aqui.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="ai-reveal mt-4 flex items-center gap-2" style={{ opacity: 0 }}>
        {mode !== 'questions' && (
          <button
            onClick={run}
            disabled={running}
            className="inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition disabled:opacity-60"
          >
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {running ? 'Gerando...' : ctaLabel}
          </button>
        )}
        <button className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 px-4 py-3 rounded-xl text-sm font-medium hover:bg-slate-200 transition">
          <RefreshCw className="h-4 w-4" /> Limpar
        </button>
      </div>
    </div>
  );
}
