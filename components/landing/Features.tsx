'use client';

import { useEffect, useRef } from 'react';
import {
  Sparkles, Zap, GitBranch, Languages, Shield, Rocket,
  Code2, FileCheck, Layers, Brain, RefreshCw, Search,
  BookOpen, Boxes, Container, Cloud, Workflow,
  Wand2, GitMerge, Eye, Terminal, Cpu, FileText,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const features = [
  { icon: Brain, title: 'Análise semântica do código', desc: 'A IA mapeia arquitetura, dependências e fluxos antes de escrever.', accent: 'text-[#533afd] bg-[#533afd]/10' },
  { icon: Wand2, title: 'Geração automática de README', desc: 'README.md profissional em segundos, com badges, badges, badges.', accent: 'text-pink-500 bg-pink-50' },
  { icon: FileText, title: 'Documentação de API', desc: 'OpenAPI, endpoints, exemplos curl e SDKs gerados automaticamente.', accent: 'text-emerald-600 bg-emerald-50' },
  { icon: GitBranch, title: 'Sync contínuo com Git', desc: 'A cada PR a documentação é reavaliada e atualizada.', accent: 'text-amber-600 bg-amber-50' },
  { icon: Languages, title: '16 idiomas suportados', desc: 'Português, inglês, espanhol, japonês e mais — mesma qualidade.', accent: 'text-blue-600 bg-blue-50' },
  { icon: Boxes, title: 'Suporte a monorepos', desc: 'Turborepo, Nx, Lerna — cada pacote com sua própria documentação.', accent: 'text-purple-600 bg-purple-50' },
  { icon: Container, title: 'Docker & Kubernetes', desc: 'Gera docs de infraestrutura, Helm charts e manifests.', accent: 'text-cyan-600 bg-cyan-50' },
  { icon: Cloud, title: 'Cloud providers', desc: 'AWS, GCP, Azure — documentação de infra como código.', accent: 'text-indigo-600 bg-indigo-50' },
  { icon: Workflow, title: 'CI/CD integrado', desc: 'GitHub Actions, GitLab CI, CircleCI — docs no pipeline.', accent: 'text-rose-600 bg-rose-50' },
  { icon: Search, title: 'Busca semântica', desc: 'Encontre qualquer seção da documentação por intenção.', accent: 'text-teal-600 bg-teal-50' },
  { icon: Shield, title: 'Modo enterprise', desc: 'SSO, SAML, audit logs, retenção e residência de dados.', accent: 'text-slate-700 bg-slate-100' },
  { icon: Eye, title: 'Preview em tempo real', desc: 'Veja o markdown renderizado enquanto a IA escreve.', accent: 'text-orange-600 bg-orange-50' },
  { icon: Code2, title: 'Snippets executáveis', desc: 'Exemplos de código testados, não inventados.', accent: 'text-green-600 bg-green-50' },
  { icon: RefreshCw, title: 'Versionamento de docs', desc: 'Cada versão do README preservada e comparável.', accent: 'text-violet-600 bg-violet-50' },
  { icon: BookOpen, title: 'Templates premium', desc: '180+ templates para cada tipo de projeto.', accent: 'text-fuchsia-600 bg-fuchsia-50' },
  { icon: Terminal, title: 'CLI dedicada', desc: 'Gere documentação direto do terminal com um comando.', accent: 'text-sky-600 bg-sky-50' },
  { icon: Cpu, title: 'Modelos especializados', desc: 'IA treinada em milhões de repositórios open source.', accent: 'text-red-600 bg-red-50' },
  { icon: GitMerge, title: 'Colaboração em equipe', desc: 'Comentários, revisões e aprovações dentro da plataforma.', accent: 'text-lime-600 bg-lime-50' },
];

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.feature-card',
          opacity: [0, 1],
          translateY: [24, 0],
          scale: [0.97, 1],
          duration: 700,
          delay: anime.stagger(60),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="recursos" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <Sparkles className="h-3 w-3" />
            Recursos
          </span>
          <h2 className="mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Tudo que você precisa para
            <span className="shimmer-text font-medium"> nunca mais escrever README</span>
          </h2>
          <p className="mt-5 text-lg text-ink-secondary font-light">
            18 funcionalidades pensadas para cobrir todo o ciclo de vida
            da documentação do seu projeto.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="feature-card group relative rounded-2xl bg-white border border-hairline p-5 hover:shadow-xl hover:shadow-[#533afd]/5 hover:-translate-y-1 hover:border-[#533afd]/20 transition-all duration-300"
              style={{ opacity: 0 }}
            >
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${f.accent} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-medium text-ink mb-1.5">{f.title}</h3>
              <p className="text-sm text-ink-mute leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
