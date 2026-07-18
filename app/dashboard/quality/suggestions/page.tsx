"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { Lightbulb } from 'lucide-react';

export default function QualitySuggestionsPage() {
  return (
    <QualityPage
      title="Sugestões da IA" subtitle="Recomendações para melhorar seu README"
      icon={Lightbulb}
      suggestions={[
        { type: 'good', text: 'O título é claro e descritivo.' },
        { type: 'warning', text: 'Adicione um badge de status do build.' },
        { type: 'warning', text: 'Inclua um diagrama de arquitetura Mermaid.' },
        { type: 'bad', text: '3 links quebrados encontrados — corrija.' },
        { type: 'good', text: 'Exemplos de código bem formatados.' },
        { type: 'warning', text: 'Adicione uma seção de contribuição.' },
        { type: 'bad', text: 'Variáveis de ambiente não documentadas.' },
      ]}
    />
  );
}