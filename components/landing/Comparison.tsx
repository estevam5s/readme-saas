'use client';

import { useEffect, useRef, useState } from 'react';
import { X, Check, ArrowRight, Clock, FileX, Brain, Sparkles } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const manual = [
  { text: '6 horas escrevendo um README', ok: false },
  { text: 'Desatualizado em 2 commits', ok: false },
  { text: 'Padrão varia por time', ok: false },
  { text: 'Onboarding lento de novos devs', ok: false },
  { text: 'Exemplos de código inventados', ok: false },
  { text: 'Sem badges, sem diagramas', ok: false },
  { text: 'Idioma único', ok: false },
  { text: 'Esquecido no final do sprint', ok: false },
];

const ai = [
  { text: 'README completo em 28 segundos', ok: true },
  { text: 'Sincronizado a cada PR', ok: true },
  { text: 'Padrão consistente em toda a empresa', ok: true },
  { text: 'Onboarding em minutos, não semanas', ok: true },
  { text: 'Exemplos de código testados', ok: true },
  { text: 'Badges, diagramas e badges automáticos', ok: true },
  { text: '16 idiomas com a mesma qualidade', ok: true },
  { text: 'Sempre presente, sempre atualizado', ok: true },
];

export default function Comparison() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting && !shown) {
        setShown(true);
        const anime = await getAnime();
        anime({
          targets: '.cmp-reveal',
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          delay: anime.stagger(100),
          easing: 'easeOutCubic',
        });
        anime({
          targets: '.cmp-row',
          opacity: [0, 1],
          translateX: (el: Element, i: number) => (i % 2 === 0 ? [-20, 0] : [20, 0]),
          duration: 500,
          delay: anime.stagger(60, { start: 400 }),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <section className="relative py-24 lg:py-32 bg-canvas-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="cmp-reveal inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <Sparkles className="h-3 w-3" />
            Antes vs depois
          </span>
          <h2 className="cmp-reveal mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Manual leva horas.
            <span className="shimmer-text font-medium"> IA leva segundos.</span>
          </h2>
          <p className="cmp-reveal mt-5 text-lg text-ink-secondary font-light">
            A diferença entre documentação que ninguém lê e documentação
            que ninguém precisa escrever.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* Manual */}
          <div className="cmp-reveal rounded-3xl bg-white border border-red-100 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-24 w-24 bg-red-50 rounded-full blur-2xl opacity-60" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-red-500" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-red-400 font-medium">Antes</p>
                  <h3 className="text-xl font-medium text-ink">Manual</h3>
                </div>
              </div>
              <div className="space-y-3">
                {manual.map((m, i) => (
                  <div key={i} className="cmp-row flex items-start gap-3" style={{ opacity: 0 }}>
                    <div className="h-5 w-5 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="h-3 w-3 text-red-500" />
                    </div>
                    <span className="text-sm text-ink-secondary">{m.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-red-100">
                <p className="text-3xl font-light text-red-500 font-tnum">~6h</p>
                <p className="text-xs text-ink-mute mt-1">tempo médio por README</p>
              </div>
            </div>
          </div>

          {/* AI */}
          <div className="cmp-reveal rounded-3xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] p-8 relative overflow-hidden text-white shadow-2xl shadow-[#533afd]/30">
            <div className="absolute top-0 right-0 h-32 w-32 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 h-24 w-24 bg-pink-500/20 rounded-full blur-2xl" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur">
                  <Brain className="h-6 w-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/60 font-medium">Depois</p>
                  <h3 className="text-xl font-medium">Com IA</h3>
                </div>
              </div>
              <div className="space-y-3">
                {ai.map((m, i) => (
                  <div key={i} className="cmp-row flex items-start gap-3" style={{ opacity: 0 }}>
                    <div className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm text-white/90">{m.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/15">
                <p className="text-3xl font-light font-tnum">~28s</p>
                <p className="text-xs text-white/60 mt-1">tempo médio por README</p>
              </div>
            </div>
          </div>
        </div>

        <div className="cmp-reveal mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-ink-mute text-sm">
            <span className="font-tnum text-2xl font-light text-ink">770x</span>
            <span>mais rápido · 0% do esforço manual</span>
            <ArrowRight className="h-4 w-4 text-[#533afd]" />
          </div>
        </div>
      </div>
    </section>
  );
}
