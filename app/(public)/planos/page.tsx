import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "Planos e Preços — DocVers" };

export default function Page() {
  return <Content />;
}
