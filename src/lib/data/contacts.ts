/**
 * Mock contact data for development and testing.
 * Contains 12 sample contacts covering diverse names, companies and dates.
 */

import type { Contact } from '@/types/contact';
import { toContactId } from '@/types/contact';

export const mockContacts: Contact[] = [
  {
    id: toContactId('contact-001'),
    name: 'Alice Johnson',
    email: 'alice.johnson@techcorp.io',
    phone: '+1 (555) 201-4400',
    company: 'TechCorp',
    createdAt: new Date('2024-01-08T09:15:00Z'),
  },
  {
    id: toContactId('contact-002'),
    name: 'Bob Martinez',
    email: 'bob.martinez@brightwave.com',
    phone: '+1 (555) 302-5511',
    company: 'BrightWave Solutions',
    createdAt: new Date('2024-01-22T14:30:00Z'),
  },
  {
    id: toContactId('contact-003'),
    name: 'Clara Nguyen',
    email: 'clara.nguyen@verdant.co',
    phone: '+1 (555) 403-6622',
    company: 'Verdant Labs',
    createdAt: new Date('2024-02-05T08:00:00Z'),
  },
  {
    id: toContactId('contact-004'),
    name: 'David Kim',
    email: 'david.kim@nexusai.com',
    phone: '+1 (555) 504-7733',
    company: 'Nexus AI',
    createdAt: new Date('2024-02-19T11:45:00Z'),
  },
  {
    id: toContactId('contact-005'),
    name: 'Eva Rossi',
    email: 'eva.rossi@alphadesign.eu',
    phone: '+39 02 8844 5500',
    company: 'Alpha Design',
    createdAt: new Date('2024-03-03T16:20:00Z'),
  },
  {
    id: toContactId('contact-006'),
    name: 'Frank O\'Brien',
    email: 'frank.obrien@cloudstack.io',
    phone: '+1 (555) 605-8844',
    company: 'CloudStack',
    createdAt: new Date('2024-03-17T10:10:00Z'),
  },
  {
    id: toContactId('contact-007'),
    name: 'Grace Lee',
    email: 'grace.lee@techcorp.io',
    phone: '+1 (555) 706-9955',
    company: 'TechCorp',
    createdAt: new Date('2024-04-01T13:00:00Z'),
  },
  {
    id: toContactId('contact-008'),
    name: 'Hiro Tanaka',
    email: 'hiro.tanaka@pixelforge.jp',
    phone: '+81 3 1234 5678',
    company: 'PixelForge',
    createdAt: new Date('2024-04-14T07:30:00Z'),
  },
  {
    id: toContactId('contact-009'),
    name: 'Isla Patel',
    email: 'isla.patel@brightwave.com',
    phone: '+44 20 7946 0001',
    company: 'BrightWave Solutions',
    createdAt: new Date('2024-05-02T09:50:00Z'),
  },
  {
    id: toContactId('contact-010'),
    name: 'Jake Wilson',
    email: 'jake.wilson@verdant.co',
    phone: '+1 (555) 807-1122',
    company: 'Verdant Labs',
    createdAt: new Date('2024-05-20T15:05:00Z'),
  },
  {
    id: toContactId('contact-011'),
    name: 'Karen Müller',
    email: 'karen.muller@alphadesign.eu',
    phone: '+49 30 8765 4321',
    company: 'Alpha Design',
    createdAt: new Date('2024-06-07T11:30:00Z'),
  },
  {
    id: toContactId('contact-012'),
    name: 'Leo Santos',
    email: 'leo.santos@nexusai.com',
    phone: '+55 11 9876 5432',
    company: 'Nexus AI',
    createdAt: new Date('2024-06-25T08:45:00Z'),
  },
] satisfies Contact[];
