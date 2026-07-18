"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { FileText } from 'lucide-react';

export default function LicensePage() {
  return (
    <SectionGeneratorPage
      title="Gerar Licença"
      subtitle="A IA gera a seção de licença do projeto"
      icon={FileText}
      sample={`## Licença

Distribuído sob a licença MIT. Veja \`LICENSE\` para mais informações.

\`\`\`
MIT License

Copyright (c) 2026 NeuralAPI

Permission is hereby granted, free of charge...
\`\`\``}
    />
  );
}