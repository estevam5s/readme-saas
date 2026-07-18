"use client"

import AiGeneratorPage from '@/components/dashboard/AiGeneratorPage';
import { HelpCircle } from 'lucide-react';

export default function GenerateQuestionsPage() {
  return (
    <AiGeneratorPage
      title="Gerar por Perguntas"
      subtitle="Responda perguntas rápidas e a IA monta o README"
      icon={HelpCircle}
      inputLabel="Perguntas"
      inputPlaceholder=""
      outputLabel="README gerado"
      outputSample={`# Meu Projeto

Descrição gerada a partir das suas respostas.

## Recursos
- Baseado nas tecnologias informadas
- Estrutura adaptada ao público-alvo

## Instalação
\`\`\`bash
npm install meu-projeto
\`\`\``}
      ctaLabel="Gerar README"
      mode="questions"
    />
  );
}