"use client"

import QualityPage from '@/components/dashboard/QualityPage';
import { Link2 } from 'lucide-react';

export default function QualityBrokenLinksPage() {
  return (
    <QualityPage
      title="Links Quebrados" subtitle="Verificação de links no seu README"
      icon={Link2}
      suggestions={[
        { type: 'bad', text: 'https://example.com/old-docs — 404 Not Found' },
        { type: 'bad', text: 'https://npmjs.com/package/old-pkg — 404 Not Found' },
        { type: 'bad', text: 'https://travis-ci.org/old-build — 404 Not Found' },
        { type: 'good', text: 'https://github.com/usuario/projeto — OK (200)' },
        { type: 'good', text: 'https://docs.example.com — OK (200)' },
      ]}
    />
  );
}