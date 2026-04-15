'use client';

import styles from './ContactSearch.module.css';

interface ContactSearchProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

export default function ContactSearch({
  value,
  onChange,
  resultCount,
  totalCount,
}: ContactSearchProps) {
  return (
    <>
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Buscar por nombre, email o empresa…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Buscar contactos"
        />
        {value && (
          <button
            className={styles.clearBtn}
            onClick={() => onChange('')}
            aria-label="Limpiar búsqueda"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {value && (
        <span className={styles.resultCount}>
          {resultCount} de {totalCount}
        </span>
      )}
    </>
  );
}
