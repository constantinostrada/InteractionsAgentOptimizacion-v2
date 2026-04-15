import Link from 'next/link';
import { Contact } from '@/types';
import { ContactAvatar } from '@/components/contacts/ContactAvatar';
import { ContactTagBadge } from '@/components/contacts/ContactTagBadge';
import styles from './ContactCard.module.css';

interface ContactCardProps {
  contact: Contact;
}

export function ContactCard({ contact }: ContactCardProps) {
  return (
    <Link href={`/contacts/${contact.id}`} className={styles.card}>
      <div className={styles.avatarWrapper}>
        <ContactAvatar
          firstName={contact.firstName}
          lastName={contact.lastName}
          color={contact.avatarColor}
          size="md"
        />
      </div>

      <div className={styles.info}>
        <div className={styles.nameRow}>
          <span className={styles.name}>
            {contact.firstName} {contact.lastName}
          </span>
          <ContactTagBadge tag={contact.tag} />
        </div>

        {(contact.position || contact.company) && (
          <p className={styles.role}>
            {[contact.position, contact.company].filter(Boolean).join(' · ')}
          </p>
        )}

        <p className={styles.email}>{contact.email}</p>
      </div>

      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </Link>
  );
}
