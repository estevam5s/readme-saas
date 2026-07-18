'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Sparkles, FileText, Clock, TrendingUp, Zap, GitBranch,
  CheckCircle2, ArrowRight, Plus, Star, Activity, Users,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';
import Link from 'next/link';

const stats = [
  { label: 'READMEs gerados', value: 247, change: '+12%', icon: FileText, color: 'from-[#533afd] to-[#2e2b8c]' },
  { label: 'Tempo médio', value: '28s', change: '-3s', icon: Clock, color: 'from-pink-500 to-rose-500' },
  { label: 'Projetos ativos', value: 12, change: '+2', icon: GitBranch, color: 'from-emerald-500 to-teal-500' },
  { label: 'Tokens IA usados', value: '1.2M', change: '+18%', icon: Zap, color: 'from-amber-500 to-orange-500' },
];

const recentReadmes = [
  { name: 'neural-api', type: 'API REST', status: 'Pronto', time: '2 min atrás', sections: 14 },
  { name: 'web-ui-kit', type: 'Biblioteca', status: 'Pronto', time: '1h atrás', sections: 9 },
  { name: 'microservice-orders', type: 'Microsserviço', status: 'Gerando', time: 'agora', sections: 7 },
  { name: 'mobile-sdk', type: 'SDK Mobile', status: 'Pronto', time: '3h atrás', sections: 11 },
  { name: 'infra-terraform', type: 'Infra', status: 'Revisão', time: '5h atrás', sections: 6 },
];

const activity = [
  { user: 'Ana Reis', action: 'gerou README para', target: 'neural-api', time: '2 min', color: 'from-pink-500 to-rose-500' },
  { user: 'Tomás Lira', action: 'aprovou documentação de', target: 'web-ui-kit', time: '18 min', color: 'from-emerald-500 to-teal-500' },
  { user: 'James Park', action: 'comentou em', target: 'mobile-sdk', time: '1h', color: 'from-amber-500 to-orange-500' },
  { user: 'Marina Costa', action: 'conectou repositório', target: 'microservice-orders', time: '2h', color: 'from-[#533afd] to-[#2e2b8c]' },
  { user: 'Sophie Laurent', action: 'publicou', target: 'infra-terraform', time: '3h', color: 'from-cyan-500 to-blue-500' },
];

function Counter({ value, suffix = '', start }: { value: number; suffix?: string; start: boolean }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1800;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return <span>{display.toLocaleString('en-US')}{suffix}</span>;
}

export default function DashboardPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [animateCounters, setAnimateCounters] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        setAnimateCounters(true);
        const anime = await getAnime();
        anime({
          targets: '.dash-card',
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 700,
          delay: anime.stagger(80),
          easing: 'easeOutCubic',
        });
        anime({
          targets: '.dash-row',
          opacity: [0, 1],
          translateX: [-16, 0],
          duration: 500,
          delay: anime.stagger(50, { start: 300 }),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-6">
      {/* Header */}
      <div className="dash-card flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ opacity: 0 }}>
        <div>
          <h1 className="text-2xl lg:text-3xl font-medium tracking-tight text-slate-900">
            Olá, Usuario 👋
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Aqui está o resumo da sua documentação hoje.
          </p>
        </div>
        <Link
          href="/dashboard/generate"
          className="group inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#533afd]/20 hover:-translate-y-0.5 transition w-fit"
        >
          <Sparkles className="h-4 w-4" />
          Gerar novo README
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="dash-card group bg-white rounded-2xl border border-slate-200/70 p-5 hover:shadow-xl hover:shadow-[#533afd]/5 hover:-translate-y-1 transition-all"
            style={{ opacity: 0 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <s.icon className="h-5 w-5 text-white" strokeWidth={1.5} />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {s.change}
              </span>
            </div>
            <p className="text-3xl font-medium tracking-tight text-slate-900 font-tnum">
              {typeof s.value === 'number' ? <Counter value={s.value} start={animateCounters} /> : s.value}
            </p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent READMEs */}
        <div className="dash-card lg:col-span-2 bg-white rounded-2xl border border-slate-200/70 overflow-hidden" style={{ opacity: 0 }}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-900">READMEs recentes</h2>
            <Link href="/dashboard/history" className="text-xs text-[#533afd] font-medium hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentReadmes.map((r) => (
              <div key={r.name} className="dash-row group flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/50 transition" style={{ opacity: 0 }}>
                <div className="h-9 w-9 rounded-lg bg-slate-100 group-hover:bg-[#533afd]/10 flex items-center justify-center transition">
                  <FileText className="h-4 w-4 text-slate-500 group-hover:text-[#533afd]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.type} · {r.sections} seções</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                  r.status === 'Pronto' ? 'bg-emerald-50 text-emerald-600' :
                  r.status === 'Gerando' ? 'bg-blue-50 text-blue-600' :
                  'bg-amber-50 text-amber-600'
                }`}>
                  {r.status === 'Gerando' && <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500 mr-1 animate-pulse" />}
                  {r.status}
                </span>
                <span className="text-xs text-slate-400 hidden sm:block w-20 text-right">{r.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="dash-card bg-white rounded-2xl border border-slate-200/70 overflow-hidden" style={{ opacity: 0 }}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-900">Atividade</h2>
            <Activity className="h-4 w-4 text-slate-400" />
          </div>
          <div className="p-5 space-y-4">
            {activity.map((a, i) => (
              <div key={i} className="dash-row flex items-start gap-3" style={{ opacity: 0 }}>
                <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${a.color} flex items-center justify-center text-white text-[10px] font-semibold shrink-0`}>
                  {a.user.split(' ').map(n => n[0]).join('').slice(0,2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-medium text-slate-900">{a.user}</span> {a.action}{' '}
                    <span className="font-medium text-[#533afd]">{a.target}</span>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{a.time} atrás</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="dash-card grid grid-cols-2 lg:grid-cols-4 gap-4" style={{ opacity: 0 }}>
        {[
          { icon: Sparkles, label: 'Gerar README', desc: 'IA cria do zero', href: '/dashboard/generate', color: 'from-[#533afd] to-[#2e2b8c]' },
          { icon: GitBranch, label: 'Conectar repo', desc: 'GitHub, GitLab...', href: '/dashboard/repos', color: 'from-pink-500 to-rose-500' },
          { icon: Star, label: 'Templates', desc: '180+ premium', href: '/dashboard/templates', color: 'from-amber-500 to-orange-500' },
          { icon: Users, label: 'Convidar equipe', desc: 'Colabore junto', href: '/dashboard/team', color: 'from-emerald-500 to-teal-500' },
        ].map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="dash-card group bg-white rounded-2xl border border-slate-200/70 p-5 hover:shadow-lg hover:-translate-y-1 transition-all"
            style={{ opacity: 0 }}
          >
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center shadow mb-3 group-hover:scale-110 transition-transform`}>
              <a.icon className="h-5 w-5 text-white" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-semibold text-slate-900">{a.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{a.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
