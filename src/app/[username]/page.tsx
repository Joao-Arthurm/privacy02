import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import ProfileView from '@/components/ProfileView';

export default async function ModelPage({ params }: { params: { username: string } }) {
  const { username } = params;

  // Carrega todos os modelos do "banco de dados" global
  const filePath = path.join(process.cwd(), 'src', 'data', 'models.json');
  let models = [];
  
  if (fs.existsSync(filePath)) {
    models = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }

  // Busca o modelo pelo username (ignorando case)
  const model = models.find((m: any) => 
    m.profile.username.toLowerCase() === username.toLowerCase()
  );

  // Se não encontrar, retorna 404
  if (!model) {
    notFound();
  }

  return <ProfileView data={model} />;
}

// Opcional: Gerar parâmetros estáticos para build/cache se necessário em produção
export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'src', 'data', 'models.json');
  if (!fs.existsSync(filePath)) return [];
  
  const models = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  return models.map((m: any) => ({
    username: m.profile.username,
  }));
}
