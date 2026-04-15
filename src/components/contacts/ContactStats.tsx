'use client';

import { useMemo } from 'react';
import { Contact } from '@/types/contact';
import styles from './ContactStats.module.css';

interface ContactStatsProps {
  contacts: Contact[];
}

export default function ContactStats({ contacts }: ContactStatsProps) {
  const { total, topCompanies, maxCount, lastContact } = useMemo(() => {
    const total = contacts.length;

    // Count contacts per company
    const companyCounts: Record<string, number> = {};
    for (const c of contacts) {
      companyCounts[c.company] = (companyCounts[c.company] ?? 0) + 1;
    }

    const topCompanies = Object.entries(companyCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    const maxCount = topCompanies[0]?.[1] ?? 1;

    // Last added contact (most recent createdAt)
    const lastContact =
      contacts.length > 0
        ? contacts.reduce((latest, c) =>
            c.createdAt > latest.createdAt ? c : latest
          )
        : null;

    return { total, topCompanies, maxCount, lastContact };
  }, [contacts]);

  return (
    <div className={styles.statsSection}>
      {/* Total */}
      <div className={styles.totalCard}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalNumber}>{total}</span>
      </div>

      {/* Top companies */}
      <div className={styles.companiesCard}>
        <p className={styles.cardTitle}>Top empresas</p>
        {topCompanies.length === 0 ? (
          <span className={styles.emptyState}>Sin datos</span>
        ) : (
          <div className={styles.companyList}>
            {topCompanies.map(([name, count], idx) => (
              <div key={name} className={styles.companyRow}>
                <span className={styles.companyRank}>#{idx + 1}</span>
                <span className={styles.companyName}>{name}</span>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${(count / maxCount) * 100}%` }}
                  />
                </div>
                <span className={styles.companyCount}>{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Last added */}
      <div className={styles.lastCard}>
        <p className={styles.cardTitle}>Último agregado</p>
        {lastContact ? (
          <>
            <span className={styles.lastName}>{lastContact.name}</span>
            <span className={styles.lastEmail}>{lastContact.email}</span>
            <span className={styles.lastDate}>
              {lastContact.createdAt.toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </>
        ) : (
          <span className={styles.emptyState}>Sin contactos</span>
        )}
      </div>
    </div>
  );
}
