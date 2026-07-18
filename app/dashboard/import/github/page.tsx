"use client"

import ImportPage from '@/components/dashboard/ImportPage';
import { Github } from 'lucide-react';

export default function ImportGithubPage() {
  return <ImportPage title="Importar GitHub" subtitle="Conecte um repositório do GitHub" icon={Github} type="github" />;
}