import type { Metadata } from 'next';
import styles from './contacts.module.css';

export const metadata: Metadata = {
  title: 'Contactos | InteractionsAgentOptimizacion-v2',
  description: 'Gestión de contactos',
};

export default function ContactsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={styles.layout}>{children}</div>;
}
