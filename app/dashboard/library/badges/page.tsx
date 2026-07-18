import GenericPage from '@/components/dashboard/GenericPage';

export default function LibraryBadgesPage() {
  return (
    <GenericPage
      title="Inserir Badges"
      subtitle="Badges prontos para usar no seu README"
      items={[
        { name: 'Version', desc: '![version](https://img.shields.io/badge/v-2.4.0-blue)', meta: 'Shields.io', status: 'Ativo' },
        { name: 'License', desc: '![license](https://img.shields.io/badge/license-MIT-green)', meta: 'Shields.io', status: 'Ativo' },
        { name: 'Build', desc: '![build](https://img.shields.io/badge/build-passing-brightgreen)', meta: 'Shields.io', status: 'Ativo' },
        { name: 'Coverage', desc: '![coverage](https://img.shields.io/badge/coverage-98%25-brightgreen)', meta: 'Shields.io', status: 'Ativo' },
        { name: 'Downloads', desc: '![downloads](https://img.shields.io/badge/downloads-1.2M-blue)', meta: 'Shields.io', status: 'Ativo' },
        { name: 'Stars', desc: '![stars](https://img.shields.io/badge/stars-4.2k-yellow)', meta: 'Shields.io', status: 'Ativo' },
      ]}
      cta="Inserir badge"
    />
  );
}
