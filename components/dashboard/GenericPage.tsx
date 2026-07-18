'use client';

import { useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, Plus, Search } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function GenericDashboardPage({
  title,
  subtitle,
  items,
  cta = 'Novo',
}: {
  title: string;
  subtitle: string;
  items: { name: string; desc: string; meta: string; status?: string }[];
  cta?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.gen-card',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
          delay: anime.stagger(60),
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
      <PageHeader title={title} subtitle={subtitle}>
        <button className="inline-flex items-center gap-1.5 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition">
          {cta === 'Novo' ? <Plus className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
          {cta}
        </button>
      </PageHeader>

      <div className="mb-4 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          placeholder={`Buscar em ${title.toLowerCase()}...`}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/10 outline-none transition"
        />
      </div>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="gen-card group bg-white rounded-2xl border border-slate-200/70 p-5 hover:shadow-xl hover:shadow-[#533afd]/5 hover:-translate-y-1 hover:border-[#533afd]/20 transition-all cursor-pointer"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 truncate">{item.name}</h3>
              {item.status && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  item.status === 'Ativo' || item.status === 'Aprovado'
                    ? 'bg-emerald-50 text-emerald-600'
                    : item.status === 'Pendente' || item.status === 'Revisão'
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {item.status}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{item.desc}</p>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="text-[10px] text-slate-400">{item.meta}</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-[#533afd] group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
