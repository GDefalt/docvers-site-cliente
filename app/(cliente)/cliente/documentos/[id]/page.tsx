import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: 'DocVers — Documento' };

export default function Page() {
  return <Content />;
}
