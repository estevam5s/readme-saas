"use client"

import AnalysisPage from '@/components/dashboard/AnalysisPage';
import { Boxes } from 'lucide-react';

export default function AnalysisFrameworkPage() {
  return (
    <AnalysisPage
      title="Detecção de Framework"
      subtitle="A IA identifica os frameworks e bibliotecas utilizados"
      icon={Boxes}
      detected={[
        { label: 'Framework principal', value: 'Next.js 14', confidence: 99 },
        { label: 'UI Library', value: 'React 18', confidence: 100 },
        { label: 'CSS Framework', value: 'Tailwind CSS', confidence: 98 },
        { label: 'State Management', value: 'Zustand', confidence: 95 },
        { label: 'ORM', value: 'Prisma', confidence: 97 },
        { label: 'Testing', value: 'Vitest', confidence: 93 },
      ]}
    />
  );
}