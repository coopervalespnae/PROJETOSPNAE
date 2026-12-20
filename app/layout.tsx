import type { Metadata } from 'next';
import './style.css';
export const metadata: Metadata = { title: 'Gerador de Projeto PNAE | COOPERVALES', description: 'Geração e conferência de projetos de venda PNAE.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }
