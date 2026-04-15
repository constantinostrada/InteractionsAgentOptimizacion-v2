import styles from './ContactAvatar.module.css';

interface ContactAvatarProps {
  firstName: string;
  lastName: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ContactAvatar({
  firstName,
  lastName,
  color,
  size = 'md',
}: ContactAvatarProps) {
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <div
      className={`${styles.avatar} ${styles[size]}`}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
