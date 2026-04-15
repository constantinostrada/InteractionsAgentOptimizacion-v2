'use client';

import { useState, useTransition } from 'react';
import { ContactActionState } from '@/app/contacts/actions';
import { Contact, ContactTag } from '@/types';
import styles from './ContactForm.module.css';

const TAG_OPTIONS: { value: ContactTag; label: string }[] = [
  { value: 'cliente', label: 'Cliente' },
  { value: 'proveedor', label: 'Proveedor' },
  { value: 'socio', label: 'Socio' },
  { value: 'otro', label: 'Otro' },
];

interface ContactFormProps {
  contact?: Contact;
  action: (
    prev: ContactActionState,
    formData: FormData
  ) => Promise<ContactActionState>;
  submitLabel?: string;
  onCancel?: () => void;
}

const initialState: ContactActionState = {};

export function ContactForm({
  contact,
  action,
  submitLabel = 'Guardar',
  onCancel,
}: ContactFormProps) {
  const [state, setState] = useState<ContactActionState>(initialState);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await action(state, formData);
      setState(result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      {state.message && !state.errors && (
        <div className={styles.successBanner} role="status">
          <span className={styles.successIcon}>✓</span>
          {state.message}
        </div>
      )}

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="firstName" className={styles.label}>
            Nombre <span className={styles.required}>*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            defaultValue={contact?.firstName ?? ''}
            className={`${styles.input} ${state.errors?.firstName ? styles.inputError : ''}`}
            placeholder="Ana"
            autoComplete="given-name"
          />
          {state.errors?.firstName && (
            <p className={styles.errorText} role="alert">
              {state.errors.firstName}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="lastName" className={styles.label}>
            Apellido <span className={styles.required}>*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            defaultValue={contact?.lastName ?? ''}
            className={`${styles.input} ${state.errors?.lastName ? styles.inputError : ''}`}
            placeholder="García"
            autoComplete="family-name"
          />
          {state.errors?.lastName && (
            <p className={styles.errorText} role="alert">
              {state.errors.lastName}
            </p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email <span className={styles.required}>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={contact?.email ?? ''}
            className={`${styles.input} ${state.errors?.email ? styles.inputError : ''}`}
            placeholder="ana@ejemplo.com"
            autoComplete="email"
          />
          {state.errors?.email && (
            <p className={styles.errorText} role="alert">
              {state.errors.email}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone" className={styles.label}>
            Teléfono
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            defaultValue={contact?.phone ?? ''}
            className={`${styles.input} ${state.errors?.phone ? styles.inputError : ''}`}
            placeholder="+34 600 000 000"
            autoComplete="tel"
          />
          {state.errors?.phone && (
            <p className={styles.errorText} role="alert">
              {state.errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="company" className={styles.label}>
            Empresa
          </label>
          <input
            id="company"
            name="company"
            type="text"
            defaultValue={contact?.company ?? ''}
            className={styles.input}
            placeholder="Acme Corp"
            autoComplete="organization"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="position" className={styles.label}>
            Cargo
          </label>
          <input
            id="position"
            name="position"
            type="text"
            defaultValue={contact?.position ?? ''}
            className={styles.input}
            placeholder="Directora de Marketing"
            autoComplete="organization-title"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="tag" className={styles.label}>
          Categoría <span className={styles.required}>*</span>
        </label>
        <select
          id="tag"
          name="tag"
          defaultValue={contact?.tag ?? 'otro'}
          className={`${styles.select} ${state.errors?.tag ? styles.inputError : ''}`}
        >
          {TAG_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {state.errors?.tag && (
          <p className={styles.errorText} role="alert">
            {state.errors.tag}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="notes" className={styles.label}>
          Notas
        </label>
        <textarea
          id="notes"
          name="notes"
          defaultValue={contact?.notes ?? ''}
          className={styles.textarea}
          placeholder="Información adicional sobre el contacto..."
          rows={4}
        />
      </div>

      <div className={styles.actions}>
        {onCancel && (
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onCancel}
            disabled={isPending}
          >
            Cancelar
          </button>
        )}
        <button type="submit" className={styles.submitButton} disabled={isPending}>
          {isPending ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              Guardando…
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}
