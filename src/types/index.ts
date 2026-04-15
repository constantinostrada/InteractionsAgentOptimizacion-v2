// Global type definitions for the application

// Example user type
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Example API response type
export interface ApiResponse<T> {
  data: T;
  message: string;
  status: 'success' | 'error';
}

// Example form data type
export interface FormState<T> {
  values: T;
  errors: Record<string, string>;
  isSubmitting: boolean;
  isValid: boolean;
}

// ---------------------------------------------------------------------------
// Contacts
// ---------------------------------------------------------------------------

export type ContactTag = 'cliente' | 'proveedor' | 'socio' | 'otro';

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  tag: ContactTag;
  notes: string;
  avatarColor: string;
  createdAt: string;
  updatedAt: string;
}

export type ContactFormData = Omit<Contact, 'id' | 'avatarColor' | 'createdAt' | 'updatedAt'>;

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;