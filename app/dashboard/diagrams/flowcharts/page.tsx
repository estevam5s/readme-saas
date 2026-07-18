"use client"

import DiagramPage from '@/components/dashboard/DiagramPage';
import { Workflow } from 'lucide-react';

export default function FlowchartsPage() {
  return (
    <DiagramPage
      title="Gerar Fluxogramas"
      subtitle="A IA gera fluxogramas do seu processo"
      icon={Workflow}
      type="flowchart"
      sample={`flowchart TD
    A[Request] --> B{Authenticated?}
    B -- No --> C[401 Unauthorized]
    B -- Yes --> D{Rate Limited?}
    D -- Yes --> E[429 Too Many]
    D -- No --> F[Process Request]
    F --> G[Cache Hit?]
    G -- Yes --> H[Return Cached]
    G -- No --> I[Call Model]
    I --> J[Cache Result]
    J --> K[Return Response]`}
    />
  );
}