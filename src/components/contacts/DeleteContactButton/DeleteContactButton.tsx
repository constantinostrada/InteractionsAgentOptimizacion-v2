'use client';

import { useState, useTransition } from 'react';
import { deleteContactAction } from '@/app/contacts/actions';
import styles from './DeleteContactButton.module.css';

interface DeleteContactButtonProps {
  contactId: string;
  contactName: string;
}

export function DeleteContactButton({
  contactId,
  contactName,
}: DeleteContactButtonProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteContactAction(contactId);
    });
  }

  if (showConfirm) {
    return (
      <div className={styles.confirmRow}>
        <p className={styles.confirmText}>
          ¿Eliminar a <strong>{contactName}</strong>?
        </p>
        <button
          type="button"
          className={styles.confirmDelete}
          onClick={handleDelete}
          disabled={isPending}
        >
          {isPending ? 'Eliminando…' : 'Sí, eliminar'}
        </button>
        <button
          type="button"
          className={styles.cancelDelete}
          onClick={() => setShowConfirm(false)}
          disabled={isPending}
        >
          Cancelar
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className={styles.deleteButton}
      onClick={() => setShowConfirm(true)}
    >
      Eliminar contacto
    </button>
  );
}
