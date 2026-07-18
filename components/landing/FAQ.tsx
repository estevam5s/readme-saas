'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus, HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { getAnime } from '@/lib/animation-utils';

const faqs = [
  {
    q: 'Como a IA entende meu projeto?',
    a: 'A IA clona o repositório, mapeia a estrutura de arquivos, lê package.json, identifica pontos de entrada, analisa rotas de API, extrai tipos e detecta padrões de arquitetura. Tudo isso antes de escrever uma única linha de documentação.',
  },
  {
    q: 'A documentação fica sincronizada com o código?',
    a: 'Sim. A cada pull request, a IA reavalia a documentação e sugere atualizações. Você pode aprovar automaticamente ou revisar manualmente. O README nunca mais fica desatualizado.',
  },
  {
    q: 'Funciona com repositórios privados?',
    a: 'Sim. Suportamos GitHub, GitLab e Bitbucket com autenticação OAuth. Seus repositórios privados são analisados em ambiente isolado e nunca usados para treinar modelos. Modo enterprise oferece residência de dados opcional.',
  },
  {
    q: 'Quais linguagens e frameworks são suportados?',
    a: '24 linguagens, incluindo TypeScript, JavaScript, Python, Go, Rust, Java, C#, Ruby, PHP, Swift, Kotlin, Elixir, Scala, C++, Dart, Haskell, Clojure, OCaml, Lua, R, Julia, Perl, Bash e SQL. Frameworks como Next.js, React, Vue, Fastify, Express, Django, FastAPI, Spring, Rails e muitos outros são reconhecidos nativamente.',
  },
  {
    q: 'Posso editar o README depois de gerado?',
    a: 'Claro. O editor visual permite ajustar qualquer seção, mudar o tom, trocar templates e adicionar seções customizadas. Você pode exportar como markdown, HTML ou publicar direto no repositório.',
  },
  {
    q: 'Existe um plano gratuito?',
    a: 'Sim. O plano gratuito inclui 5 READMEs por mês, com todas as funcionalidades de geração. Para volumes maiores, times e enterprise, oferecemos planos pagos com SSO, audit logs e suporte dedicado.',
  },
  {
    q: 'A IA gera exemplos de código corretos?',
    a: 'Sim. Os exemplos são extraídos e testados a partir do próprio repositório — nunca inventados. Para APIs, geramos exemplos curl, fetch e SDK nativo com base nos contratos reais.',
  },
  {
    q: 'Funciona com monorepos?',
    a: 'Sim. Suportamos Turborepo, Nx, Lerna e pnpm workspaces. Cada pacote recebe sua própria documentação, sincronizada e navegável, com diagramas de dependências entre pacotes.',
  },
];

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.faq-reveal',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
          delay: anime.stagger(80),
          easing: 'easeOutCubic',
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="faq-reveal inline-flex items-center gap-2 rounded-pill bg-[#533afd]/10 px-3 py-1 text-xs font-medium text-[#533afd]">
            <HelpCircle className="h-3 w-3" />
            FAQ
          </span>
          <h2 className="faq-reveal mt-6 text-4xl lg:text-5xl font-light tracking-tight text-ink">
            Perguntas
            <span className="shimmer-text font-medium"> frequentes</span>
          </h2>
        </div>

        <div ref={ref}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="faq-reveal rounded-2xl border border-hairline bg-white px-5 hover:border-[#533afd]/20 transition-colors"
              >
                <AccordionTrigger className="text-left text-base font-medium text-ink hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-ink-secondary leading-relaxed font-light pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="faq-reveal mt-10 text-center">
          <p className="text-sm text-ink-mute">
            Ainda com dúvidas?{' '}
            <a href="#" className="text-[#533afd] font-medium hover:underline">
              Fale com nosso time
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
