'use client';

import { useState, useMemo } from 'react';
import { Contact, ContactFormData } from '@/types/contact';
import { initialContacts } from '@/lib/data/contacts';
import { generateId } from '@/lib/utils';
import ContactStats from '@/components/contacts/ContactStats';
import ContactSearch from '@/components/contacts/ContactSearch';
import ContactsTable from '@/components/contacts/ContactsTable';
import ContactModal from '@/components/contacts/ContactModal';
import DeleteConfirmModal from '@/components/contacts/DeleteConfirmModal';
import styles from './page.module.css';

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);

  // Real-time filtered contacts
  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q)
    );
  }, [contacts, searchQuery]);

  function handleAddNew() {
    setEditingContact(null);
    setIsModalOpen(true);
  }

  function handleEdit(contact: Contact) {
    setEditingContact(contact);
    setIsModalOpen(true);
  }

  function handleSave(data: ContactFormData) {
    if (editingContact) {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === editingContact.id
            ? { ...c, ...data, phone: data.phone || undefined }
            : c
        )
      );
    } else {
      const newContact: Contact = {
        id: generateId(),
        ...data,
        phone: data.phone || undefined,
        createdAt: new Date(),
      };
      setContacts((prev) => [...prev, newContact]);
    }
    setIsModalOpen(false);
    setEditingContact(null);
  }

  function handleDeleteRequest(contact: Contact) {
    setDeletingContact(contact);
  }

  function handleDeleteConfirm() {
    if (deletingContact) {
      setContacts((prev) => prev.filter((c) => c.id !== deletingContact.id));
      setDeletingContact(null);
    }
  }

  function handleModalClose() {
    setIsModalOpen(false);
    setEditingContact(null);
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>Contactos</h1>
            <p className={styles.pageSubtitle}>
              Gestiona tu lista de contactos
            </p>
          </div>
          <button className={styles.addBtn} onClick={handleAddNew}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nuevo contacto
          </button>
        </div>

        {/* Statistics */}
        <ContactStats contacts={contacts} />

        {/* Search toolbar */}
        <div className={styles.toolbar}>
          <ContactSearch
            value={searchQuery}
            onChange={setSearchQuery}
            resultCount={filteredContacts.length}
            totalCount={contacts.length}
          />
        </div>

        {/* Table */}
        <ContactsTable
          contacts={filteredContacts}
          searchQuery={searchQuery}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />
      </div>

      {/* Modals */}
      {isModalOpen && (
        <ContactModal
          contact={editingContact}
          onSave={handleSave}
          onClose={handleModalClose}
        />
      )}

      {deletingContact && (
        <DeleteConfirmModal
          contact={deletingContact}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingContact(null)}
        />
      )}
    </div>
  );
}
