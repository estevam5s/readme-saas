'use client';

import { useEffect, useRef, useState } from 'react';
import {
  FileText, Eye, Save, Bold, Italic, List, Code, Link as LinkIcon,
  Image, Table, CheckCircle2, Clock, Sparkles,
} from 'lucide-react';
import PageHeader from '@/components/dashboard/PageHeader';
import { getAnime } from '@/lib/animation-utils';

const initialMd = `# NeuralAPI

![version](https://img.shields.io/badge/v-2.4.0-blue)

Plataforma de inferência em tempo real para LLMs.

## Recursos
- Latência abaixo de 80ms
- Streaming SSE nativo
- Auto-scaling horizontal

## Instalação
\`\`\`bash
npm install @neural/api
\`\`\`

## Uso
\`\`\`ts
import { Neural } from '@neural/api';
const ai = new Neural({ key: '...' });
\`\`\``;

export default function EditorPage() {
  const [md, setMd] = useState(initialMd);
  const [saved, setSaved] = useState(true);
  const [lastSave, setLastSave] = useState('há 2 min');
  const ref = useRef<HTMLDivElement>(null);

  // Auto save
  useEffect(() => {
    if (md === initialMd) return;
    setSaved(false);
    const t = setTimeout(() => {
      setSaved(true);
      setLastSave('agora');
    }, 1200);
    return () => clearTimeout(t);
  }, [md]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting) {
        const anime = await getAnime();
        anime({
          targets: '.editor-reveal',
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

  const insert = (before: string, after: string = '') => {
    setMd((prev) => prev + `\n${before}${after}`);
  };

  const renderPreview = (text: string) => {
    return text
      .replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold text-slate-900 mt-3 mb-1">$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 class="text-lg font-semibold text-slate-900 mt-4 pb-1 border-b border-slate-100">$1</h2>')
      .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold text-slate-900 mb-2">$1</h1>')
      .replace(/^- (.+)$/gm, '<li class="ml-4 text-sm text-slate-600 list-disc">$1</li>')
      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-slate-900 text-emerald-400 p-3 rounded-lg text-xs my-2 overflow-x-auto">$2</pre>')
      .replace(/!\[(.+?)\]\((.+?)\)/g, '<span class="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded border border-blue-200">$1</span>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <div ref={ref}>
      <PageHeader title="Editor Markdown" subtitle="Editor com preview em tempo real e auto-save">
        <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ${
          saved ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
        }`}>
          {saved ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5 animate-spin" />}
          {saved ? `Salvo · ${lastSave}` : 'Salvando...'}
        </span>
      </PageHeader>

      {/* Toolbar */}
      <div className="editor-reveal mb-4 bg-white rounded-2xl border border-slate-200/70 p-2 flex items-center gap-1 flex-wrap" style={{ opacity: 0 }}>
        {[
          { icon: Bold, action: () => insert('**', '**') },
          { icon: Italic, action: () => insert('*', '*') },
          { icon: List, action: () => insert('- ') },
          { icon: Code, action: () => insert('```\n', '\n```') },
          { icon: LinkIcon, action: () => insert('[', '](url)') },
          { icon: Image, action: () => insert('![alt](url)') },
          { icon: Table, action: () => insert('| Col 1 | Col 2 |\n|---|---|\n| | |') },
        ].map((btn, i) => (
          <button
            key={i}
            onClick={btn.action}
            className="h-9 w-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-700 transition"
          >
            <btn.icon className="h-4 w-4" />
          </button>
        ))}
        <div className="h-6 w-px bg-slate-200 mx-1" />
        <button className="inline-flex items-center gap-1.5 bg-[#533afd]/10 text-[#533afd] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#533afd]/20 transition">
          <Sparkles className="h-3.5 w-3.5" /> IA: Melhorar
        </button>
        <button className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-200 transition">
          <Save className="h-3.5 w-3.5" /> Salvar
        </button>
      </div>

      {/* Split editor + preview */}
      <div className="editor-reveal grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ opacity: 0 }}>
        {/* Editor */}
        <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
            <FileText className="h-3.5 w-3.5" /> Editor
          </div>
          <textarea
            value={md}
            onChange={(e) => setMd(e.target.value)}
            className="w-full h-[500px] p-5 font-mono text-sm text-slate-700 bg-white outline-none resize-none leading-relaxed"
            placeholder="Escreva seu markdown..."
          />
        </div>

        {/* Preview */}
        <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
            <Eye className="h-3.5 w-3.5" /> Preview
          </div>
          <div
            className="p-5 h-[500px] overflow-y-auto prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: renderPreview(md) }}
          />
        </div>
      </div>
    </div>
  );
}
