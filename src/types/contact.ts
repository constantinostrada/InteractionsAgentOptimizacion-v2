// Contact domain types

export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export type ContactFormData = Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>;

export interface ContactFormErrors {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
}
