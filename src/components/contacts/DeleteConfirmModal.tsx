'use client';

import { Contact } from '@/types/contact';
import styles from './DeleteConfirmModal.module.css';

interface DeleteConfirmModalProps {
  contact: Contact;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  contact,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <div className={styles.icon}>
          <svg
            width="24"
            height="24"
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
        </div>
        <h2 id="delete-title" className={styles.title}>
          Eliminar contacto
        </h2>
        <p className={styles.body}>
          ¿Estás seguro de que quieres eliminar a{' '}
          <span className={styles.name}>{contact.name}</span>?
          <br />
          Esta acción no se puede deshacer.
        </p>
        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onCancel}>
            Cancelar
          </button>
          <button className={styles.deleteBtn} onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
