"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Contato"
      subtitle="A IA gera a seção de contato do projeto"
      icon={Send}
      sample={`## Contato

- **Website**: [neural.ai](https://neural.ai)
- **Email**: hello@neural.ai
- **Twitter**: [@neuralapi](https://twitter.com/neuralapi)
- **Discord**: [discord.gg/neural](https://discord.gg/neural)
- **Status**: [status.neural.ai](https://status.neural.ai)

### Suporte
Para suporte, abra uma issue ou email para support@neural.ai.`}
    />
  );
}