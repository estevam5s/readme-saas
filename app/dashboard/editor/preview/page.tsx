import GenericPage from '@/components/dashboard/GenericPage';

export default function EditorPreviewPage() {
  return <GenericPage title="Preview em Tempo Real" subtitle="Visualize seu README enquanto escreve" items={[
    { name: 'neural-api · preview', desc: 'Preview ao vivo do README do neural-api.', meta: '14 seções · atualizado', status: 'Ativo' },
    { name: 'web-ui-kit · preview', desc: 'Preview ao vivo do README do web-ui-kit.', meta: '9 seções · atualizado', status: 'Ativo' },
  ]} cta="Abrir preview" />;
}
