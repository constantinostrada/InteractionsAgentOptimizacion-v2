/**
 * Contacts data layer — mock in-memory store with seeded sample data.
 * In a real application this would call an API or database.
 */

import { Contact, ContactFormData } from '@/types';
import { generateId } from '@/lib/utils';

const AVATAR_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#f43f5e',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#14b8a6',
  '#06b6d4',
  '#3b82f6',
];

function randomColor(): string {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

function now(): string {
  return new Date().toISOString();
}

const SEED_CONTACTS: Contact[] = [
  {
    id: 'c1',
    firstName: 'Ana',
    lastName: 'García',
    email: 'ana.garcia@ejemplo.com',
    phone: '+34 612 345 678',
    company: 'Acme Corp',
    position: 'Directora de Marketing',
    tag: 'cliente',
    notes: 'Cliente desde 2022. Prefiere comunicación por email.',
    avatarColor: '#6366f1',
    createdAt: '2024-01-15T10:00:00.000Z',
    updatedAt: '2024-03-10T14:30:00.000Z',
  },
  {
    id: 'c2',
    firstName: 'Carlos',
    lastName: 'Martínez',
    email: 'carlos.martinez@proveedor.es',
    phone: '+34 699 876 543',
    company: 'Suministros Tech',
    position: 'Gerente Comercial',
    tag: 'proveedor',
    notes: 'Contacto principal para hardware. Descuento del 15%.',
    avatarColor: '#22c55e',
    createdAt: '2024-02-01T09:00:00.000Z',
    updatedAt: '2024-02-01T09:00:00.000Z',
  },
  {
    id: 'c3',
    firstName: 'Laura',
    lastName: 'Sánchez',
    email: 'laura@socios-invest.com',
    phone: '+34 655 111 222',
    company: 'Socios Invest',
    position: 'Socia Fundadora',
    tag: 'socio',
    notes: 'Reunión trimestral. Interesada en expansión al mercado europeo.',
    avatarColor: '#ec4899',
    createdAt: '2023-11-20T16:00:00.000Z',
    updatedAt: '2024-04-05T11:00:00.000Z',
  },
  {
    id: 'c4',
    firstName: 'Miguel',
    lastName: 'López',
    email: 'mlopez@consultores.net',
    phone: '+34 677 333 444',
    company: 'Consultores Asociados',
    position: 'Consultor Senior',
    tag: 'otro',
    notes: '',
    avatarColor: '#f97316',
    createdAt: '2024-03-05T08:30:00.000Z',
    updatedAt: '2024-03-05T08:30:00.000Z',
  },
  {
    id: 'c5',
    firstName: 'Sofía',
    lastName: 'Romero',
    email: 'sofia.romero@bigclient.io',
    phone: '+34 666 555 777',
    company: 'BigClient IO',
    position: 'CTO',
    tag: 'cliente',
    notes: 'Proyecto prioritario. Reunión mensual de seguimiento.',
    avatarColor: '#06b6d4',
    createdAt: '2023-09-01T12:00:00.000Z',
    updatedAt: '2024-05-01T09:45:00.000Z',
  },
];

// ---------------------------------------------------------------------------
// In-memory store (singleton, resets on server restart in dev)
// ---------------------------------------------------------------------------

let store: Contact[] = [...SEED_CONTACTS];

export function getAllContacts(): Contact[] {
  return [...store].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function getContactById(id: string): Contact | null {
  return store.find((c) => c.id === id) ?? null;
}

export function createContact(data: ContactFormData): Contact {
  const contact: Contact = {
    ...data,
    id: generateId(12),
    avatarColor: randomColor(),
    createdAt: now(),
    updatedAt: now(),
  };
  store = [contact, ...store];
  return contact;
}

export function updateContact(
  id: string,
  data: ContactFormData
): Contact | null {
  const index = store.findIndex((c) => c.id === id);
  if (index === -1) return null;
  const updated: Contact = {
    ...store[index],
    ...data,
    updatedAt: now(),
  };
  store = [...store.slice(0, index), updated, ...store.slice(index + 1)];
  return updated;
}

export function deleteContact(id: string): boolean {
  const prev = store.length;
  store = store.filter((c) => c.id !== id);
  return store.length < prev;
}
