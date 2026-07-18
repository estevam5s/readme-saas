"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Settings2 } from 'lucide-react';

export default function PrerequisitesPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Pré-requisitos"
      subtitle="A IA lista os pré-requisitos necessários"
      icon={Settings2}
      sample={`## Pré-requisitos

- **Node.js** 18 ou superior
- **npm** 9+ ou **pnpm** 8+
- **PostgreSQL** 14+ (para produção)
- **Redis** 6+ (para cache e filas)
- **Docker** (opcional, para containerização)`}
    />
  );
}