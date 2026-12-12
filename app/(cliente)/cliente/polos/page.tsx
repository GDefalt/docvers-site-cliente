import type { Metadata } from 'next';
import Content from './content';

export const metadata: Metadata = { title: "Polos — DocVers" };

export default function Page() {
  return <Content />;
}
