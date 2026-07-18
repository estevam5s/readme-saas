"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { BookMarked } from 'lucide-react';

export default function CodeOfConductPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Código de Conduta"
      subtitle="A IA gera o código de conduta do projeto"
      icon={BookMarked}
      sample={`## Código de Conduta

Estamos comprometidos com um ambiente inclusivo e respeitoso.

### Nossos padrões
- Seja respeitoso e acolhedor
- Aceite feedback construtivo
- Foque no que é melhor para a comunidade

### Aplicação
Violações podem ser reportadas para conduct@neural.ai.
Todas as denúncias são confidenciais.`}
    />
  );
}