'use client';

import { useEffect, useRef } from 'react';
import { Quote, Star } from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const testimonials = [
  {
    quote: 'Reduzimos o tempo de onboarding de novos engenheiros de 3 semanas para 3 dias. A documentação sempre atualizada mudou tudo.',
    name: 'Marina Costa',
    role: 'VP Engineering, Fintech',
    initials: 'MC',
    color: 'from-[#533afd] to-[#4434d4]',
  },
  {
    quote: 'Mantemos 47 repositórios open source. Antes era impossível manter todos os READMEs atualizados. Agora é automático.',
    name: 'James Park',
    role: 'Maintainer, OSS Collective',
    initials: 'JP',
    color: 'from-pink-500 to-rose-500',
  },
  {
    quote: 'A qualidade da documentação gerada é indistinguível da que escreveríamos manualmente. Economizamos horas toda sprint.',
    name: 'Ana Beatriz Reis',
    role: 'Tech Lead, SaaS B2B',
    initials: 'AR',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    quote: 'Conectamos ao GitHub Actions e a cada PR a API é redocumentada. Nossa documentação nunca mais ficou desatualizada.',
    name: 'Tomás Lira',
    role: 'Staff Engineer, Plataforma',
    initials: 'TL',
    color: 'from-amber-500 to-orange-500',
  },
  {
    quote: 'Como freelancer, entrego todo projeto com README profissional incluído. Meus clientes notaram a diferença imediatamente.',
    name: 'Sophie Laurent',
    role: 'Independent Developer',
    initials: 'SL',
    color: 'from-violet-500 to-purple-500',
  },
  {
    quote: 'Implementamos em 142 repositórios em uma semana. A IA entendeu padrões que nem nossos docs internos cobriam.',
    name: 'Rafael Mendes',
    role: 'CTO, Logtech',
    initials: 'RM',
    color: 'from-cyan-500 to-blue-500',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.testimonial-card',
          opacity: [0, 1],
          translateY: [30, 0],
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
    <section className="relative py-24 lg:py-32 bg-canvas-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <h2 className="text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Amado por times que
            <span className="shimmer-text font-medium"> levam documentação a sério</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card group relative rounded-3xl bg-white border border-hairline p-7 hover:shadow-xl hover:shadow-[#533afd]/5 transition-all duration-300"
              style={{ opacity: 0 }}
            >
              <Quote className="h-7 w-7 text-[#533afd]/20 mb-4" />
              <p className="text-base text-ink-secondary leading-relaxed font-light mb-6">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-hairline">
                <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-medium`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{t.name}</p>
                  <p className="text-xs text-ink-mute">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
