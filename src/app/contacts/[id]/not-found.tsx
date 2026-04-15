import Link from 'next/link';
import styles from './not-found.module.css';

export default function ContactNotFound() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <p className={styles.icon}>👤</p>
        <h1 className={styles.title}>Contacto no encontrado</h1>
        <p className={styles.desc}>
          El contacto que buscas no existe o ha sido eliminado.
        </p>
        <Link href="/contacts" className={styles.backButton}>
          ← Volver a Contactos
        </Link>
      </div>
    </main>
  );
}
