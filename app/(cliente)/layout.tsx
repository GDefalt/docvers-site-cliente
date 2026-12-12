import ClienteShell from '@/components/shell/ClienteShell';

export default function ClienteLayout({ children }: { children: React.ReactNode }) {
  return <ClienteShell>{children}</ClienteShell>;
}
