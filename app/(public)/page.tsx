import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "DocVers — Gestão e Versionamento de Documentos para Instituições de Ensino" };

export default function Page() {
  return <Content />;
}
