'use client';

import { useEffect, useRef } from 'react';
import { GitBranch, Brain, FileText, Rocket } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const steps = [
  {
    n: '01',
    icon: GitBranch,
    title: 'Conecte seu projeto',
    desc: 'Autentique com GitHub, GitLab ou Bitbucket. Selecione o repositório — público ou privado — em um clique.',
    accent: 'from-[#533afd] to-[#4434d4]',
  },
  {
    n: '02',
    icon: Brain,
    title: 'A IA analisa o código',
    desc: 'A IA lê cada arquivo, mapeia dependências, identifica padrões e entende a arquitetura do seu projeto.',
    accent: 'from-pink-500 to-rose-500',
  },
  {
    n: '03',
    icon: FileText,
    title: 'A documentação é gerada',
    desc: 'Em segundos, um README completo e profissional é produzido — com seções, exemplos, badges e diagramas.',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    n: '04',
    icon: Rocket,
    title: 'Revise, personalize e publique',
    desc: 'Edite no editor visual, ajuste o tom, escolha templates e publique direto no repositório ou como site.',
    accent: 'from-amber-500 to-orange-500',
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.timeline-item',
          opacity: [0, 1],
          translateX: [-30, 0],
          duration: 800,
          delay: anime.stagger(200),
          easing: 'easeOutCubic',
        });
        anime({
          targets: '.timeline-line',
          scaleY: [0, 1],
          duration: 1600,
          easing: 'easeInOutQuart',
        });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="relative py-24 lg:py-32 bg-canvas-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-20">
          <span className="inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <Rocket className="h-3 w-3" />
            Como funciona
          </span>
          <h2 className="mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Quatro passos.
            <span className="shimmer-text font-medium"> Zero fricção.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-secondary font-light">
            Do repositório ao README publicado em menos de um minuto.
          </p>
        </div>

        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div
            className="timeline-line absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#533afd] via-pink-500 to-amber-500 origin-top hidden md:block"
            style={{ transform: 'scaleY(0)' }}
          />

          <div className="space-y-12 lg:space-y-20">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`timeline-item relative flex flex-col md:flex-row items-start gap-6 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
                style={{ opacity: 0 }}
              >
                <div className="flex-1 md:px-8">
                  <div className={`rounded-3xl bg-white border border-hairline p-8 shadow-sm hover:shadow-xl hover:shadow-[#533afd]/5 transition-all duration-300 ${
                    i % 2 === 1 ? 'md:text-right' : ''
                  }`}>
                    <div className={`flex items-center gap-3 mb-4 ${i % 2 === 1 ? 'md:justify-end' : ''}`}>
                      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.accent} shadow-lg`}>
                        <s.icon className="h-6 w-6 text-white" strokeWidth={1.5} />
                      </div>
                      <span className="text-4xl font-light text-ink-mute/30 font-tnum">{s.n}</span>
                    </div>
                    <h3 className="text-2xl font-light text-ink mb-3">{s.title}</h3>
                    <p className="text-base text-ink-secondary leading-relaxed font-light">{s.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-8 lg:left-1/2 top-8 -translate-x-1/2 hidden md:block">
                  <div className={`h-5 w-5 rounded-full bg-gradient-to-br ${s.accent} ring-4 ring-white shadow-lg`} />
                </div>

                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
