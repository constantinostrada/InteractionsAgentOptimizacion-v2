import Link from 'next/link';
import type { Metadata } from 'next';
import { createContactAction } from '@/app/contacts/actions';
import { ContactForm } from '@/components/contacts/ContactForm';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Nuevo contacto | Contactos',
};

export default function NewContactPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Link href="/contacts" className={styles.backLink}>
            ← Contactos
          </Link>
          <h1 className={styles.title}>Nuevo contacto</h1>
        </div>

        <div className={styles.card}>
          <ContactForm action={createContactAction} submitLabel="Crear contacto" />
        </div>
      </div>
    </main>
  );
}
