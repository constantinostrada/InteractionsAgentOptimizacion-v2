import { ContactTag } from '@/types';
import styles from './ContactTagBadge.module.css';

const TAG_LABELS: Record<ContactTag, string> = {
  cliente: 'Cliente',
  proveedor: 'Proveedor',
  socio: 'Socio',
  otro: 'Otro',
};

interface ContactTagBadgeProps {
  tag: ContactTag;
}

export function ContactTagBadge({ tag }: ContactTagBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[tag]}`}>
      {TAG_LABELS[tag]}
    </span>
  );
}
