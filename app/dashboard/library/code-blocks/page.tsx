import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryCodeBlocksPage() {
  return (
    <GenericPage
      title="Inserir Blocos de Código"
      subtitle="Templates de blocos de código"
      items={[
        { name: 'Bloco · Bash', desc: '```bash\\n# código aqui\\n```', meta: 'Bash', status: 'Ativo' },
        { name: 'Bloco · TypeScript', desc: '```ts\\n// código aqui\\n```', meta: 'TypeScript', status: 'Ativo' },
        { name: 'Bloco · Python', desc: '```python\\n# código aqui\\n```', meta: 'Python', status: 'Ativo' },
        { name: 'Bloco · JSON', desc: '```json\\n{ }\\n```', meta: 'JSON', status: 'Ativo' },
      ]}
      cta="Inserir bloco"
    />
  );
}
