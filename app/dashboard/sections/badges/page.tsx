"use client"

import SectionGeneratorPage from '@/components/dashboard/SectionGeneratorPage';
import { BadgeCheck } from 'lucide-react';

export default function BadgesPage() {
  return (
    <SectionGeneratorPage
      title="Gerar Badges"
      subtitle="A IA gera badges do Shields.io para seu projeto"
      icon={BadgeCheck}
      sample={`![version](https://img.shields.io/badge/v-2.4.0-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![build](https://img.shields.io/badge/build-passing-brightgreen)
![coverage](https://img.shields.io/badge/coverage-98%25-brightgreen)
![downloads](https://img.shields.io/badge/downloads-1.2M-blue)`}
    />
  );
}