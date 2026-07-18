"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Users } from 'lucide-react';

export default function ContributingPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Contribuição"
      subtitle="A IA gera o guia de contribuição para o projeto"
      icon={Users}
      sample={`## Contribuindo

Contribuições são bem-vindas! Siga estes passos:

1. Fork o repositório
2. Crie uma branch: \`git checkout -b feature/nova-feature\`
3. Commit: \`git commit -m 'feat: nova feature'\`
4. Push: \`git push origin feature/nova-feature\`
5. Abra um Pull Request

### Padrões
- Use [Conventional Commits](https://conventionalcommits.org)
- Mantenha cobertura de testes acima de 80%
- Documente novas funções com TSDoc`}
    />
  );
}