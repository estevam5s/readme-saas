"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { Cpu } from 'lucide-react';

export default function TechnologiesPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Tecnologias"
      subtitle="A IA detecta e lista as tecnologias do seu projeto"
      icon={Cpu}
      sample={`## Tecnologias

- **Node.js 20** — Runtime
- **Fastify 4** — Framework web
- **TypeScript 5** — Tipagem estática
- **PostgreSQL 16** — Banco de dados
- **Redis 7** — Cache e filas
- **BullMQ** — Processamento assíncrono
- **Docker** — Containerização`}
    />
  );
}