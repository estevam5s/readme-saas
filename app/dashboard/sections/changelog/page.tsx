"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { History } from 'lucide-react';

export default function ChangelogPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Changelog"
      subtitle="A IA gera o changelog do projeto"
      icon={History}
      sample={`## Changelog

### [2.4.0] - 2026-01-15
#### Added
- Suporte a vision models
- Endpoint /v1/embeddings

#### Fixed
- Memory leak em streaming SSE
- Race condition no cache

### [2.3.0] - 2025-12-10
#### Added
- Auto-scaling horizontal
- Rate limiting por tenant`}
    />
  );
}