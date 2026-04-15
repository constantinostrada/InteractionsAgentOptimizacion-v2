'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  updateContactAction,
  ContactActionState,
} from '@/app/contacts/actions';
import { ContactForm } from '@/components/contacts/ContactForm';
import { Contact } from '@/types';

interface EditContactFormProps {
  contact: Contact;
}

export function EditContactForm({ contact }: EditContactFormProps) {
  const router = useRouter();

  const boundAction = useCallback(
    (prev: ContactActionState, formData: FormData) =>
      updateContactAction(contact.id, prev, formData),
    [contact.id]
  );

  const handleCancel = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <ContactForm
      contact={contact}
      action={boundAction}
      submitLabel="Guardar cambios"
      onCancel={handleCancel}
    />
  );
}
