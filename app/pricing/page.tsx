'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Sparkles, ArrowRight, Zap, Building2, Star } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';
import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    icon: Sparkles,
    price: 0,
    period: '/mês',
    desc: 'Para projetos pessoais e experimentação.',
    features: [
      '5 READMEs por mês',
      '1 repositório conectado',
      'Templates básicos',
      'Export markdown',
      'Comunidade',
    ],
    cta: 'Começar grátis',
    accent: 'from-neutral-100 to-neutral-200',
    button: 'bg-neutral-900 text-white hover:bg-black',
    highlighted: false,
  },
  {
    name: 'Pro',
    icon: Zap,
    price: 29,
    period: '/mês',
    desc: 'Para freelancers e times pequenos.',
    features: [
      'READMEs ilimitados',
      '10 repositórios',
      '180+ templates premium',
      'Sync contínuo com Git',
      '16 idiomas',
      'Preview em tempo real',
      'Suporte por email',
    ],
    cta: 'Assinar Pro',
    accent: 'from-[#533afd] to-[#2e2b8c]',
    button: 'bg-white text-[#533afd] hover:bg-white/90',
    highlighted: true,
  },
  {
    name: 'Team',
    icon: Star,
    price: 99,
    period: '/mês',
    desc: 'Para times de produto em escala.',
    features: [
      'Tudo do Pro',
      'Repositórios ilimitados',
      '5 membros incluídos',
      'Colaboração em equipe',
      'Versionamento de docs',
      'Integrações CI/CD',
      'Suporte prioritário',
    ],
    cta: 'Assinar Team',
    accent: 'from-pink-500 to-rose-500',
    button: 'bg-neutral-900 text-white hover:bg-black',
    highlighted: false,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: null,
    period: '',
    desc: 'Para organizações com requisitos avançados.',
    features: [
      'Tudo do Team',
      'Membros ilimitados',
      'SSO / SAML',
      'Audit logs',
      'Residência de dados',
      'SLA 99.99%',
      'Gerente dedicado',
    ],
    cta: 'Falar com vendas',
    accent: 'from-slate-700 to-slate-900',
    button: 'bg-neutral-900 text-white hover:bg-black',
    highlighted: false,
  },
];

export default function PricingPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.price-card',
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 800,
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
    <main className="min-h-screen bg-[#f7f9fc] relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-blue-50 via-blue-100 to-transparent pointer-events-none" />
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(145,187,251,0.5) 0%, transparent 70%)' }}
      />

      {/* Header */}
      <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-white/80 backdrop-blur-xl p-2 rounded-2xl border border-white shadow-lg shadow-blue-500/10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shadow-[#533afd]/30">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              Readme<span className="text-[#533afd]">Gen</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-500">
            <Link href="/#recursos" className="hover:text-[#533afd] transition">Recursos</Link>
            <Link href="/#demonstracao" className="hover:text-[#533afd] transition">Demo</Link>
            <Link href="/pricing" className="text-[#533afd]">Preços</Link>
            <Link href="/login" className="hover:text-[#533afd] transition">Entrar</Link>
          </nav>
          <Link
            href="/login"
            className="bg-neutral-900 text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-black transition shadow-[inset_2px_2px_5px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_1px_rgba(80,78,78,0.5)]"
          >
            Começar
          </Link>
        </div>
      </header>

      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-1 rounded-full text-xs font-medium text-[#533afd] shadow-sm">
            <Sparkles className="h-3 w-3" /> Preços simples e transparentes
          </span>
          <h1 className="mt-6 text-5xl lg:text-6xl font-medium tracking-tight text-slate-900">
            Escolha seu plano.
            <span className="text-[#533afd]"> Cancele quando quiser.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-500 font-light max-w-2xl mx-auto">
            Do indie ao enterprise. Comece grátis e faça upgrade quando precisar.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-1 bg-white border border-slate-200 rounded-full p-1 shadow-sm">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                billing === 'monthly' ? 'bg-[#533afd] text-white shadow' : 'text-slate-500'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                billing === 'yearly' ? 'bg-[#533afd] text-white shadow' : 'text-slate-500'
              }`}
            >
              Anual <span className="text-xs text-emerald-500">-20%</span>
            </button>
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan) => {
            const price =
              plan.price === null
                ? 'Sob consulta'
                : billing === 'yearly'
                ? `$${Math.round(plan.price * 0.8)}`
                : `$${plan.price}`;
            return (
              <div
                key={plan.name}
                className={`price-card group relative rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white shadow-2xl shadow-[#533afd]/30'
                    : 'bg-white border border-slate-200 hover:border-[#533afd]/30 hover:shadow-xl hover:shadow-[#533afd]/5'
                }`}
                style={{ opacity: 0 }}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-[#533afd] text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                    Mais popular
                  </span>
                )}
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-4 ${
                  plan.highlighted ? 'bg-white/15' : 'bg-slate-100'
                }`}>
                  <plan.icon className={`h-5 w-5 ${plan.highlighted ? 'text-white' : 'text-slate-700'}`} strokeWidth={1.5} />
                </div>
                <h3 className={`text-lg font-semibold ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 mb-5 ${plan.highlighted ? 'text-white/70' : 'text-slate-500'}`}>
                  {plan.desc}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`text-4xl font-medium tracking-tight ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                    {price}
                  </span>
                  {plan.price !== null && (
                    <span className={`text-sm ${plan.highlighted ? 'text-white/60' : 'text-slate-400'}`}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <Link
                  href="/login"
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition shadow-sm ${
                    plan.highlighted
                      ? 'bg-white text-[#533afd] hover:bg-white/90'
                      : 'bg-neutral-900 text-white hover:bg-black'
                  }`}
                >
                  {plan.cta}
                </Link>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.highlighted ? 'text-white/90' : 'text-slate-600'}`}>
                      <Check className={`h-4 w-4 mt-0.5 shrink-0 ${plan.highlighted ? 'text-white' : 'text-emerald-500'}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm text-slate-400">
          Todos os planos incluem criptografia em repouso e em trânsito · GDPR · LGPD
        </p>
      </section>
    </main>
  );
}
