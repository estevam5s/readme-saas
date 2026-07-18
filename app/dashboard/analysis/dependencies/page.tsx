"use client"

import AnalysisPage from '@/components/dashboard/AnalysisPage';
import { Package } from 'lucide-react';

export default function AnalysisDependenciesPage() {
  return (
    <AnalysisPage
      title="Detecção de Dependências"
      subtitle="A IA mapeia todas as dependências do projeto"
      icon={Package}
      detected={[
        { label: 'Dependências de produção', value: '42', confidence: 100 },
        { label: 'Dependências de dev', value: '18', confidence: 100 },
        { label: 'Dependências desatualizadas', value: '3', confidence: 92 },
        { label: 'Vulnerabilidades', value: '0', confidence: 100 },
        { label: 'Licenças compatíveis', value: '100%', confidence: 98 },
        { label: 'Bundle size', value: '2.4 MB', confidence: 95 },
      ]}
    />
  );
}