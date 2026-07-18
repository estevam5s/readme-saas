"use client"

import AnalysisPage from '@/components/dashboard/AnalysisPage';
import { Languages } from 'lucide-react';

export default function AnalysisLanguagePage() {
  return (
    <AnalysisPage
      title="Detecção de Linguagem"
      subtitle="A IA identifica as linguagens de programação do projeto"
      icon={Languages}
      detected={[
        { label: 'TypeScript', value: '68%', confidence: 99 },
        { label: 'JavaScript', value: '18%', confidence: 97 },
        { label: 'CSS', value: '8%', confidence: 95 },
        { label: 'HTML', value: '4%', confidence: 94 },
        { label: 'JSON', value: '2%', confidence: 100 },
      ]}
    />
  );
}