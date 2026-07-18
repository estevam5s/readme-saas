import GenericPage from '@/components/dashboard/GenericPage';

export default function ThemePage() {
  return <GenericPage title="Tema Claro/Escuro" subtitle="Alterne entre tema claro e escuro" items={[
    { name: 'Tema Claro', desc: 'Interface com fundo claro.', meta: 'Selecionado', status: 'Ativo' },
    { name: 'Tema Escuro', desc: 'Interface com fundo escuro.', meta: 'Disponível', status: 'Ativo' },
    { name: 'Tema do Sistema', desc: 'Segue a preferência do sistema.', meta: 'Disponível', status: 'Ativo' },
  ]} cta="Aplicar" />;
}
