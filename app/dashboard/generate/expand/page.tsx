"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { Expand } from 'lucide-react';

export default function GenerateExpandPage() {
  return (
    <AiGeneratorPage
      title="Expandir Conteúdo"
      subtitle="A IA expande seções curtas em documentação rica"
      icon={Expand}
      inputLabel="Conteúdo curto"
      inputPlaceholder="Cole a seção que quer expandir..."
      outputLabel="Conteúdo expandido"
      outputSample={`## Recursos

A NeuralAPI oferece uma suite completa de inferência para LLMs:

### Latência ultra-baixa
Combinamos caching semântico, roteamento inteligente e
compressão de prompt para entregar respostas em menos de 80ms,
ideal para aplicações conversacionais em tempo real.

### Streaming SSE nativo
Suporte completo a Server-Sent Events para streaming de tokens,
permitindo respostas progressivas e experiência de usuário fluida.`}
      ctaLabel="Expandir"
      mode="transform"
    />
  );
}