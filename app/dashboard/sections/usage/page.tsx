"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { BookOpen } from 'lucide-react';

export default function UsagePage() {
  return (
    <SectionGeneratorPage
      title="Gerar Guia de Uso"
      subtitle="A IA cria um guia de uso completo"
      icon={BookOpen}
      sample={`## Guia de Uso

### Inicialização

\`\`\`ts
import { Neural } from '@neural/api';

const ai = new Neural({ key: process.env.NEURAL_KEY });
\`\`\`

### Completar texto

\`\`\`ts
const result = await ai.complete({
  prompt: 'Olá, como você está?',
  model: 'gpt-4',
});
\`\`\`

### Streaming

\`\`\`ts
const stream = await ai.stream({ prompt: 'Conte uma história' });
for await (const chunk of stream) {
  process.stdout.write(chunk);
}
\`\`\``}
    />
  );
}