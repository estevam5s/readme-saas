import GenericPage from '@/components/dashboard/GenericPage';

export default function ProfilePage() {
  return <GenericPage title="Perfil" subtitle="Gerencie suas informações pessoais" items={[
    { name: 'Avatar', desc: 'UC · Iniciais do usuário.', meta: 'Upload de imagem', status: 'Ativo' },
    { name: 'Nome', desc: 'Usuario', meta: 'Texto', status: 'Ativo' },
    { name: 'Email', desc: 'usuario@usuario.com', meta: 'Email verificado', status: 'Ativo' },
    { name: 'Empresa', desc: 'ReadmeGen Inc.', meta: 'Texto', status: 'Ativo' },
    { name: 'Cargo', desc: 'Tech Lead', meta: 'Texto', status: 'Ativo' },
    { name: 'Bio', desc: 'Engenheiro de software focado em DX.', meta: 'Textarea', status: 'Ativo' },
  ]} cta="Editar perfil" />;
}
