import Link from 'next/link';
import { getAllContacts } from '@/lib/contacts';
import { ContactCard } from '@/components/contacts/ContactCard';
import styles from './page.module.css';

export default function ContactsPage() {
  const contacts = getAllContacts();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Contactos</h1>
            <p className={styles.subtitle}>
              {contacts.length}{' '}
              {contacts.length === 1 ? 'contacto' : 'contactos'}
            </p>
          </div>
          <Link href="/contacts/new" className={styles.newButton}>
            + Nuevo contacto
          </Link>
        </div>

        {contacts.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyIcon}>👤</p>
            <p className={styles.emptyTitle}>Sin contactos</p>
            <p className={styles.emptyDesc}>
              Añade tu primer contacto para empezar.
            </p>
            <Link href="/contacts/new" className={styles.newButton}>
              + Nuevo contacto
            </Link>
          </div>
        ) : (
          <ul className={styles.list} role="list">
            {contacts.map((contact) => (
              <li key={contact.id}>
                <ContactCard contact={contact} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
