import GenericPage from '@/components/dashboard/GenericPage';

export default function LanguagePage() {
  return <GenericPage title="Idioma" subtitle="Selecione o idioma da interface" items={[
    { name: 'Português (Brasil)', desc: 'Idioma atual da interface.', meta: 'Selecionado', status: 'Ativo' },
    { name: 'English (US)', desc: 'English language.', meta: 'Disponível', status: 'Ativo' },
    { name: 'Español', desc: 'Idioma español.', meta: 'Disponível', status: 'Ativo' },
    { name: 'Français', desc: 'Langue française.', meta: 'Disponível', status: 'Ativo' },
    { name: 'Deutsch', desc: 'Deutsche Sprache.', meta: 'Disponível', status: 'Ativo' },
    { name: '日本語', desc: '日本語', meta: 'Disponível', status: 'Ativo' },
  ]} cta="Aplicar" />;
}
