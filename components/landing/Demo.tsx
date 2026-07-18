'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Terminal, FileText, Eye, Sparkles, CheckCircle2, Cpu, Loader2,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

type Tab = 'editor' | 'preview' | 'ai';

const aiSteps = [
  'Clonando repositório...',
  'Mapeando estrutura de arquivos...',
  'Analisando package.json e dependências...',
  'Identificando pontos de entrada...',
  'Lendo rotas da API...',
  'Extraindo tipos do TypeScript...',
  'Detectando padrões de arquitetura...',
  'Gerando seções do README...',
  'Renderizando markdown final...',
  'Concluído.',
];

const generatedReadme = `# NeuralAPI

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

export default function Demo() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Tab>('ai');
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.demo-reveal',
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          delay: anime.stagger(100),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // AI steps animation
  useEffect(() => {
    if (tab !== 'ai') return;
    if (step >= aiSteps.length) {
      const t = setTimeout(() => {
        setStep(0);
        setTyped(0);
      }, 4000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), step === aiSteps.length - 1 ? 1500 : 600);
    return () => clearTimeout(t);
  }, [tab, step]);

  // Typing animation for preview
  useEffect(() => {
    if (tab !== 'preview') return;
    if (typed >= generatedReadme.length) {
      const t = setTimeout(() => setTyped(0), 5000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTyped((c) => c + 3), 12);
    return () => clearTimeout(t);
  }, [tab, typed]);

  return (
    <section id="demonstracao" className="relative py-24 lg:py-32 bg-canvas-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <span className="demo-reveal inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <Eye className="h-3 w-3" />
            Demonstração ao vivo
          </span>
          <h2 className="demo-reveal mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Veja a IA gerando um
            <span className="shimmer-text font-medium"> README completo</span>
          </h2>
          <p className="demo-reveal mt-5 text-lg text-ink-secondary font-light">
            Da análise do repositório ao markdown final. Tudo em tempo real,
            sem templates, sem copiar e colar.
          </p>
        </div>

        <div ref={ref} className="demo-reveal mx-auto max-w-6xl" style={{ opacity: 0 }}>
          <div className="rounded-3xl bg-white border border-hairline shadow-2xl shadow-[#533afd]/10 overflow-hidden">
            {/* Tabs */}
            <div className="flex items-center gap-1 px-4 py-3 border-b border-hairline bg-canvas-soft">
              <div className="flex gap-1">
                {[
                  { id: 'ai' as Tab, label: 'IA analisando', icon: Cpu },
                  { id: 'editor' as Tab, label: 'Editor', icon: Terminal },
                  { id: 'preview' as Tab, label: 'Preview', icon: FileText },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex items-center gap-2 rounded-pill px-4 py-2 text-sm transition-all ${
                      tab === t.id
                        ? 'bg-[#533afd] text-white shadow-md shadow-[#533afd]/30'
                        : 'text-ink-secondary hover:bg-white'
                    }`}
                  >
                    <t.icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-2 text-xs text-ink-mute">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                neural-api · main
              </div>
            </div>

            {/* Content */}
            <div className="min-h-[460px]">
              {tab === 'ai' && (
                <div className="p-6 lg:p-8 font-mono-code text-sm bg-[#0d253d] min-h-[460px]">
                  <div className="flex items-center gap-2 mb-5 text-white/60">
                    <Sparkles className="h-4 w-4 text-[#91bbfd]" />
                    <span className="text-xs uppercase tracking-wider">IA · pipeline de geração</span>
                  </div>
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
                          {isDone && <span className="text-white/30 text-xs ml-auto">ok</span>}
                        </div>
                      );
                    })}
                    {step >= aiSteps.length && (
                      <div className="mt-6 pt-6 border-t border-white/10">
                        <div className="inline-flex items-center gap-2 rounded-pill bg-emerald-500/20 px-3 py-1.5 text-emerald-300 text-xs">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          README.md gerado · 12 seções · 2.4s
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {tab === 'editor' && (
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] min-h-[460px]">
                  <div className="p-6 font-mono-code text-xs bg-[#0d253d] text-white/90 overflow-auto">
                    <div className="text-white/40 text-[10px] uppercase tracking-wider mb-3">README.md</div>
                    <pre className="whitespace-pre-wrap leading-relaxed">{generatedReadme}</pre>
                  </div>
                  <div className="p-6 bg-white overflow-auto">
                    <div className="text-ink-mute text-[10px] uppercase tracking-wider mb-3">Estrutura detectada</div>
                    <div className="space-y-1.5 text-sm font-mono-code text-ink-secondary">
                      <div>📁 neural-api/</div>
                      <div className="pl-4">📦 package.json</div>
                      <div className="pl-4">📁 src/</div>
                      <div className="pl-8">⚡ server.ts</div>
                      <div className="pl-8">📁 routes/</div>
                      <div className="pl-8">📁 models/</div>
                      <div className="pl-4">📁 tests/</div>
                      <div className="pl-4">🐳 Dockerfile</div>
                      <div className="pl-4">📄 README.md ← gerado</div>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'preview' && (
                <div className="p-8 lg:p-12 bg-white min-h-[460px]">
                  <div className="max-w-none prose prose-sm">
                    <pre className="whitespace-pre-wrap text-sm text-ink leading-relaxed font-mono-code">
                      {generatedReadme.slice(0, typed)}
                      <span className="inline-block w-1.5 h-4 bg-[#533afd] ml-0.5 animate-pulse align-middle" />
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-canvas-soft border-t border-hairline text-[11px] text-ink-mute">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Conectado ao GitHub
                </span>
                <span>Branch: main</span>
                <span>847 arquivos</span>
              </div>
              <div className="flex items-center gap-3">
                <span>IA: gpt-readme-v2</span>
                <span>Latência: 28s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
