"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Settings2 } from 'lucide-react';

export default function EnvPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Variáveis de Ambiente"
      subtitle="A IA lista todas as variáveis de ambiente necessárias"
      icon={Settings2}
      sample={`## Variáveis de Ambiente

| Variável | Descrição | Default |
|---|---|---|
| \`NEURAL_KEY\` | Chave da API (obrigatória) | — |
| \`PORT\` | Porta do servidor | 3000 |
| \`DATABASE_URL\` | URL do PostgreSQL | — |
| \`REDIS_URL\` | URL do Redis | — |
| \`LOG_LEVEL\` | Nível de log | info |

Crie um arquivo \`.env\` na raiz:

\`\`\`bash
NEURAL_KEY=sk_...
PORT=3000
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
\`\`\``}
    />
  );
}