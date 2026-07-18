"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { CheckCircle2 } from 'lucide-react';

export default function GenerateFixPage() {
  return (
    <AiGeneratorPage
      title="Corrigir README"
      subtitle="A IA corrige erros de markdown, links e formatação"
      icon={CheckCircle2}
      inputLabel="README com erros"
      inputPlaceholder="Cole seu README com erros aqui..."
      outputLabel="README corrigido"
      outputSample={`# NeuralAPI

![version](https://img.shields.io/badge/v-2.4.0-blue)

Plataforma de inferência em tempo real.

## Recursos
- Latência abaixo de 80ms
- Streaming SSE nativo`}
      ctaLabel="Corrigir"
      mode="transform"
    />
  );
}