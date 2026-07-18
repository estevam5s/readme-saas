import GenericPage from '@/components/dashboard/GenericPage';

export default function DuplicateProjectPage() {
  return <GenericPage title="Duplicar Projeto" subtitle="Duplique um projeto existente com suas configurações" items={[
    { name: 'neural-api → cópia', desc: 'Duplicar neural-api com todas as configurações.', meta: '12 seções · configs', status: 'Ativo' },
    { name: 'web-ui-kit → cópia', desc: 'Duplicar web-ui-kit com todas as configurações.', meta: '9 seções · configs', status: 'Ativo' },
    { name: 'mobile-sdk → cópia', desc: 'Duplicar mobile-sdk com todas as configurações.', meta: '11 seções · configs', status: 'Ativo' },
  ]} cta="Duplicar" />;
}
