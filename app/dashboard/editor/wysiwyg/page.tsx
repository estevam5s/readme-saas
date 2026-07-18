import GenericPage from '@/components/dashboard/GenericPage';

export default function EditorWysiwygPage() {
  return <GenericPage title="Editor WYSIWYG" subtitle="Edite seu README visualmente, sem escrever markdown" items={[
    { name: 'neural-api · WYSIWYG', desc: 'Editor visual para o README do neural-api.', meta: '14 seções', status: 'Ativo' },
    { name: 'web-ui-kit · WYSIWYG', desc: 'Editor visual para o README do web-ui-kit.', meta: '9 seções', status: 'Ativo' },
  ]} cta="Abrir editor" />;
}
