import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: 'DocVers — Nova documentação' };

export default function Page() {
  return <Content />;
}
