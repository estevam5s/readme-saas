"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { BookOpen } from 'lucide-react';

export default function ExamplesPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Exemplos"
      subtitle="A IA gera exemplos de código práticos"
      icon={BookOpen}
      sample={`## Exemplos

### Chat simples

\`\`\`ts
const chat = ai.chat();
const reply = await chat.send('Qual a capital do Brasil?');
\`\`\`

### Function calling

\`\`\`ts
const result = await ai.function({
  prompt: 'Previsão do tempo em SP',
  functions: [{ name: 'getWeather', params: { city: 'string' } }],
});
\`\`\``}
    />
  );
}