import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "DocVers - Conta (Plano e faturas)" };

export default function Page() {
  return <Content />;
}
