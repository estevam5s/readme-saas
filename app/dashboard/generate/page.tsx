'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Sparkles, FileText, Eye, Terminal, CheckCircle2, Loader2,
  GitBranch, Cpu, Wand2, Download, Copy,
} from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

const aiSteps = [
  'Conectando ao repositório...',
  'Mapeando estrutura de arquivos...',
  'Lendo package.json e dependências...',
  'Identificando pontos de entrada...',
  'Analisando rotas da API...',
  'Extraindo tipos TypeScript...',
  'Detectando padrões de arquitetura...',
  'Gerando seções do README...',
  'Renderizando markdown final...',
  'Concluído.',
];

const readme = `# NeuralAPI

![version](https://img.shields.io/badge/v-2.4.0-blue)
![license](https://img.shields.io/badge/license-MIT-green)

Plataforma de inferência em tempo real para modelos
de linguagem com latência abaixo de 80ms.

## Recursos
- Streaming SSE nativo
- Auto-scaling horizontal
- Cache semântico integrado
- 24 modelos suportados

## Início rápido
\`\`\`bash
npm install @neural/api
\`\`\`

\`\`\`ts
import { Neural } from '@neural/api';
const ai = new Neural({ key: '...' });
const res = await ai.complete({ prompt: '...' });
\`\`\`

## Arquitetura
Monorepo com Turborepo, serviços em Fastify,
fila em BullMQ e storage em Postgres.`;

export default function GeneratePage() {
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const [repo, setRepo] = useState('github.com/usuario/neural-api');
  const stepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    if (step >= aiSteps.length) {
      const t = setTimeout(() => { setStep(0); setTyped(0); setRunning(false); }, 3000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), step === aiSteps.length - 1 ? 1200 : 500);
    return () => clearTimeout(t);
  }, [running, step]);

  useEffect(() => {
    if (step < aiSteps.length) return;
    if (typed >= readme.length) return;
    const t = setTimeout(() => setTyped((c) => c + 3), 10);
    return () => clearTimeout(t);
  }, [step, typed]);

  const start = () => {
    setStep(0);
    setTyped(0);
    setRunning(true);
  };

  return (
    <div>
      <PageHeader title="Gerar README" subtitle="A IA analisa seu repositório e escreve a documentação">
        <button
          onClick={start}
          disabled={running}
          className="inline-flex items-center gap-1.5 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition disabled:opacity-60"
        >
          <Wand2 className="h-4 w-4" /> {running ? 'Gerando...' : 'Iniciar geração'}
        </button>
      </PageHeader>

      {/* Repo input */}
      <div className="mb-6 bg-white rounded-2xl border border-slate-200/70 p-5">
        <label className="block text-xs font-medium text-slate-700 mb-2">Repositório</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={repo}
              onChange={(e) => setRepo(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 focus:bg-white focus:border-[#533afd] outline-none transition"
            />
          </div>
          <select className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600 outline-none">
            <option>Português</option>
            <option>English</option>
            <option>Español</option>
          </select>
          <select className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600 outline-none">
            <option>Template: Pro</option>
            <option>Template: OSS</option>
            <option>Template: Minimal</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI pipeline */}
        <div ref={stepRef} className="bg-[#0d253d] rounded-2xl border border-slate-200/70 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
            <Cpu className="h-3.5 w-3.5 text-[#91bbfd]" /> Pipeline da IA
          </div>
          <div className="p-5 font-mono text-sm min-h-[400px]">
            {!running && step === 0 && (
              <p className="text-white/40 text-center mt-20">Clique em "Iniciar geração" para começar.</p>
            )}
            <div className="space-y-2.5">
              {aiSteps.slice(0, step).map((s, i) => {
                const isLast = i === step - 1;
                const isDone = i < step - 1;
                return (
                  <div key={i} className="flex items-center gap-3 text-white/90">
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : isLast && step < aiSteps.length ? (
                      <Loader2 className="h-4 w-4 text-[#91bbfd] shrink-0 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    )}
                    <span className={isLast && step < aiSteps.length ? 'text-[#91bbfd]' : 'text-white/70'}>
                      {s}
                    </span>
                  </div>
                );
              })}
            </div>
            {step >= aiSteps.length && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1.5 text-emerald-300 text-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" /> README.md gerado · 12 seções · 2.4s
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
              <Eye className="h-3.5 w-3.5" /> Preview
            </div>
            <div className="flex items-center gap-1">
              <button className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <Download className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="p-6 min-h-[400px]">
            {step < aiSteps.length ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-300">
                <FileText className="h-12 w-12 text-slate-200 mb-3" />
                <p className="text-sm text-slate-400">Aguardando geração...</p>
              </div>
            ) : (
              <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-mono">
                {readme.slice(0, typed)}
                {typed < readme.length && <span className="inline-block w-1.5 h-4 bg-[#533afd] ml-0.5 animate-pulse align-middle" />}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
