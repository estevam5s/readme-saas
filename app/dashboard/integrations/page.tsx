'use client';

import { useEffect, useRef } from 'react';
import {
  Github, Gitlab, Box, Code2, Container, Cloud,
  GitBranch, Workflow, Plug, Check, Plus,
} from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

const integrations = [
  { name: 'GitHub', icon: Github, desc: 'Sync de repositórios e PRs', connected: true, color: 'text-slate-900' },
  { name: 'GitLab', icon: Gitlab, desc: 'CI/CD e repositórios', connected: true, color: 'text-orange-500' },
  { name: 'Bitbucket', icon: Box, desc: 'Repositórios privados', connected: false, color: 'text-blue-500' },
  { name: 'VS Code', icon: Code2, desc: 'Extensão para editor', connected: true, color: 'text-blue-600' },
  { name: 'Docker', icon: Container, desc: 'Docs de containers', connected: false, color: 'text-cyan-600' },
  { name: 'AWS', icon: Cloud, desc: 'Cloud provider', connected: false, color: 'text-amber-600' },
  { name: 'Vercel', icon: GitBranch, desc: 'Deploy automático', connected: true, color: 'text-slate-900' },
  { name: 'GitHub Actions', icon: Workflow, desc: 'CI/CD pipeline', connected: true, color: 'text-slate-900' },
];

export default function IntegrationsPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.int-card',
          opacity: [0, 1],
          translateY: [20, 0],
          scale: [0.96, 1],
          duration: 600,
          delay: anime.stagger(70),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <PageHeader title="Integrações" subtitle="Conecte suas ferramentas ao ReadmeGen">
        <button className="inline-flex items-center gap-1.5 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition">
          <Plus className="h-4 w-4" /> Solicitar integração
        </button>
      </PageHeader>

      <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((it) => (
          <div
            key={it.name}
            className="int-card group bg-white rounded-2xl border border-slate-200/70 p-5 hover:shadow-xl hover:shadow-[#533afd]/5 hover:-translate-y-1 transition-all"
            style={{ opacity: 0 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-11 w-11 rounded-xl bg-slate-100 group-hover:bg-[#533afd]/10 flex items-center justify-center transition">
                <it.icon className={`h-5 w-5 ${it.color}`} strokeWidth={1.5} />
              </div>
              {it.connected ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  <Check className="h-3 w-3" /> Conectado
                </span>
              ) : (
                <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                  Disponível
                </span>
              )}
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">{it.name}</h3>
            <p className="text-xs text-slate-500 mb-4">{it.desc}</p>
            <button className={`w-full py-2 rounded-lg text-xs font-semibold transition ${
              it.connected
                ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                : 'bg-[#533afd] text-white hover:bg-[#4434d4]'
            }`}>
              {it.connected ? 'Configurar' : 'Conectar'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
