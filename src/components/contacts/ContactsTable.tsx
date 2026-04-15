'use client';

import { Contact } from '@/types/contact';
import styles from './ContactsTable.module.css';

interface ContactsTableProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

const AVATAR_COLORS = [
  '#6366f1', '#8b5cf6', '#06b6d4', '#10b981',
  '#f59e0b', '#ef4444', '#ec4899', '#3b82f6',
];

function getAvatarColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function ContactsTable({
  contacts,
  onEdit,
  onDelete,
}: ContactsTableProps) {
  if (contacts.length === 0) {
    return (
      <div className={styles.empty}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true" className={styles.emptyIcon}>
          <circle cx="24" cy="18" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className={styles.emptyTitle}>No hay contactos</p>
        <p className={styles.emptySubtitle}>Agrega un nuevo contacto con el botón de arriba.</p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Nombre</th>
            <th className={styles.th}>Email</th>
            <th className={styles.th}>Empresa</th>
            <th className={styles.th}>Teléfono</th>
            <th className={styles.th}>Creado</th>
            <th className={styles.thActions}>
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id} className={styles.row}>
              <td className={styles.td}>
                <div className={styles.nameCell}>
                  <span
                    className={styles.avatar}
                    style={{ background: getAvatarColor(contact.id) }}
                    aria-hidden="true"
                  >
                    {getInitials(contact.name)}
                  </span>
                  <span className={styles.name}>{contact.name}</span>
                </div>
              </td>
              <td className={styles.td}>
                <a
                  href={`mailto:${contact.email}`}
                  className={styles.emailLink}
                >
                  {contact.email}
                </a>
              </td>
              <td className={styles.td}>
                <span className={styles.companyBadge}>{contact.company}</span>
              </td>
              <td className={styles.td}>
                <span className={styles.phone}>{contact.phone}</span>
              </td>
              <td className={styles.td}>
                <span className={styles.date}>{formatDate(contact.createdAt)}</span>
              </td>
              <td className={styles.tdActions}>
                <div className={styles.actionBtns}>
                  <button
                    className={styles.editBtn}
                    onClick={() => onEdit(contact)}
                    aria-label={`Editar ${contact.name}`}
                    title="Editar"
                  >
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                      <path
                        d="M11.854.146a.5.5 0 0 0-.707 0l-1.5 1.5.707.707 1.5-1.5-.707-.707zM9.5 2.5l-7 7V12h2.5l7-7L9.5 2.5zM3.5 11H2.5v-1l6.5-6.5 1 1L3.5 11z"
                        fill="currentColor"
                      />
                    </svg>
                    Editar
                  </button>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => onDelete(contact)}
                    aria-label={`Eliminar ${contact.name}`}
                    title="Eliminar"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d="M1 3h12M5 3V2h4v1M2 3l.8 9.2A1 1 0 0 0 3.8 13h6.4a1 1 0 0 0 1-.8L12 3"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
