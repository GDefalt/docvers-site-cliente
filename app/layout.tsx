import type { Metadata } from 'next';
import GlobalBehavior from '@/components/GlobalBehavior';
import './globals.css';

export const metadata: Metadata = {
  title: "DocVers — Site e Área do cliente",
  description: 'Protótipo navegável do DocVers.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning>
        {children}
        <GlobalBehavior />
      </body>
    </html>
  );
}
