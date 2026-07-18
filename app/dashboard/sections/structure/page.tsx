"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { FolderGit2 } from 'lucide-react';

export default function StructurePage() {
  return (
    <SectionGeneratorPage
      title="Gerar Estrutura de Pastas"
      subtitle="A IA mapeia e documenta a estrutura do projeto"
      icon={FolderGit2}
      sample={`## Estrutura de Pastas

\`\`\`
neural-api/
├── src/
│   ├── server.ts        # Entry point
│   ├── routes/          # Rotas da API
│   │   ├── complete.ts
│   │   └── stream.ts
│   ├── models/          # Modelos de dados
│   └── lib/             # Utilitários
│       ├── cache.ts
│       └── queue.ts
├── tests/               # Testes
├── docker/              # Dockerfiles
├── package.json
└── README.md
\`\`\``}
    />
  );
}