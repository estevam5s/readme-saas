"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { Gauge } from 'lucide-react';

export default function QualityCompletenessPage() {
  return (
    <QualityPage
      title="Score de Completude" subtitle="Cobertura de seções essenciais do README"
      icon={Gauge}
      scores={[
        { label: 'Completude', value: 78, color: '#f59e0b' },
        { label: 'Seções presentes', value: 85, color: '#533afd' },
        { label: 'Seções ausentes', value: 30, color: '#ef4444' },
      ]}
      suggestions={[
        { type: 'good', text: 'Título, descrição e instalação presentes.' },
        { type: 'bad', text: 'Seção de troubleshooting ausente.' },
        { type: 'bad', text: 'Seção de FAQ ausente.' },
        { type: 'warning', text: 'Seção de roadmap ausente — recomendado para projetos ativos.' },
      ]}
    />
  );
}