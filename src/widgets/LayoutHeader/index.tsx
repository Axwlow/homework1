import { useTheme } from '../../shared/lib/theme';

export const Header = () => {
  const { theme } = useTheme();

  return (
    <header style={{
      backgroundColor: theme === 'light' ? '#4a90e2' : '#1a1a1a',
      color: 'white',
      padding: '1rem 2rem',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ margin: 0 }}>📝 Мой блог</h1>
      </div>
    </header>
  );
};