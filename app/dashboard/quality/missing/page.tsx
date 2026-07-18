"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { ClipboardList } from 'lucide-react';

export default function QualityMissingPage() {
  return (
    <QualityPage
      title="Seções Ausentes" subtitle="Seções recomendadas que faltam no seu README"
      icon={ClipboardList}
      suggestions={[
        { type: 'bad', text: 'Troubleshooting — ausente' },
        { type: 'bad', text: 'FAQ — ausente' },
        { type: 'bad', text: 'Roadmap — ausente' },
        { type: 'warning', text: 'Contribuindo — ausente (recomendado)' },
        { type: 'warning', text: 'Código de Conduta — ausente (recomendado)' },
        { type: 'good', text: 'Instalação — presente' },
        { type: 'good', text: 'Uso — presente' },
        { type: 'good', text: 'Licença — presente' },
      ]}
    />
  );
}