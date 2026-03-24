import { useTheme } from '../../shared/lib/theme';
import styles from './Footer.module.css';

export const Footer = () => {
  const { theme } = useTheme();

  // Выбираем класс в зависимости от темы
  const footerClass = `${styles.footer} ${
    theme === 'light' ? styles.footerLight : styles.footerDark
  }`;

  return (
    <footer className={footerClass}>
      <p className={styles.text}>© 2026 Мой блог</p>
    </footer>
  );
};