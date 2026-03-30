import { useTheme } from '../../../shared/lib/theme';
import styles from './ThemeSwitcher.module.css';

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  
  const buttonClass = `${styles.button} ${
    theme === 'light' ? styles.buttonLight : styles.buttonDark
  }`;

  return (
    <button 
      onClick={toggleTheme}
      className={buttonClass}
    >
      {theme === 'light' ? '🌙 Темная' : '☀️ Светлая'}
    </button>
  );
};