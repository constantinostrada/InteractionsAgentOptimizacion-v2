/**
 * Contact data model and auxiliary types for the contact registry.
 */

// ---------------------------------------------------------------------------
// Core entity
// ---------------------------------------------------------------------------

/** Unique identifier for a contact (branded string for compile-time safety). */
export type ContactId = string & { readonly __brand: 'ContactId' };

/** Helper to cast a plain string into a ContactId. */
export const toContactId = (id: string): ContactId => id as ContactId;

/** A single contact record. */
export interface Contact {
  id: ContactId;
  name: string;
  email: string;
  phone: string;
  company: string;
  createdAt: Date;
}

/** Contact payload used when creating a new contact (no id / createdAt yet). */
export type NewContact = Omit<Contact, 'id' | 'createdAt'>;

/** Contact payload used when updating an existing contact (all fields optional). */
export type UpdateContact = Partial<NewContact>;

// ---------------------------------------------------------------------------
// Filter types
// ---------------------------------------------------------------------------

/** Fields of Contact that can be used as text-search targets. */
export type ContactSearchField = 'name' | 'email' | 'phone' | 'company';

/** Direction for sorting results. */
export type SortDirection = 'asc' | 'desc';

/** Criteria for sorting a contact list. */
export interface ContactSortOptions {
  field: keyof Contact;
  direction: SortDirection;
}

/** Date range filter (both bounds are inclusive and optional). */
export interface DateRangeFilter {
  from?: Date;
  to?: Date;
}

/** Full set of filters that can be applied to a contact list query. */
export interface ContactFilters {
  /** Free-text search applied across all searchable fields. */
  search?: string;
  /** Limit search to specific fields only. Defaults to all if omitted. */
  searchFields?: ContactSearchField[];
  /** Filter by company name (exact match). */
  company?: string;
  /** Filter by creation date range. */
  createdAt?: DateRangeFilter;
  /** Sorting preference. */
  sort?: ContactSortOptions;
}

// ---------------------------------------------------------------------------
// Pagination types
// ---------------------------------------------------------------------------

/** Input parameters for paginated queries. */
export interface PaginationParams {
  /** 1-based page number. */
  page: number;
  /** Number of items per page. */
  pageSize: number;
}

/** Metadata returned alongside a paginated response. */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/** Generic paginated result wrapper. */
export interface PaginatedResult<T> {
  items: T[];
  pagination: PaginationMeta;
}

/** Convenience alias for a paginated list of contacts. */
export type PaginatedContacts = PaginatedResult<Contact>;

// ---------------------------------------------------------------------------
// Query type (filters + pagination combined)
// ---------------------------------------------------------------------------

export interface ContactQuery extends ContactFilters, PaginationParams {}

// ---------------------------------------------------------------------------
// Type guards
// ---------------------------------------------------------------------------

/** Narrows an unknown value to Contact. */
export function isContact(value: unknown): value is Contact {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v['id'] === 'string' &&
    typeof v['name'] === 'string' &&
    typeof v['email'] === 'string' &&
    typeof v['phone'] === 'string' &&
    typeof v['company'] === 'string' &&
    v['createdAt'] instanceof Date
  );
}
