import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "Conta — DocVers" };

export default function Page() {
  return <Content />;
}
