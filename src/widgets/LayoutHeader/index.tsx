import { useTheme } from '../../shared/lib/theme';
import styles from './Header.module.css';

export const Header = () => {
  const { theme } = useTheme();

  // Выбираем класс в зависимости от темы
  const headerClass = `${styles.header} ${
    theme === 'light' ? styles.headerLight : styles.headerDark
  }`;

  return (
    <header className={headerClass}>
      <div className={styles.container}>
        <h1 className={styles.title}>📝 Мой блог</h1>
      </div>
    </header>
  );
};