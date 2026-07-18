"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { CheckCircle2 } from 'lucide-react';

export default function QualityCompatibilityPage() {
  return (
    <QualityPage
      title="Compatibilidade Markdown" subtitle="Verificação de compatibilidade com renderizadores markdown"
      icon={CheckCircle2}
      suggestions={[
        { type: 'good', text: 'GitHub Flavored Markdown — 100% compatível' },
        { type: 'good', text: 'GitLab Markdown — 100% compatível' },
        { type: 'good', text: 'Bitbucket Markdown — 98% compatível' },
        { type: 'warning', text: 'Mermaid diagrams não renderizam no Bitbucket.' },
        { type: 'good', text: 'VS Code preview — 100% compatível' },
      ]}
    />
  );
}