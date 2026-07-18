"use client"

import AnalysisPage from '@/components/dashboard/AnalysisPage';
import { Layers } from 'lucide-react';

export default function AnalysisStructurePage() {
  return (
    <AnalysisPage
      title="Detecção de Estrutura"
      subtitle="A IA mapeia a estrutura de pastas e arquivos do projeto"
      icon={Layers}
      detected={[
        { label: 'Padrão de arquitetura', value: 'Monorepo (Turborepo)', confidence: 99 },
        { label: 'Pacotes', value: '6 pacotes', confidence: 100 },
        { label: 'Estrutura de pastas', value: 'src-based', confidence: 97 },
        { label: 'Ponto de entrada', value: 'src/server.ts', confidence: 100 },
        { label: 'Configuração', value: '.env + tsconfig', confidence: 95 },
        { label: 'Containerização', value: 'Docker + docker-compose', confidence: 98 },
      ]}
    />
  );
}