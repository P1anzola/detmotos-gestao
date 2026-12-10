import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DetMoto | Gestão',
  description: 'Gestão de estoque, vendas e financeiro da DetMoto Vale do Aço.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
