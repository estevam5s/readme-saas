"use client"

import DiagramPage from '@/components/dashboard/DiagramPage';
import { Building2 } from 'lucide-react';

export default function ArchitecturePage() {
  return (
    <DiagramPage
      title="Gerar Arquitetura"
      subtitle="A IA gera o diagrama de arquitetura do projeto"
      icon={Building2}
      type="architecture"
      sample={`architecture
    Client --> Gateway
    Gateway --> Auth
    Gateway --> API
    API --> Cache
    API --> DB
    API --> Queue
    Queue --> Worker
    Worker --> Storage`}
    />
  );
}