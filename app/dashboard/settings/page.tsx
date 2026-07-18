'use client';

import { useEffect, useRef, useState } from 'react';
import { User, Bell, Shield, Globe, Palette, Check } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

const tabs = [
  { id: 'profile', label: 'Perfil', icon: User },
  { id: 'notifications', label: 'Notificações', icon: Bell },
  { id: 'security', label: 'Segurança', icon: Shield },
  { id: 'appearance', label: 'Aparência', icon: Palette },
  { id: 'language', label: 'Idioma', icon: Globe },
];

export default function SettingsPage() {
  const [active, setActive] = useState('profile');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.settings-reveal',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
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
    <div>
      <PageHeader title="Configurações" subtitle="Gerencie sua conta e preferências" />

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
        {/* Tabs */}
        <div className="settings-reveal bg-white rounded-2xl border border-slate-200/70 p-2 h-fit" style={{ opacity: 0 }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition ${
                active === t.id
                  ? 'bg-[#533afd]/10 text-[#533afd] font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <t.icon className="h-4 w-4" strokeWidth={1.5} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="settings-reveal bg-white rounded-2xl border border-slate-200/70 p-6" style={{ opacity: 0 }}>
          {active === 'profile' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900">Perfil</h2>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#91bbfd] to-[#533afd] flex items-center justify-center text-white text-xl font-semibold">
                  UC
                </div>
                <button className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-medium text-slate-700 transition">
                  Trocar avatar
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Nome</label>
                  <input defaultValue="Usuario" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Email</label>
                  <input defaultValue="usuario@usuario.com" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Empresa</label>
                  <input defaultValue="ReadmeGen Inc." className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Cargo</label>
                  <input defaultValue="Tech Lead" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition" />
                </div>
              </div>
              <button className="inline-flex items-center gap-1.5 bg-[#533afd] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#4434d4] transition">
                <Check className="h-4 w-4" /> Salvar alterações
              </button>
            </div>
          )}

          {active === 'notifications' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900">Notificações</h2>
              {[
                { label: 'README gerado', desc: 'Quando a IA termina uma geração', on: true },
                { label: 'Comentários', desc: 'Quando alguém comenta em um README', on: true },
                { label: 'Revisões', desc: 'Quando uma revisão é solicitada', on: false },
                { label: 'Resumo semanal', desc: 'Relatório de uso toda segunda-feira', on: true },
                { label: 'Atualizações do produto', desc: 'Novidades e changelog', on: false },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{n.label}</p>
                    <p className="text-xs text-slate-500">{n.desc}</p>
                  </div>
                  <button className={`relative h-6 w-11 rounded-full transition ${n.on ? 'bg-[#533afd]' : 'bg-slate-200'}`}>
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${n.on ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {active === 'security' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900">Segurança</h2>
              <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4 flex items-center gap-3">
                <Shield className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-emerald-700">2FA ativo</p>
                  <p className="text-xs text-emerald-600">Autenticação em dois fatores habilitada</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">Senha atual</label>
                <input type="password" defaultValue="usuario123" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">Nova senha</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition" />
              </div>
              <button className="bg-[#533afd] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#4434d4] transition">
                Atualizar senha
              </button>
            </div>
          )}

          {active === 'appearance' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900">Aparência</h2>
              <div>
                <p className="text-sm font-medium text-slate-900 mb-3">Tema</p>
                <div className="grid grid-cols-3 gap-3">
                  {['Claro', 'Escuro', 'Sistema'].map((t, i) => (
                    <button key={t} className={`rounded-xl border p-4 text-sm transition ${i === 0 ? 'border-[#533afd] bg-[#533afd]/5 text-[#533afd] font-medium' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 mb-3">Densidade</p>
                <div className="grid grid-cols-2 gap-3">
                  {['Confortável', 'Compacto'].map((d, i) => (
                    <button key={d} className={`rounded-xl border p-4 text-sm transition ${i === 0 ? 'border-[#533afd] bg-[#533afd]/5 text-[#533afd] font-medium' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === 'language' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-900">Idioma</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Português (BR)', 'English (US)', 'Español', 'Français', 'Deutsch', '日本語'].map((l, i) => (
                  <button key={l} className={`rounded-xl border p-4 text-sm transition ${i === 0 ? 'border-[#533afd] bg-[#533afd]/5 text-[#533afd] font-medium' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
