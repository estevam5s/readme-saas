'use client';

import { useEffect, useRef } from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { TrendingUp, FileText, Zap, Users } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

const weeklyData = [
  { day: 'Seg', readmes: 12, tokens: 2400 },
  { day: 'Ter', readmes: 19, tokens: 3100 },
  { day: 'Qua', readmes: 15, tokens: 2800 },
  { day: 'Qui', readmes: 24, tokens: 4200 },
  { day: 'Sex', readmes: 31, tokens: 5100 },
  { day: 'Sáb', readmes: 8, tokens: 1400 },
  { day: 'Dom', readmes: 5, tokens: 900 },
];

const monthlyData = [
  { m: 'Jan', v: 120 }, { m: 'Fev', v: 145 }, { m: 'Mar', v: 180 },
  { m: 'Abr', v: 210 }, { m: 'Mai', v: 247 }, { m: 'Jun', v: 289 },
  { m: 'Jul', v: 312 },
];

const usageData = [
  { t: 'API REST', count: 89, pct: 36 },
  { t: 'Biblioteca', count: 67, pct: 27 },
  { t: 'Microsserviço', count: 45, pct: 18 },
  { t: 'SDK', count: 28, pct: 11 },
  { t: 'Infra', count: 18, pct: 8 },
];

export default function AnalyticsPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.chart-card',
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 700,
          delay: anime.stagger(100),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Métricas de uso e desempenho da IA" />

      <div ref={ref} className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total READMEs', value: '247', change: '+12%', icon: FileText, color: 'text-[#533afd] bg-[#533afd]/10' },
            { label: 'Tokens IA', value: '1.2M', change: '+18%', icon: Zap, color: 'text-amber-600 bg-amber-50' },
            { label: 'Membros ativos', value: '5', change: '+1', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Precisão', value: '99.2%', change: '+0.3%', icon: TrendingUp, color: 'text-pink-600 bg-pink-50' },
          ].map((k) => (
            <div key={k.label} className="chart-card bg-white rounded-2xl border border-slate-200/70 p-5" style={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${k.color}`}>
                  <k.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{k.change}</span>
              </div>
              <p className="text-2xl font-medium text-slate-900 font-tnum">{k.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="chart-card bg-white rounded-2xl border border-slate-200/70 p-5" style={{ opacity: 0 }}>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">READMEs por dia</h3>
            <p className="text-xs text-slate-400 mb-4">Últimos 7 dias</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#533afd" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#533afd" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Area type="monotone" dataKey="readmes" stroke="#533afd" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card bg-white rounded-2xl border border-slate-200/70 p-5" style={{ opacity: 0 }}>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Tokens consumidos</h3>
            <p className="text-xs text-slate-400 mb-4">Últimos 7 dias</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Line type="monotone" dataKey="tokens" stroke="#ea2261" strokeWidth={2} dot={{ fill: '#ea2261', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="chart-card bg-white rounded-2xl border border-slate-200/70 p-5" style={{ opacity: 0 }}>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Crescimento mensal</h3>
            <p className="text-xs text-slate-400 mb-4">READMEs gerados por mês</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="m" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="v" fill="#533afd" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card bg-white rounded-2xl border border-slate-200/70 p-5" style={{ opacity: 0 }}>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Por tipo de projeto</h3>
            <p className="text-xs text-slate-400 mb-4">Distribuição de READMEs</p>
            <div className="space-y-3">
              {usageData.map((u) => (
                <div key={u.t}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600">{u.t}</span>
                    <span className="text-slate-400">{u.count} ({u.pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#533afd] to-[#665efd] transition-all duration-700"
                      style={{ width: `${u.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
