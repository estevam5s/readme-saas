"use client"

import ImportPage from '@/components/dashboard/ImportPage';
import { Gitlab } from 'lucide-react';

export default function ImportGitlabPage() {
  return <ImportPage title="Importar GitLab" subtitle="Conecte um repositório do GitLab" icon={Gitlab} type="gitlab" />;
}