'use client';

import { useEffect, useRef } from 'react';
import { Clock, FileX, BrainCircuit, RefreshCw, GitMerge, AlertTriangle } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const problems = [
  {
    icon: Clock,
    title: 'Horas perdidas em manual',
    desc: 'Equipes gastam em média 6 horas por semana escrevendo e atualizando documentação que envelhece em dias.',
    metric: '6h/semana',
  },
  {
    icon: FileX,
    title: 'READMEs desatualizados',
    desc: '68% dos repositórios open source possuem READMEs incompletos ou desatualizados já no segundo commit.',
    metric: '68%',
  },
  {
    icon: BrainCircuit,
    title: 'Contexto espalhado',
    desc: 'A informação vive em Slack, Notion, planilhas e cabeças — nunca onde o desenvolvedor precisa.',
    metric: '4+ fontes',
  },
  {
    icon: RefreshCw,
    title: 'Sincronização impossível',
    desc: 'Cada PR altera a API, mas a documentação só é atualizada quando alguém lembra — quase nunca.',
    metric: 'Nunca',
  },
  {
    icon: GitMerge,
    title: 'Onboarding lento',
    desc: 'Novos engenheiros levam semanas para entender um projeto porque a documentação não existe.',
    metric: '3+ semanas',
  },
  {
    icon: AlertTriangle,
    title: 'Padrões inconsistentes',
    desc: 'Cada time escreve de um jeito. O resultado parece um Frankenstein de templates diferentes.',
    metric: '0 padrão',
  },
];

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.problem-card',
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 700,
          delay: anime.stagger(100),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-pill bg-red-50 px-3 py-1 text-xs font-medium text-red-600 border border-red-100">
            <AlertTriangle className="h-3 w-3" />
            O problema
          </span>
          <h2 className="mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Documentação manual é
            <span className="text-red-500"> um imposto invisível</span>
          </h2>
          <p className="mt-5 text-lg text-ink-secondary font-light">
            Todo time paga esse custo todos os dias — em tempo, em retrabalho,
            em onboarding lento e em bugs causados por mal-entendidos.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p) => (
            <div
              key={p.title}
              className="problem-card group relative rounded-2xl bg-white border border-hairline p-6 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300"
              style={{ opacity: 0 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="h-11 w-11 rounded-xl bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                  <p.icon className="h-5 w-5 text-red-500" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-mono-code text-red-400 font-medium">
                  {p.metric}
                </span>
              </div>
              <h3 className="text-lg font-medium text-ink mb-2">{p.title}</h3>
              <p className="text-sm text-ink-mute leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
