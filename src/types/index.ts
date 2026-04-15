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

// Add more types as needed for your application

// Contact registry types
export type {
  ContactId,
  Contact,
  NewContact,
  UpdateContact,
  ContactSearchField,
  SortDirection,
  ContactSortOptions,
  DateRangeFilter,
  ContactFilters,
  PaginationParams,
  PaginationMeta,
  PaginatedResult,
  PaginatedContacts,
  ContactQuery,
} from './contact';
export { toContactId, isContact } from './contact';