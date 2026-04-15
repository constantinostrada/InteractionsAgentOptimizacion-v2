'use client';

import { Contact } from '@/types/contact';
import styles from './ContactsTable.module.css';

interface ContactsTableProps {
  contacts: Contact[];
  searchQuery: string;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className={styles.highlight}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function ContactsTable({
  contacts,
  searchQuery,
  onEdit,
  onDelete,
}: ContactsTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Empresa</th>
            <th>Teléfono</th>
            <th>Agregado</th>
            <th style={{ width: '80px' }}></th>
          </tr>
        </thead>
        <tbody>
          {contacts.length === 0 ? (
            <tr className={styles.emptyRow}>
              <td colSpan={6}>
                <div className={styles.emptyState}>
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <span className={styles.emptyTitle}>
                    {searchQuery
                      ? 'Sin resultados para tu búsqueda'
                      : 'No hay contactos todavía'}
                  </span>
                  <span className={styles.emptySubtitle}>
                    {searchQuery
                      ? `No se encontró "${searchQuery}"`
                      : 'Agrega tu primer contacto con el botón de arriba'}
                  </span>
                </div>
              </td>
            </tr>
          ) : (
            contacts.map((contact) => (
              <tr key={contact.id}>
                <td>
                  <div className={styles.nameCell}>
                    <div className={styles.avatar}>{getInitials(contact.name)}</div>
                    <span className={styles.nameText}>
                      {highlightMatch(contact.name, searchQuery)}
                    </span>
                  </div>
                </td>
                <td>{highlightMatch(contact.email, searchQuery)}</td>
                <td>
                  <span className={styles.companyBadge}>
                    {highlightMatch(contact.company, searchQuery)}
                  </span>
                </td>
                <td>{contact.phone ?? '—'}</td>
                <td>
                  {contact.createdAt.toLocaleDateString('es-ES', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
                <td>
                  <div className={styles.actionsCell}>
                    <button
                      className={styles.iconBtn}
                      onClick={() => onEdit(contact)}
                      aria-label={`Editar ${contact.name}`}
                      title="Editar"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      className={`${styles.iconBtn} ${styles.delete}`}
                      onClick={() => onDelete(contact)}
                      aria-label={`Eliminar ${contact.name}`}
                      title="Eliminar"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
