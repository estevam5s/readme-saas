"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Type } from 'lucide-react';

export default function TitlePage() {
  return (
    <SectionGeneratorPage
      title="Gerar Título"
      subtitle="A IA cria um título impactante para seu projeto"
      icon={Type}
      sample={`# NeuralAPI — Inferência em Tempo Real para LLMs`}
    />
  );
}