'use client';

import { useEffect, useRef } from 'react';
import { Plus, FileText, GitBranch, MoreHorizontal, Star } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

const projects = [
  { name: 'neural-api', desc: 'Plataforma de inferência em tempo real para LLMs', type: 'API REST', language: 'TypeScript', lastGen: '2 min atrás', readmes: 14, status: 'Ativo' },
  { name: 'web-ui-kit', desc: 'Biblioteca de componentes React acessíveis', type: 'Biblioteca', language: 'TypeScript', lastGen: '1h atrás', readmes: 9, status: 'Ativo' },
  { name: 'microservice-orders', desc: 'Microsserviço de pedidos com BullMQ', type: 'Microsserviço', language: 'Node.js', lastGen: 'agora', readmes: 7, status: 'Gerando' },
  { name: 'mobile-sdk', desc: 'SDK iOS/Android para integração nativa', type: 'SDK Mobile', language: 'Swift', lastGen: '3h atrás', readmes: 11, status: 'Ativo' },
  { name: 'infra-terraform', desc: 'Infraestrutura como código para AWS', type: 'Infra', language: 'HCL', lastGen: '5h atrás', readmes: 6, status: 'Revisão' },
  { name: 'data-pipeline', desc: 'Pipeline ETL com Apache Airflow', type: 'Pipeline', language: 'Python', lastGen: '1d atrás', readmes: 8, status: 'Ativo' },
  { name: 'auth-service', desc: 'Serviço de autenticação OAuth2', type: 'Microsserviço', language: 'Go', lastGen: '2d atrás', readmes: 5, status: 'Ativo' },
  { name: 'design-system', desc: 'Design system multiplataforma', type: 'Design System', language: 'TypeScript', lastGen: '3d atrás', readmes: 12, status: 'Ativo' },
];

const langColors: Record<string, string> = {
  TypeScript: 'bg-blue-100 text-blue-700',
  'Node.js': 'bg-green-100 text-green-700',
  Swift: 'bg-orange-100 text-orange-700',
  HCL: 'bg-purple-100 text-purple-700',
  Python: 'bg-yellow-100 text-yellow-700',
  Go: 'bg-cyan-100 text-cyan-700',
};

export default function ProjectsPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.proj-card',
          opacity: [0, 1],
          translateY: [24, 0],
          scale: [0.97, 1],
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
      <PageHeader title="Projetos" subtitle="12 repositórios conectados · 87 READMEs gerados">
        <button className="inline-flex items-center gap-1.5 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition">
          <Plus className="h-4 w-4" /> Conectar repositório
        </button>
      </PageHeader>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {projects.map((p) => (
          <div
            key={p.name}
            className="proj-card group bg-white rounded-2xl border border-slate-200/70 p-5 hover:shadow-xl hover:shadow-[#533afd]/5 hover:-translate-y-1 hover:border-[#533afd]/20 transition-all cursor-pointer"
            style={{ opacity: 0 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="h-10 w-10 rounded-xl bg-slate-100 group-hover:bg-[#533afd]/10 flex items-center justify-center transition">
                <FileText className="h-5 w-5 text-slate-500 group-hover:text-[#533afd]" />
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-600">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1 truncate">{p.name}</h3>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">{p.desc}</p>
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${langColors[p.language] || 'bg-slate-100 text-slate-600'}`}>
                {p.language}
              </span>
              <span className="text-[10px] text-slate-400">{p.type}</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="flex items-center gap-1 text-[10px] text-slate-400">
                <GitBranch className="h-3 w-3" /> main
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                p.status === 'Ativo' ? 'bg-emerald-50 text-emerald-600' :
                p.status === 'Gerando' ? 'bg-blue-50 text-blue-600' :
                'bg-amber-50 text-amber-600'
              }`}>
                {p.status}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">{p.lastGen} · {p.readmes} READMEs</p>
          </div>
        ))}
      </div>
    </div>
  );
}
