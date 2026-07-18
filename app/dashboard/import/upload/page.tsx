"use client"

import ImportPage from '@/components/dashboard/ImportPage';
import { Upload } from 'lucide-react';

export default function ImportUploadPage() {
  return <ImportPage title="Upload de Projeto" subtitle="Envie um arquivo .zip do seu projeto" icon={Upload} type="upload" />;
}