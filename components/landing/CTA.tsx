'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAnime } from '@/lib/animation-utils';

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.cta-reveal',
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 900,
          delay: anime.stagger(120),
          easing: 'easeOutCubic',
        });
        anime({
          targets: '.cta-glow',
          scale: [0.8, 1],
          opacity: [0, 1],
          duration: 1400,
          easing: 'easeOutExpo',
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta-final" className="relative py-24 lg:py-32 overflow-hidden">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] bg-brand-dark overflow-hidden p-10 sm:p-16 lg:p-24 text-center">
          {/* Glow */}
          <div
            className="cta-glow absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full opacity-50 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(83,58,253,0.6) 0%, transparent 70%)' }}
          />
          <div
            className="cta-glow absolute -bottom-32 right-0 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(249,107,238,0.5) 0%, transparent 70%)' }}
          />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative">
            <div className="cta-reveal inline-flex items-center gap-2 rounded-pill glass-dark px-4 py-1.5 mb-8">
              <Sparkles className="h-3.5 w-3.5 text-[#91bbfd]" />
              <span className="text-xs font-medium text-white/80">Comece em 30 segundos</span>
            </div>

            <h2 className="cta-reveal text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight text-white leading-[1.05]">
              Sua próxima documentação
              <br />
              <span className="shimmer-text font-medium">pode ser a melhor que você já teve</span>
            </h2>

            <p className="cta-reveal mx-auto mt-8 max-w-2xl text-lg text-white/60 font-light">
              Conecte um repositório e veja a IA gerar um README profissional
              antes do seu café ficar pronto. Sem cartão de crédito.
            </p>

            <div className="cta-reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                className="group rounded-pill bg-white text-ink hover:bg-white/90 px-8 py-6 text-base shadow-2xl hover:-translate-y-0.5 transition-all"
                asChild
              >
                <a href="#">
                  <Sparkles className="mr-2 h-4 w-4 text-[#533afd]" />
                  Gerar meu README grátis
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                variant="outline"
                className="rounded-pill px-8 py-6 text-base border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur"
                asChild
              >
                <a href="#demonstracao">Ver demonstração</a>
              </Button>
            </div>

            <div className="cta-reveal mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                5 READMEs grátis por mês
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Sem cartão de crédito
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Cancele quando quiser
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
