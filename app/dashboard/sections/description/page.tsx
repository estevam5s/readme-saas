"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { FileText } from 'lucide-react';

export default function DescriptionPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Descrição"
      subtitle="A IA escreve uma descrição profissional do projeto"
      icon={FileText}
      sample={`Plataforma de inferência em tempo real para modelos de linguagem, com latência abaixo de 80ms, streaming SSE nativo e auto-scaling horizontal. Projetada para aplicações conversacionais de alta demanda.`}
    />
  );
}