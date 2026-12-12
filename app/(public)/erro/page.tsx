import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "DocVers — Estados de Sistema (404, 500 e Manutenção)" };

export default function Page() {
  return <Content />;
}
