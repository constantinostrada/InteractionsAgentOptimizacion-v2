'use client';

import { useEffect, useRef } from 'react';
import { Contact } from '@/types/contact';
import styles from './DeleteConfirmModal.module.css';

interface DeleteConfirmModalProps {
  contact: Contact;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmModal({
  contact,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cancelBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onCancel]);

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === overlayRef.current) onCancel();
  }

  return (
    <div
      className={styles.overlay}
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
    >
      <div className={styles.modal}>
        <div className={styles.iconWrapper}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path
              d="M14 3C7.925 3 3 7.925 3 14s4.925 11 11 11 11-4.925 11-11S20.075 3 14 3zm0 6a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1zm0 9a1.25 1.25 0 1 1 0-2.5A1.25 1.25 0 0 1 14 18z"
              fill="currentColor"
            />
          </svg>
        </div>

        <h2 id="delete-title" className={styles.title}>
          Eliminar contacto
        </h2>
        <p className={styles.description}>
          ¿Estás seguro de que quieres eliminar a{' '}
          <strong>{contact.name}</strong>? Esta acción no se puede deshacer.
        </p>

        <div className={styles.actions}>
          <button
            ref={cancelBtnRef}
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={styles.deleteBtn}
            onClick={onConfirm}
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
