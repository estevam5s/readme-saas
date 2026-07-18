"use client"

import DiagramPage from '@/components/dashboard/DiagramPage';
import { Network } from 'lucide-react';

export default function MermaidPage() {
  return (
    <DiagramPage
      title="Gerar Diagramas Mermaid"
      subtitle="A IA gera diagramas Mermaid a partir da arquitetura do projeto"
      icon={Network}
      type="mermaid"
      sample={`graph TD
    A[Client] --> B[API Gateway]
    B --> C[Auth Service]
    B --> D[Neural Core]
    D --> E[Cache - Redis]
    D --> F[Database - Postgres]
    D --> G[Queue - BullMQ]
    G --> H[Worker]
    H --> I[Storage - S3]`}
    />
  );
}