import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>InteractionsAgentOptimizacion-v2</h1>
        <p className={styles.description}>
          Welcome to your Next.js TypeScript application
        </p>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>Getting Started</h2>
            <p>Edit src/app/page.tsx to get started building your application.</p>
          </div>
          <div className={styles.card}>
            <h2>TypeScript Ready</h2>
            <p>This project is fully configured with TypeScript for type safety.</p>
          </div>
          <div className={styles.card}>
            <h2>Next.js App Router</h2>
            <p>Using the latest App Router for modern React development.</p>
          </div>
        </div>
      </div>
    </main>
  );
}