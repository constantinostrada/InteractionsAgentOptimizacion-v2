export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  createdAt: Date;
}

export type ContactFormData = Omit<Contact, 'id' | 'createdAt'>;
