'use client';

import { useState, useMemo } from 'react';
import { Contact, ContactFormData } from '@/types/contact';
import { INITIAL_CONTACTS } from '@/lib/data/contacts';
import { generateId } from '@/lib/utils';
import ContactsTable from '@/components/contacts/ContactsTable';
import ContactModal from '@/components/contacts/ContactModal';
import DeleteConfirmModal from '@/components/contacts/DeleteConfirmModal';
import styles from './page.module.css';

type ModalState =
  | { type: 'closed' }
  | { type: 'create' }
  | { type: 'edit'; contact: Contact }
  | { type: 'delete'; contact: Contact };

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [modal, setModal] = useState<ModalState>({ type: 'closed' });
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }, [contacts, search]);

  function handleCreate() {
    setModal({ type: 'create' });
  }

  function handleEdit(contact: Contact) {
    setModal({ type: 'edit', contact });
  }

  function handleDelete(contact: Contact) {
    setModal({ type: 'delete', contact });
  }

  function handleSave(data: ContactFormData) {
    if (modal.type === 'create') {
      const now = new Date().toISOString();
      const newContact: Contact = {
        id: generateId(12),
        ...data,
        createdAt: now,
        updatedAt: now,
      };
      setContacts((prev) => [newContact, ...prev]);
    } else if (modal.type === 'edit') {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === modal.contact.id
            ? { ...c, ...data, updatedAt: new Date().toISOString() }
            : c
        )
      );
    }
    setModal({ type: 'closed' });
  }

  function handleConfirmDelete() {
    if (modal.type !== 'delete') return;
    setContacts((prev) => prev.filter((c) => c.id !== modal.contact.id));
    setModal({ type: 'closed' });
  }

  function handleCloseModal() {
    setModal({ type: 'closed' });
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.pageTitle}>Contactos</h1>
            <p className={styles.pageSubtitle}>
              Gestiona tu lista de contactos y sus datos.
            </p>
          </div>
          <button className={styles.addBtn} onClick={handleCreate}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            Nuevo contacto
          </button>
        </div>

        {/* Stats row */}
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{contacts.length}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statCard}>
            <span className={styles.statValue}>
              {new Set(contacts.map((c) => c.company)).size}
            </span>
            <span className={styles.statLabel}>Empresas</span>
          </div>
        </div>

        {/* Search bar */}
        <div className={styles.searchBar}>
          <svg
            className={styles.searchIcon}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="m10 10 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Buscar por nombre, email, empresa o teléfono…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Buscar contactos"
          />
          {search && (
            <button
              className={styles.searchClear}
              onClick={() => setSearch('')}
              aria-label="Limpiar búsqueda"
              type="button"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>

        {/* Results count */}
        {search && (
          <p className={styles.resultsCount}>
            {filtered.length === 0
              ? 'No se encontraron resultados'
              : `Mostrando ${filtered.length} de ${contacts.length} contactos`}
          </p>
        )}

        {/* Table */}
        <ContactsTable
          contacts={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Footer count */}
        {contacts.length > 0 && (
          <p className={styles.footerCount}>
            {contacts.length} contacto{contacts.length !== 1 ? 's' : ''} en total
          </p>
        )}
      </div>

      {/* Modals */}
      {(modal.type === 'create' || modal.type === 'edit') && (
        <ContactModal
          contact={modal.type === 'edit' ? modal.contact : null}
          onClose={handleCloseModal}
          onSave={handleSave}
        />
      )}

      {modal.type === 'delete' && (
        <DeleteConfirmModal
          contact={modal.contact}
          onCancel={handleCloseModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
