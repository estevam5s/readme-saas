"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { Languages } from 'lucide-react';

export default function GenerateTranslatePage() {
  return (
    <AiGeneratorPage
      title="Traduzir README"
      subtitle="A IA traduz seu README para qualquer idioma"
      icon={Languages}
      inputLabel="README original"
      inputPlaceholder="Cole seu README aqui..."
      outputLabel="README traduzido"
      outputSample={`# NeuralAPI

![version](https://img.shields.io/badge/v-2.4.0-blue)

Real-time inference platform for language models.

## Features
- Latency below 80ms
- Native SSE streaming
- Horizontal auto-scaling

## Installation
\`\`\`bash
npm install @neural/api
\`\`\``}
      ctaLabel="Traduzir para Inglês"
      mode="transform"
    />
  );
}