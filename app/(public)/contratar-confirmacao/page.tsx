import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "DocVers — Contratação confirmada!" };

export default function Page() {
  return <Content />;
}
