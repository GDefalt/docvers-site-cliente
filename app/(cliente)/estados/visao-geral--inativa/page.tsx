import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "Visão geral — DocVers" };

export default function Page() {
  return <Content />;
}
