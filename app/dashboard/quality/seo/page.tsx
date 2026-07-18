"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { Search } from 'lucide-react';

export default function QualitySeoPage() {
  return (
    <QualityPage
      title="SEO para GitHub" subtitle="Otimização para busca no GitHub e Google"
      icon={Search}
      scores={[
        { label: 'SEO Score', value: 84, color: '#533afd' },
        { label: 'Keywords', value: 90, color: '#10b981' },
        { label: 'Meta', value: 75, color: '#f59e0b' },
      ]}
      suggestions={[
        { type: 'good', text: 'Título contém keywords relevantes.' },
        { type: 'good', text: 'Descrição tem 120 caracteres — ideal para SEO.' },
        { type: 'warning', text: 'Adicione topics no repositório do GitHub.' },
        { type: 'warning', text: 'Inclua uma social preview image.' },
      ]}
    />
  );
}