'use client';

import { useEffect, useRef } from 'react';
import {
  FileText, Twitter, Github, Linkedin, Youtube, ArrowRight,
} from 'lucide-react';
import { getAnime } from '@/lib/animation-utils';

const footerNav = {
  Produto: [
    { label: 'Recursos', href: '#recursos' },
    { label: 'Demonstração', href: '#demonstracao' },
    { label: 'Integrações', href: '#integracoes' },
    { label: 'Preços', href: '/pricing' },
    { label: 'Changelog', href: '#' },
  ],
  Empresa: [
    { label: 'Sobre', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Carreiras', href: '#' },
    { label: 'Imprensa', href: '#' },
    { label: 'Contato', href: '#' },
  ],
  Recursos: [
    { label: 'Documentação', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Comunidade', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Templates', href: '#' },
  ],
  Legal: [
    { label: 'Privacidade', href: '#' },
    { label: 'Termos', href: '#' },
    { label: 'Segurança', href: '#' },
    { label: 'DPA', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.footer-col',
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 700,
          delay: anime.stagger(80),
          easing: 'easeOutCubic',
        });
        anime({
          targets: '.footer-link',
          opacity: [0, 1],
          translateX: [-8, 0],
          duration: 500,
          delay: anime.stagger(30, { start: 300 }),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative bg-[#f7f9fc] border-t border-slate-200/60 overflow-hidden">
      {/* Soft top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#533afd]/40 to-transparent" />
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(145,187,251,0.5) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* CTA strip */}
        <div className="footer-col rounded-3xl bg-white border border-slate-200/70 shadow-lg shadow-blue-500/5 p-8 lg:p-10 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl lg:text-3xl font-medium tracking-tight text-slate-900">
              Pronto para nunca mais escrever README?
            </h3>
            <p className="mt-2 text-slate-500 font-light">
              Comece grátis. Sem cartão de crédito. Pronto em 30 segundos.
            </p>
          </div>
          <a
            href="/login"
            className="group inline-flex items-center gap-2 bg-neutral-900 text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-black transition shadow-[inset_2px_2px_5px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_1px_rgba(80,78,78,0.5)]"
          >
            Começar grátis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          <div className="footer-col col-span-2">
            <a href="/" className="flex items-center gap-2 mb-5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg shadow-[#533afd]/30">
                <FileText className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-lg font-semibold tracking-tight text-slate-900">
                Readme<span className="text-[#533afd]">Gen</span>
              </span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs font-light">
              Documentação profissional gerada por IA para qualquer projeto
              de software — APIs, bibliotecas, microsserviços e open source.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Twitter, Github, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#533afd] hover:border-[#533afd]/30 hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title} className="footer-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
                {title}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="footer-link text-sm text-slate-500 hover:text-[#533afd] transition-colors inline-flex items-center group"
                    >
                      {link.label}
                      <ArrowRight className="h-3 w-3 ml-1 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-slate-200/70 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            © 2026 ReadmeGen, Inc. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Todos os sistemas operacionais
            </span>
            <span className="hidden md:inline">·</span>
            <span className="hidden md:inline">Feito com IA</span>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hidden md:inline hover:text-[#533afd] transition">Português</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
