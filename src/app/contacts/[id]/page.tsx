import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getContactById } from '@/lib/contacts';
import { ContactAvatar } from '@/components/contacts/ContactAvatar';
import { ContactTagBadge } from '@/components/contacts/ContactTagBadge';
import { DeleteContactButton } from '@/components/contacts/DeleteContactButton';
import { formatDate } from '@/lib/utils';
import styles from './page.module.css';

interface ContactDetailPageProps {
  params: { id: string };
}

export async function generateMetadata({
  params,
}: ContactDetailPageProps): Promise<Metadata> {
  const contact = getContactById(params.id);
  if (!contact) return { title: 'Contacto no encontrado' };
  return {
    title: `${contact.firstName} ${contact.lastName} | Contactos`,
    description: `Detalle de contacto: ${contact.firstName} ${contact.lastName}`,
  };
}

export default function ContactDetailPage({ params }: ContactDetailPageProps) {
  const contact = getContactById(params.id);

  if (!contact) notFound();

  const fullName = `${contact.firstName} ${contact.lastName}`;

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Navegación">
          <Link href="/contacts" className={styles.backLink}>
            ← Contactos
          </Link>
        </nav>

        {/* Hero card */}
        <div className={styles.heroCard}>
          <div className={styles.heroTop}>
            <ContactAvatar
              firstName={contact.firstName}
              lastName={contact.lastName}
              color={contact.avatarColor}
              size="lg"
            />
            <div className={styles.heroInfo}>
              <div className={styles.nameRow}>
                <h1 className={styles.name}>{fullName}</h1>
                <ContactTagBadge tag={contact.tag} />
              </div>
              {(contact.position || contact.company) && (
                <p className={styles.role}>
                  {[contact.position, contact.company].filter(Boolean).join(' · ')}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <Link
              href={`/contacts/${contact.id}/edit`}
              className={styles.editButton}
            >
              ✏️ Editar
            </Link>
            <DeleteContactButton
              contactId={contact.id}
              contactName={fullName}
            />
          </div>
        </div>

        {/* Detail sections */}
        <div className={styles.sections}>
          {/* Contact info */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Información de contacto</h2>
            <dl className={styles.fieldList}>
              <div className={styles.fieldRow}>
                <dt className={styles.fieldLabel}>Email</dt>
                <dd className={styles.fieldValue}>
                  <a
                    href={`mailto:${contact.email}`}
                    className={styles.link}
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>

              {contact.phone && (
                <div className={styles.fieldRow}>
                  <dt className={styles.fieldLabel}>Teléfono</dt>
                  <dd className={styles.fieldValue}>
                    <a href={`tel:${contact.phone}`} className={styles.link}>
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              )}

              {contact.company && (
                <div className={styles.fieldRow}>
                  <dt className={styles.fieldLabel}>Empresa</dt>
                  <dd className={styles.fieldValue}>{contact.company}</dd>
                </div>
              )}

              {contact.position && (
                <div className={styles.fieldRow}>
                  <dt className={styles.fieldLabel}>Cargo</dt>
                  <dd className={styles.fieldValue}>{contact.position}</dd>
                </div>
              )}

              <div className={styles.fieldRow}>
                <dt className={styles.fieldLabel}>Categoría</dt>
                <dd className={styles.fieldValue}>
                  <ContactTagBadge tag={contact.tag} />
                </dd>
              </div>
            </dl>
          </section>

          {/* Notes */}
          {contact.notes && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Notas</h2>
              <p className={styles.notes}>{contact.notes}</p>
            </section>
          )}

          {/* Metadata */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Registro</h2>
            <dl className={styles.fieldList}>
              <div className={styles.fieldRow}>
                <dt className={styles.fieldLabel}>Creado</dt>
                <dd className={styles.fieldValue}>
                  {formatDate(contact.createdAt, {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </dd>
              </div>
              <div className={styles.fieldRow}>
                <dt className={styles.fieldLabel}>Última actualización</dt>
                <dd className={styles.fieldValue}>
                  {formatDate(contact.updatedAt, {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}
