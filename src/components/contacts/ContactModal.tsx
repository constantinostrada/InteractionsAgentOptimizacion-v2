'use client';

import { useEffect, useRef, useState } from 'react';
import { Contact, ContactFormData, ContactFormErrors } from '@/types/contact';
import styles from './ContactModal.module.css';

interface ContactModalProps {
  contact: Contact | null;
  onClose: () => void;
  onSave: (data: ContactFormData) => void;
}

const EMPTY_FORM: ContactFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
};

function validate(values: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) errors.name = 'El nombre es obligatorio.';
  if (!values.email.trim()) {
    errors.email = 'El email es obligatorio.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Introduce un email válido.';
  }
  if (!values.company.trim()) errors.company = 'La empresa es obligatoria.';
  if (!values.phone.trim()) errors.phone = 'El teléfono es obligatorio.';
  return errors;
}

export default function ContactModal({
  contact,
  onClose,
  onSave,
}: ContactModalProps) {
  const isEdit = contact !== null;
  const [values, setValues] = useState<ContactFormData>(
    contact
      ? {
          name: contact.name,
          email: contact.email,
          company: contact.company,
          phone: contact.phone,
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Focus first input on open
  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const nextErrors = validate(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name as keyof ContactFormErrors] }));
    }
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validate(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name as keyof ContactFormErrors] }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched: Record<string, boolean> = {
      name: true, email: true, company: true, phone: true,
    };
    setTouched(allTouched);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onSave(values);
    }
  }

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === overlayRef.current) onClose();
  }

  return (
    <div
      className={styles.overlay}
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={styles.modal}>
        <header className={styles.header}>
          <h2 id="modal-title" className={styles.title}>
            {isEdit ? 'Editar contacto' : 'Nuevo contacto'}
          </h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Cerrar"
            type="button"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">
              Nombre <span className={styles.required}>*</span>
            </label>
            <input
              ref={firstInputRef}
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(styles.input, errors.name ? styles.inputError : '')}
              placeholder="Ej. Ana García"
              autoComplete="name"
            />
            {errors.name && (
              <span className={styles.errorMsg} role="alert">{errors.name}</span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="email">
              Email <span className={styles.required}>*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(styles.input, errors.email ? styles.inputError : '')}
              placeholder="ana@empresa.com"
              autoComplete="email"
            />
            {errors.email && (
              <span className={styles.errorMsg} role="alert">{errors.email}</span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="company">
              Empresa <span className={styles.required}>*</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={values.company}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(styles.input, errors.company ? styles.inputError : '')}
              placeholder="Ej. TechCorp S.A."
              autoComplete="organization"
            />
            {errors.company && (
              <span className={styles.errorMsg} role="alert">{errors.company}</span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="phone">
              Teléfono <span className={styles.required}>*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(styles.input, errors.phone ? styles.inputError : '')}
              placeholder="+34 600 000 000"
              autoComplete="tel"
            />
            {errors.phone && (
              <span className={styles.errorMsg} role="alert">{errors.phone}</span>
            )}
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={styles.saveBtn}>
              {isEdit ? 'Guardar cambios' : 'Crear contacto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
