'use client';

import { useEffect, useState } from 'react';
import { Contact, ContactFormData } from '@/types/contact';
import styles from './ContactModal.module.css';

interface ContactModalProps {
  contact?: Contact | null;
  onSave: (data: ContactFormData) => void;
  onClose: () => void;
}

const EMPTY_FORM: ContactFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
};

function validate(data: ContactFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.name.trim()) errors.name = 'El nombre es obligatorio';
  if (!data.email.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Email inválido';
  }
  if (!data.company.trim()) errors.company = 'La empresa es obligatoria';
  return errors;
}

export default function ContactModal({ contact, onSave, onClose }: ContactModalProps) {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isEditing = !!contact;

  useEffect(() => {
    if (contact) {
      setForm({
        name: contact.name,
        email: contact.email,
        company: contact.company,
        phone: contact.phone ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [contact]);

  function handleChange(field: keyof ContactFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave(form);
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className={styles.header}>
          <h2 id="modal-title" className={styles.title}>
            {isEditing ? 'Editar contacto' : 'Nuevo contacto'}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-name">
              Nombre <span className={styles.required}>*</span>
            </label>
            <input
              id="contact-name"
              className={`${styles.input} ${errors.name ? styles.error : ''}`}
              type="text"
              placeholder="Ej: Ana García"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-email">
              Email <span className={styles.required}>*</span>
            </label>
            <input
              id="contact-email"
              className={`${styles.input} ${errors.email ? styles.error : ''}`}
              type="email"
              placeholder="Ej: ana@empresa.com"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
            {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-company">
              Empresa <span className={styles.required}>*</span>
            </label>
            <input
              id="contact-company"
              className={`${styles.input} ${errors.company ? styles.error : ''}`}
              type="text"
              placeholder="Ej: TechCorp"
              value={form.company}
              onChange={(e) => handleChange('company', e.target.value)}
            />
            {errors.company && <span className={styles.errorMsg}>{errors.company}</span>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-phone">
              Teléfono <span style={{ color: '#9ca3af', fontWeight: 400 }}>(opcional)</span>
            </label>
            <input
              id="contact-phone"
              className={styles.input}
              type="tel"
              placeholder="Ej: +34 612 345 678"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
          </div>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={styles.submitBtn}>
              {isEditing ? 'Guardar cambios' : 'Agregar contacto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
