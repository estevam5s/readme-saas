'use client';

import { useEffect, useRef } from 'react';
import {
  Sparkles, Zap, Eye, GitBranch, Languages, Shield,
  Rocket, Code2, FileCheck, Layers,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const pillars = [
  {
    icon: BrainIcon,
    title: 'IA que entende seu código',
    desc: 'Não é template. A IA lê cada arquivo, mapeia dependências e entende a arquitetura antes de escrever uma linha.',
    accent: 'from-[#533afd] to-[#4434d4]',
  },
  {
    icon: Zap,
    title: 'Segundos, não horas',
    desc: 'Um README completo em menos de 30 segundos. Documentação de API em 1 minuto. Tudo pronto antes do café.',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    icon: GitBranch,
    title: 'Sempre sincronizada',
    desc: 'A cada PR, a documentação é reavaliada. O README nunca mais fica desatualizado em relação ao código.',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Languages,
    title: 'Multilíngue nativo',
    desc: 'Gere em português, inglês, espanhol, japonês e mais 12 idiomas — com a mesma qualidade técnica.',
    accent: 'from-pink-400 to-rose-500',
  },
];

function BrainIcon(props: any) {
  return <Sparkles {...props} />;
}

export default function Solution() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.solution-item',
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          delay: anime.stagger(120),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Soft gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f0f4ff]/40 to-white" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(83,58,253,0.3) 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd] border border-[#533afd]/10">
            <Sparkles className="h-3 w-3" />
            A solução
          </span>
          <h2 className="mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Uma IA que escreve como
            <span className="shimmer-text font-medium"> seu engenheiro sênior</span>
          </h2>
          <p className="mt-5 text-lg text-ink-secondary font-light">
            Conecte o repositório. A IA analisa, entende e gera documentação
            profissional, atualizada e pronta para produção — automaticamente.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="solution-item group relative rounded-3xl bg-white border border-hairline p-8 hover:shadow-2xl hover:shadow-[#533afd]/10 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              style={{ opacity: 0 }}
            >
              <div className={`absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${p.accent} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              <div className="relative">
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.accent} shadow-lg mb-5`}>
                  <p.icon className="h-7 w-7 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-light text-ink mb-3">{p.title}</h3>
                <p className="text-base text-ink-secondary leading-relaxed font-light">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Rocket, label: 'Tempo médio de geração', value: '28s' },
            { icon: Code2, label: 'Linguagens suportadas', value: '24' },
            { icon: FileCheck, label: 'Precisão da IA', value: '99.2%' },
            { icon: Layers, label: 'Templates premium', value: '180+' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto h-5 w-5 text-[#533afd] mb-2" />
              <p className="text-3xl font-light text-ink font-tnum">{s.value}</p>
              <p className="text-xs text-ink-mute mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
