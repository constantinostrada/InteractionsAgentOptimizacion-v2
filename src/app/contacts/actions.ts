'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  createContact,
  updateContact,
  deleteContact,
} from '@/lib/contacts';
import { ContactFormData, ContactFormErrors, ContactTag } from '@/types';

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const TAG_VALUES: ContactTag[] = ['cliente', 'proveedor', 'socio', 'otro'];

function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.firstName.trim()) errors.firstName = 'El nombre es obligatorio.';
  if (!data.lastName.trim()) errors.lastName = 'El apellido es obligatorio.';

  if (!data.email.trim()) {
    errors.email = 'El email es obligatorio.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Introduce un email válido.';
  }

  if (data.phone && !/^[+\d\s\-().]{6,20}$/.test(data.phone)) {
    errors.phone = 'Introduce un teléfono válido.';
  }

  if (!TAG_VALUES.includes(data.tag)) {
    errors.tag = 'Selecciona una categoría válida.';
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Action state type
// ---------------------------------------------------------------------------

export interface ContactActionState {
  errors?: ContactFormErrors;
  message?: string;
}

// ---------------------------------------------------------------------------
// Create contact
// ---------------------------------------------------------------------------

export async function createContactAction(
  _prev: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const data: ContactFormData = {
    firstName: (formData.get('firstName') as string) ?? '',
    lastName: (formData.get('lastName') as string) ?? '',
    email: (formData.get('email') as string) ?? '',
    phone: (formData.get('phone') as string) ?? '',
    company: (formData.get('company') as string) ?? '',
    position: (formData.get('position') as string) ?? '',
    tag: (formData.get('tag') as ContactTag) ?? 'otro',
    notes: (formData.get('notes') as string) ?? '',
  };

  const errors = validateContactForm(data);
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const contact = createContact(data);
  revalidatePath('/contacts');
  redirect(`/contacts/${contact.id}`);
}

// ---------------------------------------------------------------------------
// Update contact
// ---------------------------------------------------------------------------

export async function updateContactAction(
  id: string,
  _prev: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const data: ContactFormData = {
    firstName: (formData.get('firstName') as string) ?? '',
    lastName: (formData.get('lastName') as string) ?? '',
    email: (formData.get('email') as string) ?? '',
    phone: (formData.get('phone') as string) ?? '',
    company: (formData.get('company') as string) ?? '',
    position: (formData.get('position') as string) ?? '',
    tag: (formData.get('tag') as ContactTag) ?? 'otro',
    notes: (formData.get('notes') as string) ?? '',
  };

  const errors = validateContactForm(data);
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const updated = updateContact(id, data);
  if (!updated) {
    return { message: 'Contacto no encontrado.' };
  }

  revalidatePath('/contacts');
  revalidatePath(`/contacts/${id}`);
  return { message: 'Contacto actualizado correctamente.' };
}

// ---------------------------------------------------------------------------
// Delete contact
// ---------------------------------------------------------------------------

export async function deleteContactAction(id: string): Promise<void> {
  deleteContact(id);
  revalidatePath('/contacts');
  redirect('/contacts');
}
