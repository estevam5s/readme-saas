'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, CheckCircle2, Upload, Github, Gitlab, Box } from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

export default function ImportPage({
  title,
  subtitle,
  icon: Icon,
  type,
}: {
  title: string;
  subtitle: string;
  icon: any;
  type: 'github' | 'gitlab' | 'bitbucket' | 'upload';
}) {
  const [url, setUrl] = useState('');
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const steps = [
    'Conectando ao repositório...',
    'Clonando arquivos...',
    'Analisando estrutura...',
    'Detectando linguagem e framework...',
    'Mapeando dependências...',
    'Pronto para gerar README!',
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.imp-reveal',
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

  const run = () => {
    setRunning(true);
    setStep(0);
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= steps.length - 1) {
          clearInterval(interval);
          return s;
        }
        return s + 1;
      });
    }, 700);
  };

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />

      <div className="imp-reveal max-w-2xl mx-auto" style={{ opacity: 0 }}>
        {/* Import card */}
        <div className="bg-white rounded-3xl border border-slate-200/70 p-8 mb-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#533afd] to-[#2e2b8c] flex items-center justify-center shadow-lg">
              <Icon className="h-7 w-7 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-900">
                {type === 'upload' ? 'Upload de Projeto' : `Importar de ${type === 'github' ? 'GitHub' : type === 'gitlab' ? 'GitLab' : 'Bitbucket'}`}
              </p>
              <p className="text-sm text-slate-500">
                {type === 'upload' ? 'Envie um arquivo .zip do seu projeto' : 'Cole a URL do repositório'}
              </p>
            </div>
          </div>

          {type === 'upload' ? (
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center hover:border-[#533afd]/40 transition cursor-pointer">
              <Upload className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500">Arraste seu arquivo .zip aqui ou clique para selecionar</p>
              <p className="text-xs text-slate-400 mt-1">Máximo 50MB</p>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={`https://${type}.com/usuario/projeto`}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#533afd] outline-none transition"
              />
              <button
                onClick={run}
                disabled={running}
                className="inline-flex items-center gap-2 bg-gradient-to-br from-[#533afd] to-[#2e2b8c] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition disabled:opacity-60"
              >
                {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4" />}
                Importar
              </button>
            </div>
          )}
        </div>

        {/* Steps */}
        {running && (
          <div className="bg-[#0d253d] rounded-2xl p-6 font-mono text-sm space-y-2.5">
            {steps.slice(0, step + 1).map((s, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                {i < step ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                ) : i === step && step < steps.length - 1 ? (
                  <Loader2 className="h-4 w-4 text-[#91bbfd] shrink-0 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                )}
                <span className={i === step && step < steps.length - 1 ? 'text-[#91bbfd]' : 'text-white/70'}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
