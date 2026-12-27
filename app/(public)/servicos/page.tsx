import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "DocVers - Serviços | Gestão Documental para Redes de Ensino" };

export default function Page() {
  return <Content />;
}
