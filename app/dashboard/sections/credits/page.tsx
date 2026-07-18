"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Users } from 'lucide-react';

export default function CreditsPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Créditos"
      subtitle="A IA gera a seção de créditos do projeto"
      icon={Users}
      sample={`## Créditos

Desenvolvido pela equipe NeuralAPI:

- **Ana Reis** — Tech Lead
- **Tomás Lira** — Staff Engineer
- **James Park** — Maintainer
- **Marina Costa** — VP Engineering

### Agradecimentos
- [Fastify](https://fastify.io) — Framework web
- [BullMQ](https://bullmq.io) — Filas
- [Postgres](https://postgresql.org) — Banco de dados`}
    />
  );
}