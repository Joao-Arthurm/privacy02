import siteConfig from '@/data/profile.json';
import ProfileView from '@/components/ProfileView';

export default function Home() {
  // Higienização: Removemos chaves de API secretas antes de enviar ao Cliente (Frontend)
  // Isso protege suas credenciais sem afetar o Checkout (que roda no Servidor)
  const { apiConfig, ...publicData } = siteConfig as any;
  
  return <ProfileView data={publicData as any} />;
}
