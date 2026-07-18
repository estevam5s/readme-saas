"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { FileText } from 'lucide-react';

export default function GenerateRewritePage() {
  return (
    <AiGeneratorPage
      title="Reescrever README"
      subtitle="A IA reescreve seu README com uma nova abordagem"
      icon={FileText}
      inputLabel="README atual"
      inputPlaceholder="Cole seu README atual aqui..."
      outputLabel="README reescrito"
      outputSample={`# NeuralAPI — Inferência em tempo real

> Plataforma de inferência de LLMs com latência abaixo de 80ms.

## Por que usar?
- **Rápido**: latência abaixo de 80ms
- **Escalável**: auto-scaling horizontal nativo
- **Flexível**: 24 modelos suportados`}
      ctaLabel="Reescrever"
      mode="transform"
    />
  );
}