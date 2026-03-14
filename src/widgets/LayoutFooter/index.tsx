import { useTheme } from '../../shared/lib/theme';

export const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer style={{
      backgroundColor: theme === 'light' ? '#333' : '#0a0a0a',
      color: 'white',
      padding: '1rem',
      textAlign: 'center',
      transition: 'all 0.3s ease'
    }}>
      <p>© 2026 Мой блог</p>
    </footer>
  );
};