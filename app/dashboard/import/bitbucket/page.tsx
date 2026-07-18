"use client"

import ImportPage from '@/components/dashboard/ImportPage';
import { Box } from 'lucide-react';

export default function ImportBitbucketPage() {
  return <ImportPage title="Importar Bitbucket" subtitle="Conecte um repositório do Bitbucket" icon={Box} type="bitbucket" />;
}