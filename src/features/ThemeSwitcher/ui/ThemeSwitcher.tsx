import { useTheme } from '../../../shared/lib/theme';

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  const buttonStyle = {
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    backgroundColor: theme === 'light' ? '#333' : '#fff',
    color: theme === 'light' ? '#fff' : '#333',
    transition: 'all 0.3s ease'
  };

  return (
    <button 
      onClick={toggleTheme}
      style={buttonStyle}
    >
      {theme === 'light' ? '🌙 Темная' : '☀️ Светлая'}
    </button>
  );
};