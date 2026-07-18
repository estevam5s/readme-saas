"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Download } from 'lucide-react';

export default function InstallationPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Instalação"
      subtitle="A IA gera o guia de instalação do seu projeto"
      icon={Download}
      sample={`## Instalação

\`\`\`bash
# npm
npm install @neural/api

# pnpm
pnpm add @neural/api

# yarn
yarn add @neural/api
\`\`\``}
    />
  );
}