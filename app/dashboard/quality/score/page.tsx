"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { Gauge } from 'lucide-react';

export default function QualityScorePage() {
  return (
    <QualityPage
      title="Score de Qualidade" subtitle="Pontuação geral do seu README"
      icon={Gauge}
      scores={[
        { label: 'Qualidade', value: 87, color: '#533afd' },
        { label: 'Legibilidade', value: 92, color: '#10b981' },
        { label: 'Completude', value: 78, color: '#f59e0b' },
      ]}
      suggestions={[
        { type: 'good', text: 'Estrutura de seções bem organizada.' },
        { type: 'warning', text: 'Seção de exemplos de código poderia ser mais detalhada.' },
        { type: 'bad', text: 'Seção de troubleshooting está ausente.' },
        { type: 'good', text: 'Badges do Shields.io configuradas corretamente.' },
        { type: 'warning', text: 'Adicione um diagrama de arquitetura para melhorar a clareza.' },
      ]}
    />
  );
}