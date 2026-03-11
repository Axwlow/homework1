// src/widgets/LayoutHeader/index.tsx

export const Header = () => {
  return (
    <header style={{ 
      background: '#333', 
      color: 'white', 
      padding: '1rem',
      textAlign: 'center' 
    }}>
      <h1>Мой Блог</h1>
      <nav>
        <a href="#" style={{ color: 'white', margin: '0 1rem' }}>Главная</a>
        <a href="#" style={{ color: 'white', margin: '0 1rem' }}>Посты</a>
        <a href="#" style={{ color: 'white', margin: '0 1rem' }}>О нас</a>
      </nav>
    </header>
  );
};