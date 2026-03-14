import { useTheme } from '../lib/theme';
import { Header } from '../../widgets/LayoutHeader';
import { Footer } from '../../widgets/LayoutFooter';
import type { CSSProperties } from 'react';
// import type { ReactNode } from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const { theme } = useTheme();

  const layoutStyle: CSSProperties = { 
    backgroundColor: theme === 'light' ? '#f5f5f5' : '#1e1e1e',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',  
    transition: 'all 0.3s ease'
  };

  return (
    <div style={layoutStyle}>
      <Header />
      <main style={{ flex: 1, padding: '20px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};