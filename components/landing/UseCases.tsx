'use client';

import { useEffect, useRef } from 'react';
import {
  Server, Github, Building2, Code2, Boxes, Cpu,
  Users, Cloud, Database, Smartphone, Layers,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const useCases = [
  { icon: Server, title: 'APIs REST & GraphQL', desc: 'Documentação de endpoints, schemas e exemplos de requisição.', tag: 'Backend' },
  { icon: Github, title: 'Open Source', desc: 'READMEs que atraem contributors e explicam o projeto em segundos.', tag: 'Comunidade' },
  { icon: Building2, title: 'SaaS', desc: 'Docs de produto, onboarding técnico e guias de integração.', tag: 'Produto' },
  { icon: Code2, title: 'Bibliotecas & SDKs', desc: 'Referência de API, exemplos de uso e guias de migração.', tag: 'DX' },
  { icon: Boxes, title: 'Monorepos', desc: 'Cada pacote com sua própria documentação sincronizada.', tag: 'Arquitetura' },
  { icon: Users, title: 'Equipes', desc: 'Padrão único de documentação entre squads e chapters.', tag: 'Colaboração' },
  { icon: Cloud, title: 'DevOps', desc: 'Docs de infraestrutura, pipelines e runbooks automáticos.', tag: 'Infra' },
  { icon: Cpu, title: 'Microsserviços', desc: 'Mapeamento de serviços, contratos e dependências.', tag: 'Distribuído' },
  { icon: Database, title: 'Backend', desc: 'Modelagem de dados, migrations e contratos de serviço.', tag: 'Server' },
  { icon: Smartphone, title: 'Mobile', desc: 'Docs de SDKs, deep links, integrações nativas.', tag: 'iOS/Android' },
  { icon: Layers, title: 'Frontend', desc: 'Design systems, componentes e guias de consumo.', tag: 'UI' },
  { icon: Boxes, title: 'Freelancers', desc: 'Entregue projetos com documentação profissional inclusa.', tag: 'Indie' },
];

export default function UseCases() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.usecase-card',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
          delay: anime.stagger(70),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <Layers className="h-3 w-3" />
            Casos de uso
          </span>
          <h2 className="mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Feito para
            <span className="shimmer-text font-medium"> qualquer tipo de projeto</span>
          </h2>
          <p className="mt-5 text-lg text-ink-secondary font-light">
            De uma API simples a um monorepo enterprise — a IA se adapta ao seu contexto.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {useCases.map((u) => (
            <div
              key={u.title}
              className="usecase-card group relative rounded-2xl bg-gradient-to-br from-white to-canvas-soft/50 border border-hairline p-5 hover:border-[#533afd]/30 hover:shadow-lg transition-all duration-300"
              style={{ opacity: 0 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="h-10 w-10 rounded-xl bg-white border border-hairline flex items-center justify-center group-hover:bg-[#533afd] group-hover:border-[#533afd] transition-colors">
                  <u.icon className="h-5 w-5 text-ink-mute group-hover:text-white transition-colors" strokeWidth={1.5} />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-ink-mute bg-canvas-soft rounded-pill px-2 py-0.5">
                  {u.tag}
                </span>
              </div>
              <h3 className="text-base font-medium text-ink mb-1.5">{u.title}</h3>
              <p className="text-sm text-ink-mute leading-relaxed">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
