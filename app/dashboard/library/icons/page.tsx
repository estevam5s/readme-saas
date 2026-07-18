import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryIconsPage() {
  return (
    <GenericPage
      title="Inserir Ícones"
      subtitle="Ícones SVG prontos para uso"
      items={[
        { name: 'GitHub', desc: 'Ícone do GitHub em SVG.', meta: 'SVG · 24x24', status: 'Ativo' },
        { name: 'Twitter', desc: 'Ícone do Twitter em SVG.', meta: 'SVG · 24x24', status: 'Ativo' },
        { name: 'Discord', desc: 'Ícone do Discord em SVG.', meta: 'SVG · 24x24', status: 'Ativo' },
        { name: 'Docker', desc: 'Ícone do Docker em SVG.', meta: 'SVG · 24x24', status: 'Ativo' },
      ]}
      cta="Inserir ícone"
    />
  );
}
