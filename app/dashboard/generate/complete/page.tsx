"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { AlignLeft } from 'lucide-react';

export default function GenerateCompletePage() {
  return (
    <AiGeneratorPage
      title="Completar README"
      subtitle="A IA adiciona seções ausentes ao seu README"
      icon={AlignLeft}
      inputLabel="README incompleto"
      inputPlaceholder="Cole seu README incompleto aqui..."
      outputLabel="README completo"
      outputSample={`# NeuralAPI

![version](https://img.shields.io/badge/v-2.4.0-blue)

Plataforma de inferência em tempo real.

## Recursos
- Latência abaixo de 80ms
- Streaming SSE nativo

## Instalação
\`\`\`bash
npm install @neural/api
\`\`\`

## Pré-requisitos
- Node.js 18+
- npm ou pnpm

## Licença
MIT`}
      ctaLabel="Completar"
      mode="transform"
    />
  );
}