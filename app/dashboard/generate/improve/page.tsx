"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { RefreshCw } from 'lucide-react';

export default function GenerateImprovePage() {
  return (
    <AiGeneratorPage
      title="Melhorar README"
      subtitle="A IA analisa e melhora seu README existente"
      icon={RefreshCw}
      inputLabel="README atual"
      inputPlaceholder="Cole seu README atual aqui..."
      outputLabel="README melhorado"
      outputSample={`# NeuralAPI (melhorado)

![version](https://img.shields.io/badge/v-2.4.0-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![build](https://img.shields.io/badge/build-passing-brightgreen)

Plataforma de inferência em tempo real para modelos
de linguagem com latência abaixo de 80ms.

## Recursos
- Latência abaixo de 80ms
- Streaming SSE nativo
- Auto-scaling horizontal
- Cache semântico integrado
- 24 modelos suportados`}
      ctaLabel="Melhorar"
      mode="transform"
    />
  );
}