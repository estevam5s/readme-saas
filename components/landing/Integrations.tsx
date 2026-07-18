'use client';

import { useEffect, useRef } from 'react';
import { Github, Gitlab, Box, Code2, Container, FileJson, Send, Triangle, Cloud, GitBranch, Workflow, Plug, FileCode2 } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const integrations = [
  { name: 'GitHub', icon: Github, color: 'text-ink' },
  { name: 'GitLab', icon: Gitlab, color: 'text-orange-500' },
  { name: 'Bitbucket', icon: Box, color: 'text-blue-500' },
  { name: 'VS Code', icon: Code2, color: 'text-blue-600' },
  { name: 'Docker', icon: Container, color: 'text-cyan-600' },
  { name: 'OpenAPI', icon: FileJson, color: 'text-emerald-600' },
  { name: 'Swagger', icon: FileCode2, color: 'text-green-600' },
  { name: 'Postman', icon: Send, color: 'text-orange-600' },
  { name: 'Vercel', icon: Triangle, color: 'text-ink' },
  { name: 'Netlify', icon: Cloud, color: 'text-teal-500' },
  { name: 'AWS', icon: Cloud, color: 'text-amber-600' },
  { name: 'GCP', icon: Cloud, color: 'text-blue-500' },
  { name: 'Azure', icon: Cloud, color: 'text-sky-600' },
  { name: 'GitHub Actions', icon: Workflow, color: 'text-ink' },
  { name: 'GitLab CI', icon: GitBranch, color: 'text-orange-500' },
  { name: 'CircleCI', icon: Workflow, color: 'text-emerald-600' },
];

export default function Integrations() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.integ-card',
          opacity: [0, 1],
          scale: [0.9, 1],
          duration: 600,
          delay: anime.stagger(50),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="integracoes" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <Plug className="h-3 w-3" />
            Integrações
          </span>
          <h2 className="mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Conecta com
            <span className="shimmer-text font-medium"> tudo que você já usa</span>
          </h2>
          <p className="mt-5 text-lg text-ink-secondary font-light">
            Git, CI/CD, cloud, containers e especificações — a IA se encaixa no seu fluxo.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {integrations.map((it) => (
            <div
              key={it.name}
              className="integ-card group flex items-center gap-3 rounded-2xl bg-white border border-hairline p-5 hover:border-[#533afd]/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              style={{ opacity: 0 }}
            >
              <div className="h-10 w-10 rounded-xl bg-canvas-soft flex items-center justify-center group-hover:bg-[#533afd]/10 transition-colors">
                <it.icon className={`h-5 w-5 ${it.color}`} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{it.name}</p>
                <p className="text-[10px] text-ink-mute">nativo</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink-mute">
          E mais 40+ integrações via API e webhooks.
        </p>
      </div>
    </section>
  );
}
