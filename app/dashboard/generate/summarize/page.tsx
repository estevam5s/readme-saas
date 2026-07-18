"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { AlignLeft } from 'lucide-react';

export default function GenerateSummarizePage() {
  return (
    <AiGeneratorPage
      title="Resumir Conteúdo"
      subtitle="A IA resume documentação longa em seções concisas"
      icon={AlignLeft}
      inputLabel="Conteúdo longo"
      inputPlaceholder="Cole o conteúdo que quer resumir..."
      outputLabel="Conteúdo resumido"
      outputSample={`## Recursos
- Latência abaixo de 80ms com cache semântico
- Streaming SSE nativo para respostas progressivas
- Auto-scaling horizontal com suporte a 24 modelos`}
      ctaLabel="Resumir"
      mode="transform"
    />
  );
}