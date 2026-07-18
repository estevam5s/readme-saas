"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { Gauge } from 'lucide-react';

export default function QualityReadabilityPage() {
  return (
    <QualityPage
      title="Score de Legibilidade" subtitle="Quão fácil é ler e entender seu README"
      icon={Gauge}
      scores={[
        { label: 'Legibilidade', value: 92, color: '#10b981' },
        { label: 'Clareza', value: 88, color: '#533afd' },
        { label: 'Formatação', value: 95, color: '#f59e0b' },
      ]}
      suggestions={[
        { type: 'good', text: 'Parágrafos curtos e diretos.' },
        { type: 'good', text: 'Uso correto de headings e hierarquia.' },
        { type: 'warning', text: 'Algumas frases poderiam ser mais concisas.' },
      ]}
    />
  );
}