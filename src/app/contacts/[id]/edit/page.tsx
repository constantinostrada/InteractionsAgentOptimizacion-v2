import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getContactById } from '@/lib/contacts';
import { ContactAvatar } from '@/components/contacts/ContactAvatar';
import { EditContactForm } from '@/components/contacts/EditContactForm';
import styles from './page.module.css';

interface EditContactPageProps {
  params: { id: string };
}

export async function generateMetadata({
  params,
}: EditContactPageProps): Promise<Metadata> {
  const contact = getContactById(params.id);
  if (!contact) return { title: 'Contacto no encontrado' };
  return {
    title: `Editar ${contact.firstName} ${contact.lastName} | Contactos`,
  };
}

export default function EditContactPage({ params }: EditContactPageProps) {
  const contact = getContactById(params.id);

  if (!contact) notFound();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Navegación">
          <Link href="/contacts" className={styles.breadcrumbLink}>
            Contactos
          </Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
          <Link
            href={`/contacts/${contact.id}`}
            className={styles.breadcrumbLink}
          >
            {contact.firstName} {contact.lastName}
          </Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
          <span className={styles.breadcrumbCurrent}>Editar</span>
        </nav>

        {/* Header */}
        <div className={styles.header}>
          <ContactAvatar
            firstName={contact.firstName}
            lastName={contact.lastName}
            color={contact.avatarColor}
            size="md"
          />
          <div>
            <h1 className={styles.title}>Editar contacto</h1>
            <p className={styles.subtitle}>
              {contact.firstName} {contact.lastName}
            </p>
          </div>
        </div>

        {/* Form card */}
        <div className={styles.card}>
          <EditContactForm contact={contact} />
        </div>
      </div>
    </main>
  );
}
