"use client"

import AnalysisPage from '@/components/dashboard/AnalysisPage';
import { Code2 } from 'lucide-react';

export default function AnalysisCodePage() {
  return (
    <AnalysisPage
      title="Análise de Código"
      subtitle="A IA examina todo o código do seu repositório"
      icon={Code2}
      detected={[
        { label: 'Total de arquivos', value: '847', confidence: 100 },
        { label: 'Linhas de código', value: '24.5k', confidence: 100 },
        { label: 'Complexidade média', value: 'Baixa', confidence: 92 },
        { label: 'Code smells', value: '3 detectados', confidence: 88 },
        { label: 'Cobertura de testes', value: '87%', confidence: 95 },
        { label: 'Dívida técnica', value: '2.1 dias', confidence: 90 },
      ]}
    />
  );
}