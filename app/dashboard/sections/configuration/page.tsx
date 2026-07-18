"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Settings2 } from 'lucide-react';

export default function ConfigurationPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Configuração"
      subtitle="A IA gera o guia de configuração"
      icon={Settings2}
      sample={`## Configuração

Crie um arquivo \`neural.config.ts\` na raiz do projeto:

\`\`\`ts
import { defineConfig } from '@neural/api';

export default defineConfig({
  model: 'gpt-4',
  apiKey: process.env.NEURAL_KEY,
  cache: { enabled: true, ttl: 3600 },
  scaling: { min: 1, max: 10 },
});
\`\`\``}
    />
  );
}