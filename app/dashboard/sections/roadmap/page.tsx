"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Workflow } from 'lucide-react';

export default function RoadmapPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Roadmap"
      subtitle="A IA cria um roadmap profissional para o projeto"
      icon={Workflow}
      sample={`## Roadmap

### v2.5 (Q1 2026)
- [ ] Suporte a vision models
- [ ] Batch API
- [ ] Rate limiting por tenant

### v3.0 (Q2 2026)
- [ ] Fine-tuning nativo
- [ ] Edge deployment
- [ ] RAG integrado

### v3.5 (Q3 2026)
- [ ] Multi-region failover
- [ ] Observabilidade avançada`}
    />
  );
}