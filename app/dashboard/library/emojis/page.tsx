import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryEmojisPage() {
  return (
    <GenericPage
      title="Inserir Emojis"
      subtitle="Emojis prontos para usar no README"
      items={[
        { name: 'Rocket', desc: '🚀 — Para lançamentos e novidades.', meta: 'Emoji', status: 'Ativo' },
        { name: 'Check', desc: '✅ — Para itens concluídos.', meta: 'Emoji', status: 'Ativo' },
        { name: 'Warning', desc: '⚠️ — Para avisos.', meta: 'Emoji', status: 'Ativo' },
        { name: 'Lightbulb', desc: '💡 — Para dicas e sugestões.', meta: 'Emoji', status: 'Ativo' },
        { name: 'Fire', desc: '🔥 — Para destaques.', meta: 'Emoji', status: 'Ativo' },
        { name: 'Package', desc: '📦 — Para dependências.', meta: 'Emoji', status: 'Ativo' },
      ]}
      cta="Inserir emoji"
    />
  );
}
