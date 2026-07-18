"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { Type } from 'lucide-react';

export default function GenerateTonePage() {
  return (
    <AiGeneratorPage
      title="Alterar Tom"
      subtitle="A IA reescreve seu README em outro tom de voz"
      icon={Type}
      inputLabel="README original"
      inputPlaceholder="Cole seu README aqui..."
      outputLabel="README com novo tom"
      outputSample={`# NeuralAPI 🚀

Ei, dev! Bem-vindo à NeuralAPI — a forma mais rápida de rodar
LLMs em produção. Sem complicação, sem boilerplate, só velocidade.

## O que você ganha
- ⚡ Respostas em menos de 80ms. Sério.
- 🌊 Streaming SSE nativo. Seu usuário vê o texto surgindo.
- 📈 Auto-scaling que acompanha seu tráfego`}
      ctaLabel="Tom descontraído"
      mode="transform"
    />
  );
}