import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InteractionsAgentOptimizacion-v2',
  description: 'A Next.js application for interaction agent optimization',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}